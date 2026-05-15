// Reine Funktionen zur Outcome-Group-Auflösung und Variant-Resolution.
// Bewusst frei von Sanity- oder React-Abhängigkeiten — Unit-testbar.

export interface OutcomeGroupHint {
  outcomeGroupKey: string
  weight: number
}

export interface ReflectionOption {
  text: string
  outcomeGroupHints?: OutcomeGroupHint[]
  profileTagsBoost?: string[]
}

export interface ReflectionQuestion {
  question: string
  options: ReflectionOption[]
}

export interface ReferenceExample {
  title: string
  subtitle?: string
  outcomeGroupHints?: OutcomeGroupHint[]
  profileTagsBoost?: string[]
}

export interface OutcomeGroup {
  key: string
  label?: string
  shortDescription?: string
  profileTagsBoost?: string[]
  recommendation?: unknown
}

export interface QuestVariant {
  _key: string
  outcomeGroupKey: string
  titleOverride?: string
  skipInThisVariant?: boolean
  content?: unknown
}

export interface QuestLike {
  _id: string
  title: string
  defaultContent?: unknown
  variants?: QuestVariant[]
}

// ─── Sentinel-Werte ──────────────────────────────────────────────────────────
export const INSPIRE_ME_KEY = '__inspire-me__'

// ─── Score-Funktion ──────────────────────────────────────────────────────────

/**
 * Aggregiert die gewichteten outcomeGroupHints aus Pfad A (Reflexion)
 * und Pfad B (Reference-Examples) zu einem Score pro Outcome Group.
 * Gibt die Group mit dem höchsten Score zurück.
 * Bei Gleichstand: die zuerst definierte Group.
 */
export function scoreOutcomeGroup(args: {
  reflectionAnswers: Record<number, number>  // questionIdx → optionIdx
  selectedReferenceTitles: string[]
  reflectionQuestions: ReflectionQuestion[]
  referenceExamples: ReferenceExample[]
  outcomeGroups: OutcomeGroup[]
}): { key: string; scores: Record<string, number> } | null {
  const { reflectionAnswers, selectedReferenceTitles, reflectionQuestions, referenceExamples, outcomeGroups } = args
  if (!outcomeGroups?.length) return null

  const scores: Record<string, number> = {}
  for (const og of outcomeGroups) scores[og.key] = 0

  // Pfad A: Reflexions-Antworten
  for (const [qIdxStr, optIdx] of Object.entries(reflectionAnswers)) {
    const qIdx = parseInt(qIdxStr, 10)
    const question = reflectionQuestions[qIdx]
    const option = question?.options?.[optIdx]
    if (!option?.outcomeGroupHints) continue
    for (const hint of option.outcomeGroupHints) {
      if (scores[hint.outcomeGroupKey] !== undefined) {
        scores[hint.outcomeGroupKey] += hint.weight
      }
    }
  }

  // Pfad B: Reference-Examples
  for (const ref of referenceExamples ?? []) {
    if (!selectedReferenceTitles.includes(ref.title)) continue
    for (const hint of ref.outcomeGroupHints ?? []) {
      if (scores[hint.outcomeGroupKey] !== undefined) {
        scores[hint.outcomeGroupKey] += hint.weight
      }
    }
  }

  // Sieger ermitteln — bei Gleichstand: die zuerst definierte Group
  let bestKey = outcomeGroups[0].key
  let bestScore = scores[bestKey]
  for (const og of outcomeGroups) {
    if (scores[og.key] > bestScore) {
      bestKey = og.key
      bestScore = scores[og.key]
    }
  }
  return { key: bestKey, scores }
}

// ─── Variant-Resolver ────────────────────────────────────────────────────────

export interface ResolvedQuestContent {
  content: unknown
  titleOverride?: string
  skip: boolean
}

/**
 * Bestimmt, welchen Inhalt eine Quest für die gewählte Outcome Group rendert.
 * - Bei INSPIRE_ME_KEY oder null → defaultContent
 * - Bei matching Variant → variant.content (oder skip-Signal)
 * - Sonst → defaultContent
 */
export function resolveQuestContent(quest: QuestLike, outcomeGroupKey: string | null): ResolvedQuestContent {
  if (!outcomeGroupKey || outcomeGroupKey === INSPIRE_ME_KEY) {
    return { content: quest.defaultContent, skip: false }
  }
  const variant = quest.variants?.find((v) => v.outcomeGroupKey === outcomeGroupKey)
  if (!variant) return { content: quest.defaultContent, skip: false }
  if (variant.skipInThisVariant) return { content: null, skip: true }
  return { content: variant.content ?? quest.defaultContent, titleOverride: variant.titleOverride, skip: false }
}

/**
 * Filtert die Quest-Liste so, dass Quests, die für die gewählte Outcome Group
 * geskippt werden sollen, entfernt sind. Reihenfolge bleibt erhalten.
 */
export function filterQuestsForOutcomeGroup<Q extends QuestLike>(
  quests: Q[],
  outcomeGroupKey: string | null,
): Q[] {
  return quests.filter((q) => !resolveQuestContent(q, outcomeGroupKey).skip)
}

// ─── Plattform-Profil → Card-Outcome-Group ────────────────────────────────────

export interface SuggestionResult {
  /** Vorgeschlagener Outcome-Group-Key, oder null wenn keine klare Empfehlung */
  suggestedKey: string | null
  /** Score-Tabelle aller Outcome Groups, höchster zuerst */
  scores: Array<{ key: string; score: number; matchedTags: string[] }>
}

/**
 * Vergleicht das globale User-Tag-Profil (aus dem Plattform-Onboarding-Quiz)
 * gegen die `profileTagsBoost` der Outcome Groups einer Card. Liefert die
 * passendste Group, sofern die Empfehlung klar genug ist.
 *
 * Heuristik: Vorschlag nur, wenn der Sieger mindestens 2 Tag-Überlappungen hat
 * UND mindestens 1 Tag mehr matcht als der Zweitplatzierte. Bei Gleichstand
 * oder schwacher Datenlage: kein Vorschlag (User durchläuft das volle Quiz).
 */
export function suggestOutcomeGroupFromProfile(
  profileTags: string[],
  outcomeGroups: OutcomeGroup[],
): SuggestionResult {
  if (!profileTags?.length || !outcomeGroups?.length) {
    return { suggestedKey: null, scores: [] }
  }

  const tagSet = new Set(profileTags.map((t) => t.toLowerCase()))
  const scores = outcomeGroups
    .map((og) => {
      const ogTags = og.profileTagsBoost ?? []
      const matchedTags = ogTags.filter((t) => tagSet.has(t.toLowerCase()))
      return { key: og.key, score: matchedTags.length, matchedTags }
    })
    .sort((a, b) => b.score - a.score)

  const top = scores[0]
  const runnerUp = scores[1]
  const suggestedKey =
    top && top.score >= 2 && (!runnerUp || top.score > runnerUp.score)
      ? top.key
      : null

  return { suggestedKey, scores }
}
