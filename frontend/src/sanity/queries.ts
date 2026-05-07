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

export const cardBySlugQuery = groq`
  *[_type == "sidequestCard" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    einstieg,
    bild,
    bewertung,
    tags,
    inhalt,
    einstiegsprodukte,
    empfohleneProdukte,
    medien,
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
    quests,
  }
`
