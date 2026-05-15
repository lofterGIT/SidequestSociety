import { defineField, defineType } from 'sanity'

export const reflectionQuestion = defineType({
  name: 'reflectionQuestion',
  title: 'Reflection-Question',
  type: 'object',
  description: 'Eine Vignette-Frage für Pfad A des Q1-Quiz. Maximal 2 pro Card.',
  fields: [
    defineField({
      name: 'question',
      title: 'Frage',
      type: 'text',
      rows: 2,
      description: 'z.B. „Welcher Abend klingt eher nach dir?"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'options',
      title: 'Antwort-Optionen',
      type: 'array',
      of: [{ type: 'reflectionOption' }],
      validation: (Rule) => Rule.min(2).max(5),
    }),
  ],
  preview: {
    select: { question: 'question', count: 'options.length' },
    prepare({ question, count }) {
      return {
        title: question?.slice(0, 60),
        subtitle: `${count ?? 0} Optionen`,
      }
    },
  },
})
