// ─── Bestehende Dokument-Typen (v1) ──────────────────────────────────────────
import { sidequestCard } from './sidequestCard'
import { creator } from './creator'
import { quizQuestion } from './quizQuestion'

// ─── Neue Dokument-Typen (v2) ────────────────────────────────────────────────
import { quest } from './quest'
import { partner } from './partner'

// ─── Wiederverwendbare Objekt-Typen (v2) ─────────────────────────────────────
import { accessLink } from './objects/accessLink'
import { recommendation } from './objects/recommendation'
import { recommendationAlternative } from './objects/recommendationAlternative'
import { outcomeGroup } from './objects/outcomeGroup'
import { outcomeGroupHint } from './objects/outcomeGroupHint'
import { reflectionQuestion } from './objects/reflectionQuestion'
import { reflectionOption } from './objects/reflectionOption'
import { referenceExample } from './objects/referenceExample'
import { questContent } from './objects/questContent'
import { variant } from './objects/variant'
import { socialHelper } from './objects/socialHelper'

export const schemaTypes = [
  // Dokument-Typen
  sidequestCard,
  creator,
  quizQuestion,
  quest,
  partner,

  // Objekt-Typen (v2)
  accessLink,
  recommendation,
  recommendationAlternative,
  outcomeGroup,
  outcomeGroupHint,
  reflectionQuestion,
  reflectionOption,
  referenceExample,
  questContent,
  variant,
  socialHelper,
]
