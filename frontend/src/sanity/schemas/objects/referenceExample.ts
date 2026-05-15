import { defineField, defineType } from 'sanity'

export const referenceExample = defineType({
  name: 'referenceExample',
  title: 'Reference-Example',
  type: 'object',
  description: 'Ein kuratiertes Beispiel für Pfad B (Vorerfahrung) im Q1-Quiz. Wird als Multi-Select angeboten.',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'z.B. „Carcassonne", „Death Note", „Critical Role"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Untertitel (optional)',
      type: 'string',
      description: 'Zusätzlicher Kontext, z.B. „2018 — Spiel des Jahres" oder „Actual Play, 700+ Folgen".',
    }),
    defineField({
      name: 'image',
      title: 'Bild (optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'profileTagsBoost',
      title: 'Profile Tags Boost',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'outcomeGroupHints',
      title: 'Outcome-Group-Hinweise',
      type: 'array',
      of: [{ type: 'outcomeGroupHint' }],
      description: 'Wie dieses Beispiel die Outcome-Group-Wahl beeinflusst.',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'subtitle', image: 'image' },
    prepare({ title, subtitle, image }) {
      return { title, subtitle, media: image }
    },
  },
})
