'use client'

import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { useAuth } from './AuthProvider'

export function HeaderAuth() {
  const { user, loading } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Click-outside schließt das Menü
  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  if (loading) {
    return <div className="w-7 h-7 rounded-full bg-[var(--surface)] animate-pulse" aria-hidden />
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
      >
        Anmelden
      </Link>
    )
  }

  const initial = (user.email ?? '?').charAt(0).toUpperCase()

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="w-8 h-8 rounded-full bg-[var(--accent-subtle)] border border-[var(--accent)]/30 text-[var(--accent)] font-medium text-sm hover:bg-[var(--accent)]/15 transition-colors flex items-center justify-center"
      >
        {initial}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] shadow-lg overflow-hidden z-50"
        >
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-subtle)] font-medium mb-1">
              Angemeldet als
            </p>
            <p className="text-sm text-[var(--foreground)] truncate">{user.email}</p>
          </div>
          <form action="/auth/signout" method="POST">
            <button
              type="submit"
              className="w-full text-left px-4 py-3 text-sm text-[var(--foreground-muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] transition-colors"
            >
              Abmelden
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
