// Importiert die vollständige Brettspiele-Card auf v2-Schema.
// Quelle: content/cards/moderne-brettspiele.md
// Idempotent (createOrReplace + patch set) — Re-Runs überschreiben statt duplizieren.
//
// Ausführen mit: node --env-file=.env.local import-brettspiele-v2.mjs

// ─── ENV ─────────────────────────────────────────────────────────────────────
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env-Variablen. Start: node --env-file=.env.local import-brettspiele-v2.mjs')
  process.exit(1)
}

const API_URL = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${DATASET}`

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

// ─── HELPERS ─────────────────────────────────────────────────────────────────
let _keyCounter = 0
const _k = () => `k${(++_keyCounter).toString(36)}`

/** Konvertiert Multi-Paragraph-Text zu Portable-Text-Blöcken. Unterstützt **bold** inline. */
function pt(text) {
  return text.trim().split(/\n\s*\n/).map((para) => {
    const segments = []
    const regex = /\*\*([^*]+)\*\*/g
    let last = 0
    let m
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

// ─── IDs ─────────────────────────────────────────────────────────────────────
const CARD_ID = 'jX6Ka2TIi7u2j1JautezkS' // Moderne Brettspiele
const Q = (n) => `quest-brettspiele-${String(n).padStart(2, '0')}`

// ─── RECOMMENDATION-BAUSTEINE (wiederverwendbar) ─────────────────────────────
const REC = {
  castlesOfBurgundy: () => ({
    _type: 'recommendation',
    category: 'Castles of Burgundy',
    specificItem: 'Basisspiel von Stefan Feld (auch als Deluxe-Ausgabe verfügbar)',
    reasoning: pt(
`Castles of Burgundy ist der archetypische Eurogame. Würfelplatzierung mit echter Wahl, viele kleine Entscheidungen über eine Partie, hohe spielerische Tiefe bei überschaubarer Regelkomplexität. Es ist eines der am höchsten bewerteten Strategiespiele aller Zeiten — nicht weil es spektakulär ist, sondern weil sich jede Partie anders spielt.

Drei Eigenschaften machen es für den Einstieg besonders geeignet:

**Eine sehr starke Solo-Variante.** Du kannst es lernen, ohne sofort eine Gruppe zu organisieren. Das ist wichtig — viele neue Spieler:innen scheitern an der sozialen Organisation, nicht am Spiel selbst.

**Mechanisch dicht, thematisch ruhig.** Kein lautes Setting, keine Konfrontation, keine Eliminierung. Du sitzt am Tisch und denkst nach.

**Es belohnt Wiederholung.** Die zehnte Partie spielt sich besser als die erste. Die dreißigste besser als die zehnte. Wer gerne in Systeme eintaucht, findet hier ein passendes Spiel.`),
    pedagogicalNote: pt(
`Es existieren zwei Ausgaben: die Deluxe-Variante (gepresste Materialien, schöneres Beiwerk) und das Basisspiel (Stanzpappe, vollständig spielbar). Beide spielen identisch. Wenn dir Haptik wichtig ist, nimm die Deluxe. Andernfalls bleibt das Basisspiel die ökonomischere Wahl — die ersparten 30 € lassen sich ins zweite Spiel investieren.`),
    priceEstimate: 'ca. 40 € (Basis) bzw. 70 € (Deluxe)',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=castles+of+burgundy&tag=sideq-21' },
      { _key: _k(), _type: 'accessLink', label: 'Bei Spiele-Offensive', linkType: 'purchase', url: 'https://www.spiele-offensive.de/Produkt/Die-Burgen-von-Burgund.html' },
    ],
    alternatives: [
      {
        _key: _k(),
        _type: 'recommendationAlternative',
        category: 'Wingspan',
        specificItem: 'Grundspiel ohne Erweiterungen',
        whyAlternative: pt(`Wenn du visuell und atmosphärisch mehr brauchst und bereit bist, etwas Tiefe für Zugänglichkeit zu tauschen. Wingspan klickt in der ersten Partie, Castles of Burgundy erst in der dritten.`),
      },
      {
        _key: _k(),
        _type: 'recommendationAlternative',
        category: 'Concordia',
        specificItem: 'Basisspiel von Mac Gerdts',
        whyAlternative: pt(`Wenn du es kürzer und eleganter willst, dafür ohne dieselbe taktische Dichte. Concordia ist ein hervorragendes Spiel, didaktisch aber weniger nützlich, weil es einige der Mechaniken auslässt, die in tieferen Eurogames wiederkehren.`),
      },
    ],
  }),

  azul: () => ({
    _type: 'recommendation',
    category: 'Azul',
    specificItem: 'Basisspiel von Michael Kiesling (Spiel des Jahres 2018)',
    reasoning: pt(
`Azul ist mechanisch elegant — das Spiel erschließt sich in fünf Minuten — und gleichzeitig strategisch tief. Jede Entscheidung beeinflusst, was die anderen nehmen können. Es vereint zwei Eigenschaften, die selten zusammen vorkommen: 2018 wurde es Spiel des Jahres, und es steht in fast jeder Top-100-Liste der Eurogames. Optisch wunderschön — die Fliesen sind echte Kunststoff-Plättchen, kein Pappkarton.

Drei Gründe sprechen für Azul auf dem zugänglichen Pfad:

**Es klickt in Partie 1.** Eine zweite Partie ist nicht nötig, um zu verstehen, warum es Spaß macht.

**Es funktioniert mit jeder Konstellation.** Zu zweit wird es zu einem Duell, zu viert chaotischer und sozialer. Beide Modi sind gut.

