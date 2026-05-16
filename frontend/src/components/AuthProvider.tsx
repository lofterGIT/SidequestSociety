'use client'

/**
 * AuthProvider — globaler Client-Context für Supabase-Session.
 *
 * Liefert per `useAuth()`:
 *   - user: aktueller User oder null
 *   - session: aktuelle Session
 *   - supabase: Browser-Client (kann von Hooks für DB-Calls genutzt werden)
 *   - loading: ob initialer getSession noch läuft
 *
 * Hör auf auth-state-changes und triggert React-Rerenders, sodass die
 * Daten-Hooks (useUserProgress, useCardProgress, useUserPreferences) bei
 * Login/Logout automatisch ihren Storage-Modus wechseln.
 */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Session, SupabaseClient, User } from '@supabase/supabase-js'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

interface AuthContextValue {
  user: User | null
  session: Session | null
  supabase: SupabaseClient
  loading: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Browser-Client einmal pro Provider-Lifetime erzeugen
  const supabase = useMemo(() => createSupabaseBrowserClient(), [])

  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setUser(newSession?.user ?? null)
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [supabase])

  return (
    <AuthContext.Provider value={{ user, session, supabase, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth muss innerhalb von <AuthProvider> aufgerufen werden')
  return ctx
}
