'use client'

import { useMemo, useState } from 'react'
import {
  BookOpen, Eye, GitBranch, Hand, Compass, Users,
  MessageCircle, Lightbulb, Sparkle, Check, Lock,
  ArrowRight, ArrowLeft, Play, ShoppingBag, Library,
  Building, ExternalLink, RotateCcw, Trophy,
} from 'lucide-react'
import { RichText } from './PortableTextRenderer'
import { useCardProgress } from '@/hooks/useCardProgress'
import { useUserProgress } from '@/hooks/useUserProgress'
import { useUserPreferences } from '@/hooks/useUserPreferences'
import { getRelatedCards, type CardForMatching } from '@/lib/matching'
import {
  scoreOutcomeGroup, resolveQuestContent, filterQuestsForOutcomeGroup,
  suggestOutcomeGroupFromProfile, INSPIRE_ME_KEY,
  type OutcomeGroup, type ReflectionQuestion, type ReferenceExample, type QuestLike,
} from '@/lib/questResolver'

// ─── Typen ────────────────────────────────────────────────────────────────────

interface AccessLink {
  _key: string
  label: string
  linkType: 'purchase' | 'stream' | 'library' | 'venue' | 'external-info'
  url?: string
  price?: string
}

interface RecommendationAlternative {
  _key: string
  category: string
  specificItem: string
  whyAlternative?: unknown
  accessLinks?: AccessLink[]
}

interface Recommendation {
  category: string
  specificItem: string
  reasoning?: unknown
  pedagogicalNote?: unknown
  priceEstimate?: string
  accessLinks?: AccessLink[]
  alternatives?: RecommendationAlternative[]
}

interface QuestContent {
  body?: unknown
  videos?: Array<{ _key?: string; titel?: string; youtubeUrl?: string; beschreibung?: string }>
  recommendation?: Recommendation
  reflectionPrompts?: Array<{ _key?: string; prompt: string; framing?: string }>
  acquireOptions?: AccessLink[]
  socialHelpers?: Array<{
    _key: string
    helperType: string
    title: string
    content?: unknown
    externalLink?: string
  }>
  creationGuide?: unknown
  tipps?: string[]
  multiStageCheckpoints?: Array<{ _key: string; label: string; note?: string }>
  completionHint?: string
  reflectionAbort?: {
    label?: string
    jumpToQuestOrder?: number
    preferenceSavePrompt?: boolean
  }
}

interface Quest extends QuestLike {
  _id: string
  title: string
  phaseKey: 'verstehen' | 'einstieg' | 'spielen' | 'vertiefen' | 'custom'
  customPhaseLabel?: string
  order: number
  questType: string
  estimatedDuration?: { min?: number; max?: number; unit?: string }
  progressType?: 'single-action' | 'multi-stage'
  socialThreshold?: 'none' | 'low' | 'medium' | 'high'
  defaultContent?: QuestContent
  variants?: Array<{
    _key: string
    outcomeGroupKey: string
    titleOverride?: string
    skipInThisVariant?: boolean
    content?: QuestContent
  }>
}

interface RelatedCard {
  card: {
    _id: string
    title: string
    slug: { current: string }
    einstieg: string
  }
  sharedTags: string[]
}

interface QuestSystemV2Props {
  cardSlug: string
  cardTitle: string
  firstQuestType?: 'subcategory-quiz' | 'first-choice' | 'direct-content'
  outcomeGroups?: OutcomeGroup[]
  reflectionQuestions?: ReflectionQuestion[]
  referenceExamples?: ReferenceExample[]
  inspireMeRecommendation?: Recommendation
  closingBridge?: unknown
  quests: Quest[]
  /** Tags der aktuellen Card — für Cross-Card-Empfehlungen */
  currentCardTags?: string[]
  /** Alle Cards der Plattform — für Related-Cards-Berechnung */
  allCards?: CardForMatching[]
}

// ─── Konstanten ───────────────────────────────────────────────────────────────

const PHASE_ORDER: Quest['phaseKey'][] = ['verstehen', 'einstieg', 'spielen', 'vertiefen', 'custom']

const PHASE_META: Record<string, { label: string; description: string }> = {
  verstehen: { label: 'Verstehen', description: 'Was ist das eigentlich, und wie fühlt es sich an?' },
  einstieg: { label: 'Einstieg', description: 'Konkrete Entscheidungen — Material, Zugang, soziale Organisation.' },
  spielen: { label: 'Spielen und Erleben', description: 'Erste echte Erfahrung, Reflexion, zweite Erfahrung.' },
  vertiefen: { label: 'Vertiefen', description: 'Community, zweites Projekt, Brücke zur Identität.' },
  custom: { label: 'Weiter', description: '' },
}

