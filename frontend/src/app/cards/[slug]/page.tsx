import { client } from '@/sanity/client'
import { cardBySlugQuery } from '@/sanity/queries'
import { urlFor } from '@/sanity/imageUrl'
import { RichText } from '@/components/PortableTextRenderer'
import { InfoTooltip } from '@/components/InfoTooltip'
import { CardDismissControl } from '@/components/CardDismissControl'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft, ArrowRight, Users, Clock, Layers, Euro,
  Sparkles, Compass,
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
  const hasV2Quests = card.quests?.length > 0

  return (
    <article className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-12">

      {/* ── BACK LINK ─────────────────────────────────────────────── */}
      <Link
        href="/cards"
        className="inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--accent)] transition-colors mb-12"
      >
        <ArrowLeft size={14} />
        Zurück ins Archiv
      </Link>

      {/* ── HEADER ────────────────────────────────────────────────── */}
      <header className="max-w-3xl mb-12 sm:mb-16">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-5 sm:mb-6 font-medium">
          Side Quest Card
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-6 sm:mb-8">
          {card.title}
        </h1>
        <p className="text-lg sm:text-xl text-[var(--foreground-muted)] leading-relaxed font-display italic">
          {card.einstieg}
        </p>
      </header>

      {/* ── ASYMMETRISCHES LAYOUT: Sidebar + Content ─────────────── */}
      {/* Auf Mobile: Content zuerst (order-1), Sidebar darunter (order-2). */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 mb-16 sm:mb-20">

        {/* ── SIDEBAR: Bewertung ─────────────────────────────────── */}
        {b && (
          <aside className="order-2 lg:order-1 lg:sticky lg:top-8 lg:self-start space-y-8">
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

            {/* Dismiss-Control */}
            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <CardDismissControl
                cardSlug={slug}
                cardTitle={card.title}
                cardTags={card.matchTags ?? []}
              />
            </div>

            {/* CTA-Slot: zur Quest-Subpage */}
            {hasV2Quests && (
              <Link
                href={`/cards/${slug}/quests`}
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
              </Link>
            )}
          </aside>
        )}

        {/* ── CONTENT ────────────────────────────────────────────── */}
        <div className="order-1 lg:order-2 min-w-0 space-y-12 sm:space-y-16">

          {/* Inhalt */}
          {card.inhalt && (
            <section>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-5 font-medium">
                Über das Hobby
              </p>
              <RichText value={card.inhalt} />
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

          {/* Placeholder, solange v2-Quest-Rendering noch nicht steht */}
          {!hasV2Quests && (
            <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]/50 px-6 py-8 text-center">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-2 font-medium">
                Quest-System
              </p>
              <p className="font-display text-xl text-[var(--foreground-muted)] mb-3">
                Wird gerade auf v2 umgestellt.
              </p>
              <p className="text-sm text-[var(--foreground-subtle)] leading-relaxed max-w-md mx-auto">
                Die Mikro-Quest-Architektur (10–18 Quests pro Card, vier Phasen, Outcome Groups)
                wird im Studio aufgebaut. Das Frontend rendert sie, sobald die ersten Quest-Dokumente verknüpft sind.
              </p>
            </section>
          )}
        </div>
      </div>

      {/* ── CTA zur Quest-Subpage ───────────────────────────────── */}
      {hasV2Quests && (
        <>
          <div className="divider mb-12 sm:mb-16" />
          <section className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
              Side Quest System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
              Bereit für deine Side Quest?
            </h2>
            <p className="text-[var(--foreground-muted)] mb-8 leading-relaxed">
              {card.quests.length} Quests führen dich Schritt für Schritt ins Hobby. Quiz, Pfad-Wahl, dann sequenzielle Aufgaben — dein Fortschritt wird gespeichert.
            </p>
            <Link
              href={`/cards/${slug}/quests`}
              className="inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              Side Quest beginnen
              <ArrowRight size={16} />
            </Link>
          </section>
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
