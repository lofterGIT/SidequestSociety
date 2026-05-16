/**
 * update-reflection-aborts.mjs
 *
 * Befüllt das reflectionAbort-Feld in allen reflect-Quests.
 * Jede Reflexion bekommt einen Abbruch-Pfad zurück zu einer früheren Quest
 * + optional Präferenz-Speicherung (negative Tags für das User-Profil).
 */
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'uctk51pk',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

const aborts = [
  {
    id: 'quest-anime-06',
    label: 'Diese Serie passt nicht — andere wählen',
    jumpToQuestOrder: 2,
    preferenceSavePrompt: false, // Nach nur einer Folge noch kein hartes Signal
  },
  {
    id: 'quest-anime-09',
    label: 'Anime ist nicht mein Format — Pfad neu wählen',
    jumpToQuestOrder: 2,
    preferenceSavePrompt: true, // Nach kompletter Serie ist das ein echtes Signal
  },
  {
    id: 'quest-brettspiele-09',
    label: 'Das Spiel war nicht meins — anderes wählen',
    jumpToQuestOrder: 5,
    preferenceSavePrompt: true,
  },
  {
    id: 'quest-dnd-09',
    label: 'Die Session war nichts — Setup neu denken',
    jumpToQuestOrder: 6,
    preferenceSavePrompt: false, // Eine Session kann am Tisch liegen, nicht am Hobby
  },
  {
    id: 'quest-magic-08',
    label: 'Magic ist nicht mein Spiel — Pfad überdenken',
    jumpToQuestOrder: 3,
    preferenceSavePrompt: true,
  },
  {
    id: 'quest-miniatur-12',
    label: 'Bemalen war nichts — anderen Pfad wählen',
    jumpToQuestOrder: 2,
    preferenceSavePrompt: true,
  },
  {
    id: 'quest-solo-rpgs-07',
    label: 'Solo-Spielen passt nicht — neu überlegen',
    jumpToQuestOrder: 3,
    preferenceSavePrompt: false, // Nach erster Session noch Chance auf zweite
  },
]

async function run() {
  console.log(`Patche ${aborts.length} reflect-Quests…\n`)
  for (const a of aborts) {
    try {
      await client
        .patch(a.id)
        .set({
          'defaultContent.reflectionAbort': {
            label: a.label,
            jumpToQuestOrder: a.jumpToQuestOrder,
            preferenceSavePrompt: a.preferenceSavePrompt,
          },
        })
        .commit()
      console.log(`✓ ${a.id} → zurück zu Q${String(a.jumpToQuestOrder).padStart(2, '0')} (savePrompt: ${a.preferenceSavePrompt})`)
    } catch (err) {
      console.error(`✗ ${a.id}: ${err.message}`)
    }
  }
  console.log('\nFertig.')
}

run()
