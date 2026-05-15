import { defineField, defineType } from 'sanity'

const PHASE_OPTIONS = [
  { title: 'Verstehen', value: 'verstehen' },
  { title: 'Einstieg', value: 'einstieg' },
  { title: 'Spielen / Erleben', value: 'spielen' },
  { title: 'Vertiefen', value: 'vertiefen' },
  { title: 'Custom', value: 'custom' },
]

const QUEST_TYPE_OPTIONS = [
  { title: 'Read (Editorial-Text)', value: 'read' },
  { title: 'Watch (Video)', value: 'watch' },
  { title: 'Decide (Empfehlung)', value: 'decide' },
  { title: 'Action — Consume (Konsum)', value: 'action-consume' },
  { title: 'Action — Create (Erschaffen)', value: 'action-create' },
  { title: 'Acquire (Beschaffung)', value: 'acquire' },
  { title: 'Social Organize (Soziale Organisation)', value: 'social-organize' },
  { title: 'Reflect (Reflexion)', value: 'reflect' },
  { title: 'Bridge (Brücke zur Identität)', value: 'bridge' },
  { title: 'Subcategory Quiz (nur Q1)', value: 'subcategory-quiz' },
  { title: 'First Choice (nur Q1)', value: 'first-choice' },
]

export const quest = defineType({
  name: 'quest',
  title: 'Quest',
  type: 'document',
  description: 'Eine einzelne Mikro-Quest innerhalb einer Card. Referenziert die Card, in die sie gehört.',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'card',
      title: 'Card',
      type: 'reference',
      to: [{ type: 'sidequestCard' }],
      description: 'Welcher Card gehört diese Quest an?',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phaseKey',
      title: 'Phase',
      type: 'string',
      options: { list: PHASE_OPTIONS, layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customPhaseLabel',
      title: 'Custom-Phasenbezeichnung',
      type: 'string',
      hidden: ({ parent }) => parent?.phaseKey !== 'custom',
    }),
    defineField({
      name: 'order',
      title: 'Reihenfolge',
      type: 'number',
      description: 'Position innerhalb der Card-Quests. Beginnt bei 1 (Q01 = Q1-Quiz).',
      validation: (Rule) => Rule.required().integer().positive(),
    }),
    defineField({
      name: 'questType',
      title: 'Quest-Typ',
      type: 'string',
      options: { list: QUEST_TYPE_OPTIONS },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'estimatedDuration',
      title: 'Geschätzte Dauer',
      type: 'object',
      fields: [
        defineField({ name: 'min', title: 'Min', type: 'number' }),
        defineField({ name: 'max', title: 'Max', type: 'number' }),
        defineField({
          name: 'unit',
          title: 'Einheit',
          type: 'string',
          options: {
            list: [
              { title: 'Minuten', value: 'minutes' },
              { title: 'Stunden', value: 'hours' },
              { title: 'Variable', value: 'variable' },
            ],
          },
          initialValue: 'minutes',
        }),
      ],
    }),
    defineField({
      name: 'progressType',
      title: 'Progress-Typ',
      type: 'string',
      options: {
        list: [
          { title: 'Single Action (eine Sitzung)', value: 'single-action' },
          { title: 'Multi Stage (mehrere Checkpoints)', value: 'multi-stage' },
        ],
        layout: 'radio',
      },
      initialValue: 'single-action',
    }),
    defineField({
      name: 'socialThreshold',
      title: 'Sozial-Threshold',
      type: 'string',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'Low', value: 'low' },
          { title: 'Medium', value: 'medium' },
          { title: 'High', value: 'high' },
        ],
        layout: 'radio',
      },
      initialValue: 'none',
      description: 'Bei „high" zeigt das Frontend zusätzliche Wording-Hilfen und Community-Empfehlungen.',
    }),
    defineField({
      name: 'defaultContent',
      title: 'Default-Inhalt',
      type: 'questContent',
      description: 'Der Inhalt, der für alle Outcome Groups gilt — solange keine Variant ihn überschreibt.',
    }),
    defineField({
      name: 'variants',
      title: 'Variants (optional, pro Outcome Group)',
      type: 'array',
      of: [{ type: 'variant' }],
      description: 'Alternative Inhalte für spezifische Outcome Groups. Nur wo der Default-Inhalt nicht passt.',
    }),
  ],
  orderings: [
    {
      title: 'Order (innerhalb der Card)',
      name: 'questOrder',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', phase: 'phaseKey', order: 'order', type: 'questType', card: 'card.title' },
    prepare({ title, phase, order, type, card }) {
      const orderStr = order ? String(order).padStart(2, '0') : '--'
      return {
        title: `${orderStr} · ${title}`,
        subtitle: `${card ?? '?'} · ${phase} · ${type}`,
      }
    },
  },
})
