import { defineField, defineType } from 'sanity'

export const variant = defineType({
  name: 'variant',
  title: 'Variant',
  type: 'object',
  description: 'Inhaltliche Variante einer Quest für eine bestimmte Outcome Group. Überschreibt den defaultContent.',
  fields: [
    defineField({
      name: 'outcomeGroupKey',
      title: 'Outcome Group Key',
      type: 'string',
      description: 'Muss mit dem Key einer Outcome Group der zugehörigen Card übereinstimmen.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleOverride',
      title: 'Titel-Override (optional)',
      type: 'string',
      description: 'Wenn diese Variant einen anderen Titel als die Default-Quest braucht.',
    }),
    defineField({
      name: 'skipInThisVariant',
      title: 'In dieser Variant überspringen',
      type: 'boolean',
      description: 'Wenn aktiviert, wird die Quest in diesem Outcome-Group-Pfad komplett ausgelassen (z.B. „Zweite Partie" bei Azul).',
      initialValue: false,
    }),
    defineField({
      name: 'content',
      title: 'Inhalt (überschreibt Default)',
      type: 'questContent',
      hidden: ({ parent }) => parent?.skipInThisVariant === true,
    }),
  ],
  preview: {
    select: { key: 'outcomeGroupKey', titleOverride: 'titleOverride', skip: 'skipInThisVariant' },
    prepare({ key, titleOverride, skip }) {
      return {
        title: `Variant: ${key}`,
        subtitle: skip ? 'Quest wird übersprungen' : titleOverride || 'Inhalt überschrieben',
      }
    },
  },
})
