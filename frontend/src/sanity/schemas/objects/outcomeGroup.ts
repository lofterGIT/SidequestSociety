import { defineField, defineType } from 'sanity'

export const outcomeGroup = defineType({
  name: 'outcomeGroup',
  title: 'Outcome Group',
  type: 'object',
  description: 'Eine interne „Spielart" einer Card. Bei subcategory-quiz-Cards sichtbar als Label; bei first-choice-Cards nur intern für die Empfehlungs-Zuordnung.',
  fields: [
    defineField({
      name: 'key',
      title: 'Key (intern)',
      type: 'string',
      description: 'Stabiler Bezeichner, kebab-case. Wird von Variants und outcomeGroupHints referenziert. z.B. „tiefe-strategie", „bemalen-pur".',
      validation: (Rule) => Rule.required().regex(/^[a-z][a-z0-9-]*$/, {
        name: 'kebab-case',
        invert: false,
      }),
    }),
    defineField({
      name: 'label',
      title: 'Label (nutzersichtbar)',
      type: 'string',
      description: 'Bei subcategory-quiz: sichtbares Label. Bei first-choice: meist optional/intern.',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Kurzbeschreibung',
      type: 'text',
      rows: 2,
      description: 'Ein oder zwei Sätze, die die Spielart charakterisieren.',
    }),
    defineField({
      name: 'profileTagsBoost',
      title: 'Profile Tags Boost',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Tags, die bei Wahl dieser Outcome Group ins globale User-Profil geboostet werden. Beeinflusst Match-Scores anderer Cards.',
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'recommendation',
      title: 'Empfehlung (Q5 für diese Spielart)',
      type: 'recommendation',
      description: 'Die Hauptempfehlung in der Decide-Quest am Anfang von Phase 2.',
    }),
  ],
  preview: {
    select: { label: 'label', key: 'key', desc: 'shortDescription' },
    prepare({ label, key, desc }) {
      return {
        title: label || key,
        subtitle: desc?.slice(0, 80),
      }
    },
  },
})
