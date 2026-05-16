/**
 * rebalance-quiz-tags-v2.mjs
 *
 * Zweite Iteration: ich hatte Q1.b, Q2.b, Q4.b, Q5.c zu stark angereichert,
 * was Solo-RPGs / Brettspiele / Miniaturen ans obere Ende drückt und
 * Anime / Magic / D&D auf <2% Top-1 schickt.
 *
 * Korrektur: einzelne Tags zurückrollen, damit die Verteilung wieder
 * ausgewogener wird. Bleibt: die wirklich card-spezifischen Anker
 * (Buch/Podcast, Rückzug, Reflexion, Logik, Optimierung, Hände, Prozess,
 * Verbindung, Gemeinschaft, Nachmachen, Routine, Imagination). Raus:
 * Tags, die als „universal-tief" wirken und alles dominieren (Tiefgang,
 * Wissen, Perfektion in den falschen Antworten).
 *
 * Plus: Inflation-Threshold ist parallel auf floor(n/2)+2 gelockert, damit
 * Tags wie „Weltenbau" / „Kreativität" (in 4/6 Cards) wieder zählen — das
 * hilft besonders Anime, D&D, Magic, Miniaturen.
 */
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'uctk51pk',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

// Tags, die aus bestimmten Antworten entfernt werden sollen
const removals = {
  '50PnexPUlC46K55CtpoIhq': {
    // Q1
    'Buch lesen oder Podcast hören': ['Tiefgang', 'Wissen', 'Imagination'],
    'Spielen – digital oder analog':  ['Tiefgang'],
  },
  '50PnexPUlC46K55CtpoIkB': {
    // Q2
    'Ein kniffliges strategisches Problem lösen': ['Tiefgang'],
    'Etwas von Grund auf erschaffen':              ['Perfektion'],
  },
  '50PnexPUlC46K55CtpoImW': {
    // Q3
    'Alles erst verstehen, dann anfangen': ['Tiefgang'],
  },
  '50PnexPUlC46K55CtpoIor': {
    // Q4
    'Mich verbessern und Grenzen überwinden': ['Tiefgang', 'Wissen'],
  },
  '50PnexPUlC46K55CtpoIrC': {
    // Q5
    'Richtig eintauchen, wenn ich dabei bin': ['Tiefgang', 'Wissen', 'Perfektion'],
  },
}

async function run() {
  console.log('=== Quiz-Tag-Rebalance (v2) ===\n')
  for (const [questionId, perAnswer] of Object.entries(removals)) {
    const doc = await client.getDocument(questionId)
    if (!doc) { console.warn(`! ${questionId} nicht gefunden`); continue }

    const updated = (doc.antworten ?? []).map((a) => {
      const remove = perAnswer[a.label]
      if (!remove) return a
      const removeSet = new Set(remove.map((t) => t.toLowerCase()))
      return { ...a, tags: (a.tags ?? []).filter((t) => !removeSet.has(t.toLowerCase())) }
    })

    await client.patch(questionId).set({ antworten: updated }).commit()
    console.log(`✓ ${doc.frage}`)
    for (const a of updated) {
      const remove = perAnswer[a.label]
      if (remove) console.log(`    − ${a.label}: −[${remove.join(', ')}]`)
    }
  }
  console.log('\nFertig.')
}

run()
