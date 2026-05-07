// Fixt den irreführenden "zwei Optionen" Untertitel der zweiten Quiz-Frage
// Ausführen mit: node --env-file=.env.local fix-quiz-subtitle.mjs
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Env fehlt. Start: node --env-file=.env.local fix-quiz-subtitle.mjs')
  process.exit(1)
}

async function query(groq) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2023-01-01/data/query/${DATASET}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  return res.json()
}

async function patch(id, set) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2023-01-01/data/mutate/${DATASET}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ mutations: [{ patch: { id, set } }] })
  })
  return res.json()
}

const { result } = await query(`*[_type == "quizQuestion" && untertitel == "Stell dir vor, du hast gerade zwei Optionen – für welche entscheidest du dich?"]{_id, frage, untertitel}`)
console.log('Gefundene Fragen:', result)

for (const frage of result) {
  const r = await patch(frage._id, {
    untertitel: 'Dein erster Impuls zählt – welche Option spricht dich mehr an?'
  })
  console.log(`Gepatcht: ${frage.frage}`, r)
}

console.log('Fertig!')
