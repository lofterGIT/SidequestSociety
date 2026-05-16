/**
 * matching.ts — Quiz-Matching mit TF-IDF + Active-Tags-Normalisierung
 *
 * Zwei zentrale Anpassungen gegen Ranking-Verzerrung:
 *
 * 1. TF-IDF-Gewichtung: Tags die in vielen Cards vorkommen (z.B. „Strategie",
 *    „Sozial") gelten weniger als seltene Tags (z.B. „Engine-Building").
 *
 * 2. Active-Tags-Normalisierung: Nur Card-Tags die im Quiz überhaupt vorkommen
 *    werden für die Normalisierung gezählt. Tote Tags (im Sanity gepflegt, aber
 *    im Quiz nicht abrufbar) blähen den Nenner nicht künstlich auf.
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
  score: number
  sharedTags: string[]
  percent: number
}

function computeIdf(cards: CardForMatching[]): Map<string, number> {
  const docFreq = new Map<string, number>()
  for (const card of cards) {
    const uniqueTags = new Set((card.matchTags ?? []).map((t) => t.toLowerCase()))
    for (const tag of uniqueTags) {
      docFreq.set(tag, (docFreq.get(tag) ?? 0) + 1)
    }
  }
  const n = cards.length
  // Tags, die in fast allen Cards vorkommen, sind editorial wertvoll, aber
  // für die Diskrimination nutzlos. Schwellwert: ≥ floor(n/2)+2 — bewusst
  // gelockert gegenüber dem strikteren floor(n/2)+1, damit Tags in der Hälfte
  // der Cards (z.B. „Weltenbau" in 4/6) noch Discriminationskraft behalten.
  const inflationThreshold = Math.floor(n / 2) + 2
  const idf = new Map<string, number>()
  for (const [tag, df] of docFreq) {
    if (df >= inflationThreshold) {
      idf.set(tag, 0) // Allerwelts-Tag, im Matching ignoriert
    } else {
      idf.set(tag, Math.log((n + 1) / df) + 1)
    }
  }
  return idf
}

export interface UserPreferencesInput {
  positiveTags?: Record<string, number>
  negativeTags?: Record<string, number>
  dismissedCards?: Record<string, string>
}

/**
 * Berechnet Matches für alle Cards.
 *
 * @param userTags Tag-Profil aus den Quiz-Antworten
 * @param cards Alle veröffentlichten Cards mit ihren matchTags
 * @param quizActiveTags Optional: Set aller Tags, die im Quiz vorkommen.
 * @param userPrefs Optional: User-Präferenzen, die als Boost/Penalty einfließen.
 *   Dismissed Cards werden komplett ausgeschlossen.
 */
export function matchCards(
  userTags: string[],
  cards: CardForMatching[],
  quizActiveTags?: Set<string>,
  userPrefs?: UserPreferencesInput,
): MatchResult[] {
  if (userTags.length === 0) return []

  // Dismissed Cards komplett ausschließen
  const cardsFiltered = userPrefs?.dismissedCards
    ? cards.filter((c) => !userPrefs.dismissedCards![c.slug.current])
    : cards

  const idf = computeIdf(cardsFiltered)
  const userSet = new Set(userTags.map((t) => t.toLowerCase()))

  const raw = cardsFiltered.map((card) => {
    const cardTags = card.matchTags ?? []
    const sharedTags = cardTags.filter((t) => userSet.has(t.toLowerCase()))

    const normalizationTags = quizActiveTags
      ? cardTags.filter((t) => quizActiveTags.has(t.toLowerCase()))
      : cardTags

    const sharedWeight = sharedTags.reduce(
      (sum, t) => sum + (idf.get(t.toLowerCase()) ?? 1),
      0,
    )
    const normWeight = normalizationTags.reduce(
      (sum, t) => sum + (idf.get(t.toLowerCase()) ?? 1),
      0,
    )

    let score = normWeight > 0 ? sharedWeight / Math.sqrt(normWeight) : 0

    // Preference-Boost: Tags, die der User positiv gemerkt hat
    if (userPrefs?.positiveTags) {
      const positiveBoost = cardTags.reduce(
        (sum, t) => sum + ((userPrefs.positiveTags![t.toLowerCase()] ?? 0) * 0.2),
        0,
      )
      score += positiveBoost
    }
    // Preference-Penalty: Tags, die der User negativ gemerkt hat
    if (userPrefs?.negativeTags) {
      const negativePenalty = cardTags.reduce(
        (sum, t) => sum + ((userPrefs.negativeTags![t.toLowerCase()] ?? 0) * 0.3),
        0,
      )
      score = Math.max(0, score - negativePenalty)
    }

    return { card, score, sharedTags }
  })

  const maxScore = Math.max(...raw.map((r) => r.score), 0.001)

  return raw
    .map((r) => ({
      card: r.card,
      score: r.score,
      sharedTags: r.sharedTags,
      percent: Math.round((r.score / maxScore) * 100),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
}

/**
 * Extrahiert das Set aller Tags, die im Quiz überhaupt vorkommen.
 * Wird beim matchCards-Aufruf als Filter für die Normalisierung verwendet.
 */
export function extractQuizActiveTags(
  fragen: Array<{ antworten: Array<{ tags?: string[] }> }>,
): Set<string> {
  const set = new Set<string>()
  for (const f of fragen) {
    for (const a of f.antworten) {
      for (const t of a.tags ?? []) set.add(t.toLowerCase())
    }
  }
  return set
}

export function explainMatch(sharedTags: string[]): string {
  if (sharedTags.length === 0) return ''
  if (sharedTags.length <= 3) return sharedTags.join(', ')
  return `${sharedTags.slice(0, 3).join(', ')} und ${sharedTags.length - 3} weitere`
}

/**
 * Findet die N Cards mit der größten Tag-Überschneidung zur Referenz-Card.
 * Verwendet IDF-Gewichtung für seltene Tags höher.
 *
 * Aktuelle Card wird ausgeschlossen.
 */
export function getRelatedCards(
  currentCardSlug: string,
  currentCardTags: string[],
  allCards: CardForMatching[],
  limit: number = 2,
  dismissedCards?: Record<string, string>,
): MatchResult[] {
  const others = allCards
    .filter((c) => c.slug.current !== currentCardSlug)
    .filter((c) => !dismissedCards?.[c.slug.current])
  if (others.length === 0) return []

  const idf = computeIdf(allCards)
  const currentSet = new Set(currentCardTags.map((t) => t.toLowerCase()))

  const scored = others.map((card) => {
    const cardTags = card.matchTags ?? []
    const sharedTags = cardTags.filter((t) => currentSet.has(t.toLowerCase()))
    const score = sharedTags.reduce(
      (sum, t) => sum + (idf.get(t.toLowerCase()) ?? 1),
      0,
    )
    return { card, score, sharedTags }
  })

  const maxScore = Math.max(...scored.map((s) => s.score), 0.001)

  return scored
    .map((s) => ({
      card: s.card,
      score: s.score,
      sharedTags: s.sharedTags,
      percent: Math.round((s.score / maxScore) * 100),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
