// Aktualisiert den `inhalt`-Feld (Inhaltlicher Einstieg) aller 6 Cards.
// Prinzip: Der inhalt eröffnet die Bandbreite des Hobbys und macht klar,
// dass die folgenden Schritte der Plattform helfen, die persönliche Spielart zu finden.
//
// Ausführen mit: node --env-file=.env.local update-inhalt-overview.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env. Start: node --env-file=.env.local update-inhalt-overview.mjs')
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

// ─── Inhaltliche Einstiege pro Card ──────────────────────────────────────────
// Jeder Text öffnet das Spektrum, statt eine Spielart festzulegen.
// Schluss-Absatz weist auf die Quest hin: dort findest du deinen Pfad.

const inhaltTexts = {
  // Brettspiele
  'jX6Ka2TIi7u2j1JautezkS': pt(
`„Brettspiele" ist ein weit gefasster Begriff. Er umfasst entspannte Familienspiele, dichte Strategie-Systeme, kooperative Erzählungen, abstrakte Eleganz und laute Partyspiele — alles unter einem Namen, alles in den letzten dreißig Jahren gewachsen.

Was diese Welt verbindet, ist nicht ein bestimmter Stil, sondern eine Haltung: Die Spiele nehmen ihre Spieler:innen ernst. Sie setzen voraus, dass du gerne denkst, dass du eine Stunde Aufmerksamkeit aufbringen kannst, dass du Lust auf eine kleine Welt mit klaren Regeln und überraschender Tiefe hast. Was sich konkret dahinter verbirgt, hängt davon ab, was du suchst — ein dreistündiges Tableau-Building zu zweit, ein zwanzigminütiges Wortspiel mit sechs Leuten, oder ein elegantes Duell zwischendurch.

Die folgende Side Quest hilft dir, deine Spielart zu finden. Im ersten Schritt klären wir gemeinsam, was zu dir passt — danach bekommst du eine konkrete Empfehlung und die ersten Schritte ins Hobby. Keine Optionsliste, sondern ein Einstieg.`),

  // Anime
  'FKHNFj2yDpiqbMG2ef7fPF': pt(
`„Anime" ist ein Medium, kein Genre — und genau das macht den Begriff so unscharf. Darunter liegen schreiende Action-Serien, kontemplative Filme über Land und Wetter, psychologische Thriller in europäischen Städten, romantische Komödien, philosophische Studien, historische Dramen. Alles in Japan produziert, alles in einer bestimmten visuellen und erzählerischen Tradition gewachsen — aber sonst haben diese Werke nicht mehr miteinander gemeinsam als amerikanische Filme von Pixar bis Scorsese.

Wer „Anime" sagt und Pokémon meint, hat einen Bruchteil gesehen. Wer „Anime" sagt und Studio Ghibli meint, einen anderen. Was das Medium dir bietet, hängt davon ab, was du suchst — Action und Wendepunkte, Atmosphäre und Stille, oder dichte erwachsene Erzählung.

Die folgende Side Quest hilft dir herauszufinden, welche Art Anime zu dir passt — und gibt dir einen konkreten Einstiegs-Titel, der zu dieser Vorliebe passt. Keine 100-Titel-Liste, sondern eine Empfehlung, mit der du heute Abend anfangen kannst.`),

  // D&D
  'hk5UyxH53cXmNDh0VdtfH5': pt(
`„Dungeons & Dragons" klingt nach einem klaren Ding — Würfel, Drachen, Charakterbögen. Aber das Spiel ist seit fünfzig Jahren in unterschiedliche Richtungen gewachsen. Manche Tische spielen es als Improv-Theater mit Würfeln, in dem Plot und Charaktere im Mittelpunkt stehen. Andere als taktisches Kampf-Puzzle, in dem jede Bewegung gerechnet wird. Wieder andere als kollaboratives Worldbuilding, bei dem die Welt selbst zur Hauptfigur wird.

Welche Variante D&D für dich wird, hängt davon ab, mit wem du spielst — und davon, was du suchst. Eine narrative Gruppe spielt komplett anders als eine taktische, und beide spielen anders als eine Sandbox-Gruppe. Dasselbe Regelwerk, völlig andere Erfahrung.

Die folgende Side Quest hilft dir herauszufinden, welche Art D&D zu dir passt. Im ersten Schritt klären wir die Spielart. Danach kommen die konkreten Schritte: wie du eine Gruppe findest, deinen ersten Charakter baust, deine erste Session erlebst.`),

  // Magic: The Gathering
  'Y9kYytWkpKkSNwzciHiIQE': pt(
`Magic ist seit 1993 das ungewöhnlichste Kartenspiel der Welt — eine Mischung aus Schach, Poker und Sammelkartenspiel, gewachsen über drei Jahrzehnte. Heute existiert es in mehreren parallelen Welten gleichzeitig. Manche Menschen spielen Casual und Commander: lange Partien zu viert, eigene Decks aus 100 Karten, sozialer Modus mit Persönlichkeit. Andere spielen kompetitiv im Standard-Format: optimierte 60-Karten-Decks, klare Meta-Hierarchien, turniertaugliches Spiel. Wieder andere spielen ausschließlich Limited: frische Karten in jeder Runde, kein Sammlungs-Druck, alle starten von Null.

Welche Variante Magic für dich wird, ist die zentrale Frage des Einstiegs. Die drei Welten überschneiden sich nur am Rand: die Decks sind anders, die sozialen Dynamiken sind anders, die Investitionen sind anders.

Die folgende Side Quest hilft dir herauszufinden, welche Magic-Art zu dir passt — bevor du dein erstes Deck baust. Danach bekommst du den konkreten Einstiegspfad: welche Karten, welches Format, welche erste Runde.`),

  // Miniatur-Bemalen
  'v3QjxFUYj3BVCCmE1XaPHE': pt(
`„Miniaturen bemalen" klingt nach einem klaren Ding — kleine Plastikfiguren, Pinsel, Farbtopf. Aber das Hobby ist breiter, als es wirkt. Manche Maler:innen lieben das Bemalen selbst — eine fast meditative Tätigkeit, die mit Spielen nichts zu tun haben muss. Andere bemalen ausschließlich für ihre D&D-Sessions oder für eine bestimmte Welt wie Warhammer 40K. Wieder andere recherchieren historische Uniformen und bemalen Römer oder Wikinger in epochengetreuer Akkuratesse.

Was alle teilen, ist die spezifische Form von Konzentration, die dieses Hobby fordert: eine Stunde an einem Detail. Aber was du dabei tust und wofür — Kunst, Spielbegleitung, ein Universum, eine Epoche — hängt davon ab, was dich anzieht.

Die folgende Side Quest hilft dir, deinen Einstieg zu finden. Im ersten Schritt klärst du, was dich am Hobby reizt. Danach folgt die konkrete Empfehlung: welche erste Figur, welche Farben, welche ersten Techniken.`),

  // Solo-RPGs (direct-content, intern homogen — aber trotzdem mit Bandbreite)
  'fkD5M1KKYhyQNDGpSL3tpo': pt(
`„Solo-RPG" klingt zunächst wie ein Widerspruch — ein Rollenspiel ohne Gruppe? Aber das Format hat sich in den letzten zehn Jahren still und stetig entwickelt und umfasst heute eine erstaunliche Bandbreite. Manche Solo-RPGs sind klassische Abenteuer-Spiele mit Würfeln und Notizbuch, in denen du eine Figur über viele Sitzungen begleitest. Andere sind Journaling-Spiele, in denen du als deine Figur tagebuchähnliche Einträge schreibst — über Jahre, Jahrhunderte oder ein einziges Leben. Wieder andere sind kartografische Spiele, in denen du eine Welt aufzeichnest, die nur in deinem Notizbuch existiert.

Was alle teilen, ist eine bestimmte Form von Aufmerksamkeit: du bist allein mit dir, einem Regelwerk und der Geschichte, die zwischen euch entsteht. Was das genau wird — ein Abenteuer, eine Reflexion, eine Erkundung — entscheidest du im Spielen.

Die folgende Side Quest führt dich durch deinen ersten Einstieg. Mit einem konkreten ersten System, den ersten Würfen, deiner ersten Sitzung. Sobald du das Format kennst, kannst du in andere Stile wechseln, je nachdem was dich gerade reizt.`),
}