**Es ist ästhetisch zugänglich.** Kein Setting, das Erklärung braucht. Du legst hübsche Fliesen — das ist es.`),
    priceEstimate: 'ca. 35 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=azul+brettspiel&tag=sideq-21' },
    ],
    alternatives: [
      { _key: _k(), _type: 'recommendationAlternative', category: 'Ticket to Ride', specificItem: 'Europa-Ausgabe (empfohlen)', whyAlternative: pt(`Wenn du es noch zugänglicher willst und ein klassisches Familienspiel-Gefühl bevorzugst.`) },
      { _key: _k(), _type: 'recommendationAlternative', category: 'Splendor', specificItem: 'Basisspiel', whyAlternative: pt(`Wenn du etwas mehr Optimierung willst (Karten kaufen, Engine bauen) und Setup-Minimalismus magst.`) },
    ],
  }),

  justOne: () => ({
    _type: 'recommendation',
    category: 'Just One',
    specificItem: 'Basisspiel (Spiel des Jahres 2019)',
    reasoning: pt(
`Just One ist das ideale Einstiegs-Partyspiel. Drei Gründe.

**Regeln erklärt in 90 Sekunden.** Du verlierst nicht 30 Minuten am Beginn des Abends.

**Funktioniert mit 3–7 Spieler:innen.** Egal, wer absagt oder spontan dazustößt — das Spiel skaliert.

**Es ist kooperativ, nicht kompetitiv.** Niemand verliert allein. Ihr verliert oder gewinnt gemeinsam, was die soziale Dynamik vollständig verändert.

Und: Es ist witzig. Nicht „strategisch interessant", sondern witzig. Menschen, die sonst Brettspiele meiden, mögen Just One.`),
    priceEstimate: 'ca. 25 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=just+one+brettspiel&tag=sideq-21' },
    ],
    alternatives: [
      { _key: _k(), _type: 'recommendationAlternative', category: 'Codenames', specificItem: 'Basisspiel', whyAlternative: pt(`Wenn du etwas mehr Struktur willst und Wortassoziation mit Strategie verbinden möchtest.`) },
      { _key: _k(), _type: 'recommendationAlternative', category: 'The Mind', specificItem: 'Basisspiel', whyAlternative: pt(`Wenn dich etwas Ungewöhnlicheres reizt — kein Reden erlaubt, nur Konzentration auf die Gruppe.`) },
    ],
  }),

  wingspanInspire: () => ({
    _type: 'recommendation',
    category: 'Wingspan',
    specificItem: 'Grundspiel, deutsche Ausgabe, ohne Erweiterungen',
    reasoning: pt(
`Wingspan ist die seltene Brücke zwischen ästhetischer Zugänglichkeit und echter spielerischer Tiefe. Du sammelst Vögel, baust Lebensräume auf und merkst nach drei Runden, dass jede Entscheidung Konsequenzen hat — ohne dass je das Gefühl entstanden wäre, ein Lehrbuch lesen zu müssen. Die illustrierten Vogelkarten geben dem Spiel eine Wärme, die anderen Eurogames fehlt. Ein idealer Einstieg, wenn du noch keine Richtung weißt — Wingspan deckt das Spektrum von „smart und zugänglich" bis „angenehm tief" zuverlässig ab.`),
    priceEstimate: 'ca. 55 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=wingspan&tag=sideq-21' },
    ],
    alternatives: [
      { _key: _k(), _type: 'recommendationAlternative', category: 'Azul', specificItem: 'Basisspiel', whyAlternative: pt(`Wenn dir die Tier-Thematik nichts gibt und du eher abstrakte Eleganz suchst.`) },
      { _key: _k(), _type: 'recommendationAlternative', category: 'Castles of Burgundy', specificItem: 'Basisspiel', whyAlternative: pt(`Wenn du sofort tiefer einsteigen willst und Ästhetik weniger wichtig ist.`) },
    ],
  }),

  scythe: () => ({
    _type: 'recommendation',
    category: 'Scythe',
    specificItem: 'Basisspiel von Jamey Stegmaier',
    reasoning: pt(`Asymmetrisch — jede Fraktion spielt sich anders. Mehr Konfrontation als Castles of Burgundy (Areal-Kontrolle, Mechs, Kämpfe), aber strategisch, nicht zufällig. Optisch das eindrucksvollste moderne Eurogame. Etwas länger (90–120 Min), etwas komplexer.`),
    priceEstimate: 'ca. 65 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=scythe+brettspiel&tag=sideq-21' },
    ],
    alternatives: [],
  }),

  concordia: () => ({
    _type: 'recommendation',
    category: 'Concordia',
    specificItem: 'Basisspiel von Mac Gerdts',
    reasoning: pt(`Eleganter und kürzer als Castles of Burgundy. 60–90 Min. Du spielst römische Händler:innen, baust Routen, optimierst Karten-Synergien. Fast keine Glücks-Komponente — alles ist sichtbare Entscheidung. Wenn du Castles of Burgundy magst, weil jede Entscheidung Konsequenzen hat, ist Concordia die nächste Stufe.`),
    priceEstimate: 'ca. 40 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=concordia+brettspiel&tag=sideq-21' },
    ],
    alternatives: [],
  }),
}

// ─── OUTCOME GROUPS ──────────────────────────────────────────────────────────
const outcomeGroups = [
  {
    _key: _k(), _type: 'outcomeGroup',
    key: 'smart-zugaenglich',
    label: 'Smart und zugänglich',
    shortDescription: 'Moderne Spiele mit klugen Mechaniken in 60–90 Minuten. Genug Tiefe für echte Entscheidungen, ohne dass ein Lehrbuch nötig wäre.',
    profileTagsBoost: ['Eleganz', 'Strategie-Light', 'Regelmäßig', 'Sozial', 'Mid-Weight', 'Visuell'],
    recommendation: REC.azul(),
  },
  {
    _key: _k(), _type: 'outcomeGroup',
    key: 'tiefe-strategie',
    label: 'Tiefe Strategie',
    shortDescription: 'Eurogames mit System-Tiefe. Spiele, die im Kopf bleiben, wenn der Abend vorbei ist.',
    profileTagsBoost: ['Strategie', 'Tiefgang', 'Optimierung', 'System-Mastery', 'Heavy', 'Solo-fähig'],
    recommendation: REC.castlesOfBurgundy(),
  },
  {
    _key: _k(), _type: 'outcomeGroup',
    key: 'mit-freunden-lachen',
    label: 'Mit Freunden, viel Lachen',
    shortDescription: 'Spiele, bei denen das Spielen weniger zählt als der Abend. Partyspiele, Social Deduction, Kooperatives.',
    profileTagsBoost: ['Sozial', 'Gruppe', 'Party', 'Kooperativ', 'Spontan', 'Low-Pressure'],
    recommendation: REC.justOne(),
  },
]

