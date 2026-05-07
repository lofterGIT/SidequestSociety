// node --env-file=.env.local fix-quiz-data.mjs
const TOKEN = process.env.SANITY_API_TOKEN
if (!TOKEN) { console.error('SANITY_API_TOKEN fehlt. Start: node --env-file=.env.local fix-quiz-data.mjs'); process.exit(1) }
const API = `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'}`

async function mutate(mutations) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  })
  const json = await res.json()
  if (json.error) throw new Error(JSON.stringify(json.error))
  return json
}

// ─── TAG VOCABULARY ───────────────────────────────────────────────────────────
// Konsistente Tag-Begriffe quer durch Quiz und Cards.
// Neue Tags hier eintragen bevor sie in Quiz-Fragen oder Cards verwendet werden.
//
// Dimensionen:
//   Story:       Narrativ, Weltenbau, Charaktertiefe, Emotion, Eskapismus
//   Strategie:   Strategie, Taktik, Wettbewerb, Herausforderung
//   Kreativ:     Kreativität, Erschaffen, Gestalten
//   Sozial:      Soziale Verbindung, Gruppe, Online, Lokal, sozial
//   Ruhe:        Entspannung, low-pressure, passiv
//   Zeit:        Spontan, Zeitflexibel, Regelmäßig, Intensiv
//   Lernstil:    visuell, hands-on, theoretisch
//   Einstieg:    niedrige Einstiegshürde, mittlere Einstiegshürde, hohe Einstiegshürde
//   Mechanik:    Sammeln, Kämpfen, Rätseln, Erkunden
//   Thema:       Fantasy, Sci-Fi, Japan, Anime, Horror, Abstrakt
//   Modus:       Solo, aktiv

// ─── QUIZ-FRAGEN ─────────────────────────────────────────────────────────────

