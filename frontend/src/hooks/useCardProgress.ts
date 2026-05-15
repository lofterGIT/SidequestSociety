'use client'

import { useState, useEffect, useCallback } from 'react'

export interface CardProgress {
  /** Resolved outcome group key, INSPIRE_ME_KEY, oder null wenn Q01 noch nicht erledigt */
  outcomeGroupKey: string | null
  /** Wie der Pfad ermittelt wurde — für UI-Anzeige */
  q1Method: 'reflection' | 'references' | 'inspire-me' | null
  /** Quest-IDs in der Reihenfolge ihres Abschlusses */
  completedQuestIds: string[]
  /** Timestamp des Q01-Abschlusses, für mögliche spätere Analytics */
  q1CompletedAt?: number
}

const initial: CardProgress = {
  outcomeGroupKey: null,
  q1Method: null,
  completedQuestIds: [],
}

function storageKey(slug: string) {
  return `sqs-card-v2-${slug}`
}

/**
 * Verwaltet pro Card den Fortschritt im v2-Quest-System.
 * Persistenz aktuell via localStorage; ist über diesen Hook so abstrahiert,
 * dass ein späterer Wechsel auf Account-basierten Storage ohne UI-Refactor geht.
 */
export function useCardProgress(slug: string) {
  const [progress, setProgress] = useState<CardProgress>(initial)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem(storageKey(slug))
      if (saved) setProgress({ ...initial, ...JSON.parse(saved) })
    } catch {
      /* ignore corrupt or unavailable storage */
    }
  }, [slug])

  const persist = useCallback((next: CardProgress) => {
    try {
      localStorage.setItem(storageKey(slug), JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }, [slug])

  const setOutcomeGroup = useCallback(
    (outcomeGroupKey: string, method: CardProgress['q1Method']) => {
      setProgress((prev) => {
        const next: CardProgress = {
          ...prev,
          outcomeGroupKey,
          q1Method: method,
          q1CompletedAt: Date.now(),
        }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const completeQuest = useCallback(
    (questId: string) => {
      setProgress((prev) => {
        if (prev.completedQuestIds.includes(questId)) return prev
        const next: CardProgress = {
          ...prev,
          completedQuestIds: [...prev.completedQuestIds, questId],
        }
        persist(next)
        return next
      })
    },
    [persist],
  )

  /** Setzt diese Quest und alle nachfolgenden zurück (cascading reset). */
  const resetFromQuest = useCallback(
    (questId: string, orderedIds: string[]) => {
      setProgress((prev) => {
        const idx = orderedIds.indexOf(questId)
        if (idx < 0) return prev
        const keepCutoff = new Set(orderedIds.slice(0, idx))
        const filtered = prev.completedQuestIds.filter((id) => keepCutoff.has(id))
        const next: CardProgress = { ...prev, completedQuestIds: filtered }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const resetAll = useCallback(() => {
    setProgress(initial)
    try {
      localStorage.removeItem(storageKey(slug))
    } catch {
      /* ignore */
    }
  }, [slug])

  return {
    progress,
    mounted,
    setOutcomeGroup,
    completeQuest,
    resetFromQuest,
    resetAll,
  }
}
