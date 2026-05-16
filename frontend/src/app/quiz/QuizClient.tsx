'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight, ArrowLeft,
  Users, Clock, Layers, Euro,
} from 'lucide-react'
import { matchCards, explainMatch, extractQuizActiveTags, type CardForMatching } from '@/lib/matching'
import { useUserProgress } from '@/hooks/useUserProgress'
import { useUserPreferences } from '@/hooks/useUserPreferences'
import { urlFor } from '@/sanity/imageUrl'
import { getQuizIcon } from '@/lib/quizIcons'

// ─── Typen ────────────────────────────────────────────────────────────────────

interface Antwort {
  _key: string
  label: string
  emoji?: string
  beschreibung?: string
  tags: string[]
}

interface Frage {
  _id: string
  frage: string
  untertitel?: string
  reihenfolge: number
  antworten: Antwort[]
}

interface QuizClientProps {
  fragen: Frage[]
  cards: CardForMatching[]
}

type Phase = 'quiz' | 'calculating' | 'results'

// ─── Hauptkomponente ──────────────────────────────────────────────────────────

export function QuizClient({ fragen, cards }: QuizClientProps) {
  const [phase, setPhase] = useState<Phase>('quiz')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [visible, setVisible] = useState(true)
  const { saveQuizResult } = useUserProgress()
  const { prefs } = useUserPreferences()

  const results = phase === 'results'
    ? matchCards(selectedTags, cards, extractQuizActiveTags(fragen), prefs)
    : []

  function transition(fn: () => void) {
    setVisible(false)
    setTimeout(() => { fn(); setVisible(true) }, 250)
  }

  function handleAnswer(antwort: Antwort) {
    const newTags = [...selectedTags, ...antwort.tags]
    if (currentIndex < fragen.length - 1) {
      transition(() => {
        setSelectedTags(newTags)
        setCurrentIndex(i => i + 1)
      })
    } else {
      setSelectedTags(newTags)
      setPhase('calculating')
      saveQuizResult(newTags)
      setTimeout(() => {
        setPhase('results')
        setVisible(true)
      }, 1800)
    }
  }

  function handleRestart() {
    transition(() => {
      setPhase('quiz')
      setCurrentIndex(0)
      setSelectedTags([])
    })
  }

  // ── Calculating ────────────────────────────────────────────────────────────
  if (phase === 'calculating') {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-10 h-10 rounded-full border border-[var(--accent)] border-t-transparent animate-spin mb-8" />
        <p className="font-display text-2xl mb-2">Wir lesen dein Profil…</p>
        <p className="text-[var(--foreground-subtle)] text-sm">
          Gleich siehst du, welche Hobbys zu dir passen.
        </p>
      </div>
    )
  }

  // ── Results ────────────────────────────────────────────────────────────────
  if (phase === 'results') {
    return (
      <div className={`max-w-3xl mx-auto px-5 sm:px-6 py-12 sm:py-16 transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] font-medium mb-4">
          Deine Resonanzen
        </p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-3 leading-[1.05]">
          {results.length > 0
            ? `${results.length} ${results.length === 1 ? 'Hobby resoniert' : 'Hobbys resonieren'} mit dir.`
            : 'Noch keine Resonanzen.'}
        </h1>
        <p className="text-[var(--foreground-muted)] mb-12 sm:mb-16 text-base leading-relaxed">
          Aus {selectedTags.length} Signalen deiner Antworten gelesen.
        </p>

        {results.length === 0 && (
          <div className="text-center py-16 text-[var(--foreground-subtle)]">
            <p className="mb-4">Die Hobbys sind noch nicht vollständig getaggt.</p>
            <Link href="/cards" className="text-[var(--accent)] underline underline-offset-4">
              Im Archiv stöbern
            </Link>
          </div>
        )}

        <div className="flex flex-col gap-8 mb-16">
          {results.map((result, i) => (
            <article
              key={result.card._id}
              className="group rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden hover:border-[var(--accent)]/40 transition-colors"
            >
              {/* Resonanz-Header */}
              <div className={`px-5 sm:px-6 py-3 flex items-center justify-between border-b
                ${i === 0 ? 'border-[var(--accent)]/20 bg-[var(--accent-subtle)]' : 'border-[var(--border-subtle)]'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`numeral text-xs ${i === 0 ? 'text-[var(--accent)]' : 'text-[var(--foreground-subtle)]'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`text-[11px] uppercase tracking-[0.18em] font-medium ${i === 0 ? 'text-[var(--accent)]' : 'text-[var(--foreground-subtle)]'}`}>
                    {i === 0 ? 'Stärkste Resonanz' : 'Ebenfalls in deinem Profil'}
                  </span>
                </div>
                <span className={`numeral text-sm font-medium ${i === 0 ? 'text-[var(--accent)]' : 'text-[var(--foreground-muted)]'}`}>
                  {result.percent}%
                </span>
              </div>

              <div className="flex gap-4 sm:gap-5 p-5 sm:p-7">
                {result.card.bild && (
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                    <Image
                      src={urlFor(result.card.bild).width(160).height(160).url()}
                      alt={result.card.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-2 leading-tight">
                    {result.card.title}
                  </h2>
                  <p className="text-sm text-[var(--foreground-muted)] line-clamp-2 mb-4 leading-relaxed">
                    {result.card.einstieg}
                  </p>
                  {result.sharedTags.length > 0 && (
                    <p className="text-xs text-[var(--foreground-subtle)]">
                      Resonanz durch:{' '}
                      <span className="text-[var(--foreground-muted)]">
                        {explainMatch(result.sharedTags)}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Bewertungs-Badges mit Icons */}
              {result.card.bewertung && (
                <div className="px-5 sm:px-7 pb-5 flex gap-2 flex-wrap">
                  {result.card.bewertung.spielerzahl && (
                    <Badge icon={Users}>{result.card.bewertung.spielerzahl}</Badge>
                  )}
                  {result.card.bewertung.zeittyp && (
                    <Badge icon={Clock}>{result.card.bewertung.zeittyp}</Badge>
                  )}
                  {result.card.bewertung.komplexitaetsgrad && (
                    <Badge icon={Layers}>{result.card.bewertung.komplexitaetsgrad}</Badge>
                  )}
                  {result.card.bewertung.finanzielleHuerdeEuro != null && (
                    <Badge icon={Euro}>ab {result.card.bewertung.finanzielleHuerdeEuro} €</Badge>
                  )}
                </div>
              )}

              <div className="px-5 sm:px-7 pb-5 sm:pb-7">
                <Link
                  href={`/cards/${result.card.slug.current}`}
                  className="group/cta inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                >
                  Side Quest beginnen
                  <ArrowRight size={14} className="group-hover/cta:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-8 border-t border-[var(--border-subtle)]">
          <button
            onClick={handleRestart}
            className="flex-1 py-3 rounded-full border border-[var(--border)] text-sm font-medium hover:border-[var(--foreground-muted)] transition-colors"
          >
            Quiz wiederholen
          </button>
          <Link
            href="/cards"
            className="flex-1 py-3 rounded-full border border-[var(--border)] text-sm font-medium hover:border-[var(--foreground-muted)] transition-colors text-center"
          >
            Im Archiv stöbern
          </Link>
        </div>
      </div>
    )
  }

  // ── Quiz ───────────────────────────────────────────────────────────────────
  const frage = fragen[currentIndex]
  if (!frage) return null

  const progress = (currentIndex / fragen.length) * 100

  return (
    <div className={`max-w-2xl mx-auto px-5 sm:px-6 py-12 sm:py-16 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>

      {/* Fortschritt */}
      <div className="flex items-center gap-4 mb-12 sm:mb-16">
        <div className="flex-1 h-px bg-[var(--border)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="numeral text-xs text-[var(--foreground-subtle)] shrink-0">
          {String(currentIndex + 1).padStart(2, '0')} / {String(fragen.length).padStart(2, '0')}
        </span>
      </div>

      {/* Eyebrow */}
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-5 font-medium">
        Frage {String(currentIndex + 1).padStart(2, '0')}
      </p>

      {/* Frage */}
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-4 leading-[1.1] tracking-tight">
        {frage.frage}
      </h1>
      {frage.untertitel && (
        <p className="text-[var(--foreground-muted)] mb-12 leading-relaxed">
          {frage.untertitel}
        </p>
      )}
      {!frage.untertitel && <div className="mb-12" />}

      {/* Antwort-Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {frage.antworten.map((antwort, idx) => {
          const Icon = getQuizIcon(antwort.label)
          return (
            <button
              key={antwort._key}
              onClick={() => handleAnswer(antwort)}
              className="group relative flex flex-col gap-4 p-5 sm:p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)]
                hover:border-[var(--accent)]/50 hover:bg-[var(--surface-elevated)]
                transition-all duration-200 text-left"
            >
              {/* Header: Nummer + Icon */}
              <div className="flex items-center justify-between">
                <span className="numeral text-xs text-[var(--foreground-subtle)] group-hover:text-[var(--accent)] transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className="text-[var(--foreground-subtle)] group-hover:text-[var(--accent)] transition-colors"
                />
              </div>

              {/* Label + Beschreibung */}
              <div>
                <p className="font-display text-lg font-medium leading-tight tracking-tight group-hover:text-[var(--accent)] transition-colors">
                  {antwort.label}
                </p>
                {antwort.beschreibung && (
                  <p className="text-sm text-[var(--foreground-muted)] mt-2 leading-relaxed">
                    {antwort.beschreibung}
                  </p>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Zurück-Link */}
      {currentIndex > 0 && (
        <button
          onClick={() => transition(() => setCurrentIndex(i => i - 1))}
          className="mt-12 inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)] transition-colors"
        >
          <ArrowLeft size={14} />
          Vorherige Frage
        </button>
      )}
    </div>
  )
}

// ─── Hilfs-Komponente ─────────────────────────────────────────────────────────

function Badge({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--background)] border border-[var(--border-subtle)] text-[var(--foreground-muted)]">
      <Icon size={12} strokeWidth={1.5} />
      {children}
    </span>
  )
}
