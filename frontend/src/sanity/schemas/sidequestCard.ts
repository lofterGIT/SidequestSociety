import { defineField, defineType } from 'sanity'

export const sidequestCard = defineType({
  name: 'sidequestCard',
  title: 'Side Quest Card',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'Name des Hobbys (z.B. "Dungeons & Dragons")',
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
      description: '"[Hobby] ist etwas für dich, wenn du …"',
      validation: (Rule) => Rule.required(),
    }),

    // ─── Bewertungssystem ────────────────────────────────────────────────────
    defineField({
      name: 'bewertung',
      title: 'Bewertungssystem',
      type: 'object',
      fields: [
        defineField({
          name: 'spielerzahl',
          title: 'Spielerzahl',
          type: 'string',
          description: 'z.B. "1", "2", "2–4", "3–6"',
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

    // ─── Tags (Matching-System) ──────────────────────────────────────────────
    defineField({
      name: 'tags',
      title: 'Tags (Matching)',
      type: 'object',
      description: 'Grundlage des Personalisierungs-Systems – sorgfältig ausfüllen!',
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

    // ─── Inhalt ──────────────────────────────────────────────────────────────
    defineField({
      name: 'inhalt',
      title: 'Inhaltlicher Einstieg',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Was ist das? Warum macht es Spaß?',
    }),

    // ─── Konkreter Einstieg / Erste Schritte ─────────────────────────────────
    defineField({
      name: 'einstiegsprodukte',
      title: 'Erste Schritte',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Titel des Schritts', type: 'string' }),
            defineField({ name: 'beschreibung', title: 'Beschreibung', type: 'text' }),
          ],
        },
      ],
    }),

    // ─── Empfohlene Produkte (Affiliate) ─────────────────────────────────────
    defineField({
      name: 'empfohleneProdukte',
      title: 'Empfohlene Produkte (Affiliate)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Produktname', type: 'string' }),
            defineField({ name: 'beschreibung', title: 'Warum dieses Produkt?', type: 'text' }),
            defineField({ name: 'amazonLink', title: 'Amazon Affiliate Link', type: 'url' }),
            defineField({ name: 'preis', title: 'Ungefährer Preis (€)', type: 'number' }),
          ],
        },
      ],
    }),

    // ─── Medien ───────────────────────────────────────────────────────────────
    defineField({
      name: 'medien',
      title: 'Medienintegration (YouTube)',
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
    }),

    // ─── Creator Layer ────────────────────────────────────────────────────────
    defineField({
      name: 'creatorLayer',
      title: 'Creator Layer',
      type: 'object',
      fields: [
        defineField({ name: 'creator', title: 'Creator', type: 'reference', to: [{ type: 'creator' }] }),
        defineField({ name: 'tipp', title: 'Persönlicher Tipp', type: 'array', of: [{ type: 'block' }] }),
      ],
    }),

    // ─── Quest-System ─────────────────────────────────────────────────────────
    defineField({
      name: 'quests',
      title: 'Quest-System',
      description: 'Schritt-für-Schritt Quests die den Nutzer ans Hobby heranführen (werden sequenziell freigeschaltet)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'titel',
              title: 'Quest-Titel',
              type: 'string',
              description: 'Kurzer Auftrag, z.B. "Entscheide dich für ein Starter Set"',
            }),
            defineField({
              name: 'beschreibung',
              title: 'Beschreibung',
              type: 'text',
              description: 'Ausführliche Erklärung was der Nutzer tun soll und warum',
            }),
            defineField({
              name: 'tipps',
              title: 'Tipps zur Quest',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'Konkrete Hilfestellungen – werden als Liste angezeigt',
            }),
            defineField({
              name: 'videos',
              title: 'Videos zu dieser Quest',
              type: 'array',
              of: [{
                type: 'object',
                fields: [
                  defineField({ name: 'titel', title: 'Titel', type: 'string' }),
                  defineField({ name: 'youtubeUrl', title: 'YouTube URL', type: 'url' }),
                  defineField({ name: 'beschreibung', title: 'Kurzbeschreibung', type: 'string' }),
                ],
              }],
            }),
            defineField({
              name: 'produkte',
              title: 'Produkte zu dieser Quest',
              type: 'array',
              of: [{
                type: 'object',
                fields: [
                  defineField({ name: 'name', title: 'Produktname', type: 'string' }),
                  defineField({ name: 'beschreibung', title: 'Warum dieses Produkt?', type: 'text' }),
                  defineField({ name: 'amazonLink', title: 'Amazon Affiliate Link', type: 'url' }),
                  defineField({ name: 'preis', title: 'Ungefährer Preis (€)', type: 'number' }),
                ],
              }],
            }),
            defineField({ name: 'communityLink', title: 'Community / Discord Link', type: 'url' }),
          ],
          preview: {
            select: { title: 'titel' },
          },
        },
      ],
    }),

    // ─── Matching-Tags (flache Liste für Quiz-Matching) ───────────────────────
    defineField({
      name: 'matchTags',
      title: 'Match-Tags (für Quiz-Matching)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Flache Tag-Liste die mit dem Quiz-Profil des Nutzers verglichen wird. Je mehr Dimensionen abgedeckt werden, desto überraschender die Matches. Verwendet dieselben Tag-Begriffe wie die Quiz-Antworten.',
    }),

    // ─── Metadaten ────────────────────────────────────────────────────────────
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
