// Aktualisiert den Q02-Body („Was diese Art Spiele/Hobby eigentlich ausmacht")
// auf den breiteren Default, der für alle Outcome Groups trägt.
//
// Aktuell: nur Brettspiele Q02 in Sanity (Anime/D&D/Miniaturen werden in den
// Markdown-Quellen aktualisiert und beim späteren Import übernommen).
//
// Ausführen mit: node --env-file=.env.local update-q02-breiter-default.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env. Start: node --env-file=.env.local update-q02-breiter-default.mjs')
  process.exit(1)
}

const API_URL = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${DATASET}`

let _kc = 0
const _k = () => `k${(++_kc).toString(36)}`

function pt(text) {
  return text.trim().split(/\n\s*\n/).map((para) => {
    const segments = []
    const regex = /\*\*([^*]+)\*\*/g
    let last = 0, m
    while ((m = regex.exec(para)) !== null) {
      if (m.index > last) segments.push({ text: para.slice(last, m.index), bold: false })
      segments.push({ text: m[1], bold: true })
      last = m.index + m[0].length
    }
    if (last < para.length) segments.push({ text: para.slice(last), bold: false })
    const children = segments.length > 0
      ? segments.map((s) => ({ _type: 'span', _key: _k(), text: s.text, marks: s.bold ? ['strong'] : [] }))
      : [{ _type: 'span', _key: _k(), text: para, marks: [] }]
    return { _type: 'block', _key: _k(), style: 'normal', children, markDefs: [] }
  })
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

// ─── Brettspiele Q02 — breiter Default ───────────────────────────────────────
const brettspieleQ02Body = pt(
`Wenn von einem „modernen Brettspiel" die Rede ist, geht es nicht um Monopoly. Aber auch nicht ausschließlich um schwergewichtige Strategie-Systeme — der Begriff umfasst eine Familie von Spielen, die sich in den letzten dreißig Jahren entwickelt hat und sehr unterschiedlich aussehen kann.

Drei Eigenschaften teilen sie alle.

**Sie sind gestaltet.** Hinter jedem Spiel steht ein:e konkrete:r Designer:in mit einer Vision — anders als bei klassischen Spielen, die jahrhundertelang von niemandem im Besonderen entwickelt wurden, sind moderne Brettspiele Autorenwerke. Du erkennst ihre Handschrift, wenn du anfängst, mehrere Spiele desselben Designers zu spielen.

**Niemand wird ausgeschlossen.** Du verlierst nicht in der Mitte und schaust den anderen drei Stunden zu. Die Spielzeit ist klar begrenzt — oft auf 20, 60, manchmal 120 Minuten. Was dazwischen passiert, ist Spiel; was danach passiert, ist Tischgespräch.

**Sie nehmen ihre Spieler:innen ernst.** Ob 20-minütiges Wortspiel mit sechs Leuten oder dreistündiges Tableau-Building zu dritt — sie setzen voraus, dass du gerne denkst, dass du Lust auf eine kleine Welt mit klaren Regeln und überraschender Tiefe hast.

Was diese drei Eigenschaften in deiner Spielart konkret bedeuten — wie tief, wie lange, wie sozial — wird in den nächsten Schritten klar. Hier geht es erstmal um die Grundlage: was alle modernen Brettspiele verbindet, bevor sie sich in unterschiedliche Richtungen aufspalten.`)

console.log('— Patche Brettspiele Q02 mit breitem Default —\n')

const result = await mutate([{
  patch: {
    id: 'quest-brettspiele-02',
    set: { 'defaultContent.body': brettspieleQ02Body },
  },
}])

console.log(`✓ ${result.results?.length ?? 0} Quest-Dokument aktualisiert`)
console.log(`  - quest-brettspiele-02 → neue defaultContent.body`)
console.log('\nFertig.')
