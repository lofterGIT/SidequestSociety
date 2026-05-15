import { defineField, defineType } from 'sanity'

export const recommendationAlternative = defineType({
  name: 'recommendationAlternative',
  title: 'Alternative-Empfehlung',
  type: 'object',
  description: 'Eine kompakte Alternative zur Hauptempfehlung mit Begründung, warum sie die zweite Wahl ist.',
  fields: [
    defineField({
      name: 'category',
      title: 'Kategorie / Marke',
      type: 'string',
      description: 'z.B. „Reaper Bones", „Wingspan", „Studio Ghibli"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'specificItem',
      title: 'Konkretes Item',
      type: 'string',
      description: 'z.B. „Magier-Figur aus dem Learn-to-Paint-Kit", „Spirited Away (Film)"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whyAlternative',
      title: 'Warum zweite Wahl?',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Editorial-Begründung in einem Absatz: „Wenn dir … wichtiger ist, dann das hier — aber …"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'accessLinks',
      title: 'Access Links (optional)',
      type: 'array',
      of: [{ type: 'accessLink' }],
    }),
  ],
  preview: {
    select: { category: 'category', item: 'specificItem' },
    prepare({ category, item }) {
      return {
        title: item || category,
        subtitle: item ? category : 'Alternative',
      }
    },
  },
})
