/**
 * extend-quiz-tags.mjs
 *
 * Erweitert die Tag-Vektoren der Quiz-Antworten, damit das TF-IDF-Matching
 * die schwachen Cards (Brettspiele, Miniaturen, Solo-RPGs) überhaupt
 * erreicht. Bisher waren ihre kanonischen Tags (Tiefgang, Reflexion, Wissen,
 * Prozess, Hände, Logik, Verbindung, Gemeinschaft, Ausdruck, Neugier,
 * Entdeckung, Rückzug, Buch/Podcast, Nachmachen, Beobachtung, Routine,
 * Fokus, Wachstum, Imagination, Perfektion, Genuss, Individualität,
 * Optimierung, Planung, Regeln, Kommunikation, Lernen-durch-Austausch)
 * komplett im Quiz nicht abrufbar → Active-Tags-Normalisierung blieb tot.
 *
 * Plus: Bugfix solo-rpgs.matchTags hat "niedrige-Einstiegshürde" (Bindestrich)
 *       statt "niedrige Einstiegshürde" (Leerzeichen) wie im Quiz.
 */
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'uctk51pk',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

// Tag-Erweiterungen pro Antwort (additiv — bestehende Tags bleiben)
const extensions = {
  '50PnexPUlC46K55CtpoIhq': {
    // Q1: Was machst du, wenn du einen freien Abend hast?
    'Serie oder Film schauen':           ['Rückzug'],
    'Buch lesen oder Podcast hören':     ['Buch/Podcast', 'Tiefgang', 'Wissen', 'Rückzug', 'Reflexion', 'Imagination'],
    'Spielen – digital oder analog':     ['Logik', 'Fokus', 'Tiefgang', 'Regeln'],
    'Etwas Kreatives tun':               ['Ausdruck', 'Prozess', 'Hände', 'Individualität', 'Nachmachen'],
    'Freunde treffen':                   ['Kommunikation', 'Verbindung', 'Gemeinschaft'],
  },
  '50PnexPUlC46K55CtpoIkB': {
    // Q2: Was fasziniert dich mehr?
    'Eine komplexe Geschichte mit tiefen Charakteren': ['Tiefgang', 'Reflexion', 'Imagination'],
    'Ein kniffliges strategisches Problem lösen':      ['Logik', 'Optimierung', 'Planung', 'Fokus', 'Tiefgang'],
    'Eine neue Welt erkunden und entdecken':           ['Entdeckung', 'Neugier', 'Abenteuer', 'Imagination'],
    'Etwas von Grund auf erschaffen':                  ['Ausdruck', 'Prozess', 'Hände', 'Individualität', 'Perfektion'],
  },
  '50PnexPUlC46K55CtpoImW': {
    // Q3: Wie lernst du am liebsten etwas Neues?
    'Einfach loslegen und ausprobieren':         ['Neugier'],
    'Erst zuschauen, dann selbst nachmachen':    ['Nachmachen', 'Beobachtung', 'Prozess'],
    'Alles erst verstehen, dann anfangen':       ['Wissen', 'Tiefgang', 'Regeln', 'Planung', 'Fokus'],
    'Mit anderen zusammen lernen':               ['Kommunikation', 'Lernen-durch-Austausch', 'Gemeinschaft', 'Verbindung'],
  },
  '50PnexPUlC46K55CtpoIor': {
    // Q4: Was motiviert dich bei einem Hobby am meisten?
    'Abschalten und den Alltag vergessen':                 ['Rückzug', 'Genuss'],
    'Mich verbessern und Grenzen überwinden':              ['Wachstum', 'Fokus', 'Tiefgang', 'Perfektion', 'Wissen'],
    'Gemeinsam Zeit verbringen und Erinnerungen schaffen': ['Verbindung', 'Gemeinschaft', 'Kommunikation'],
    'Meiner Kreativität freien Lauf lassen':               ['Ausdruck', 'Prozess', 'Hände', 'Individualität'],
  },
  '50PnexPUlC46K55CtpoIrC': {
    // Q5: Wie viel Zeit willst du in dein Hobby investieren?
    'Spontan, wenn ich Lust habe':            ['Neugier'],
    'Regelmäßig, aber in überschaubaren Dosen': ['Routine', 'Verbindung'],
    'Richtig eintauchen, wenn ich dabei bin':   ['Tiefgang', 'Fokus', 'Wissen', 'Perfektion'],
  },
}

async function patchQuiz() {
  for (const [questionId, perAnswer] of Object.entries(extensions)) {
    const doc = await client.getDocument(questionId)
    if (!doc) { console.warn(`! ${questionId} nicht gefunden`); continue }

    const updatedAntworten = (doc.antworten ?? []).map((a) => {
      const extra = perAnswer[a.label]
      if (!extra) return a
      const existing = new Set((a.tags ?? []).map((t) => t.toLowerCase()))
      const merged = [...(a.tags ?? [])]
      for (const t of extra) {
        if (!existing.has(t.toLowerCase())) merged.push(t)
      }
      return { ...a, tags: merged }
    })

    await client.patch(questionId).set({ antworten: updatedAntworten }).commit()
    console.log(`✓ ${doc.frage}`)
    for (const a of updatedAntworten) {
      const extra = perAnswer[a.label]
      if (extra) console.log(`    + ${a.label}: +[${extra.join(', ')}]`)
    }
  }
}

async function fixSoloRpgsTag() {
  // "niedrige-Einstiegshürde" → "niedrige Einstiegshürde" (Quiz-Konvention)
  const cards = await client.fetch('*[_type=="sidequestCard" && slug.current=="solo-rpgs"]{_id,matchTags}')
  if (!cards?.length) return
  const card = cards[0]
  const fixed = (card.matchTags ?? []).map((t) =>
    t === 'niedrige-Einstiegshürde' ? 'niedrige Einstiegshürde' : t,
  )
  await client.patch(card._id).set({ matchTags: fixed }).commit()
  console.log(`✓ solo-rpgs.matchTags: 'niedrige-Einstiegshürde' → 'niedrige Einstiegshürde'`)
}

async function run() {
  console.log('=== Quiz-Tag-Erweiterung ===\n')
  await patchQuiz()
  console.log('\n=== Bugfix Solo-RPGs ===')
  await fixSoloRpgsTag()
  console.log('\nFertig. Bitte analyze-matching-distribution.mjs erneut laufen lassen.')
}

run()
