'use client'

import { useState, useEffect, useCallback } from 'react'

export type DismissReason = 'practicing' | 'not-interested'

export interface UserPreferences {
  /** Tags positiv geboostet — aus erfolgreichen Quest-Abschlüssen, „Kenne ich schon"-Card-Dismissals */
  positiveTags: Record<string, number>
  /** Tags negativ gewichtet — aus „Mag ich nicht"-Card-Dismissals, abgebrochenen Reflexionen */
  negativeTags: Record<string, number>
  /** Cards die nicht mehr empfohlen werden sollen, mit Begründung */
  dismissedCards: Record<string, DismissReason>
}

const STORAGE_KEY = 'sqs-user-preferences-v1'

const initial: UserPreferences = {
  positiveTags: {},
  negativeTags: {},
  dismissedCards: {},
}

/**
 * Globaler Hook für plattformweite User-Präferenzen.
 * Persistenz aktuell via localStorage; wird beim Auth-Switch (TODO 7)
 * auf API-Calls umgestellt — UI-API bleibt gleich.
 */
export function useUserPreferences() {
  const [prefs, setPrefs] = useState<UserPreferences>(initial)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setPrefs({ ...initial, ...JSON.parse(saved) })
    } catch { /* ignore */ }
  }, [])

  const persist = useCallback((next: UserPreferences) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* ignore */ }
  }, [])

  const dismissCard = useCallback(
    (slug: string, reason: DismissReason, cardTags: string[]) => {
      setPrefs((prev) => {
        const dismissedCards = { ...prev.dismissedCards, [slug]: reason }
        const targetTags = reason === 'practicing' ? 'positiveTags' : 'negativeTags'
        const updatedBucket = { ...prev[targetTags] }
        for (const t of cardTags) {
          const key = t.toLowerCase()
          updatedBucket[key] = (updatedBucket[key] ?? 0) + 1
        }
        const next: UserPreferences = {
          ...prev,
          dismissedCards,
          [targetTags]: updatedBucket,
        }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const reactivateCard = useCallback(
    (slug: string) => {
      setPrefs((prev) => {
        const dismissedCards = { ...prev.dismissedCards }
        delete dismissedCards[slug]
        const next = { ...prev, dismissedCards }
        persist(next)
        return next
      })
    },
    [persist],
  )

  /** Erfasst Präferenz-Signale aus Quest-Abschlüssen oder Abbrüchen. */
  const recordTagSignal = useCallback(
    (tags: string[], polarity: 'positive' | 'negative') => {
      setPrefs((prev) => {
        const bucket = polarity === 'positive' ? 'positiveTags' : 'negativeTags'
        const updated = { ...prev[bucket] }
        for (const t of tags) {
          const key = t.toLowerCase()
          updated[key] = (updated[key] ?? 0) + 1
        }
        const next = { ...prev, [bucket]: updated }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const resetAll = useCallback(() => {
    setPrefs(initial)
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
  }, [])

  return {
    prefs,
    mounted,
    dismissCard,
    reactivateCard,
    recordTagSignal,
    resetAll,
  }
}