const QUEST_TYPE_LABELS: Record<string, { label: string; icon: React.ElementType }> = {
  read: { label: 'Editorial', icon: BookOpen },
  watch: { label: 'Video', icon: Play },
  decide: { label: 'Entscheidung', icon: GitBranch },
  'action-consume': { label: 'Aktion', icon: Hand },
  'action-create': { label: 'Erschaffen', icon: Hand },
  acquire: { label: 'Beschaffung', icon: ShoppingBag },
  'social-organize': { label: 'Organisation', icon: Users },
  reflect: { label: 'Reflexion', icon: Eye },
  bridge: { label: 'Brücke', icon: Compass },
}

const ACCESS_LINK_ICON: Record<string, React.ElementType> = {
  purchase: ShoppingBag,
  stream: Play,
  library: Library,
  venue: Building,
  'external-info': ExternalLink,
}

// ─── Helfer ───────────────────────────────────────────────────────────────────

function formatDuration(d?: Quest['estimatedDuration']): string | null {
  if (!d) return null
  if (d.unit === 'variable') return 'variabel'
  const unit = d.unit === 'hours' ? 'h' : 'Min'
  if (d.min != null && d.max != null && d.min !== d.max) return `${d.min}–${d.max} ${unit}`
  if (d.min != null) return `${d.min} ${unit}`
  if (d.max != null) return `${d.max} ${unit}`
  return null
}

const num = (n: number) => String(n).padStart(2, '0')

// ─── Content-Bausteine ────────────────────────────────────────────────────────

function AccessLinkButton({ link }: { link: AccessLink }) {
  const Icon = ACCESS_LINK_ICON[link.linkType] ?? ExternalLink
  if (!link.url) return null
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--accent)] text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
    >
      <Icon size={12} strokeWidth={1.5} />
      {link.label}
      {link.price && <span className="text-[var(--foreground-subtle)] numeral">· {link.price}</span>}
    </a>
  )
}

