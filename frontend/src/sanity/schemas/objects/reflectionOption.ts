import { defineField, defineType } from 'sanity'

export const reflectionOption = defineType({
  name: 'reflectionOption',
  title: 'Reflection-Option',
  type: 'object',
  description: 'Eine Antwortmöglichkeit auf eine Reflection-Question (Pfad A im Q1-Quiz).',
  fields: [
    defineField({
      name: 'text',
      title: 'Option-Text',
      type: 'text',
      rows: 3,
      description: 'Die projektions-basierte Vignette. Erlebnis-Sprache, keine Insider-Begriffe.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'outcomeGroupHints',
      title: 'Outcome-Group-Stimmen',
      type: 'array',
      of: [{ type: 'outcomeGroupHint' }],
      description: 'Gewichtete Stimmen für Outcome Groups. Eine Option kann auf mehrere Groups verteilt sein (z.B. 0.7 für eine, 0.3 für eine andere).',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'profileTagsBoost',
      title: 'Profile Tags Boost',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Tags, die bei dieser Antwort ins globale User-Profil geboostet werden. Cross-Card-Effekt.',
      options: { layout: 'tags' },
    }),
  ],
  preview: {
    select: { text: 'text' },
    prepare({ text }) {
      return {
        title: text?.slice(0, 80),
      }
    },
  },
})
