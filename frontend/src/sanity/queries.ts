import { groq } from 'next-sanity'

export const allCardsQuery = groq`
  *[_type == "sidequestCard" && veroeffentlicht == true] | order(_createdAt desc) {
    _id,
    title,
    slug,
    einstieg,
    bild,
    bewertung,
    tags,
    matchTags,
  }
`

export const quizDataQuery = groq`
{
  "fragen": *[_type == "quizQuestion"] | order(reihenfolge asc) {
    _id,
    frage,
    untertitel,
    reihenfolge,
    antworten[] {
      _key,
      label,
      emoji,
      beschreibung,
      tags,
    }
  },
  "cards": *[_type == "sidequestCard" && veroeffentlicht == true] {
    _id,
    title,
    slug,
    einstieg,
    bild,
    matchTags,
    bewertung {
      spielerzahl,
      zeittyp,
      komplexitaetsgrad,
      finanzielleHuerdeEuro,
    }
  }
}
`

// ─── Card-Detail Query (v2) ──────────────────────────────────────────────────
// Holt die Card mitsamt ihrer Outcome Groups, Q1-Quiz-Felder und Quest-Referenzen.
// Die Quest-Dokumente werden mit ihrem vollständigen Content (defaultContent + variants)
// dereferenziert, sodass das Frontend kein zweites Roundtrip braucht.

export const cardBySlugQuery = groq`
  *[_type == "sidequestCard" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    einstieg,
    bild,
    bewertung,
    tags,
    matchTags,
    inhalt,

    firstQuestType,
    outcomeGroups[] {
      key,
      label,
      shortDescription,
      profileTagsBoost,
      recommendation,
    },
    reflectionQuestions[] {
      question,
      options[] {
        text,
        outcomeGroupHints,
        profileTagsBoost,
      }
    },
    referenceExamples[] {
      title,
      subtitle,
      image,
      profileTagsBoost,
      outcomeGroupHints,
    },
    inspireMeRecommendation,
    closingBridge,

    creatorLayer {
      tipp,
      creator-> {
        name,
        hobby,
        bild,
        bio,
        socialLinks,
      }
    },

    "quests": quests[]-> {
      _id,
      title,
      slug,
      phaseKey,
      customPhaseLabel,
      order,
      questType,
      estimatedDuration,
      progressType,
      socialThreshold,
      defaultContent,
      variants,
    } | order(order asc),
  }
`
