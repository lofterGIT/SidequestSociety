'use client'

import { useState, useEffect } from 'react'
import {
  Check, Lock, ArrowRight,
  Lightbulb, Play, ShoppingBag, MessageCircle,
  RotateCcw, Sparkle,
} from 'lucide-react'

interface QuestProduct {
  _key: string
  name: string
  beschreibung?: string
  amazonLink?: string
  preis?: number
}

interface QuestVideo {
  _key: string
  titel: string
  youtubeUrl?: string
  beschreibung?: string
}

interface Quest {
  _key: string
  titel: string
  beschreibung?: string
  tipps?: string[]
  videos?: QuestVideo[]
  produkte?: QuestProduct[]
  communityLink?: string
}

interface QuestSystemProps {
  quests: Quest[]
  cardSlug: string
  cardTitle: string
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  return match ? match[1] : null
}

export function QuestSystem({ quests, cardSlug, cardTitle }: QuestSystemProps) {
  const storageKey = `sqs-quests-${cardSlug}`
  const [completed, setCompleted] = useState<Record<string, boolean>>({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) setCompleted(JSON.parse(saved))
    } catch { /* ignore */ }
  }, [storageKey])

  const currentIndex = quests.findIndex((q) => !completed[q._key])
  const allDone = currentIndex === -1
  const completedCount = quests.filter((q) => completed[q._key]).length
  const progress = quests.length > 0 ? (completedCount / quests.length) * 100 : 0

  const completeQuest = (key: string) => {
    const updated = { ...completed, [key]: true }
    setCompleted(updated)
    try { localStorage.setItem(storageKey, JSON.stringify(updated)) } catch { /* ignore */ }
  }

  const reopenQuest = (key: string) => {
    const updated = { ...completed }
    const idx = quests.findIndex(q => q._key === key)
    quests.slice(idx).forEach(q => delete updated[q._key])
    setCompleted(updated)
    try { localStorage.setItem(storageKey, JSON.stringify(updated)) } catch { /* ignore */ }
  }

  if (!mounted) return null

  return (
    <section id="quests" className="scroll-mt-8 max-w-3xl mx-auto">

      {/* ── Header ────────────────────────────────────────────── */}
      <header className="mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
          Side Quest System
        </p>
        <h2 className="font-display text-4xl font-semibold tracking-tight leading-tight mb-4">
          In kleinen Schritten ins Hobby
        </h2>
        <p className="text-[var(--foreground-muted)] leading-relaxed max-w-xl mb-8">
          Jeder Schritt führt dich näher an {cardTitle} heran – von null auf dabei.
          Die Quests bauen aufeinander auf. Dein Fortschritt wird automatisch gespeichert.
        </p>

        {/* Fortschritt */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-[var(--border)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="numeral text-xs text-[var(--foreground-subtle)] shrink-0">
            {String(completedCount).padStart(2, '0')} / {String(quests.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      {/* ── Quest-Liste ────────────────────────────────────────── */}
      <div className="space-y-4">
        {quests.map((quest, index) => {
          const isDone = !!completed[quest._key]
          const isCurrent = index === currentIndex
          const isLocked = !isDone && !isCurrent
          const num = String(index + 1).padStart(2, '0')

          // ── Completed ────────────────────────────────────────
          if (isDone) {
            return (
              <div
                key={quest._key}
                className="flex items-center gap-5 px-6 py-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]/40"
              >
                <div className="shrink-0 w-7 h-7 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center">
                  <Check size={14} strokeWidth={2} className="text-[var(--accent)]" />
                </div>
                <div className="flex-1 min-w-0 flex items-baseline gap-3">
                  <span className="numeral text-xs text-[var(--foreground-subtle)]">{num}</span>
                  <p className="text-sm text-[var(--foreground-subtle)] line-through truncate">
                    {quest.titel}
                  </p>
                </div>
                <button
                  onClick={() => reopenQuest(quest._key)}
                  className="shrink-0 inline-flex items-center gap-1.5 text-xs text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)] transition-colors"
                >
                  <RotateCcw size={11} />
                  Zurücksetzen
                </button>
              </div>
            )
          }

          // ── Current (active) ─────────────────────────────────
          if (isCurrent) {
            return (
              <article
                key={quest._key}
                className="rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] overflow-hidden"
              >
                {/* Quest Header */}
                <div className="px-8 pt-8 pb-6">
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="numeral text-2xl text-[var(--accent)]">{num}</span>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium">
                      Aktuelle Quest
                    </p>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                    {quest.titel}
                  </h3>
                </div>

                <div className="px-8 pb-8 space-y-8">
                  {/* Beschreibung */}
                  {quest.beschreibung && (
                    <p className="text-[var(--foreground)]/85 leading-[1.75] text-[16px] max-w-[60ch]">
                      {quest.beschreibung}
                    </p>
                  )}

                  {/* Tipps */}
                  {quest.tipps && quest.tipps.length > 0 && (
                    <Block icon={Lightbulb} label="Tipps">
                      <ul className="space-y-2.5">
                        {quest.tipps.map((tipp, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-[var(--foreground)]/75 leading-relaxed">
                            <span className="numeral text-xs text-[var(--accent)] mt-1 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{tipp}</span>
                          </li>
                        ))}
                      </ul>
                    </Block>
                  )}

                  {/* Videos */}
                  {quest.videos && quest.videos.length > 0 && (
                    <Block icon={Play} label="Videos">
                      <div className="space-y-3">
                        {quest.videos.map((v) => {
                          const ytId = v.youtubeUrl ? getYouTubeId(v.youtubeUrl) : null
                          return (
                            <div key={v._key} className="rounded-lg overflow-hidden border border-[var(--border-subtle)]">
                              {ytId && (
                                <div className="aspect-video">
                                  <iframe
                                    src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                                    title={v.titel}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                  />
                                </div>
                              )}
                              <div className="p-3">
                                <p className="font-medium text-sm">{v.titel}</p>
                                {v.beschreibung && (
                                  <p className="text-xs text-[var(--foreground-subtle)] mt-0.5">{v.beschreibung}</p>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </Block>
                  )}

                  {/* Produkte */}
                  {quest.produkte && quest.produkte.length > 0 && (
                    <Block icon={ShoppingBag} label="Benötigte Produkte">
                      <div className="space-y-2">
                        {quest.produkte.map((p) => (
                          <div
                            key={p._key}
                            className="rounded-lg bg-[var(--background)] border border-[var(--border-subtle)] p-4 flex justify-between items-start gap-3"
                          >
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{p.name}</p>
                              {p.beschreibung && (
                                <p className="text-xs text-[var(--foreground-muted)] mt-1 leading-relaxed">{p.beschreibung}</p>
                              )}
                            </div>
                            <div className="flex flex-col items-end gap-2 shrink-0">
                              {p.preis != null && (
                                <span className="numeral text-sm font-medium text-[var(--accent)]">~{p.preis} €</span>
                              )}
                              {p.amazonLink && (
                                <a
                                  href={p.amazonLink}
                                  target="_blank"
                                  rel="noopener noreferrer sponsored"
                                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--accent)] text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                                >
                                  Bei Amazon
                                  <ArrowRight size={12} />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </Block>
                  )}

                  {/* Community */}
                  {quest.communityLink && (
                    <a
                      href={quest.communityLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <MessageCircle size={14} strokeWidth={1.5} />
                      Fragen? Zur Community
                      <ArrowRight size={12} />
                    </a>
                  )}

                  {/* CTA */}
                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <button
                      onClick={() => completeQuest(quest._key)}
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <Check size={14} strokeWidth={2} />
                      Quest abschließen
                    </button>
                  </div>
                </div>
              </article>
            )
          }

          // ── Locked ───────────────────────────────────────────
          return (
            <div
              key={quest._key}
              className="flex items-center gap-5 px-6 py-4 rounded-lg border border-[var(--border-subtle)] opacity-40"
            >
              <div className="shrink-0 w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center">
                <Lock size={11} strokeWidth={1.5} className="text-[var(--foreground-subtle)]" />
              </div>
              <div className="flex-1 min-w-0 flex items-baseline gap-3">
                <span className="numeral text-xs text-[var(--foreground-subtle)]">{num}</span>
                <p className="text-sm text-[var(--foreground-muted)] truncate">{quest.titel}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Abschluss ──────────────────────────────────────────── */}
      {allDone && quests.length > 0 && (
        <div className="mt-12 text-center px-8 py-12 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-subtle)]">
          <Sparkle size={28} strokeWidth={1.5} className="text-[var(--accent)] mx-auto mb-4" />
          <p className="font-display text-3xl font-semibold tracking-tight mb-3">
            Side Quest abgeschlossen.
          </p>
          <p className="text-[var(--foreground-muted)] max-w-md mx-auto leading-relaxed">
            Du hast alle Quests für {cardTitle} erledigt. Zeit für das echte Abenteuer.
          </p>
        </div>
      )}
    </section>
  )
}

// ─── Hilfs-Komponente: Block mit Icon + Label ────────────────────────────────

function Block({
  icon: Icon, label, children,
}: {
  icon: React.ElementType
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--foreground-subtle)] font-medium mb-3">
        <Icon size={12} strokeWidth={1.5} />
        {label}
      </p>
      {children}
    </div>
  )
}