const quizFragen = [
  {
    _type: 'quizQuestion',
    reihenfolge: 1,
    frage: 'Was machst du, wenn du einen freien Abend hast?',
    untertitel: 'Keine richtige oder falsche Antwort – nur dein erster Impuls.',
    antworten: [
      {
        _key: 'a1',
        label: 'Serie oder Film schauen',
        emoji: '🎬',
        beschreibung: 'Auf der Couch abtauchen',
        tags: ['Narrativ', 'Weltenbau', 'passiv', 'visuell', 'Solo', 'Eskapismus', 'Entspannung'],
      },
      {
        _key: 'a2',
        label: 'Buch lesen oder Podcast hören',
        emoji: '📖',
        beschreibung: 'In Ruhe konsumieren',
        tags: ['Narrativ', 'Charaktertiefe', 'theoretisch', 'Solo', 'Entspannung', 'low-pressure'],
      },
      {
        _key: 'a3',
        label: 'Spielen – digital oder analog',
        emoji: '🎮',
        beschreibung: 'Aktiv werden und gewinnen wollen',
        tags: ['Strategie', 'Wettbewerb', 'hands-on', 'aktiv', 'Herausforderung'],
      },
      {
        _key: 'a4',
        label: 'Etwas Kreatives tun',
        emoji: '🎨',
        beschreibung: 'Etwas Eigenes erschaffen',
        tags: ['Kreativität', 'Erschaffen', 'Gestalten', 'hands-on', 'aktiv'],
      },
      {
        _key: 'a5',
        label: 'Freunde treffen',
        emoji: '🧑‍🤝‍🧑',
        beschreibung: 'Zusammen mehr Spaß',
        tags: ['Soziale Verbindung', 'Gruppe', 'sozial', 'aktiv', 'Lokal'],
      },
    ],
  },
  {
    _type: 'quizQuestion',
    reihenfolge: 2,
    frage: 'Was fasziniert dich mehr?',
    untertitel: 'Stell dir vor, du hast gerade zwei Optionen – für welche entscheidest du dich?',
    antworten: [
      {
        _key: 'b1',
        label: 'Eine komplexe Geschichte mit tiefen Charakteren',
        emoji: '📚',
        beschreibung: 'Wie Game of Thrones oder Breaking Bad',
        tags: ['Narrativ', 'Charaktertiefe', 'Emotion', 'Weltenbau', 'Eskapismus'],
      },
      {
        _key: 'b2',
        label: 'Ein kniffliges strategisches Problem lösen',
        emoji: '♟️',
        beschreibung: 'Wie Schach oder ein schwieriges Puzzle',
        tags: ['Strategie', 'Herausforderung', 'Taktik', 'theoretisch', 'Wettbewerb'],
      },
      {
        _key: 'b3',
        label: 'Eine neue Welt erkunden und entdecken',
        emoji: '🗺️',
        beschreibung: 'Fremde Welten, unbekannte Regeln',
        tags: ['Erkunden', 'Weltenbau', 'Eskapismus', 'Spontan', 'Fantasy'],
      },
      {
        _key: 'b4',
        label: 'Etwas von Grund auf erschaffen',
        emoji: '🛠️',
        beschreibung: 'Mit den eigenen Händen oder dem Kopf bauen',
        tags: ['Kreativität', 'Erschaffen', 'Gestalten', 'hands-on', 'aktiv'],
      },
    ],
  },
  {
    _type: 'quizQuestion',
    reihenfolge: 3,
    frage: 'Wie lernst du am liebsten etwas Neues?',
    untertitel: 'Dein natürlicher Stil – nicht wie du glaubst lernen zu sollen.',
    antworten: [
      {
        _key: 'c1',
        label: 'Einfach loslegen und ausprobieren',
        emoji: '🚀',
        beschreibung: 'Trial and Error, Fehler gehören dazu',
        tags: ['hands-on', 'niedrige Einstiegshürde', 'Spontan', 'aktiv'],
      },
      {
        _key: 'c2',
        label: 'Erst zuschauen, dann selbst nachmachen',
        emoji: '👀',
        beschreibung: 'YouTube-Tutorial oder jemand zeigt es mir',
        tags: ['visuell', 'niedrige Einstiegshürde', 'passiv'],
      },
      {
        _key: 'c3',
        label: 'Alles erst verstehen, dann anfangen',
        emoji: '📐',
        beschreibung: 'Regelwerk lesen, Konzepte verstehen',
        tags: ['theoretisch', 'Herausforderung', 'mittlere Einstiegshürde'],
      },
      {
        _key: 'c4',
        label: 'Mit anderen zusammen lernen',
        emoji: '🤝',
        beschreibung: 'Fragen stellen, gemeinsam entdecken',
        tags: ['sozial', 'Gruppe', 'Soziale Verbindung', 'niedrige Einstiegshürde'],
      },
    ],
  },
  {
    _type: 'quizQuestion',
    reihenfolge: 4,
    frage: 'Was motiviert dich bei einem Hobby am meisten?',
    untertitel: 'Was lässt dich immer wieder zurückkommen?',
    antworten: [
      {
        _key: 'd1',
        label: 'Abschalten und den Alltag vergessen',
        emoji: '😌',
        beschreibung: 'Ruhe finden, den Kopf leeren',
        tags: ['Entspannung', 'Solo', 'low-pressure', 'passiv', 'Zeitflexibel', 'Eskapismus'],
      },
      {
        _key: 'd2',
        label: 'Mich verbessern und Grenzen überwinden',
        emoji: '💪',
        beschreibung: 'Besser werden, Herausforderungen annehmen',
        tags: ['Herausforderung', 'Wettbewerb', 'Intensiv', 'theoretisch', 'aktiv'],
      },
      {
        _key: 'd3',
        label: 'Gemeinsam Zeit verbringen und Erinnerungen schaffen',
        emoji: '🎉',
        beschreibung: 'Das Hobby als sozialer Klebstoff',
        tags: ['Soziale Verbindung', 'Gruppe', 'Online', 'sozial', 'Regelmäßig'],
      },
      {
        _key: 'd4',
        label: 'Meiner Kreativität freien Lauf lassen',
        emoji: '✨',
        beschreibung: 'Etwas Eigenes erschaffen, Ausdruck finden',
        tags: ['Kreativität', 'Erschaffen', 'Gestalten', 'aktiv', 'hands-on'],
      },
    ],
  },
  {
    _type: 'quizQuestion',
    reihenfolge: 5,
    frage: 'Wie viel Zeit willst du in dein Hobby investieren?',
    untertitel: 'Realistisch betrachtet – nicht der Idealfall.',
    antworten: [
      {
        _key: 'e1',
        label: 'Spontan, wenn ich Lust habe',
        emoji: '⚡',
        beschreibung: 'Kein fester Rhythmus, kein Druck',
        tags: ['Spontan', 'Zeitflexibel', 'niedrige Einstiegshürde', 'Solo', 'Entspannung'],
      },
      {
        _key: 'e2',
        label: 'Regelmäßig, aber in überschaubaren Dosen',
        emoji: '📅',
        beschreibung: 'Einmal die Woche, fester Abend',
        tags: ['Regelmäßig', 'mittlere Einstiegshürde', 'Soziale Verbindung', 'Gruppe'],
      },
      {
        _key: 'e3',
        label: 'Richtig eintauchen, wenn ich dabei bin',
        emoji: '🔥',
        beschreibung: 'Tiefe statt Breite, Intensität wenn Zeit da ist',
        tags: ['Intensiv', 'hohe Einstiegshürde', 'Herausforderung', 'Weltenbau', 'Wettbewerb'],
      },
    ],
  },
]

