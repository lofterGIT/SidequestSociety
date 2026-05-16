/**
 * Browser-seitiger Supabase-Client.
 * Wird in Client-Components und Hooks verwendet.
 *
 * Sicher: nutzt nur den public anon-Key. Row Level Security in der DB
 * schützt die User-Daten — der anon-Key allein gibt niemandem Zugriff
 * auf fremde Rows.
 */
import { createBrowserClient } from '@supabase/ssr'

export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )
}