// ─── REFLECTION QUESTIONS (Pfad A) ───────────────────────────────────────────
const hint = (key, weight) => ({ _key: _k(), _type: 'outcomeGroupHint', outcomeGroupKey: key, weight })

const reflectionQuestions = [
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Welcher Abend klingt eher nach dir?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Sechs Leute, Pizza, ständiges Lachen. Keine Regelerklärung länger als drei Minuten, jede Runde unter einer halben Stunde. Am Ende weiß niemand mehr so genau, wer gewonnen hat.',
        outcomeGroupHints: [hint('mit-freunden-lachen', 1.0)],
        profileTagsBoost: ['Sozial', 'Spontan', 'Party'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Vier Leute, anderthalb Stunden, ein gutes Gespräch zwischendurch. Genug Tiefe für ein paar echte Entscheidungen, aber niemand braucht einen Notizblock.',
        outcomeGroupHints: [hint('smart-zugaenglich', 1.0)],
        profileTagsBoost: ['Eleganz', 'Sozial', 'Mid-Weight'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Drei Leute, drei Stunden, lange Stille zwischen den Zügen. Manchmal ein leises „Ah, jetzt verstehe ich, was du machst." Am Ende gewinnt jemand mit zwei Punkten Vorsprung.',
        outcomeGroupHints: [hint('tiefe-strategie', 1.0)],
        profileTagsBoost: ['Strategie', 'Tiefgang', 'Optimierung'],
      },
    ],
  },
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Was zieht dich eher an?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Die Idee selbst — was ich tue, fühlt sich besonders oder neu an.',
        outcomeGroupHints: [hint('smart-zugaenglich', 0.7), hint('mit-freunden-lachen', 0.3)],
        profileTagsBoost: ['Eleganz', 'Neugier'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Die Tiefe — wie viele Wege gibt es zu gewinnen, und wie weit kann ich besser werden?',
        outcomeGroupHints: [hint('tiefe-strategie', 1.0)],
        profileTagsBoost: ['Tiefgang', 'System-Mastery', 'Wachstum'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Die Atmosphäre — wer am Tisch sitzt, was wir reden, wie sich der Abend anfühlt.',
        outcomeGroupHints: [hint('mit-freunden-lachen', 1.0)],
        profileTagsBoost: ['Atmosphäre', 'Sozial', 'Verbindung'],
      },
    ],
  },
]

// ─── REFERENCE EXAMPLES (Pfad B) ─────────────────────────────────────────────
const REF = (title, subtitle, tags, hints) => ({
  _key: _k(), _type: 'referenceExample',
  title, subtitle, profileTagsBoost: tags, outcomeGroupHints: hints,
})

const referenceExamples = [
  REF('Catan', null, ['Klassiker', 'Strategie-Light'], [hint('smart-zugaenglich', 1.0)]),
  REF('Carcassonne', null, ['Tile-Laying', 'Mid-Weight', 'Klassiker'], [hint('smart-zugaenglich', 1.0)]),
  REF('Azul', '2018 — Spiel des Jahres', ['Abstrakt', 'Eleganz'], [hint('smart-zugaenglich', 1.0)]),
  REF('Ticket to Ride', null, ['Familienspiel', 'Einsteiger'], [hint('smart-zugaenglich', 1.0)]),
  REF('Codenames', null, ['Party', 'Word-Game'], [hint('mit-freunden-lachen', 1.0)]),
  REF('Wingspan', null, ['Engine-Building', 'Visuell', 'Mid-Weight'], [hint('smart-zugaenglich', 0.6), hint('tiefe-strategie', 0.4)]),
  REF('7 Wonders', null, ['Drafting', 'Mittel'], [hint('smart-zugaenglich', 0.5), hint('tiefe-strategie', 0.5)]),
  REF('Terraforming Mars', null, ['Heavy', 'Engine-Building'], [hint('tiefe-strategie', 1.0)]),
  REF('Pandemic', null, ['Kooperativ', 'Mittel'], [hint('mit-freunden-lachen', 0.6), hint('smart-zugaenglich', 0.4)]),
  REF('Just One', '2019 — Spiel des Jahres', ['Party', 'Kooperativ'], [hint('mit-freunden-lachen', 1.0)]),
]

// ─── CLOSING BRIDGE ──────────────────────────────────────────────────────────
const closingBridge = pt(
`Wenn du es bis hierher geschafft hast, hast du zwei oder drei Partien Castles of Burgundy gespielt, vermutlich noch ein zweites Spiel besorgt — und du beginnst zu ahnen, was an diesem Hobby anziehend ist.

An dieser Stelle eine Beobachtung — und einige Empfehlungen, die spezifisch auf dich passen, je nachdem was du sonst magst.

Die meisten Menschen, die in moderne Brettspiele einsteigen, kommen nicht aus Brettspielen. Sie kommen aus Schach. Aus Strategie-Computerspielen wie Civilization oder Crusader Kings. Aus historischer Lektüre. Aus Buchhaltung, aus der Programmierung, aus jedem Beruf, in dem Optimierung Freude bereitet.

Eurogames sprechen einen ganz bestimmten Denkmuskel an — den, der gerne Systeme durchdringt. Dieser Muskel ist bei vielen Menschen trainiert, nur ohne den passenden Spielplatz. Brettspiele sind dieser Spielplatz. Sie sind das einzige Format, in dem sich dieses Denken in 90 Minuten in echtem sozialen Kontext anwenden lässt. Nicht allein vor dem Bildschirm. Nicht abstrakt im Kopf. Sondern an einem Tisch, mit anderen Menschen, mit einem klaren Anfang und Ende.`)

