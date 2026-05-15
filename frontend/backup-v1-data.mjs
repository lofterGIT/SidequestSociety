// Backup aller v1-Daten vor dem Schema-Cut.
// Speichert alle sidequestCard- und quizQuestion-Dokumente vollständig als JSON.
// Ausführen mit: node --env-file=.env.local backup-v1-data.mjs

import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN

if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env-Variablen. Start: node --env-file=.env.local backup-v1-data.mjs')
  process.exit(1)
}

async function query(groq) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  const data = await res.json()
  if (data.error) throw new Error(JSON.stringify(data.error))
  return data.result
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
const __dirname = dirname(fileURLToPath(import.meta.url))
const backupDir = join(__dirname, 'backups')
mkdirSync(backupDir, { recursive: true })

console.log('Sichere sidequestCard-Dokumente (inkl. v1-Felder)…')
const cards = await query('*[_type == "sidequestCard"]')
console.log(`  → ${cards.length} Cards gefunden`)

console.log('Sichere quizQuestion-Dokumente…')
const quiz = await query('*[_type == "quizQuestion"]')
console.log(`  → ${quiz.length} Fragen gefunden`)

console.log('Sichere creator-Dokumente…')
const creators = await query('*[_type == "creator"]')
console.log(`  → ${creators.length} Creator gefunden`)

const backup = {
  meta: {
    timestamp: new Date().toISOString(),
    projectId: PROJECT_ID,
    dataset: DATASET,
    note: 'v1-Backup vor Quest-Architektur-v2-Cut. Enthält vollständige Card-Dokumente inkl. quests, empfohleneProdukte, einstiegsprodukte, medien.',
  },
  sidequestCard: cards,
  quizQuestion: quiz,
  creator: creators,
}

const filename = join(backupDir, `v1-backup-${timestamp}.json`)
writeFileSync(filename, JSON.stringify(backup, null, 2), 'utf-8')
console.log(`\n✓ Backup gespeichert: ${filename}`)
console.log(`  Gesamt: ${cards.length} Cards · ${quiz.length} Quiz-Fragen · ${creators.length} Creator`)
