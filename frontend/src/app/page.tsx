import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      {/* Eyebrow */}
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-8 font-medium">
        Side Quest Society
      </p>

      {/* Display-Headline */}
      <h1 className="font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.05] max-w-3xl mb-8">
        Dein nächstes Hobby kennst du noch nicht.
      </h1>

      {/* Subheadline */}
      <p className="text-[var(--foreground-muted)] text-lg max-w-md mb-14 leading-relaxed">
        Für jede Leidenschaft gibt es eine tiefere Ebene.
        Wir zeigen dir, wo.
      </p>

      {/* Primär-CTA */}
      <Link
        href="/quiz"
        className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-base hover:bg-[var(--accent-hover)] transition-colors mb-5"
      >
        Finde deine neue Sidequest
        <ArrowRight
          size={18}
          strokeWidth={2}
          className="group-hover:translate-x-0.5 transition-transform"
        />
      </Link>

      {/* Sekundär-Link */}
      <Link
        href="/cards"
        className="text-sm text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)] transition-colors"
      >
        Oder im Archiv stöbern
      </Link>
    </div>
  )
}