// ─── QUEST CONTENT BUILDER ───────────────────────────────────────────────────
const buildContent = (parts) => ({
  _type: 'questContent',
  ...parts,
})

// Hilfsfunktion für Multi-Stage Checkpoints
const checkpoint = (label, note) => ({ _key: _k(), label, note })

// ─── QUEST-DEFINITIONEN ──────────────────────────────────────────────────────
const QUESTS = [
  // ── Q02 ──
  {
    _id: Q(2),
    title: 'Was diese Art Spiele eigentlich ausmacht',
    order: 2, phaseKey: 'verstehen', questType: 'read',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Wenn du an „Brettspiel" denkst, hast du wahrscheinlich Monopoly im Kopf. Drei Stunden Spielzeit, eine Person scheidet bankrott aus der Mitte aus, am Tisch ist die Stimmung gekippt. Das ist nicht das, wovon hier die Rede ist.

Die Spiele, um die es geht, sind in den letzten dreißig Jahren entstanden — meistens in Deutschland, weshalb sie international „Eurogames" heißen. Sie funktionieren nach einem anderen Prinzip.

**Niemand wird eliminiert.** Du verlierst nicht in der Mitte und schaust den anderen zu. Du spielst bis zum Ende.

**Glück spielt eine untergeordnete Rolle.** Würfel gibt es, aber sie entscheiden selten allein. Was zählt, sind deine Entscheidungen — welche Karte du nimmst, welche Aktion zuerst, welche Ressource du opferst.

**Das Spiel ist ein System, kein Wettrennen.** Du baust etwas auf. Eine Engine. Ein Tableau. Eine kleine Welt. Und du beobachtest, ob sie funktioniert.

Das ist der Grund, warum diese Spiele Menschen anziehen, die sich selbst nicht als „Spiele-Leute" sehen. Wer Schach mag, wer Strategie-Computerspiele spielt, wer beruflich optimiert — wer einmal ein gutes Eurogame gespielt hat, versteht warum.

Die typische Partie dauert 60 bis 120 Minuten. Du sitzt zu zweit, zu dritt, manchmal allein. Du redest zwischendurch. Niemand schreit. Am Ende liegt jemand vorn — meistens mit zwei oder drei Punkten Vorsprung — und niemand erinnert sich daran, wer in der dritten Runde welche Aktion gewählt hat. Aber jede:r am Tisch hat ein paar Entscheidungen getroffen, die im Kopf bleiben.

Falls du Brettspiele für etwas gehalten hast, das nur für Kinder oder Familien an Weihnachten gemacht ist — das gilt für Monopoly. Monopoly stammt aus dem Jahr 1935. Seitdem hat sich einiges verändert.`),
    }),
  },

  // ── Q03 ──
  {
    _id: Q(3),
    title: 'Schau einer Partie zu',
    order: 3, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 20, max: 40, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du selbst spielst, schau einmal zu. Kein Regeln-Tutorial. Eine echte Partie zwischen vier Menschen, mit Tischgespräch, Pausen und Reaktionen — so, wie sich ein Brettspielabend tatsächlich anfühlt.

Empfohlen ist ein Playthrough von **Shut Up & Sit Down** oder **The Dice Tower**. Beide Kanäle zeigen geschnittene oder live aufgezeichnete Partien, die das soziale Element ernst nehmen. Such auf YouTube nach „Wingspan Playthrough Shut Up & Sit Down" oder „Castles of Burgundy Dice Tower Playthrough".

**Achte beim Schauen auf folgende Punkte:**
Wie viel reden die Spieler:innen während des Zugs einer anderen Person? Wann lachen sie, und worüber? Wie lange überlegen sie pro Zug — und wie ist die Stimmung in den Pausen?

Du musst dabei keine Regel verstehen und nichts mitschreiben. Es geht ausschließlich um das Gefühl dafür, wie es aussieht, wenn vier Erwachsene 90 Minuten an einem Tisch sitzen und ein Spiel ernst nehmen, ohne es zu ernst zu nehmen.

Wenn nach zehn Minuten genug Eindruck gewonnen ist, kannst du die Quest abschließen.`),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Bei zugänglicheren Spielen lohnt sich der lange Playthrough weniger — die Grundidee erschließt sich in zehn Minuten. Statt 20–40 Minuten reicht ein **15-Minuten-Übersichtsvideo**.

Empfehlung: *Shut Up & Sit Down* — „How Wingspan Works" oder „Ticket to Ride Review". Format: geschnittenes Hands-On-Review, kein voller Playthrough.

Such auf YouTube den Kanal **Shut Up & Sit Down** und filter nach kurzen Review- oder „How it works"-Formaten.`),
        }),
      },
    ],
  },

  // ── Q04 ──
  {
    _id: Q(4),
    title: 'Wie sich eine erste Partie anfühlt',
    order: 4, phaseKey: 'verstehen', questType: 'read',
    estimatedDuration: { min: 3, max: 3, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Beim ersten Mal verstehst du die Hälfte nicht. Das ist normal. Eurogames haben oft fünfzehn Regeln, die alle gleichzeitig relevant sind. Niemand erfasst sie beim ersten Hören. Auch erfahrene Spieler:innen vergessen in einer neuen Partie zuverlässig drei Sachen.

Was du in der ersten Partie tatsächlich erlebst:

**Die ersten zwanzig Minuten fühlen sich an wie Vokabellernen.** Wo nehme ich das? Was kostet das? Wie zähle ich das? Du wirst regelmäßig nachfragen. Das gehört dazu.

**Irgendwann zwischen Minute 30 und 50 macht es klick.** Du erkennst, wofür die Mechanik gedacht ist. Du fängst an, Pläne zu machen, statt nur Aktionen abzuarbeiten.

**In der letzten Runde merkst du, was du anders gemacht hättest.** Das ist der Moment, in dem das Spiel anfängt, dich zu interessieren — am Ende, wenn es eigentlich zu spät ist.

**Beim Aufstehen denkst du: „Nochmal." Oder: „Nie wieder."** Beide Reaktionen sind valide.

Was du dir beim ersten Mal nicht abverlangen musst: gewinnen zu wollen, alles zu verstehen, über Strategie nachzudenken. Dein Ziel ist, einmal alle Mechaniken in Aktion zu sehen. Spiel intuitiv. Strategie kommt mit der zweiten Partie.

Die Erwartung, dass du beim ersten Mal verlierst und verwirrt bist, ist Teil der Erfahrung. Wer dir etwas anderes erzählt, hat seine erste Partie vergessen.`),
    }),
  },

  // ── Q05 ──
  {
    _id: Q(5),
    title: 'Wähl dein erstes Spiel',
    order: 5, phaseKey: 'einstieg', questType: 'decide',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`Du bist auf dem Tiefe-Strategie-Pfad. Hier ist eine Empfehlung — keine Auswahlliste.`),
      recommendation: REC.castlesOfBurgundy(),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(`Du bist auf dem zugänglichen Pfad. Hier ist eine Empfehlung, die in der ersten Partie klickt.`),
          recommendation: REC.azul(),
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(`Du bist auf dem sozialen Pfad. Die folgende Empfehlung funktioniert in praktisch jeder Runde.`),
          recommendation: REC.justOne(),
        }),
      },
    ],
  },

  // ── Q06 ──
  {
    _id: Q(6),
    title: 'Besorg dir das Spiel',
    order: 6, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Drei Wege zu deinem ersten Spiel, je nach gewünschter Verbindlichkeit und Budget.

**Weg 1: Kaufen — empfohlen für den langfristigen Einstieg.** Ein gutes Eurogame bleibt zehn Jahre in der Sammlung — die Ausgabe ist Investition, nicht Konsum.

**Weg 2: Im Brettspielcafé spielen — empfohlen zum Testen.** Brettspielcafés existieren in fast jeder mittelgroßen Stadt. Der Stundenpreis liegt bei 3–8 €; das Café stellt Spiele und Tische. Du kannst das Spiel zuerst spielen, bevor du es kaufst.

**Weg 3: Aus einer Spielebibliothek leihen.** Manche Stadtbibliotheken und Spielevereine verleihen Brettspiele kostenlos oder gegen einen kleinen Beitrag. Die Auswahl ist limitiert, aber populäre Titel sind oft im Bestand.

In Städten mit Brettspielcafé lohnt sich der Test vor dem Kauf. Bei klarer Affinität nach dem Probespiel folgt der Kauf. Andernfalls hat ein Café-Abend einen kleinen Geldbetrag gekostet und einen schönen Abend gegeben.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Suchverzeichnis: Brettspielcafés in Deutschland', linkType: 'venue', url: 'https://www.brettspielwelt.de/Hilfe/Spielecafes' },
      ],
    }),
  },

  // ── Q07 ──
  {
    _id: Q(7),
    title: 'Lern die Regeln',
    order: 7, phaseKey: 'einstieg', questType: 'read',
    estimatedDuration: { min: 30, max: 45, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Regeln zu lernen funktioniert bei diesen Spielen anders als bei Monopoly. Du wirst das Regelheft nicht einmal durchlesen und dann fehlerfrei spielen können. Du wirst einmal überfliegen, einmal ein Video anschauen, einmal anfangen — und während der ersten Partie weiterlernen.

**Werkzeug 1: Regelheft (15–20 Min)**
Lies das Regelheft einmal durch. Nicht auswendig lernen. Verschaff dir einen Überblick: Wie ist die Runde strukturiert? Was sind die Aktionen? Was zählt am Ende? Unklare Passagen überspringen — du kommst darauf zurück.

**Werkzeug 2: Regelvideo (15–25 Min)**
Empfohlene Kanäle: **Watch It Played** (Rodney Smith, englisch) — ruhig, didaktisch sauber. **JonGetsGames** (deutsch) — direkter Stil, hilfreich für die deutschen Begriffe.

Schau das Video mit dem Regelheft in der Hand. Wenn das Video an einer bestimmten Stelle ist, blätter zur entsprechenden Regel. Diese Kombination funktioniert am besten — Text gibt dir Präzision, Video gibt dir den Ablauf.

Erwarte nach dem Durchgang nicht, alle Regeln zu beherrschen. Es reicht, wenn du genug weißt, um die erste Partie nicht ständig nachschlagen zu müssen. Eine Lücke pro Regel ist normal.

**Wichtigster Hinweis:** Lies das Regelheft nicht vor dem Video, sondern nach dem Video. Das Video gibt dir den Ablauf, der Text präzisiert. Umgekehrt ist die Methode deutlich anstrengender.`),
    }),
  },

  // ── Q08 ──
  {
    _id: Q(8),
    title: 'Find Mitspieler:innen',
    order: 8, phaseKey: 'einstieg', questType: 'social-organize',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`An dieser Stelle scheitern die meisten neuen Spieler:innen — nicht am Spiel, sondern an der Organisation. Drei Wege, je nach Ausgangslage.

**Weg 1: Solo-Modus.** Castles of Burgundy hat eine ausgezeichnete Solo-Variante. Du spielst gegen ein vereinfachtes Karten-System, brauchst keine Verabredung und kannst das Spiel in deinem eigenen Tempo lernen. Etwa 60 Minuten pro Partie.

**Weg 2: Eine andere Person — Partner:in, Geschwister, ein:e Freund:in.** Zu zweit ist die Partie schnell (45–60 Min), ruhig und sehr gut spielbar. Du brauchst niemanden, die das Spiel bereits kennt — die andere Person lernt mit dir.

**Weg 3: Kleine Gruppe (3–4 Personen).** Für den vollen Effekt. Castles of Burgundy spielt sich zu dritt am besten. Sozial aufwendiger, aber lohnenswert.

Falls keine Zusage kommt, ist der Solo-Modus die nächstbeste Wahl. Diese Option ist gleichwertig — du verlierst inhaltlich nichts.`),
      socialHelpers: [
        {
          _key: _k(), _type: 'socialHelper',
          helperType: 'wording-template',
          title: 'Formulierungsvorlage: So fragst du, ohne dass es nach Pflicht klingt',
          content: pt(
`„Ich habe mir ein neues Brettspiel besorgt — Castles of Burgundy. Lust auf einen ruhigen Abend? 90 Minuten, kein Druck, ich lerne es auch erst. Würde mich freuen, wenn du dabei bist."

Drei Elemente sind wichtig:
„Ich lerne es auch erst" — nimmt den Druck heraus, etwas können zu müssen.
„Kein Druck" — markiert den Abend als gemeinsame Zeit, nicht als Wettkampf.
„90 Minuten" — gibt einen klaren Rahmen.`),
        },
      ],
    }),
  },

  // ── Q09 ──
  {
    _id: Q(9),
    title: 'Erste Partie',
    order: 9, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Vor der ersten Partie drei Dinge, die schief gehen werden — und warum das produktiv ist.

**1. Du wirst Aktionen vergessen.** Erfahrene Spieler:innen vergessen pro Partie zwei bis drei Möglichkeiten. Du wirst mehr vergessen. Das spielt keine Rolle. Nach der Partie kannst du nachschauen, was du übersehen hast, und es beim nächsten Mal anders machen.

**2. Du wirst eine Strategie versuchen, die nicht funktioniert.** Das ist der Lerneffekt. Wer in Partie 1 gewinnt, hat zufällig die passende Mechanik gewählt. Wer in Partie 1 verliert, weiß in Partie 2 was funktioniert. Verlieren ist hier produktiver als gewinnen.

**3. Du wirst dich fragen, warum du das eigentlich machst.** Etwa in Minute 40, wenn das System noch nicht greifbar ist und alle anderen bereits Punkte zählen. Bleib dran. Der Klick kommt in der Regel in der letzten Runde.`),
      tipps: [
        'Das Regelheft liegt neben dir. Nachschlagen ist nicht peinlich.',
        'Falls jemand am Tisch erfahrener ist, frag bewusst nach. Niemand wird genervt sein.',
        'Pausen zwischen den Runden sind legitim, wenn du sie brauchst.',
        'Etwas zu trinken und zu essen ist sinnvoll. Es sind 90 Minuten.',
      ],
      completionHint: 'Wenn die Partie zu Ende ist, schließ die Quest ab. Reflektiere nicht direkt im Anschluss — schlaf eine Nacht darüber.',
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        titleOverride: 'Erster Spieleabend',
        content: buildContent({
          body: pt(
`Auf diesem Pfad spielst du nicht eine Partie — du veranstaltest einen Abend. Mehrere kurze Spiele hintereinander, mit Pausen, Snacks, Gesprächen dazwischen.

Empfohlener Ablauf: 30 Min Ankommen → 20 Min Just One → 5 Min Pause → 20 Min Codenames (oder zweite Just-One-Runde) → 5 Min Pause → 20 Min ein anderes Spiel → offenes Ende.

**Drei Dinge, die schief gehen werden:**

**Eine Person wird Just One nicht mögen.** Möglicherweise zu schüchtern, möglicherweise Wortspiele unsympathisch. Plan ein Alternativspiel ein (Codenames oder Hitster).

**Es wird kürzer als geplant.** Party-Spiele brennen schnell aus — nach zwei Stunden ist meist Schluss. Plan nicht zu viel ein.

**Am nächsten Tag erinnerst du dich eher an die Gespräche als an die Spiele.** Das ist die Funktion dieser Spielart, kein Mangel.`),
        }),
      },
    ],
  },

  // ── Q10 ──
  {
    _id: Q(10),
    title: 'Reflektion',
    order: 10, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`Reflektion direkt nach der Partie ist meist nicht produktiv — du bist erschöpft, das Spiel klebt noch im Kopf. Am nächsten Tag funktioniert es besser. Drei Fragen.`),
      reflectionPrompts: [
        {
          _key: _k(),
          prompt: 'Was hat sich überraschend angefühlt?',
          framing: 'Nicht überraschend gut oder schlecht — einfach: was hattest du nicht erwartet? Manchmal ist es eine Mechanik, manchmal die soziale Situation, manchmal eine Empfindung.',
        },
        {
          _key: _k(),
          prompt: 'Welche Entscheidung würdest du anders treffen?',
          framing: 'Nicht „welche Entscheidung war falsch" — das weißt du oft nicht. Eher: welche Möglichkeit hast du gar nicht versucht, die du beim nächsten Mal probieren würdest?',
        },
        {
          _key: _k(),
          prompt: 'Was hat Spaß gemacht, was war anstrengend?',
          framing: 'Beides ist wichtig. Was Spaß gemacht hat, zeigt dir, welche Spielarten dir liegen. Was anstrengend war, zeigt dir, wo dein Engpass liegt. Beides ist diagnostisch.',
        },
      ],
      completionHint: 'Wenn du magst, halt die Antworten in zwei oder drei Sätzen schriftlich fest. Notizen helfen, weil du beim zweiten Spiel auf sie zurückkommen kannst.',
    }),
  },

  // ── Q11 ──
  {
    _id: Q(11),
    title: 'Zweite Partie',
    order: 11, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Die zweite Partie unterscheidet sich von der ersten. Du weißt jetzt, was du tust. Du verstehst die Sequenz der Runden, du erinnerst dich an die wichtigen Aktionen, du planst zwei Züge im Voraus statt einen.

**Was meistens passiert:** Etwa in der dritten oder vierten Runde wird deutlich, dass das Spiel im Kern einfach ist. Du wirst auf einmal effizienter. Möglichkeiten, die in der ersten Partie unsichtbar waren, treten hervor. Spieler:innen nennen das den Klick — den Moment, in dem das System anfängt, Sinn zu ergeben.

**Wenn der Klick eintritt:** Bleib im Modus. Konzentriere dich auf eine Strategie, die du in Partie 1 nicht versucht hast. Optimiere etwas, das du zuvor ignoriert hattest. Beobachte, was passiert.

**Wenn der Klick nicht eintritt:** Auch das ist legitim. Manche Spiele brauchen drei oder vier Partien. Wenn du nach der dritten Partie noch denkst „Ich verstehe nicht, warum Menschen das mögen" — dann ist Castles of Burgundy nicht dein Spiel. Das ist eine wertvolle Information, keine Niederlage.`),
      tipps: [
        'Versuch, das Regelheft nicht zu öffnen. Spiel intuitiv. Bei Unklarheit nachfragen oder eine Entscheidung treffen und nach der Partie nachschlagen.',
        'Falls die Mitspieler:innen aus Partie 1 wieder dabei sind: günstig. Sie sind ungefähr auf demselben Stand.',
        'Im Solo-Modus die Schwierigkeit um eine Stufe erhöhen.',
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: true,
      },
    ],
  },

  // ── Q12 ──
  {
    _id: Q(12),
    title: 'Find deine Community',
    order: 12, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 15, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Drei Anlaufstellen, in steigender Verbindlichkeit. Eine reicht.

**1. BoardGameGeek (BGG)**
Die Datenbank für alles, was Brettspiel ist. Kostenloses Profil, Eintragen der eigenen Spiele, Bewertungen, Foren, Strategieartikel. Kein klassisches Social-Network — du musst niemandem folgen. BGG ist die Quelle, wenn die Frage lautet „Was passt zu Castles of Burgundy?" oder „Was sind die besten Spiele für zwei Spieler:innen?".

**2. Lokal — Brettspielcafé, Spieleverein, Stammtisch.**
Viele deutsche Städte haben einen Brettspielcafé-Stammtisch oder einen Spieleverein, der sich regelmäßig trifft. Eintritt ist meist kostenlos oder symbolisch. Der Vorteil: Du spielst Spiele, die du nicht kaufen willst — und triffst Menschen, die genauer als das Internet wissen, was zu dir passt.

**3. Online — Discord & Reddit.**
Für textbasierte Kommunikation: r/boardgames (englisch, größter Subreddit), r/Brettspiele (deutsch, freundliche Atmosphäre), Brettspielwelt Discord (deutschsprachig, regelmäßige Online-Runden).

**Pragmatische Empfehlung:** Starte mit BGG. Es ist passiv (kein Reden nötig) und liefert den größten Nutzen. Lokale Gruppen kommen später, sobald das Hobby fest etabliert ist.`),
      socialHelpers: [
        {
          _key: _k(), _type: 'socialHelper',
          helperType: 'tool',
          title: 'BoardGameGeek-Profil einrichten',
          content: pt(`Profil anlegen: 5 Minuten. Username genügt, weder Bio noch Foto sind nötig. Trag deine bisherigen Spiele ein und nutze die „Recommendations"-Engine für deinen nächsten Kauf.`),
          externalLink: 'https://boardgamegeek.com/register',
        },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad spielt BGG eine geringere Rolle. Wichtiger ist die Frage: „Mit wem spielst du regelmäßig?"

