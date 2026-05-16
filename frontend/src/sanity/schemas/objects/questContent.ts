import { defineField, defineType } from 'sanity'

export const questContent = defineType({
  name: 'questContent',
  title: 'Quest Content',
  type: 'object',
  description: 'Der eigentliche Inhalt einer Quest. Im Default-Slot der Quest und in jeder Variant.',
  fields: [
    defineField({
      name: 'body',
      title: 'Editorial-Text',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Der zentrale Editorial-Body. Verpflichtend für alle Quest-Typen außer reinen Decide- oder Reflect-Quests.',
    }),
    defineField({
      name: 'videos',
      title: 'Videos',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'titel', title: 'Titel', type: 'string' }),
            defineField({ name: 'youtubeUrl', title: 'YouTube URL', type: 'url' }),
            defineField({ name: 'beschreibung', title: 'Kurzbeschreibung', type: 'string' }),
          ],
        },
      ],
      description: 'Bei watch-Quests die Hauptvideos. Bei anderen Typen optional als Ergänzung.',
    }),
    defineField({
      name: 'recommendation',
      title: 'Empfehlung',
      type: 'recommendation',
      description: 'Verpflichtend für decide-Quests. Bei anderen Typen optional.',
    }),
    defineField({
      name: 'reflectionPrompts',
      title: 'Reflection-Prompts',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'prompt', title: 'Frage', type: 'text', rows: 2 }),
            defineField({ name: 'framing', title: 'Framing (italisch)', type: 'text', rows: 2 }),
          ],
        },
      ],
      description: 'Für reflect-Quests. Typischerweise 3 Fragen mit jeweils ein, zwei Sätzen Framing.',
    }),
    defineField({
      name: 'acquireOptions',
      title: 'Acquire-Optionen',
      type: 'array',
      of: [{ type: 'accessLink' }],
      description: 'Für acquire-Quests. Mehrere Beschaffungswege.',
    }),
    defineField({
      name: 'socialHelpers',
      title: 'Social Helpers',
      type: 'array',
      of: [{ type: 'socialHelper' }],
      description: 'Vor allem bei social-organize-Quests mit hohem socialThreshold.',
    }),
    defineField({
      name: 'creationGuide',
      title: 'Creation-Anleitung',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Für action-create-Quests. Schritt-für-Schritt-Anleitung oder strukturierte Hinweise.',
    }),
    defineField({
      name: 'tipps',
      title: 'Tipps (Bullet-Liste)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Kurze, konkrete Tipps. Werden im Frontend als kurze Liste gerendert.',
    }),
    defineField({
      name: 'multiStageCheckpoints',
      title: 'Multi-Stage Checkpoints',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'note', title: 'Notiz (optional)', type: 'string' }),
          ],
        },
      ],
      description: 'Nur bei progressType=multi-stage relevant. z.B. Anime „Folge 1 → Folge 3 → Serienende".',
    }),
    defineField({
      name: 'completionHint',
      title: 'Abschluss-Hinweis',
      type: 'text',
      rows: 2,
      description: 'Optionaler Hinweis, der vor dem Quest-Abschluss-Button steht.',
    }),
    defineField({
      name: 'reflectionAbort',
      title: 'Reflexions-Abbruch (optional)',
      type: 'object',
      description: 'Nur für reflect-Quests: Wenn die Reflexion negativ ausgeht, kann der Nutzer zu einer früheren Quest zurückspringen. Optional kann das als Präferenz-Signal gespeichert werden.',
      fields: [
        defineField({
          name: 'label',
          title: 'Button-Text',
          type: 'string',
          description: 'z.B. „Nicht mein Ding, lass mich neu wählen"',
        }),
        defineField({
          name: 'jumpToQuestOrder',
          title: 'Zurück zu Quest-Nummer',
          type: 'number',
          description: 'order-Nummer der Quest, zu der zurückgesprungen wird. Alle dazwischenliegenden Quests werden zurückgesetzt.',
        }),
        defineField({
          name: 'preferenceSavePrompt',
          title: 'Präferenz-Speicherung anbieten',
          type: 'boolean',
          description: 'Wenn aktiviert, fragt das Frontend nach Bestätigung, ob die Tags der Card als „nicht passend" gespeichert werden sollen.',
          initialValue: false,
        }),
      ],
    }),
  ],
  preview: {
    select: { body: 'body' },
    prepare({ body }) {
      const firstBlock = body?.[0]?.children?.[0]?.text
      return {
        title: firstBlock?.slice(0, 80) ?? 'Quest Content',
      }
    },
  },
})
