import { defineField, defineType } from 'sanity'

export const sidequestCard = defineType({
  name: 'sidequestCard',
  title: 'Side Quest Card',
  type: 'document',
  fields: [
    // ─── Identität ─────────────────────────────────────────────────────────────
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'Name des Hobbys (z.B. „Dungeons & Dragons")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'einstieg',
      title: 'Einstiegssatz',
      type: 'text',
      description: '„[Hobby] ist etwas für dich, wenn du …"',
      validation: (Rule) => Rule.required(),
    }),

    // ─── Bewertungssystem (Sidebar) ───────────────────────────────────────────
    defineField({
      name: 'bewertung',
      title: 'Bewertungssystem',
      type: 'object',
      fields: [
        defineField({
          name: 'spielerzahl',
          title: 'Spielerzahl',
          type: 'string',
          description: 'z.B. „1", „2–4", „Solo"',
          placeholder: '2–4',
        }),
        defineField({
          name: 'einstiegsflow',
          title: 'Einstiegsflow',
          type: 'string',
          options: {
            list: ['Sofort loslegen', 'Kurze Einarbeitung', 'Längere Einarbeitung'],
          },
        }),
        defineField({
          name: 'zeittyp',
          title: 'Zeittyp',
          type: 'string',
          options: {
            list: ['Spontan (< 1h)', 'Regelmäßig (1–3h)', 'Intensiv (3h+)'],
          },
        }),
        defineField({
          name: 'kreativerAusdruck',
          title: 'Kreativer Ausdruck',
          type: 'string',
          options: {
            list: ['Keiner', 'Gering', 'Mittel', 'Hoch', 'Sehr hoch'],
          },
        }),
        defineField({
          name: 'komplexitaetsgrad',
          title: 'Komplexitätsgrad',
          type: 'string',
          options: {
            list: ['Einsteiger', 'Mittel', 'Fortgeschritten', 'Experte'],
          },
        }),
        defineField({
          name: 'finanzielleHuerdeEuro',
          title: 'Finanzielle Einstiegshürde (€)',
          type: 'number',
          description: 'Ungefähre Startkosten in Euro',
        }),
      ],
    }),

    // ─── Tags (strukturiert) ──────────────────────────────────────────────────
    defineField({
      name: 'tags',
      title: 'Tags (strukturiert)',
      type: 'object',
      description: 'Strukturierte Tag-Dimensionen für die Editorial-Übersicht. Das Matching läuft über matchTags.',
      fields: [
        defineField({
          name: 'themenwelt',
          title: 'Themenwelt',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['Fantasy', 'Sci-Fi', 'Japan/Anime', 'Horror', 'Geschichte', 'Modern', 'Abstrakt'] },
        }),
        defineField({
          name: 'mechanik',
          title: 'Mechanik',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['Storytelling', 'Strategie', 'Sammeln', 'Bauen', 'Kämpfen', 'Rätseln', 'Erkunden', 'Erschaffen'] },
        }),
        defineField({
          name: 'motivation',
          title: 'Motivation',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['Kreativität', 'Wettbewerb', 'Entspannung', 'Soziale Verbindung', 'Herausforderung', 'Eskapismus', 'Emotion'] },
        }),
        defineField({
          name: 'sozialerModusTag',
          title: 'Sozialer Modus (Tag)',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['Solo', 'Gruppe', 'Online', 'Lokal', 'Hybrid'] },
        }),
        defineField({
          name: 'zeittyp',
          title: 'Zeittyp (Tag)',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['Spontan', 'Regelmäßig', 'Intensiv'] },
        }),
        defineField({
          name: 'einstiegshuerde',
          title: 'Einstiegshürde',
          type: 'string',
          options: { list: ['niedrig', 'mittel', 'hoch'] },
        }),
        defineField({
          name: 'lernstil',
          title: 'Lernstil',
          type: 'array',
          of: [{ type: 'string' }],
          options: { list: ['visuell', 'hands-on', 'theoretisch', 'sozial'] },
        }),
      ],
    }),

    // ─── Match-Tags (flach, für Quiz-Matching) ────────────────────────────────
    defineField({
      name: 'matchTags',
      title: 'Match-Tags (Quiz-Matching)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Flache Tag-Liste, die mit dem Quiz-Profil des Nutzers verglichen wird. Verwendet dieselben Tag-Begriffe wie die Quiz-Antworten.',
    }),

    // ─── Inhalt ────────────────────────────────────────────────────────────────
    defineField({
      name: 'inhalt',
      title: 'Inhaltlicher Einstieg',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Was ist das? Warum macht es Spaß? Wird auf der Card-Übersichtsseite oder in Q02 verwendet.',
    }),

    // ─── Creator Layer ─────────────────────────────────────────────────────────
    defineField({
      name: 'creatorLayer',
      title: 'Creator Layer',
      type: 'object',
      fields: [
        defineField({ name: 'creator', title: 'Creator', type: 'reference', to: [{ type: 'creator' }] }),
        defineField({ name: 'tipp', title: 'Persönlicher Tipp', type: 'array', of: [{ type: 'block' }] }),
      ],
    }),

    // ─── Quest-Architektur v2 ──────────────────────────────────────────────────
    defineField({
      name: 'firstQuestType',
      title: 'Quest-1-Typ',
      type: 'string',
      options: {
        list: [
          { title: 'Subcategory Quiz (Spielarten-Quiz)', value: 'subcategory-quiz' },
          { title: 'First Choice (Motivations-Quiz)', value: 'first-choice' },
          { title: 'Direct Content (Q1 ist normale Content-Quest)', value: 'direct-content' },
        ],
        layout: 'radio',
      },
      description: 'Bestimmt, welche Art von Q1 die Card hat.',
    }),

    defineField({
      name: 'outcomeGroups',
      title: 'Outcome Groups',
      type: 'array',
      of: [{ type: 'outcomeGroup' }],
      description: 'Die internen Spielarten der Card. Bei subcategory-quiz mit sichtbaren Labels, bei first-choice meist intern. Bei direct-content leer lassen.',
    }),

    defineField({
      name: 'reflectionQuestions',
      title: 'Reflection-Questions (Pfad A)',
      type: 'array',
      of: [{ type: 'reflectionQuestion' }],
      description: 'Vignette-Fragen für Pfad A des Q1-Quiz. Typisch: 2 Fragen.',
      validation: (Rule) => Rule.max(3),
    }),

    defineField({
      name: 'referenceExamples',
      title: 'Reference-Examples (Pfad B)',
      type: 'array',
      of: [{ type: 'referenceExample' }],
      description: 'Kuratierte Multi-Select-Beispiele für Pfad B des Q1-Quiz. Optional — wenn weggelassen, hat Q1 nur Pfad A.',
    }),

    defineField({
      name: 'inspireMeRecommendation',
      title: '„Inspiriere mich!"-Empfehlung',
      type: 'recommendation',
      description: 'Die Default-Empfehlung, wenn der Nutzer „Inspiriere mich!" wählt.',
    }),

    defineField({
      name: 'quests',
      title: 'Quests (Referenzen)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'quest' }] }],
      description: 'Geordnete Referenzen auf die Mikro-Quests dieser Card. Werden als eigene Dokumente gepflegt.',
    }),

    defineField({
      name: 'closingBridge',
      title: 'Closing Bridge (optional)',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Editorial-Text der finalen Bridge-Quest („Geh in die Tiefe"). Kann hier zentral oder direkt im letzten Quest-Dokument gepflegt werden.',
    }),

    // ─── Metadaten ─────────────────────────────────────────────────────────────
    defineField({
      name: 'bild',
      title: 'Titelbild',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'veroeffentlicht',
      title: 'Veröffentlicht',
      type: 'boolean',
      initialValue: false,
    }),
  ],

  preview: {
    select: { title: 'title', media: 'bild' },
  },
})
