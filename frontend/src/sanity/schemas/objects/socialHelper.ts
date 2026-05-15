import { defineField, defineType } from 'sanity'

export const socialHelper = defineType({
  name: 'socialHelper',
  title: 'Social Helper',
  type: 'object',
  description: 'Hilfsmittel für sozial schwierige Schritte — Formulierungsbeispiele, Community-Links, Venue-Vorschläge, Tools.',
  fields: [
    defineField({
      name: 'helperType',
      title: 'Typ',
      type: 'string',
      options: {
        list: [
          { title: 'Formulierungs-Vorlage', value: 'wording-template' },
          { title: 'Community-Link', value: 'community-link' },
          { title: 'Venue-Vorschlag', value: 'venue-suggestion' },
          { title: 'Tool', value: 'tool' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Inhalt',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Bei „Formulierungs-Vorlage" der vorgeschlagene Text. Bei den anderen Typen Beschreibung und Anleitung.',
    }),
    defineField({
      name: 'externalLink',
      title: 'Externer Link (optional)',
      type: 'url',
      description: 'z.B. Discord-Server, Verzeichnis-Seite, Tool-URL.',
    }),
  ],
  preview: {
    select: { title: 'title', type: 'helperType' },
    prepare({ title, type }) {
      return { title, subtitle: type }
    },
  },
})
