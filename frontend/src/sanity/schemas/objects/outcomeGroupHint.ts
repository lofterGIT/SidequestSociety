import { defineField, defineType } from 'sanity'

export const outcomeGroupHint = defineType({
  name: 'outcomeGroupHint',
  title: 'Outcome Group Hint',
  type: 'object',
  description: 'Gewichteter Hinweis auf eine Outcome Group. Verwendet in Reflection-Options und Reference-Examples.',
  fields: [
    defineField({
      name: 'outcomeGroupKey',
      title: 'Outcome Group Key',
      type: 'string',
      description: 'Muss mit dem Key einer Outcome Group der zugehörigen Card übereinstimmen.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'weight',
      title: 'Gewicht',
      type: 'number',
      description: 'Stimme zwischen 0 und 1. Beispiel: 0.7 für starke Tendenz, 0.3 für leichte Tendenz.',
      validation: (Rule) => Rule.required().min(0).max(1),
    }),
  ],
  preview: {
    select: { key: 'outcomeGroupKey', weight: 'weight' },
    prepare({ key, weight }) {
      return {
        title: `${key} (${weight})`,
      }
    },
  },
})
