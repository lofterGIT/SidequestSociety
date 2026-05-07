import { client } from '@/sanity/client'
import { cardBySlugQuery } from '@/sanity/queries'
import { urlFor } from '@/sanity/imageUrl'
import { RichText } from '@/components/PortableTextRenderer'
import { InfoTooltip } from '@/components/InfoTooltip'
import { QuestSystem } from '@/components/QuestSystem'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft, ArrowRight, Users, Clock, Layers, Euro,
  Sparkles, Compass, Play,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

const STAT_TOOLTIPS: Record<string, string> = {
  spielerzahl: 'Wie viele Personen ihr für dieses Hobby benötigt – von Solo bis Großgruppe.',
  einstiegsflow: 'Wie schnell du loslegen kannst – ohne Vorkenntnisse, von null.',
  zeittyp: 'Wie viel Zeit du pro Session typischerweise einplanst.',
  kreativerAusdruck: 'Wie viel Raum das Hobby für eigene Kreativität und persönliche Gestaltung lässt.',
  komplexitaetsgrad: 'Wie komplex die Regeln und Mechaniken sind – von Einsteiger bis Experte.',
  startkosten: 'Ungefähre Kosten für einen soliden Einstieg. Mehr brauchst du nicht.',
}

export default async function CardPage({ params }: Props) {
  const { slug } = await params
  const card = await client.fetch(cardBySlugQuery, { slug })
  if (!card) notFound()

  const { bewertung: b } = card
  const hasQuests = card.quests?.length > 0

  return (
    <article className="max-w-6xl mx-auto px-6 py-12">

      {/* ── BACK LINK ─────────────────────────────────────────────── */}
      <Link
        href="/cards"
        className="inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--accent)] transition-colors mb-12"
      >
        <ArrowLeft size={14} />
        Zurück ins Archiv
      </Link>

      {/* ── HEADER (Hero, typografisch) ──────────────────────────── */}
      <header className="max-w-3xl mb-16">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-6 font-medium">
          Side Quest Card
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.05] mb-8">
          {card.title}
        </h1>
        <p className="text-xl text-[var(--foreground-muted)] leading-relaxed font-display italic">
          {card.einstieg}
        </p>
      </header>

      {/* ── ASYMMETRISCHES LAYOUT: Sidebar + Content ─────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-16 mb-20">

        {/* ── SIDEBAR: Bewertung ─────────────────────────────────── */}
        {b && (
          <aside className="lg:sticky lg:top-8 lg:self-start space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-5 font-medium">
                Auf einen Blick
              </p>
              <div className="space-y-5 border-t border-[var(--border-subtle)] pt-5">
                {b.spielerzahl && (
                  <Stat icon={Users} label="Spielerzahl" value={b.spielerzahl} tooltip={STAT_TOOLTIPS.spielerzahl} />
                )}
                {b.einstiegsflow && (
                  <Stat icon={Compass} label="Einstieg" value={b.einstiegsflow} tooltip={STAT_TOOLTIPS.einstiegsflow} />
                )}
                {b.zeittyp && (
                  <Stat icon={Clock} label="Zeittyp" value={b.zeittyp} tooltip={STAT_TOOLTIPS.zeittyp} />
                )}
                {b.kreativerAusdruck && (
                  <Stat icon={Sparkles} label="Kreativer Ausdruck" value={b.kreativerAusdruck} tooltip={STAT_TOOLTIPS.kreativerAusdruck} />
                )}
                {b.komplexitaetsgrad && (
                  <Stat icon={Layers} label="Komplexität" value={b.komplexitaetsgrad} tooltip={STAT_TOOLTIPS.komplexitaetsgrad} />
                )}
                {b.finanzielleHuerdeEuro != null && (
                  <Stat icon={Euro} label="Startkosten" value={`ab ${b.finanzielleHuerdeEuro} €`} tooltip={STAT_TOOLTIPS.startkosten} />
                )}
              </div>
            </div>

            {/* CTA: zum Quest-System */}
            {hasQuests && (
              <a
                href="#quests"
                className="group block rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-subtle)] p-5 hover:bg-[var(--accent)]/10 transition-colors"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2 font-medium">
                  Bereit?
                </p>
                <p className="font-display text-lg font-semibold mb-1 leading-tight">
                  Side Quest beginnen
                </p>
                <p className="text-xs text-[var(--foreground-muted)] mb-4 leading-relaxed">
                  {card.quests.length} Quests – Schritt für Schritt ins Hobby.
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] font-medium">
                  Loslegen
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            )}
          </aside>
        )}

        {/* ── CONTENT ────────────────────────────────────────────── */}
        <div className="min-w-0 space-y-16">

          {/* Inhalt */}
          {card.inhalt && (
            <section>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-5 font-medium">
                Über das Hobby
              </p>
              <RichText value={card.inhalt} />
            </section>
          )}

          {/* Empfohlene Produkte */}
          {card.empfohleneProdukte?.length > 0 && (
            <section>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-2 font-medium flex items-center">
                Empfohlene Produkte
                <InfoTooltip text="Affiliate-Links – du zahlst nichts extra, wir erhalten eine kleine Provision." />
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight mb-6">
                Kuratierte Empfehlungen für deinen Einstieg
              </h2>
              <div className="space-y-3">
                {card.empfohleneProdukte.map((p: { name: string; beschreibung?: string; amazonLink?: string; preis?: number }, i: number) => (
                  <div
                    key={i}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 flex justify-between items-start gap-4 hover:border-[var(--border)] transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg font-medium tracking-tight mb-1">{p.name}</p>
                      {p.beschreibung && (
                        <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{p.beschreibung}</p>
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
            </section>
          )}

          {/* Medien */}
          {card.medien?.length > 0 && (
            <section>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-2 font-medium">
                Sehen
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight mb-6">
                Empfohlene Videos
              </h2>
              <div className="space-y-3">
                {card.medien.map((m: { titel: string; youtubeUrl?: string; beschreibung?: string }, i: number) => (
                  <a
                    key={i}
                    href={m.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-[var(--accent)]/40 transition-colors"
                  >
                    <Play size={16} strokeWidth={1.5} className="text-[var(--accent)] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{m.titel}</p>
                      {m.beschreibung && (
                        <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{m.beschreibung}</p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Creator Layer */}
          {card.creatorLayer?.creator && (
            <section className="rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-subtle)] p-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4 font-medium">
                Aus erster Hand
              </p>
              <div className="flex items-center gap-4 mb-5">
                {card.creatorLayer.creator.bild && (
                  <Image
                    src={urlFor(card.creatorLayer.creator.bild).width(80).height(80).url()}
                    alt={card.creatorLayer.creator.name}
                    width={44}
                    height={44}
                    className="rounded-full border border-[var(--border)]"
                  />
                )}
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight">
                    {card.creatorLayer.creator.name}
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    {card.creatorLayer.creator.hobby}
                  </p>
                </div>
              </div>
              {card.creatorLayer.tipp && (
                <div className="text-sm">
                  <RichText value={card.creatorLayer.tipp} />
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* ── QUEST-SYSTEM (volle Breite, eigene Zone) ─────────────── */}
      {hasQuests && (
        <>
          <div className="divider mb-16" />
          <QuestSystem
            quests={card.quests}
            cardSlug={slug}
            cardTitle={card.title}
          />
        </>
      )}
    </article>
  )
}

function Stat({
  icon: Icon, label, value, tooltip,
}: {
  icon: React.ElementType
  label: string
  value: string
  tooltip: string
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={14} strokeWidth={1.5} className="text-[var(--foreground-subtle)] mt-1 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--foreground-subtle)] mb-0.5 flex items-center font-medium">
          {label}
          <InfoTooltip text={tooltip} />
        </p>
        <p className="text-sm text-[var(--foreground)] leading-snug">{value}</p>
      </div>
    </div>
  )
}