// ─── Card-Titel zum Logging ──────────────────────────────────────────────────
const CARD_TITLES = {
  'jX6Ka2TIi7u2j1JautezkS': 'Moderne Brettspiele',
  'FKHNFj2yDpiqbMG2ef7fPF': 'Anime',
  'hk5UyxH53cXmNDh0VdtfH5': 'Dungeons & Dragons',
  'Y9kYytWkpKkSNwzciHiIQE': 'Magic: The Gathering',
  'v3QjxFUYj3BVCCmE1XaPHE': 'Miniatur-Bemalen',
  'fkD5M1KKYhyQNDGpSL3tpo': 'Solo-RPGs',
}

// ─── Execution ───────────────────────────────────────────────────────────────
console.log('— Inhaltliche Einstiege aktualisieren —\n')

const mutations = Object.entries(inhaltTexts).map(([id, inhalt]) => ({
  patch: { id, set: { inhalt } },
}))

const result = await mutate(mutations)
console.log(`✓ ${result.results?.length ?? 0} Cards aktualisiert\n`)

for (const id of Object.keys(inhaltTexts)) {
  console.log(`  - ${CARD_TITLES[id] ?? id}`)
}

console.log('\nFertig. Reload /cards/<slug> im Frontend, um die neuen Texte zu sehen.')