function RecommendationBlock({ rec }: { rec: Recommendation }) {
  return (
    <div className="mt-2 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-subtle)] p-7 space-y-4">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-2 font-medium">Empfehlung</p>
        <h4 className="font-display text-2xl font-semibold tracking-tight leading-tight">{rec.category}</h4>
        <p className="text-[var(--foreground-muted)] mt-1 leading-snug">
          {rec.specificItem}
          {rec.priceEstimate && <span className="text-[var(--foreground-subtle)] numeral"> · {rec.priceEstimate}</span>}
        </p>
      </div>
      {!!rec.reasoning && <RichText value={rec.reasoning} />}
      {!!rec.pedagogicalNote && (
        <div className="border-l-2 border-[var(--accent)]/40 pl-4 text-[var(--foreground-muted)]">
          <RichText value={rec.pedagogicalNote} />
        </div>
      )}
      {!!rec.accessLinks?.length && (
        <div className="flex flex-wrap gap-2 pt-2">
          {rec.accessLinks.map((l) => <AccessLinkButton key={l._key} link={l} />)}
        </div>
      )}
      {!!rec.alternatives?.length && (
        <div className="pt-4 mt-2 border-t border-[var(--border-subtle)] space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] font-medium">Alternativen</p>
          {rec.alternatives.map((alt) => (
            <div key={alt._key}>
              <p className="font-medium text-[var(--foreground)]">
                {alt.category}
                <span className="text-[var(--foreground-muted)] font-normal"> — {alt.specificItem}</span>
              </p>
              {!!alt.whyAlternative && (
                <div className="text-sm text-[var(--foreground-muted)] mt-1">
                  <RichText value={alt.whyAlternative} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Block({ icon: Icon, label, children }: { icon: React.ElementType; label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--foreground-subtle)] font-medium mb-3">
        <Icon size={12} strokeWidth={1.5} />
        {label}
      </p>
      {children}
    </div>
  )
}

function QuestContentBody({ content }: { content: QuestContent | null | undefined }) {
  if (!content) return null
  return (
    <div className="space-y-6">
      {!!content.body && <RichText value={content.body} />}

      {!!content.videos?.length && (
        <div className="space-y-2">
          {content.videos.map((v, i) => (
            <a key={v._key ?? i} href={v.youtubeUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4 hover:border-[var(--accent)]/40 transition-colors">
              <Play size={16} strokeWidth={1.5} className="text-[var(--accent)] shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{v.titel}</p>
                {v.beschreibung && <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{v.beschreibung}</p>}
              </div>
            </a>
          ))}
        </div>
      )}

      {!!content.recommendation && <RecommendationBlock rec={content.recommendation} />}

      {!!content.tipps?.length && (
        <Block icon={Lightbulb} label="Tipps">
          <ul className="space-y-2">
            {content.tipps.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[var(--foreground)]/80">
                <span className="numeral text-xs text-[var(--accent)] mt-1 shrink-0">{num(i + 1)}</span>
                <span className="leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {!!content.multiStageCheckpoints?.length && (
        <Block icon={GitBranch} label="Checkpoints">
          <ul className="space-y-2">
            {content.multiStageCheckpoints.map((cp) => (
              <li key={cp._key} className="flex items-start gap-3 text-sm">
                <span className="mt-1 inline-block w-3 h-3 rounded-full border border-[var(--border)] shrink-0" />
                <div>
                  <p className="text-[var(--foreground)]">{cp.label}</p>
                  {cp.note && <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{cp.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {!!content.acquireOptions?.length && (() => {
        const types = new Set(content.acquireOptions!.map((o) => o.linkType))
        const onlyVenues = types.size === 1 && types.has('venue')
        const onlyStream = types.size === 1 && types.has('stream')
        const label = onlyVenues ? 'Brettspielcafés in der Nähe'
          : onlyStream ? 'Digital spielen'
          : 'Beschaffungsoptionen'
        const Icon = onlyVenues ? Building : onlyStream ? Play : ShoppingBag
        return (
          <Block icon={Icon} label={label}>
            <div className="flex flex-wrap gap-2">
              {content.acquireOptions!.map((l) => <AccessLinkButton key={l._key} link={l} />)}
            </div>
          </Block>
        )
      })()}

      {!!content.socialHelpers?.length && (
        <div className="space-y-4">
          {content.socialHelpers.map((h) => (
            <div key={h._key} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5">
              <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--foreground-subtle)] font-medium mb-3">
                <MessageCircle size={12} strokeWidth={1.5} />
                {h.title}
              </p>
              {!!h.content && <div className="text-sm"><RichText value={h.content} /></div>}
              {h.externalLink && (
                <a href={h.externalLink} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs mt-3 text-[var(--accent)] hover:text-[var(--accent-hover)]">
                  Öffnen <ArrowRight size={12} />
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {!!content.creationGuide && (
        <Block icon={Hand} label="Schritt-für-Schritt">
          <RichText value={content.creationGuide} />
        </Block>
      )}

      {!!content.reflectionPrompts?.length && (
        <Block icon={Eye} label="Drei Fragen">
          <div className="space-y-5">
            {content.reflectionPrompts.map((p, i) => (
              <div key={p._key ?? i}>
                <p className="font-medium text-[var(--foreground)] mb-1">
                  <span className="numeral text-xs text-[var(--accent)] mr-2">{num(i + 1)}</span>
                  {p.prompt}
                </p>
                {p.framing && (
                  <p className="text-sm text-[var(--foreground-muted)] italic leading-relaxed pl-7">{p.framing}</p>
                )}
              </div>
            ))}
          </div>
        </Block>
      )}

      {content.completionHint && (
        <p className="text-sm text-[var(--foreground-subtle)] italic border-l-2 border-[var(--border-subtle)] pl-4">
          {content.completionHint}
        </p>
      )}
    </div>
  )
}

// ─── Q01 Quiz ─────────────────────────────────────────────────────────────────

interface Q01Props {
  firstQuestType: 'subcategory-quiz' | 'first-choice'
  outcomeGroups: OutcomeGroup[]
  reflectionQuestions: ReflectionQuestion[]
  referenceExamples: ReferenceExample[]
  inspireMeRecommendation?: Recommendation
  /** Plattform-Tag-Profil aus dem Onboarding-Quiz (optional) */
  profileTags?: string[]
  onResolved: (key: string, method: 'reflection' | 'references' | 'inspire-me') => void
}

type Q01Step = 'pre-suggestion' | 'reflection' | 'references' | 'result-reflection' | 'result-inspire'

function Q01Quiz({
  firstQuestType, outcomeGroups, reflectionQuestions, referenceExamples, inspireMeRecommendation,
  profileTags, onResolved,
}: Q01Props) {
  // Plattform-Profil-Vorschlag berechnen (einmalig)
  const suggestion = useMemo(
    () => suggestOutcomeGroupFromProfile(profileTags ?? [], outcomeGroups),
    [profileTags, outcomeGroups],
  )
  const hasSuggestion = suggestion.suggestedKey !== null
  const suggestedGroup = hasSuggestion
    ? outcomeGroups.find((og) => og.key === suggestion.suggestedKey)
    : null
  const matchedTags = hasSuggestion
    ? suggestion.scores.find((s) => s.key === suggestion.suggestedKey)?.matchedTags ?? []
    : []

  const [step, setStep] = useState<Q01Step>(hasSuggestion ? 'pre-suggestion' : 'reflection')
  const [qIdx, setQIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [selectedRefs, setSelectedRefs] = useState<string[]>([])
  const [resolvedKey, setResolvedKey] = useState<string | null>(null)

  const totalReflection = reflectionQuestions.length
  const hasReferences = (referenceExamples?.length ?? 0) > 0

  function handleAnswerReflection(optIdx: number) {
    const nextAnswers = { ...answers, [qIdx]: optIdx }
    setAnswers(nextAnswers)
    if (qIdx + 1 < totalReflection) {
      setQIdx(qIdx + 1)
    } else if (hasReferences) {
      setStep('references')
    } else {
      // Direkt zum Resultat
      finalize(nextAnswers, [])
    }
  }

  function finalize(finalAnswers: Record<number, number>, finalRefs: string[]) {
    const res = scoreOutcomeGroup({
      reflectionAnswers: finalAnswers,
      selectedReferenceTitles: finalRefs,
      reflectionQuestions, referenceExamples: referenceExamples ?? [], outcomeGroups,
    })
    if (res) {
      setResolvedKey(res.key)
      setStep('result-reflection')
    }
  }

  function chooseInspireMe() {
    setStep('result-inspire')
  }

  function confirmInspireMe() {
    onResolved(INSPIRE_ME_KEY, 'inspire-me')
  }

  function confirmReflection() {
    if (resolvedKey) {
      const method = selectedRefs.length > 0 ? 'references' : 'reflection'
      onResolved(resolvedKey, method)
    }
  }

  // ── Pre-Suggestion ────────────────────────────────────────────────────────
  if (step === 'pre-suggestion' && suggestedGroup) {
    return (
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-3 font-medium">
          Aus deinem Profil
        </p>
        <h3 className="font-display text-4xl font-semibold tracking-tight mb-3 leading-tight">
          {suggestedGroup.label ?? suggestedGroup.key}
        </h3>
        {suggestedGroup.shortDescription && (
          <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-6">
            {suggestedGroup.shortDescription}
          </p>
        )}
        {matchedTags.length > 0 && (
          <p className="text-sm text-[var(--foreground-subtle)] mb-8">
            Wir leiten das aus deinen Onboarding-Antworten ab — Resonanz durch:{' '}
            <span className="text-[var(--foreground-muted)]">{matchedTags.join(', ')}</span>
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => onResolved(suggestedGroup.key, 'reflection')}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Diesen Pfad nehmen
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => setStep('reflection')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] hover:border-[var(--foreground-muted)] text-sm"
          >
            Lieber selbst entscheiden
          </button>
        </div>
      </div>
    )
  }

  // ── Result: Inspire-Me ────────────────────────────────────────────────────
  if (step === 'result-inspire' && inspireMeRecommendation) {
    return (
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-3 font-medium">
          Wir haben für dich entschieden
        </p>
        <h3 className="font-display text-3xl font-semibold tracking-tight mb-8 leading-tight">
          Dein Einstieg
        </h3>
        <RecommendationBlock rec={inspireMeRecommendation} />
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            onClick={confirmInspireMe}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Side Quest beginnen
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => setStep('reflection')}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] hover:border-[var(--foreground-muted)] text-sm"
          >
            <ArrowLeft size={14} /> Doch lieber selbst entscheiden
          </button>
        </div>
      </div>
    )
  }

  // ── Result: nach Reflexion + ggf. Referenzen ─────────────────────────────
  if (step === 'result-reflection' && resolvedKey) {
    const og = outcomeGroups.find((o) => o.key === resolvedKey)
    return (
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-3 font-medium">
          {firstQuestType === 'first-choice' ? 'Deine Wahl' : 'Deine Spielart'}
        </p>
        <h3 className="font-display text-4xl font-semibold tracking-tight mb-3 leading-tight">
          {og?.label ?? resolvedKey}
        </h3>
        {og?.shortDescription && (
          <p className="text-[var(--foreground-muted)] text-lg leading-relaxed mb-10">{og.shortDescription}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={confirmReflection}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Side Quest beginnen
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => { setStep('reflection'); setQIdx(0); setAnswers({}); setSelectedRefs([]); setResolvedKey(null) }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] hover:border-[var(--foreground-muted)] text-sm"
          >
            <RotateCcw size={14} /> Nochmal
          </button>
        </div>
      </div>
    )
  }

  // ── Pfad B: Reference Examples ────────────────────────────────────────────
  if (step === 'references') {
    return (
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-3 font-medium">
          Optional · Pfad B
        </p>
        <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-3 leading-tight">
          Sagt dir hiervon etwas zu?
        </h3>
        <p className="text-[var(--foreground-muted)] mb-8 leading-relaxed">
          Wähle alle Beispiele, die du kennst — unabhängig davon, wie gut. Das schärft die Empfehlung.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10">
          {referenceExamples.map((ref) => {
            const isSelected = selectedRefs.includes(ref.title)
            return (
              <button
                key={ref.title}
                onClick={() =>
                  setSelectedRefs((prev) =>
                    isSelected ? prev.filter((t) => t !== ref.title) : [...prev, ref.title],
                  )
                }
                className={`text-left rounded-lg border px-4 py-3 transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-subtle)]'
                    : 'border-[var(--border)] hover:border-[var(--foreground-muted)] bg-[var(--surface)]'
                }`}
              >
                <p className="font-medium text-sm">{ref.title}</p>
                {ref.subtitle && (
                  <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{ref.subtitle}</p>
                )}
              </button>
            )
          })}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => finalize(answers, selectedRefs)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
          >
            Weiter
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => finalize(answers, [])}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] hover:border-[var(--foreground-muted)] text-sm"
          >
            Noch nichts davon — zeig mir den Einstieg
          </button>
        </div>
      </div>
    )
  }

  // ── Pfad A: Reflexion ─────────────────────────────────────────────────────
  const currentQuestion = reflectionQuestions[qIdx]
  return (
    <div className="max-w-2xl mx-auto">
      {/* Fortschritt */}
      <div className="flex items-center gap-4 mb-12">
        <div className="flex-1 h-px bg-[var(--border)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-500"
            style={{ width: `${((qIdx) / totalReflection) * 100}%` }}
          />
        </div>
        <span className="numeral text-xs text-[var(--foreground-subtle)] shrink-0">
          {num(qIdx + 1)} / {num(totalReflection)}
        </span>
      </div>

      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
        {firstQuestType === 'first-choice' ? 'Find deinen Einstieg' : 'Welche Spielart passt zu dir?'}
      </p>
      <h3 className="font-display text-3xl sm:text-4xl font-semibold mb-10 leading-tight tracking-tight">
        {currentQuestion?.question}
      </h3>

      <div className="space-y-3 mb-10">
        {currentQuestion?.options.map((opt, optIdx) => (
          <button
            key={optIdx}
            onClick={() => handleAnswerReflection(optIdx)}
            className="group w-full text-left p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]/50 hover:bg-[var(--surface-elevated)] transition-all"
          >
            <div className="flex items-start gap-4">
              <span className="numeral text-xs text-[var(--foreground-subtle)] group-hover:text-[var(--accent)] mt-1 shrink-0 transition-colors">
                {String.fromCharCode(65 + optIdx)}
              </span>
              <p className="text-[var(--foreground)] leading-relaxed group-hover:text-[var(--accent)] transition-colors">
                {opt.text}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-[var(--border-subtle)]">
        {qIdx > 0 ? (
          <button
            onClick={() => setQIdx(qIdx - 1)}
            className="inline-flex items-center gap-2 text-sm text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)]"
          >
            <ArrowLeft size={14} /> Vorherige Frage
          </button>
        ) : <span />}
        {inspireMeRecommendation && (
          <button
            onClick={chooseInspireMe}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--foreground-subtle)] hover:text-[var(--accent)]"
          >
            <Sparkle size={12} strokeWidth={1.5} /> Inspiriere mich
          </button>
        )}
      </div>
    </div>
  )
}

// ─── Sequential Quest Stream ──────────────────────────────────────────────────

interface StreamProps {
  cardTitle: string
  cardSlug: string
  quests: Quest[]
  outcomeGroupKey: string | null
  closingBridge?: unknown
  relatedCards?: RelatedCard[]
  completedQuestIds: string[]
  onCompleteQuest: (id: string) => void
  onResetFromQuest: (id: string, orderedIds: string[]) => void
  onResetAll: () => void
  onReflectionAbort?: (jumpToOrder: number, savePreference: boolean) => void
}

function QuestStream({
  cardTitle, quests, outcomeGroupKey, closingBridge, relatedCards,
  completedQuestIds, onCompleteQuest, onResetFromQuest, onResetAll, onReflectionAbort,
}: StreamProps) {
  const [expandedDone, setExpandedDone] = useState<Set<string>>(new Set())

  // Quests die für diese Outcome Group relevant sind (Skip-Variants filtern)
  const visibleQuests = useMemo(
    () => filterQuestsForOutcomeGroup(quests, outcomeGroupKey),
    [quests, outcomeGroupKey],
  )
  const orderedIds = visibleQuests.map((q) => q._id)

  // Erste nicht-erledigte Quest = aktuelle Quest
  const currentIdx = visibleQuests.findIndex((q) => !completedQuestIds.includes(q._id))
  const allDone = currentIdx === -1
  const completedCount = completedQuestIds.filter((id) => orderedIds.includes(id)).length

  // Phasen-Gruppierung — Phase nur zeigen, wenn mindestens eine ihrer Quests sichtbar/erreicht ist
  const byPhase = useMemo(() => {
    const map = new Map<Quest['phaseKey'], Quest[]>()
    for (const q of visibleQuests) {
      const list = map.get(q.phaseKey) ?? []
      list.push(q)
      map.set(q.phaseKey, list)
    }
    for (const list of map.values()) list.sort((a, b) => a.order - b.order)
    return map
  }, [visibleQuests])

  const toggleDone = (id: string) => {
    setExpandedDone((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Fortschritts-Header */}
      <header className="mb-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
          Side Quest System
        </p>
        <h2 className="font-display text-4xl font-semibold tracking-tight leading-tight mb-4">
          {allDone ? 'Du hast es geschafft.' : 'In kleinen Schritten ins Hobby'}
        </h2>
        <p className="text-[var(--foreground-muted)] leading-relaxed max-w-xl mb-8">
          {allDone
            ? `Alle Quests für ${cardTitle} sind abgeschlossen. Zeit für das echte Abenteuer.`
            : `Vier Phasen, mehrere Mikro-Quests. Jeder Schritt führt dich näher an ${cardTitle} heran.`}
        </p>

        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-[var(--border)] overflow-hidden">
            <div className="h-full bg-[var(--accent)] transition-all duration-700"
              style={{ width: `${visibleQuests.length > 0 ? (completedCount / visibleQuests.length) * 100 : 0}%` }} />
          </div>
          <span className="numeral text-xs text-[var(--foreground-subtle)] shrink-0">
            {num(completedCount)} / {num(visibleQuests.length)}
          </span>
        </div>
      </header>

      {/* Phasen */}
      <div className="space-y-16">
        {PHASE_ORDER.map((phaseKey) => {
          const phaseQuests = byPhase.get(phaseKey)
          if (!phaseQuests?.length) return null

          // Zeige Phase nur, wenn mindestens eine Quest mindestens current ist
          const minPhaseIdx = visibleQuests.findIndex((q) => q.phaseKey === phaseKey)
          const phaseUnlocked = minPhaseIdx <= currentIdx || allDone

          if (!phaseUnlocked) return null
          const meta = PHASE_META[phaseKey]

          return (
            <section key={phaseKey}>
              <header className="mb-6 pb-3 border-b border-[var(--border-subtle)]">
                <h3 className="font-display text-xl font-semibold tracking-tight">{meta?.label ?? phaseKey}</h3>
                {meta?.description && (
                  <p className="text-sm text-[var(--foreground-muted)] mt-1">{meta.description}</p>
                )}
              </header>

              <div className="space-y-4">
                {phaseQuests.map((q) => {
                  const idxInVisible = visibleQuests.findIndex((v) => v._id === q._id)
                  const isDone = completedQuestIds.includes(q._id)
                  const isCurrent = !isDone && idxInVisible === currentIdx
                  const isLocked = !isDone && !isCurrent
                  const isExpanded = expandedDone.has(q._id)

                  const resolved = resolveQuestContent(q, outcomeGroupKey)
                  const displayTitle = resolved.titleOverride ?? q.title
                  const typeMeta = QUEST_TYPE_LABELS[q.questType] ?? { label: q.questType, icon: BookOpen }
                  const TypeIcon = typeMeta.icon
                  const duration = formatDuration(q.estimatedDuration)

                  // ── Completed ────────────────────────────────────────
                  if (isDone) {
                    return (
                      <article key={q._id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/30 overflow-hidden">
                        <button
                          onClick={() => toggleDone(q._id)}
                          className="w-full flex items-center gap-4 sm:gap-5 px-5 sm:px-6 py-4 hover:bg-[var(--surface)]/60 transition-colors text-left"
                        >
                          <div className="shrink-0 w-7 h-7 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center">
                            <Check size={14} strokeWidth={2} className="text-[var(--accent)]" />
                          </div>
                          <div className="flex-1 min-w-0 flex items-baseline gap-3">
                            <span className="numeral text-xs text-[var(--foreground-subtle)]">{num(q.order)}</span>
                            <p className="text-sm text-[var(--foreground-muted)] truncate">{displayTitle}</p>
                          </div>
                          <span className="text-xs text-[var(--foreground-subtle)] shrink-0">
                            {isExpanded ? 'Einklappen' : 'Nochmal lesen'}
                          </span>
                        </button>
                        {isExpanded && (
                          <div className="px-5 sm:px-8 py-6 border-t border-[var(--border-subtle)]">
                            <QuestContentBody content={resolved.content as QuestContent} />
                            <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                              <button
                                onClick={() => onResetFromQuest(q._id, orderedIds)}
                                className="inline-flex items-center gap-1.5 text-xs text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)]"
                              >
                                <RotateCcw size={11} />
                                Von hier neu starten
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    )
                  }

                  // ── Current ───────────────────────────────────────────
                  if (isCurrent) {
                    return (
                      <article key={q._id} className="rounded-xl border border-[var(--accent)]/30 bg-[var(--surface)] overflow-hidden">
                        <header className="px-5 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-[var(--border-subtle)]">
                          <div className="flex items-baseline gap-3 sm:gap-4 mb-3 flex-wrap">
                            <span className="numeral text-2xl text-[var(--accent)]">{num(q.order)}</span>
                            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] font-medium flex-wrap">
                              <TypeIcon size={11} strokeWidth={1.5} />
                              <span>{typeMeta.label}</span>
                              {duration && <span>· {duration}</span>}
                              <span>· aktive Quest</span>
                            </div>
                          </div>
                          <h4 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                            {displayTitle}
                          </h4>
                        </header>
                        <div className="px-5 sm:px-8 py-6 sm:py-7 space-y-7 sm:space-y-8">
                          <QuestContentBody content={resolved.content as QuestContent} />
                          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row gap-3">
                            <button
                              onClick={() => onCompleteQuest(q._id)}
                              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-[var(--background)] font-medium text-sm hover:bg-[var(--accent-hover)] transition-colors"
                            >
                              <Check size={14} strokeWidth={2} />
                              Quest abschließen
                            </button>
                            {(resolved.content as QuestContent)?.reflectionAbort?.label
                              && (resolved.content as QuestContent)?.reflectionAbort?.jumpToQuestOrder != null
                              && onReflectionAbort && (
                                <button
                                  onClick={() =>
                                    onReflectionAbort(
                                      (resolved.content as QuestContent).reflectionAbort!.jumpToQuestOrder!,
                                      !!(resolved.content as QuestContent).reflectionAbort!.preferenceSavePrompt,
                                    )
                                  }
                                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[var(--border)] hover:border-[var(--foreground-muted)] text-sm text-[var(--foreground-muted)]"
                                >
                                  {(resolved.content as QuestContent).reflectionAbort!.label}
                                </button>
                              )}
                          </div>
                        </div>
                      </article>
                    )
                  }

                  // ── Locked ────────────────────────────────────────────
                  return (
                    <article key={q._id} className="rounded-xl border border-[var(--border-subtle)] opacity-40">
                      <div className="flex items-center gap-4 sm:gap-5 px-5 sm:px-6 py-4">
                        <div className="shrink-0 w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center">
                          <Lock size={11} strokeWidth={1.5} className="text-[var(--foreground-subtle)]" />
                        </div>
                        <div className="flex-1 min-w-0 flex items-baseline gap-3">
                          <span className="numeral text-xs text-[var(--foreground-subtle)]">{num(q.order)}</span>
                          <p className="text-sm text-[var(--foreground-muted)] truncate">{displayTitle}</p>
                        </div>
                        {duration && (
                          <span className="text-xs text-[var(--foreground-subtle)] shrink-0">{duration}</span>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Abschluss-Celebration */}
      {allDone && (
        <section className="mt-12 sm:mt-16 text-center px-5 sm:px-8 py-10 sm:py-12 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-subtle)]">
          <Trophy size={32} strokeWidth={1.5} className="text-[var(--accent)] mx-auto mb-4" />
          <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-3">
            Side Quest abgeschlossen
          </p>
          <p className="text-[var(--foreground-muted)] max-w-md mx-auto leading-relaxed mb-6">
            Du hast alle Schritte durchlaufen. Was du jetzt mit {cardTitle} machst, hängt von dir ab —
            der Einstieg ist geschafft.
          </p>
          <button
            onClick={onResetAll}
            className="inline-flex items-center gap-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--accent)]"
          >
            <RotateCcw size={14} /> Neu starten
          </button>
        </section>
      )}

      {/* Closing Bridge — am Ende, immer sichtbar wenn Bridge-Quest erreicht oder allDone */}
      {!!closingBridge && allDone && (
        <section className="mt-12 pt-12 border-t border-[var(--border-subtle)]">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4 font-medium">
            <Sparkle size={12} strokeWidth={1.5} /> Closing Bridge
          </p>
          <RichText value={closingBridge} />
        </section>
      )}

      {/* Cross-Card-Empfehlungen — wenn allDone und related Cards vorhanden */}
      {allDone && !!relatedCards?.length && (
        <section className="mt-12 pt-12 border-t border-[var(--border-subtle)]">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-subtle)] mb-4 font-medium">
            <ArrowRight size={12} strokeWidth={1.5} /> Was als nächstes?
          </p>
          <h3 className="font-display text-2xl font-semibold tracking-tight mb-2">
            Diese Cards könnten dich auch interessieren
          </h3>
          <p className="text-sm text-[var(--foreground-muted)] mb-6">
            Basierend auf den Themen, die {cardTitle} mit anderen Hobbys teilt.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedCards.map((r) => (
              <a
                key={r.card._id}
                href={`/cards/${r.card.slug.current}`}
                className="group block rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]/40 p-5 hover:border-[var(--accent)]/40 hover:bg-[var(--surface)]/60 transition-colors"
              >
                <h4 className="font-display text-lg font-semibold tracking-tight mb-2 group-hover:text-[var(--accent)] transition-colors">
                  {r.card.title}
                </h4>
                <p className="text-sm text-[var(--foreground-muted)] leading-snug mb-3 line-clamp-2">
                  {r.card.einstieg}
                </p>
                {r.sharedTags.length > 0 && (
                  <p className="text-xs text-[var(--foreground-subtle)]">
                    Verbindung durch: {r.sharedTags.slice(0, 3).join(', ')}
                    {r.sharedTags.length > 3 && ` und ${r.sharedTags.length - 3} weitere`}
                  </p>
                )}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

// ─── Haupt-Orchestrator ──────────────────────────────────────────────────────

export function QuestSystemV2({
  cardSlug, cardTitle, firstQuestType, outcomeGroups,
  reflectionQuestions, referenceExamples, inspireMeRecommendation,
  closingBridge, quests, currentCardTags, allCards,
}: QuestSystemV2Props) {
  const { prefs, recordTagSignal } = useUserPreferences()

  // Cross-Card-Empfehlungen mit User-Preferences-Filter
  const relatedCards = (currentCardTags && allCards)
    ? getRelatedCards(cardSlug, currentCardTags, allCards, 2, prefs.dismissedCards)
        .map((r) => ({ card: r.card, sharedTags: r.sharedTags }))
    : []
  const { progress, mounted, setOutcomeGroup, completeQuest, resetFromQuest, resetAll } = useCardProgress(cardSlug)
  const { progress: userProgress } = useUserProgress()

  if (!mounted) {
    return (
      <section id="quests" className="scroll-mt-8 max-w-3xl mx-auto">
        <div className="h-px bg-[var(--border)] opacity-30 mb-12" />
        <div className="h-32 animate-pulse rounded-xl bg-[var(--surface)]/40" />
      </section>
    )
  }

  if (!quests?.length) return null

  const isQ1Required = firstQuestType === 'subcategory-quiz' || firstQuestType === 'first-choice'
  const hasChosenPath = progress.outcomeGroupKey !== null
  const showQ1 = isQ1Required && !hasChosenPath
  const canDoQ1 = (reflectionQuestions?.length ?? 0) > 0 && (outcomeGroups?.length ?? 0) > 0

  return (
    <section id="quests" className="scroll-mt-8">
      {showQ1 && canDoQ1 && firstQuestType ? (
        <div className="max-w-3xl mx-auto">
          <Q01Quiz
            firstQuestType={firstQuestType}
            outcomeGroups={outcomeGroups ?? []}
            reflectionQuestions={reflectionQuestions ?? []}
            referenceExamples={referenceExamples ?? []}
            inspireMeRecommendation={inspireMeRecommendation}
            profileTags={userProgress.quizTags}
            onResolved={setOutcomeGroup}
          />
        </div>
      ) : (
        <QuestStream
          cardTitle={cardTitle}
          cardSlug={cardSlug}
          quests={quests}
          outcomeGroupKey={progress.outcomeGroupKey}
          closingBridge={closingBridge}
          relatedCards={relatedCards}
          completedQuestIds={progress.completedQuestIds}
          onCompleteQuest={completeQuest}
          onResetFromQuest={resetFromQuest}
          onResetAll={resetAll}
          onReflectionAbort={(jumpToOrder, savePreference) => {
            const target = quests.find((q) => q.order === jumpToOrder)
            if (!target) return
            const orderedIds = [...quests].sort((a, b) => a.order - b.order).map((q) => q._id)
            resetFromQuest(target._id, orderedIds)
            if (savePreference && currentCardTags?.length) {
              const ok = confirm(
                `Möchtest du speichern, dass die Themen dieser Card („${currentCardTags.slice(0, 3).join(', ')}…") in Zukunft weniger empfohlen werden sollen?`,
              )
              if (ok) recordTagSignal(currentCardTags, 'negative')
            }
          }}
        />
      )}

      {/* Path-Switcher — nur sichtbar wenn schon ein Pfad gewählt wurde */}
      {hasChosenPath && isQ1Required && (
        <div className="max-w-3xl mx-auto mt-12 pt-6 border-t border-[var(--border-subtle)] flex justify-end">
          <button
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--foreground-subtle)] hover:text-[var(--foreground-muted)]"
          >
            <RotateCcw size={11} /> Pfad neu wählen (Fortschritt geht verloren)
          </button>
        </div>
      )}
    </section>
  )
}
