/**
 * Magic-Link-Callback.
 * Supabase ruft diese Route auf, nachdem der User auf den Link im Postfach
 * geklickt hat. Wir tauschen den `code`-Parameter gegen eine Session ein
 * und leiten dann auf `next` (oder Home) weiter.
 */
import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createSupabaseServerClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Fallback: Auf Login zurückleiten mit Fehler-Flag
  return NextResponse.redirect(`${origin}/login?error=callback`)
}