// ─── MATCH-TAGS FÜR CARDS ─────────────────────────────────────────────────────
// Müssen dieselben Tag-Begriffe wie in den Quiz-Antworten verwenden.

const cardMatchTags = {
  // D&D: ID hk5UyxH53cXmNDh0VdtfH5
  dnd: [
    'Narrativ', 'Weltenbau', 'Charaktertiefe', 'Emotion', 'Eskapismus',
    'Erschaffen', 'Gestalten', 'Kreativität',
    'Strategie', 'Herausforderung',
    'Soziale Verbindung', 'Gruppe', 'Lokal', 'sozial',
    'Regelmäßig', 'mittlere Einstiegshürde',
    'hands-on', 'Fantasy', 'Erkunden', 'aktiv',
  ],
  // Magic: ID Y9kYytWkpKkSNwzciHiIQE
  magic: [
    'Strategie', 'Taktik', 'Wettbewerb', 'Sammeln', 'Herausforderung',
    'Kreativität', 'Erschaffen', 'Gestalten',
    'Gruppe', 'Lokal', 'Online',
    'Spontan', 'Regelmäßig', 'Intensiv',
    'niedrige Einstiegshürde', 'mittlere Einstiegshürde',
    'hands-on', 'theoretisch', 'Fantasy', 'Abstrakt', 'aktiv',
  ],
  // Anime: ID FKHNFj2yDpiqbMG2ef7fPF
  anime: [
    'Narrativ', 'Weltenbau', 'Charaktertiefe', 'Emotion', 'Eskapismus',
    'passiv', 'visuell', 'Solo', 'Online',
    'Entspannung', 'low-pressure',
    'Spontan', 'Zeitflexibel', 'niedrige Einstiegshürde',
    'Japan', 'Anime', 'Fantasy', 'Sci-Fi', 'Horror',
  ],
}

// ─── Bestehende Quiz-Fragen löschen (falls vorhanden) ────────────────────────
console.log('Fetching existing quiz questions...')
const existingRes = await fetch(
  'https://uctk51pk.api.sanity.io/v2024-01-01/data/query/production?query=*%5B_type%3D%3D%22quizQuestion%22%5D%7B_id%7D',
  { headers: { 'Authorization': `Bearer ${TOKEN}` } }
)
const existing = await existingRes.json()
if (existing.result?.length > 0) {
  console.log(`Deleting ${existing.result.length} existing questions...`)
  await mutate(existing.result.map(r => ({ delete: { id: r._id } })))
}

// ─── Quiz-Fragen erstellen ────────────────────────────────────────────────────
console.log('Creating quiz questions...')
await mutate(quizFragen.map(q => ({ create: q })))
console.log(`✓ ${quizFragen.length} Fragen erstellt`)

// ─── matchTags auf Cards patchen ─────────────────────────────────────────────
console.log('Updating card matchTags...')
await mutate([
  { patch: { id: 'hk5UyxH53cXmNDh0VdtfH5', set: { matchTags: cardMatchTags.dnd } } },
  { patch: { id: 'Y9kYytWkpKkSNwzciHiIQE', set: { matchTags: cardMatchTags.magic } } },
  { patch: { id: 'FKHNFj2yDpiqbMG2ef7fPF', set: { matchTags: cardMatchTags.anime } } },
])
console.log('✓ matchTags aktualisiert')

console.log('\n✅ Quiz-Daten vollständig!')
console.log(`   ${quizFragen.length} Fragen mit ${quizFragen.reduce((s, q) => s + q.antworten.length, 0)} Antworten`)
console.log(`   Tags pro Karte: D&D=${cardMatchTags.dnd.length}, Magic=${cardMatchTags.magic.length}, Anime=${cardMatchTags.anime.length}`)
