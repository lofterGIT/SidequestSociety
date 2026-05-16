'use client'

import { useState } from 'react'
import { Check, X, Sparkle, ThumbsDown, RotateCcw } from 'lucide-react'
import { useUserPreferences, type DismissReason } from '@/hooks/useUserPreferences'

interface Props {
  cardSlug: string
  cardTitle: string
  cardTags: string[]
}

/**
 * Dezenter Link „Ist diese Card nichts für mich?" auf der Card-Detailseite.
 * Öffnet Modal mit zwei Optionen:
 *  - „Kenne ich schon" → positive Tag-Signale, Card ausgeblendet
 *  - „Mag ich nicht" → negative Tag-Signale, Card ausgeblendet
 * Wenn Card schon dismissed: zeigt „Reaktivieren"-Knopf.
 */
export function CardDismissControl({ cardSlug, cardTitle, cardTags }: Props) {
  const { prefs, mounted, dismissCard, reactivateCard } = useUserPreferences()
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmed, setConfirmed] = useState<DismissReason | null>(null)

  if (!mounted) return null

  const isDismissed = !!prefs.dismissedCards[cardSlug]
  const dismissReason = prefs.dismissedCards[cardSlug]

  function handleDismiss(reason: DismissReason) {
    dismissCard(cardSlug, reason, cardTags)
    setConfirmed(reason)
    setTimeout(() => {
      setModalOpen(false)
      setConfirmed(null)
    }, 1500)
  }

  if (isDismissed) {
    return (
      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]/40">
        <p className="text-xs text-[var(--foreground-muted)]">
          {dismissReason === 'practicing'
            ? `Du hast markiert: „Kenne ich schon."`
            : `Du hast markiert: „Mag ich nicht."`}
        </p>
        <button
          onClick={() => reactivateCard(cardSlug)}
          className="inline-flex items-center gap-1.5 text-xs text-[var(--foreground-subtle)] hover:text-[var(--accent)] transition-colors"
        >
          <RotateCcw size={11} /> Reaktivieren
        </button>
      </div>
    )
  }

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        className="text-xs text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)] transition-colors"
      >
        Ist diese Card nichts für dich?
      </button>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setModalOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
          >
            {confirmed ? (
              <div className="text-center py-4">
                <Check size={32} strokeWidth={1.5} className="text-[var(--accent)] mx-auto mb-3" />
                <p className="font-display text-lg">Gespeichert.</p>
                <p className="text-sm text-[var(--foreground-muted)] mt-1">
                  {cardTitle} wird in Zukunft entsprechend gewichtet.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] font-medium mb-1">
                      {cardTitle}
                    </p>
                    <h3 className="font-display text-2xl font-semibold tracking-tight">
                      Warum diese Card ausblenden?
                    </h3>
                  </div>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="text-[var(--foreground-subtle)] hover:text-[var(--foreground)]"
                  >
                    <X size={20} />
                  </button>
                </div>

                <p className="text-sm text-[var(--foreground-muted)] mb-6 leading-relaxed">
                  Wir nutzen deine Antwort, um zukünftige Empfehlungen besser auf dich zuzuschneiden — und blenden die Card auf der Plattform aus.
                </p>

                <div className="space-y-3">
                  <button
                    onClick={() => handleDismiss('practicing')}
                    className="w-full text-left p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)]/40 hover:bg-[var(--accent-subtle)] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <Sparkle size={16} strokeWidth={1.5} className="text-[var(--accent)] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-sm mb-1">Kenne ich schon</p>
                        <p className="text-xs text-[var(--foreground-muted)] leading-relaxed">
                          Du machst das Hobby bereits. Ähnliche Hobbys werden in Zukunft etwas stärker empfohlen.
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleDismiss('not-interested')}
                    className="w-full text-left p-4 rounded-lg border border-[var(--border)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface)] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <ThumbsDown size={16} strokeWidth={1.5} className="text-[var(--foreground-muted)] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-sm mb-1">Mag ich nicht</p>
                        <p className="text-xs text-[var(--foreground-muted)] leading-relaxed">
                          Nicht dein Ding. Hobbys mit ähnlichen Themen werden in Zukunft etwas weniger empfohlen.
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
