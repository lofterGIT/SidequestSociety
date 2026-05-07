import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  display: 'swap',
  axes: ['opsz', 'SOFT'],
})

export const metadata: Metadata = {
  title: 'Side Quest Society',
  description: 'Dein nächstes Hobby kennst du noch nicht.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="px-8 py-6 flex items-center justify-between border-b border-[var(--border-subtle)]">
          <Link
            href="/"
            className="font-display text-base tracking-tight hover:text-[var(--accent)] transition-colors"
          >
            Side Quest Society
          </Link>
          <div className="flex items-center gap-8">
            <Link
              href="/quiz"
              className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Quiz
            </Link>
            <Link
              href="/cards"
              className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Archiv
            </Link>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--border-subtle)] px-8 py-8 mt-24">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--foreground-subtle)]">
            <p className="font-display text-sm text-[var(--foreground-muted)]">
              Side Quest Society
            </p>
            <p>Für jede Leidenschaft gibt es eine tiefere Ebene.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
