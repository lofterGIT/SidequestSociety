import { defineField, defineType } from 'sanity'

export const recommendation = defineType({
  name: 'recommendation',
  title: 'Empfehlung',
  type: 'object',
  description: 'Eine vollwertige Empfehlung mit Kategorie, konkretem Item, didaktischer Begründung und Zugriffswegen. Das Herzstück des Editorial-Anspruchs — Brand-Name allein reicht nicht.',
  fields: [
    defineField({
      name: 'category',
      title: 'Kategorie / Marke',
      type: 'string',
      description: 'z.B. „Reaper Bones", „Wingspan", „WizKids Nolzur\'s". Die übergeordnete Kategorie der Empfehlung.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'specificItem',
      title: 'Konkretes Item',
      type: 'string',
      description: 'z.B. „Magier-Figur aus dem Learn-to-Paint-Kit", „deutsche Erstausgabe ohne Erweiterungen", „Monster (74 Folgen, 2004)". So spezifisch wie möglich.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'reasoning',
      title: 'Begründung',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Editorial: Warum genau dieses Item? Didaktisch, ästhetisch, kontextuell.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pedagogicalNote',
      title: 'Didaktische Notiz (optional)',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Zusätzliche Lern-Hinweise — z.B. „Auf dem Magier lernst du vier verschiedene Oberflächen auf einer Figur."',
    }),
    defineField({
      name: 'image',
      title: 'Bild (optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'priceEstimate',
      title: 'Preisschätzung (optional)',
      type: 'string',
      description: 'z.B. „ca. 40 €" oder „kostenlos (PDF)"',
    }),
    defineField({
      name: 'accessLinks',
      title: 'Zugriffswege',
      type: 'array',
      of: [{ type: 'accessLink' }],
      description: 'Mindestens einer — Kauf, Streaming, Verleih, etc.',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'alternatives',
      title: 'Alternativen (optional)',
      type: 'array',
      of: [{ type: 'recommendationAlternative' }],
      description: '1–2 Alternativen mit Begründung, warum sie zweite Wahl sind.',
      validation: (Rule) => Rule.max(3),
    }),
  ],
  preview: {
    select: { category: 'category', item: 'specificItem', image: 'image' },
    prepare({ category, item, image }) {
      return {
        title: item || category,
        subtitle: item ? category : undefined,
        media: image,
      }
    },
  },
})
