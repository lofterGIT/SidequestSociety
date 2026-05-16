/**
 * Next.js 16 Proxy (vormals Middleware).
 * Refresht die Supabase-Session-Cookies bei jedem Request — sonst
 * laufen User nach kurzer Zeit aus ihrer Session.
 */
import type { NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/proxy'

export async function proxy(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Auf alle Pfade matchen außer:
     * - _next/static (statische Assets)
     * - _next/image (Next-Image-Optimizer)
     * - favicon.ico, sitemap.xml, robots.txt
     * - Bilddateien
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
