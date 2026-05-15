// Entfernt die v1-Felder aus allen sidequestCard-Dokumenten.
// Backup ist vorher in backups/v1-backup-*.json gesichert.
// Ausführen mit: node --env-file=.env.local unset-v1-fields.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN

if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env-Variablen. Start: node --env-file=.env.local unset-v1-fields.mjs')
  process.exit(1)
}

const V1_FIELDS_TO_REMOVE = ['einstiegsprodukte', 'empfohleneProdukte', 'medien', 'quests']

async function query(groq) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  const data = await res.json()
  if (data.error) throw new Error(JSON.stringify(data.error))
  return data.result
}

async function mutate(mutations) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${DATASET}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ mutations }),
  })
  const data = await res.json()
  if (data.error) throw new Error(JSON.stringify(data.error))
  return data
}

console.log('Lade alle Card-Dokumente (inkl. Drafts)…')
const cards = await query('*[_type == "sidequestCard"]{ _id, title }')
console.log(`  → ${cards.length} Card-Dokumente gefunden\n`)

if (cards.length === 0) {
  console.log('Keine Cards zum Bereinigen.')
  process.exit(0)
}

// Eine Mutation pro Card mit unset aller v1-Only-Felder
const mutations = cards.map((c) => ({
  patch: {
    id: c._id,
    unset: V1_FIELDS_TO_REMOVE,
  },
}))

console.log(`Entferne ${V1_FIELDS_TO_REMOVE.join(', ')} von ${mutations.length} Dokumenten…\n`)

const result = await mutate(mutations)
console.log(`✓ ${result.results?.length ?? 0} Mutationen ausgeführt`)

for (const c of cards) {
  console.log(`  - ${c.title ?? '(ohne Titel)'} (${c._id})`)
}

console.log('\nFertig. Die v1-Felder sind aus den Dokumenten entfernt.')
console.log('Backup liegt unter backups/v1-backup-*.json, falls Reaktivierung nötig wird.')
