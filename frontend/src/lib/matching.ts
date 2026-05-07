/**
 * matching.ts – Quiz-Matching-Algorithmus
 *
 * Ziel: Überraschende Matches durch mehrdimensionales Tag-Profil.
 * Jede Antwort generiert mehrere Tags. Die Summe ergibt ein Profil
 * das gegen die matchTags jeder Card verglichen wird.
 */

export interface CardForMatching {
  _id: string
  title: string
  slug: { current: string }
  einstieg: string
  matchTags?: string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  bild?: any
  bewertung?: {
    spielerzahl?: string
    zeittyp?: string
    komplexitaetsgrad?: string
    finanzielleHuerdeEuro?: number
  }
}

export interface MatchResult {
  card: CardForMatching
  /** Anteil der Card-Tags die im Nutzerprofil enthalten sind (0–1) */
  score: number
  /** Die tatsächlich übereinstimmenden Tags */
  sharedTags: string[]
  /** Prozentanzeige (0–100) */
  percent: number
}

/**
 * Berechnet den Match-Score für alle Cards gegen das Nutzerprofil.
 *
 * Score = |Nutzer-Tags ∩ Card-Tags| / |Card-Tags|
 * → Welcher Anteil der Card-Tags spricht der Nutzer an?
 * Normalisierung nach Card-Tags verhindert Verzerrung durch Tag-Menge.
 */
export function matchCards(
  userTags: string[],
  cards: CardForMatching[]
): MatchResult[] {
  if (userTags.length === 0) return []

  const userSet = new Set(userTags.map(t => t.toLowerCase()))

  return cards
    .map(card => {
      const cardTags = card.matchTags ?? []
      const sharedTags = cardTags.filter(t => userSet.has(t.toLowerCase()))
      const score = cardTags.length > 0 ? sharedTags.length / cardTags.length : 0

      return {
        card,
        score,
        sharedTags,
        percent: Math.round(score * 100),
      }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
}

/**
 * Erklärt warum eine Card zum Profil passt.
 * Gruppiert die übereinstimmenden Tags nach Kategorie.
 */
export function explainMatch(sharedTags: string[]): string {
  if (sharedTags.length === 0) return ''
  if (sharedTags.length <= 3) return sharedTags.join(', ')
  return `${sharedTags.slice(0, 3).join(', ')} und ${sharedTags.length - 3} weitere`
}
