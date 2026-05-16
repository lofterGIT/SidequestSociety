/**
 * Server-seitiger Supabase-Client für Server Components, Route Handlers
 * und Server Actions. Liest das Auth-Cookie via Next.js `cookies()` (async
 * seit Next 15+).
 *
 * Wichtig: nicht in Client-Components verwenden — dort gehört
 * `createSupabaseBrowserClient` aus ./client.ts hin.
 */
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createSupabaseServerClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          } catch {
            // setAll wird auch aus Server Components heraus aufgerufen.
            // Dort sind Cookie-Writes nicht erlaubt — der Proxy refresht
            // die Session ohnehin, deshalb hier still ignorieren.
          }
        },
      },
    },
  )
}
