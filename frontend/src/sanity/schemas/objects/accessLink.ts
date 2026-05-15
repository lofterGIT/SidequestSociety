import { defineField, defineType } from 'sanity'

export const accessLink = defineType({
  name: 'accessLink',
  title: 'Access Link',
  type: 'object',
  description: 'Ein konkreter Zugriffsweg zu einer Empfehlung — Kauf, Streaming, Bibliothek, Veranstaltungsort oder externe Info.',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Sichtbare Beschriftung, z.B. „Bei Amazon ansehen" oder „Auf Crunchyroll streamen".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkType',
      title: 'Link-Typ',
      type: 'string',
      options: {
        list: [
          { title: 'Kauf', value: 'purchase' },
          { title: 'Streaming', value: 'stream' },
          { title: 'Bibliothek / Verleih', value: 'library' },
          { title: 'Veranstaltungsort', value: 'venue' },
          { title: 'Externe Info', value: 'external-info' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'partner',
      title: 'Partner (optional)',
      type: 'reference',
      to: [{ type: 'partner' }],
      description: 'Wenn der Link über einen Partner läuft (Affiliate, Retailer). Die URL wird dann aus partner.affiliateConfig.urlTemplate gebaut.',
    }),
    defineField({
      name: 'partnerProductId',
      title: 'Produkt-ID beim Partner',
      type: 'string',
      description: 'Wird ins urlTemplate des Partners eingesetzt (z.B. Amazon-ASIN).',
      hidden: ({ parent }) => !parent?.partner,
    }),
    defineField({
      name: 'url',
      title: 'Direkter URL (alternativ zu Partner)',
      type: 'url',
      description: 'Nur ausfüllen, wenn kein Partner gesetzt ist.',
      hidden: ({ parent }) => !!parent?.partner,
    }),
    defineField({
      name: 'price',
      title: 'Preis (optional)',
      type: 'string',
      description: 'Nur ausfüllen, falls vom Partner-Default abweichend. z.B. „~25 €".',
    }),
  ],
  preview: {
    select: { label: 'label', linkType: 'linkType', price: 'price' },
    prepare({ label, linkType, price }) {
      return {
        title: label,
        subtitle: `${linkType}${price ? ` · ${price}` : ''}`,
      }
    },
  },
})
