// Ergänzt quiz-aktive Tags für die drei matching-schwachen Cards:
// Brettspiele (30% aktiv), Miniatur-Bemalen (39%), Solo-RPGs (45%).
//
// Die ergänzten Tags sind alle bereits im Quiz vorhanden und passen
// inhaltlich zur jeweiligen Card — sie reduzieren das Ungleichgewicht
// im Top-1-Ranking ohne Editorial-Konflikte zu erzeugen.

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) { console.error('Env fehlt'); process.exit(1) }
const API_URL = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${DATASET}`

async function query(groq) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  return (await res.json()).result
}

async function mutate(mutations) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ mutations }),
  })
  const data = await res.json()
  if (data.error) throw new Error(JSON.stringify(data.error, null, 2))
  return data
}

// Tags, die im Quiz vorkommen und thematisch passen, aber noch nicht in der Card sind:
const additions = [
  {
    slug: 'moderne-brettspiele',
    addTags: [
      'Strategie', 'Herausforderung', 'Wettbewerb',  // aus „Spielen" + „Strategisches Problem"
      'Sozial', 'Verbindung', 'Kommunikation',        // aus „Freunde treffen"
      'Logik', 'Regeln', 'Wachstum',                  // aus „Strategisches Problem" + „Mich verbessern"
      'Fokus', 'Spaß',                                 // aus „Mich verbessern" + „Freunde"
    ],
  },
  {
    slug: 'miniatur-bemalen',
    addTags: [
      'Kreativität', 'Erschaffen', 'Ausdruck',        // aus „Etwas Kreatives tun" + „Etwas erschaffen"
      'Solo', 'Entspannung', 'Genuss',                 // aus „Spontan, wenn ich Lust habe" + „Abschalten"
      'Perfektion', 'Tiefgang',                        // aus „Alles erst verstehen" + „Komplexe Geschichte"
      'Intensiv', 'Wachstum',                          // aus „Richtig eintauchen" + „Mich verbessern"
    ],
  },
  {
    slug: 'solo-rpgs',
    addTags: [
      'Narrativ', 'Charaktertiefe', 'Emotion',        // aus „Komplexe Geschichte"
      'Kreativität', 'Erschaffen', 'Ausdruck',        // aus „Etwas Kreatives tun"
      'Solo', 'Reflexion', 'Tiefgang',                 // aus „Buch lesen" + „Komplexe Geschichte"
      'Imagination', 'Schreiben',                      // schon vorhanden
      'Entspannung', 'Wissen',                         // aus „Abschalten" + „Buch lesen"
    ],
  },
]

console.log('— Tag-Rebalancing für matching-schwache Cards —\n')

for (const a of additions) {
  const cards = await query(
    `*[_type == "sidequestCard" && slug.current == "${a.slug}"]{_id, title, matchTags}`,
  )
  if (!cards?.length) {
    console.log(`  ⚠ ${a.slug} nicht gefunden — übersprungen`)
    continue
  }
  const card = cards[0]
  const existingLower = new Set((card.matchTags ?? []).map((t) => t.toLowerCase()))
  const newTags = a.addTags.filter((t) => !existingLower.has(t.toLowerCase()))
  const merged = [...(card.matchTags ?? []), ...newTags]

  if (newTags.length === 0) {
    console.log(`  ${card.title}: alle Tags bereits vorhanden — keine Änderung`)
    continue
  }

  await mutate([{ patch: { id: card._id, set: { matchTags: merged } } }])
  console.log(`  ${card.title}: ${(card.matchTags ?? []).length} → ${merged.length} Tags (+${newTags.length})`)
  console.log(`    Hinzugefügt: ${newTags.join(', ')}`)
}

console.log('\n— Fertig. Re-run analyze-matching-distribution.mjs für Vergleich. —')