Party- und Sozialspiele leben von wiederholten Abenden mit denselben Menschen. Drei Schritte:

**1. Identifiziere 3–5 Personen, die deinen ersten Abend mochten.** Notier dir die Namen.
**2. Vereinbar den nächsten Abend in zwei bis drei Wochen.** Konkretes Datum, konkrete Personen.
**3. Wenn zwei aufeinanderfolgende Abende stattfinden, hast du eine etablierte Runde.**

Online-Communities sind hier weniger wichtig. Wenn Empfehlungen für neue Spiele gefragt sind, genügt r/boardgames in der Kategorie „best party games 2024".`),
        }),
      },
    ],
  },

  // ── Q13 ──
  {
    _id: Q(13),
    title: 'Dein zweites Spiel',
    order: 13, phaseKey: 'vertiefen', questType: 'decide',
    estimatedDuration: { min: 10, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Dein zweites Spiel hängt davon ab, was dich an Castles of Burgundy interessiert hat. Drei Pfade, je nach Resonanz.

**Pfad A — Du mochtest das Tableau-Building und die kleinen Entscheidungen:** Concordia.
**Pfad B — Du mochtest die thematische Welt und das Bauen:** Wingspan.
**Pfad C — Du mochtest die Tiefe, willst aber mehr Konfrontation:** Scythe.

Falls die Entscheidung schwerfällt: Wingspan. Es ist das Spiel, das die meisten nach Castles of Burgundy als zweites kaufen. Es funktioniert in mehr Situationen, mit mehr Mitspieler:innen, mit weniger Vorbereitung.`),
      recommendation: REC.scythe(),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad geht es nicht um Tiefe, sondern um **Breite**. Drei Spiele für unterschiedliche Situationen, keine Vertiefungs-Reise.

**Splendor** für Optimierung-Light.
**Ticket to Ride** für Familienabende.
**Codenames** für Partyabende mit Brettspiel-Anteil.

Auf dem Pfad „Smart und zugänglich" willst du eine Sammlung aufbauen, die für jeden Anlass etwas bietet.`),
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Fokus: **Themen, nicht Komplexitäts-Stufen**.

„Co-op, das härter ist": The Crew, Just One: Big Box.
„Social Deduction tiefer": The Resistance, Werwolf-Varianten.
„Storytelling-Spiele": Dixit, Mysterium.
„Musik / Pop-Kultur": Hitster, Wavelength.`),
        }),
      },
    ],
  },

  // ── Q14 ──
  {
    _id: Q(14),
    title: 'Geh in die Tiefe',
    order: 14, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Wenn du es bis hierher geschafft hast, hast du zwei oder drei Partien Castles of Burgundy gespielt, vermutlich noch ein zweites Spiel besorgt — und du beginnst zu ahnen, was an diesem Hobby anziehend ist.

Die meisten Menschen, die in moderne Brettspiele einsteigen, kommen nicht aus Brettspielen. Sie kommen aus Schach. Aus Strategie-Computerspielen wie Civilization oder Crusader Kings. Aus historischer Lektüre. Aus Buchhaltung, aus der Programmierung, aus jedem Beruf, in dem Optimierung Freude bereitet.

Eurogames sprechen einen ganz bestimmten Denkmuskel an — den, der gerne Systeme durchdringt. Dieser Muskel ist bei vielen Menschen trainiert, nur ohne den passenden Spielplatz. Brettspiele sind dieser Spielplatz.

**Wenn du Schach magst:** Schau dir **Tigris & Euphrates** an. Es ist das Schach unter den Eurogames — abstrakt, fast kein Glück, lange Denkzeiten.

**Wenn du Strategie-Computerspiele magst:** **Twilight Imperium** (4. Edition). 6–8 Stunden, 4–6 Spieler:innen, Sci-Fi. Das Brettspiel-Äquivalent zu Civilization.

**Wenn du historisch interessiert bist:** Die Spiele von **Cole Wehrle** — Pax Pamir, Root, Oath. Asymmetrische historische Spiele, die echte Konflikte modellieren.

**Wenn du eher narrativ bist:** **Pandemic Legacy**. Über 12–24 Sitzungen eine zusammenhängende Geschichte, mit dauerhaften Veränderungen auf dem Spielbrett.

**Wenn du eher künstlerisch denkst:** **Photosynthesis** oder **Spirit Island**. Beide haben eine ungewöhnliche Ästhetik, beide bauen Welten auf eine Weise auf, die mehr an Skulptur erinnert als an Strategie.

Das ist der Punkt, an dem du das Hobby gefunden hast. Was als nächstes kommt, kommt von dir.`),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Die Bridge zielt auf **Anlässe und soziale Situationen**, nicht auf Mechanik-Tiefe.

**Für deine Familie an Weihnachten:** Ticket to Ride, Carcassonne.
**Für einen entspannten Abend zu zweit:** Patchwork, Targi.
**Für etwas, das jede:r mitspielen kann ohne Erklärung:** Codenames, Just One.
**Wenn du irgendwann in die nächste Stufe willst:** Wingspan.

Das ist der Punkt, an dem du das Hobby gefunden hast.`),
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Die Bridge zielt auf **das, was Spiele für Gruppen leisten können**.

