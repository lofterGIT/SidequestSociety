import { defineField, defineType } from 'sanity'

export const quizQuestion = defineType({
  name: 'quizQuestion',
  title: 'Quiz-Frage',
  type: 'document',
  fields: [
    defineField({
      name: 'frage',
      title: 'Frage',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'untertitel',
      title: 'Untertitel / Kontext',
      type: 'string',
      description: 'Optionaler Erläuterungstext unter der Frage',
    }),
    defineField({
      name: 'reihenfolge',
      title: 'Reihenfolge',
      type: 'number',
      description: 'Bestimmt die Anzeigereihenfolge (1 = erste Frage)',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'antworten',
      title: 'Antwortoptionen',
      type: 'array',
      validation: (Rule) => Rule.required().min(2),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Antworttext',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'emoji',
              title: 'Emoji',
              type: 'string',
              description: 'Ein Emoji das die Antwort visuell repräsentiert',
            }),
            defineField({
              name: 'beschreibung',
              title: 'Kurzbeschreibung',
              type: 'string',
              description: 'Optionaler Erläuterungstext zur Antwort',
            }),
            defineField({
              name: 'tags',
              title: 'Tags (generierte Profil-Tags)',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'Diese Tags werden dem Nutzerprofil hinzugefügt. Mehrere Tags pro Antwort erlauben überraschende Matches.',
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'emoji' },
            prepare({ title, subtitle }) {
              return { title: `${subtitle ?? ''} ${title}` }
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'frage', subtitle: 'reihenfolge' },
    prepare({ title, subtitle }) {
      return { title: `${subtitle}. ${title}` }
    },
  },
  orderings: [
    { title: 'Reihenfolge', name: 'reihenfolgeAsc', by: [{ field: 'reihenfolge', direction: 'asc' }] },
  ],
})
