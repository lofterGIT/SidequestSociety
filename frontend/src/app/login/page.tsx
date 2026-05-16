'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail, Loader2 } from 'lucide-react'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('sending')
    setErrorMsg(null)
    const supabase = createSupabaseBrowserClient()
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setStatus('error')
      setErrorMsg(error.message)
    } else {
      setStatus('sent')
    }
  }

  return (
    <div className="max-w-md mx-auto px-5 sm:px-6 py-16 sm:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--accent)] transition-colors mb-12"
      >
        <ArrowLeft size={14} />
        Zurück
      </Link>

      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
        Anmelden
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] mb-4">
        Speichere deinen Fortschritt.
      </h1>
      <p className="text-[var(--foreground-muted)] mb-10 leading-relaxed">
        Gib deine E-Mail ein. Wir schicken dir einen Link — kein Passwort, kein
        Account-Stress. Dein bisheriger Fortschritt wandert beim ersten Login mit dir.
      </p>

      {status === 'sent' ? (
        <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-subtle)] p-6">
          <div className="flex items-start gap-3 mb-3">
            <Mail size={18} strokeWidth={1.5} className="text-[var(--accent)] mt-0.5 shrink-0" />
            <p className="font-display text-lg font-semibold">Link geschickt.</p>
          </div>
          <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">
            Wir haben einen Magic-Link an <span className="text-[var(--foreground)]">{email}</span> gesendet.
            Klick ihn an, und du bist drin. Der Link gilt 60 Minuten.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground-subtle)] mb-2 font-medium">
              E-Mail
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="du@beispiel.de"
              className="w-full px-4 py-3 rounded-lg bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--accent)] focus:outline-none text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)]"
              disabled={status === 'sending'}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending' || !email.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Sende Link…
              </>
            ) : (
              <>
                <Mail size={14} />
                Magic-Link schicken
              </>
            )}
          </button>

          {status === 'error' && errorMsg && (
            <p className="text-sm text-red-400/90 mt-3">
              {errorMsg}
            </p>
          )}
        </form>
      )}

      <p className="text-xs text-[var(--foreground-subtle)] mt-10 leading-relaxed">
        Mit dem Login speichern wir deinen Quest-Fortschritt, deine Quiz-Ergebnisse und
        deine Card-Präferenzen. Keine Werbung, kein Tracking über Drittanbieter.
      </p>
    </div>
  )
}