**Du willst, dass deine Familie an Weihnachten zusammen lacht:** Just One, Codenames, Hitster.
**Du willst, dass dein Stammtisch sich mit anderen Themen beschäftigt:** Wavelength, The Mind.
**Du willst Geschichten erzählen statt zu gewinnen:** Dixit, Mysterium, Once Upon a Time.
**Du willst irgendwann mal etwas strategischer:** Codenames Duet, Wingspan (Übergang zum Pfad „Smart und zugänglich").

Was diese Spiele leisten, leisten keine anderen Medien. Ein Abend mit Just One ist nicht ersetzbar durch einen Abend mit Netflix. Darin liegt der Wert.`),
        }),
      },
    ],
  },
]

// ─── EXECUTION ───────────────────────────────────────────────────────────────
async function main() {
  console.log('— Brettspiele v2-Import —\n')

  // Schritt 1: Alle Quest-Dokumente createOrReplace
  console.log(`Erstelle/aktualisiere ${QUESTS.length} Quest-Dokumente…`)
  const questMutations = QUESTS.map((q) => ({
    createOrReplace: {
      _id: q._id,
      _type: 'quest',
      title: q.title,
      slug: { _type: 'slug', current: q._id.replace('quest-', '') },
      card: { _type: 'reference', _ref: CARD_ID },
      phaseKey: q.phaseKey,
      order: q.order,
      questType: q.questType,
      estimatedDuration: q.estimatedDuration,
      progressType: q.progressType,
      socialThreshold: q.socialThreshold,
      defaultContent: q.defaultContent,
      ...(q.variants?.length ? { variants: q.variants } : {}),
    },
  }))

  const questResult = await mutate(questMutations)
  console.log(`  ✓ ${questResult.results?.length ?? 0} Quests erstellt/aktualisiert`)
  for (const q of QUESTS) console.log(`    - ${String(q.order).padStart(2, '0')} ${q.title}`)

  // Schritt 2: Card patchen mit allen v2-Feldern + Quest-Referenzen
  console.log(`\nAktualisiere Card-Dokument ${CARD_ID}…`)
  const questRefs = QUESTS.map((q) => ({ _key: _k(), _type: 'reference', _ref: q._id }))

  const patchResult = await mutate([{
    patch: {
      id: CARD_ID,
      set: {
        firstQuestType: 'subcategory-quiz',
        outcomeGroups,
        reflectionQuestions,
        referenceExamples,
        inspireMeRecommendation: REC.wingspanInspire(),
        closingBridge,
        quests: questRefs,
      },
    },
  }])

  console.log(`  ✓ Card aktualisiert`)
  console.log(`    - firstQuestType: subcategory-quiz`)
  console.log(`    - ${outcomeGroups.length} Outcome Groups`)
  console.log(`    - ${reflectionQuestions.length} Reflection Questions`)
  console.log(`    - ${referenceExamples.length} Reference Examples`)
  console.log(`    - 1 Inspire-Me-Empfehlung`)
  console.log(`    - ${questRefs.length} Quest-Referenzen verknüpft`)

  console.log('\n— Fertig. Öffne /studio → Moderne Brettspiele → Quest-Architektur-v2-Felder —')
}

main().catch((err) => {
  console.error('\nFehler beim Import:', err)
  process.exit(1)
})
