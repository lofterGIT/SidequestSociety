import { defineField, defineType } from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  description: 'Zentral verwalteter Affiliate-Merchant, Content-, Community- oder Retailer-Partner. Wird von Access-Links referenziert.',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'partnerType',
      title: 'Partner-Typ',
      type: 'string',
      options: {
        list: [
          { title: 'Affiliate Merchant', value: 'affiliate-merchant' },
          { title: 'Content Partner', value: 'content-partner' },
          { title: 'Community Partner', value: 'community-partner' },
          { title: 'Retailer', value: 'retailer' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'baseUrl',
      title: 'Basis-URL',
      type: 'url',
      description: 'Die Hauptdomain des Partners, z.B. https://www.amazon.de',
    }),
    defineField({
      name: 'affiliateConfig',
      title: 'Affiliate-Konfiguration',
      type: 'object',
      description: 'Wird benötigt, wenn Access-Links via Partner gebaut werden.',
      fields: [
        defineField({
          name: 'tag',
          title: 'Affiliate-Tag',
          type: 'string',
          description: 'z.B. „sideq-21" für Amazon',
        }),
        defineField({
          name: 'urlTemplate',
          title: 'URL-Template',
          type: 'string',
          description: 'Template mit Platzhaltern für Produkt-ID und Tag. Beispiel: https://www.amazon.de/dp/{productId}?tag={tag}',
        }),
        defineField({
          name: 'attributionNote',
          title: 'Attribution-Hinweis (optional, intern)',
          type: 'text',
          rows: 2,
          description: 'Notiz für interne Nachvollziehbarkeit der Kooperation.',
        }),
      ],
    }),
    defineField({
      name: 'defaultRegion',
      title: 'Default-Region',
      type: 'string',
      options: {
        list: [
          { title: 'Deutschland', value: 'DE' },
          { title: 'Österreich', value: 'AT' },
          { title: 'Schweiz', value: 'CH' },
          { title: 'EU', value: 'EU' },
          { title: 'Global', value: 'global' },
        ],
      },
      initialValue: 'DE',
    }),
    defineField({
      name: 'notes',
      title: 'Interne Notizen',
      type: 'text',
      rows: 3,
      description: 'Nicht öffentlich. Kooperations-Konditionen, Ansprechpartner:in, etc.',
    }),
    defineField({
      name: 'isActive',
      title: 'Aktiv',
      type: 'boolean',
      description: 'Wenn deaktiviert, werden keine Links zu diesem Partner gerendert. Erlaubt, Kooperationen zu pausieren ohne Card-Edits.',
      initialValue: true,
    }),
  ],
  preview: {
    select: { name: 'name', type: 'partnerType', logo: 'logo', active: 'isActive' },
    prepare({ name, type, logo, active }) {
      return {
        title: name,
        subtitle: `${type}${active === false ? ' · inaktiv' : ''}`,
        media: logo,
      }
    },
  },
})
