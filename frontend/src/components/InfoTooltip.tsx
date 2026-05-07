import { Info } from 'lucide-react'

export function InfoTooltip({ text }: { text: string }) {
  return (
    <span className="relative group inline-flex items-center ml-1.5 align-middle">
      <Info
        size={12}
        strokeWidth={1.5}
        className="text-[var(--foreground-subtle)] hover:text-[var(--accent)] cursor-help transition-colors"
      />
      <span
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 text-xs
          bg-[var(--surface-elevated)] border border-[var(--border)] rounded-lg shadow-2xl
          opacity-0 group-hover:opacity-100 transition-opacity duration-150
          pointer-events-none z-20 text-[var(--foreground-muted)] leading-relaxed text-center"
      >
        {text}
      </span>
    </span>
  )
}
