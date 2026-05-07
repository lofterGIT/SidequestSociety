'use client'

/**
 * useUserProgress – zentrale Abstraktion für Nutzerfortschritt.
 *
 * Heute: localStorage
 * Später: API-Calls per eingeloggtem Nutzer – nur diese Datei muss angepasst werden.
 */

import { useState, useEffect, useCallback } from 'react'

// ─── Typen ────────────────────────────────────────────────────────────────────

export interface UserProgress {
  /** Ob der Quiz bereits abgeschlossen wurde */
  quizCompleted: boolean
  /** Akkumulierte Tags aus den Quiz-Antworten */
  quizTags: string[]
  /** Fortschritt pro Card: cardSlug → questKey → abgeschlossen */
  questProgress: Record<string, Record<string, boolean>>
  /** Verdiente Badges */
  badges: string[]
}

const INITIAL_PROGRESS: UserProgress = {
  quizCompleted: false,
  quizTags: [],
  questProgress: {},
  badges: [],
}

const STORAGE_KEY = 'sqs-user-progress'

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS)
  const [mounted, setMounted] = useState(false)

  // Lade aus localStorage beim ersten Render
  useEffect(() => {
    setMounted(true)
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setProgress({ ...INITIAL_PROGRESS, ...parsed })
      }
    } catch {
      // ignore corrupt data
    }
  }, [])

  // Persistiere bei jeder Änderung
  const persist = useCallback((updated: UserProgress) => {
    setProgress(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch { /* ignore */ }
  }, [])

  // ─── Actions ──────────────────────────────────────────────────────────────

  /** Quiz-Ergebnis speichern */
  const saveQuizResult = useCallback((tags: string[]) => {
    persist({
      ...progress,
      quizCompleted: true,
      quizTags: tags,
    })
  }, [progress, persist])

  /** Quest abschliessen */
  const completeQuest = useCallback((cardSlug: string, questKey: string) => {
    const updated: UserProgress = {
      ...progress,
      questProgress: {
        ...progress.questProgress,
        [cardSlug]: {
          ...(progress.questProgress[cardSlug] ?? {}),
          [questKey]: true,
        },
      },
    }
    // Badge-Check: Alle Quests einer Card abgeschlossen?
    // (Wird beim Deployment mit echten Badge-Definitionen erweitert)
    persist(updated)
  }, [progress, persist])

  /** Quest zurücksetzen */
  const reopenQuest = useCallback((cardSlug: string, questKey: string) => {
    const cardProgress = { ...(progress.questProgress[cardSlug] ?? {}) }
    // Alle Quests ab diesem Key zurücksetzen (sequenziell)
    const keys = Object.keys(cardProgress)
    const idx = keys.indexOf(questKey)
    if (idx !== -1) keys.slice(idx).forEach(k => delete cardProgress[k])
    else delete cardProgress[questKey]

    persist({
      ...progress,
      questProgress: { ...progress.questProgress, [cardSlug]: cardProgress },
    })
  }, [progress, persist])

  /** Quiz zurücksetzen */
  const resetQuiz = useCallback(() => {
    persist({ ...progress, quizCompleted: false, quizTags: [] })
  }, [progress, persist])

  /** Gesamten Fortschritt löschen */
  const resetAll = useCallback(() => {
    persist(INITIAL_PROGRESS)
  }, [persist])

  return {
    progress,
    mounted,
    saveQuizResult,
    completeQuest,
    reopenQuest,
    resetQuiz,
    resetAll,
  }
}
