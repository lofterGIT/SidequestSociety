import { client } from '@/sanity/client'
import { allCardsQuery } from '@/sanity/queries'
import Link from 'next/link'
import { ArrowRight, Users, Clock, Layers, Euro } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface CardPreview {
  _id: string
  title: string
  slug: { current: string }
  einstieg: string
  bewertung?: {
    spielerzahl?: string
    zeittyp?: string
    komplexitaetsgrad?: string
    finanzielleHuerdeEuro?: number
  }
}

export default async function CardsPage() {
  const cards: CardPreview[] = await client.fetch(allCardsQuery)

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16">

      {/* Header */}
      <header className="mb-12 sm:mb-16">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 sm:mb-5 font-medium">
          Archiv
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-5 sm:mb-6">
          Alle Side Quests.
        </h1>
        <p className="text-[var(--foreground-muted)] text-lg leading-relaxed max-w-xl">
          Jedes Hobby auf dieser Seite hat einen kuratierten Einstieg.
          Wähle nach Gefühl – oder lass dich durchs Quiz führen.
        </p>
      </header>

      {cards.length === 0 ? (
        <div className="text-center py-24 text-[var(--foreground-subtle)]">
          <p>Noch keine Cards veröffentlicht.</p>
        </div>
      ) : (
        <div className="border-t border-[var(--border-subtle)]">
          {cards.map((card, idx) => (
            <Link
              key={card._id}
              href={`/cards/${card.slug.current}`}
              className="group block border-b border-[var(--border-subtle)] py-8 sm:py-10 hover:bg-[var(--surface)]/30 transition-colors -mx-5 sm:-mx-6 px-5 sm:px-6"
            >
              <div className="flex items-start gap-4 sm:gap-8">
                {/* Nummer */}
                <span className="numeral text-sm text-[var(--foreground-subtle)] mt-1 shrink-0 w-6 sm:w-8">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Inhalt */}
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mb-3 group-hover:text-[var(--accent)] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-[var(--foreground-muted)] leading-relaxed mb-5 max-w-2xl">
                    {card.einstieg}
                  </p>

                  {/* Bewertungs-Badges */}
                  {card.bewertung && (
                    <div className="flex flex-wrap gap-2">
                      {card.bewertung.spielerzahl && (
                        <Badge icon={Users}>{card.bewertung.spielerzahl}</Badge>
                      )}
                      {card.bewertung.zeittyp && (
                        <Badge icon={Clock}>{card.bewertung.zeittyp}</Badge>
                      )}
                      {card.bewertung.komplexitaetsgrad && (
                        <Badge icon={Layers}>{card.bewertung.komplexitaetsgrad}</Badge>
                      )}
                      {card.bewertung.finanzielleHuerdeEuro != null && (
                        <Badge icon={Euro}>ab {card.bewertung.finanzielleHuerdeEuro} €</Badge>
                      )}
                    </div>
                  )}
                </div>

                {/* Pfeil */}
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--foreground-subtle)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all mt-2 shrink-0"
                />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function Badge({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--foreground-muted)]">
      <Icon size={11} strokeWidth={1.5} />
      {children}
    </span>
  )
}
