// Importiert die Magic: The Gathering-Card auf v2.
// 11 Quest-Dokumente (Q02–Q12), subcategory-quiz mit 3 Pfaden.
// Ausführen: node --env-file=.env.local import-magic-v2.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) { console.error('Env fehlt'); process.exit(1) }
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

const CARD_ID = 'Y9kYytWkpKkSNwzciHiIQE'
const Q = (n) => `quest-magic-${String(n).padStart(2, '0')}`

const REC = {
  commanderPrecon: () => ({
    _type: 'recommendation',
    category: 'Commander Precon Deck',
    specificItem: 'Aktuelles Wizards-Commander-Precon (~50 €). Empfohlen: Commander Masters oder aktuelle Murders at Karlov Manor Commander-Variante',
    reasoning: pt(`Pre-built, balanciert, sofort spielbar. Casual Commander ist das einladendste Format der Magic-Welt — 100-Karten-Decks, vier Spieler:innen, lange Partien (60-90 Min), starker sozialer Modus. Du spielst aus einem fertigen Deck und kannst nach 2-3 Partien anfangen, einzelne Karten zu tauschen. Kein Sammlungsdruck, kein Meta-Stress.`),
    priceEstimate: 'ca. 50 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Cardmarket', linkType: 'purchase', url: 'https://www.cardmarket.com/de/Magic/Products/Search?searchString=commander+precon' },
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=mtg+commander+precon&tag=sideq-21' },
    ],
    alternatives: [],
  }),
  arenaStandard: () => ({
    _type: 'recommendation',
    category: 'MTG Arena',
    specificItem: 'Digitale Plattform (kostenlos) + Starter Kit oder New Player Experience',
    reasoning: pt(`Magic Arena ist die effizienteste Tür in den kompetitiven Modus. Kostenlos downloadbar, du startest mit einer Anzahl kostenloser Standard-Decks und kannst über das Color-Challenge-System ein erstes optimiertes Deck zusammenbauen. Anders als Papier-Magic kostet dich der Einstieg keine 100+ €. Wer Standard-Turniere spielen will, übt zuerst hier, bevor er physisch kauft.`),
    priceEstimate: 'kostenlos (Premium-Optionen ab 5 €/Monat)',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'MTG Arena herunterladen', linkType: 'stream', url: 'https://magic.wizards.com/de/mtgarena/download' },
    ],
    alternatives: [],
  }),
  fnmDraft: () => ({
    _type: 'recommendation',
    category: 'Friday Night Magic — Draft',
    specificItem: 'Wöchentlicher Draft-Event in deinem lokalen Hobby-Laden (~15-20 €)',
    reasoning: pt(`Limited Magic — Draft im speziellen — ist die ehrlichste Art, das Spiel zu erleben. Acht Spieler:innen sitzen am Tisch, jede:r öffnet drei Booster-Packs, drafted (wählt) Karten daraus, baut ein 40-Karten-Deck, spielt drei Runden gegen die anderen. Alle starten gleich, niemand hat Sammlungs-Vorteil, kein Meta-Druck. Eintritt: ~15-20 € — und du behältst alle gedrafteten Karten am Ende.`),
    priceEstimate: '15-20 € pro Event',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Lokales WPN-Geschäft finden', linkType: 'venue', url: 'https://locator.wizards.com/' },
    ],
    alternatives: [],
  }),
}

const hint = (key, weight) => ({ _key: _k(), _type: 'outcomeGroupHint', outcomeGroupKey: key, weight })

const outcomeGroups = [
  {
    _key: _k(), _type: 'outcomeGroup', key: 'casual-commander',
    label: 'Casual und Commander',
    shortDescription: 'Lange Partien zu viert, 100-Karten-Decks, sozialer Modus. Persönlichkeit über Optimierung.',
    profileTagsBoost: ['Sozial', 'Gruppe', 'Narrativ', 'Charaktertiefe', 'Tiefgang', 'Verbindung', 'Regelmäßig'],
    recommendation: REC.commanderPrecon(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'competitive-standard',
    label: 'Competitive und Standard',
    shortDescription: 'Optimierte 60-Karten-Decks, klare Meta-Hierarchien, turniertaugliches Spiel.',
    profileTagsBoost: ['Strategie', 'Optimierung', 'Wettbewerb', 'Herausforderung', 'Tiefgang', 'System-Mastery', 'Intensiv'],
    recommendation: REC.arenaStandard(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'limited-draft',
    label: 'Limited und Draft',
    shortDescription: 'Frische Karten in jeder Runde, kein Sammlungs-Druck, alle starten von Null.',
    profileTagsBoost: ['Strategie', 'Spontan', 'Sozial', 'Optimierung', 'niedrige-Einstiegshürde', 'Wachstum'],
    recommendation: REC.fnmDraft(),
  },
]

const reflectionQuestions = [
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Welcher Magic-Abend klingt eher nach dir?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Vier Leute, drei Stunden, jede:r spielt sein eigenes Deck mit eigener Persönlichkeit. Niemand gewinnt schnell, der Abend lebt von Geschichten und Politik am Tisch.',
        outcomeGroupHints: [hint('casual-commander', 1.0)],
        profileTagsBoost: ['Sozial', 'Narrativ'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Zwei Stunden Solo-Üben gegen die KI, dann ein gemeldetes Turnier mit klarer Meta. Du analysierst Match-ups, optimierst deine Listen, willst die nächste Stufe erreichen.',
        outcomeGroupHints: [hint('competitive-standard', 1.0)],
        profileTagsBoost: ['Optimierung', 'Wettbewerb'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Acht Leute im Laden, jede:r öffnet drei Booster, eine Stunde Draft + drei Match-Runden. Kein Vorwissen über das Meta nötig, alle starten gleich. Am Ende nimmst du deine Karten mit.',
        outcomeGroupHints: [hint('limited-draft', 1.0)],
        profileTagsBoost: ['Spontan', 'Sozial'],
      },
    ],
  },
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Was reizt dich an Magic am meisten?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Decks zu bauen, die meine Persönlichkeit zeigen — meine Lieblings-Karten, mein Lieblings-Commander, meine Geschichten.',
        outcomeGroupHints: [hint('casual-commander', 1.0)],
        profileTagsBoost: ['Charaktertiefe', 'Erschaffen'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Ein System zu durchdringen, in dem jede Karte gegen jede andere gewichtet ist. Die richtige Antwort zur richtigen Zeit zu kennen.',
        outcomeGroupHints: [hint('competitive-standard', 1.0)],
        profileTagsBoost: ['System-Mastery', 'Tiefgang'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Jedes Mal mit anderen Karten zu spielen. Aus dem, was vor mir liegt, das beste machen.',
        outcomeGroupHints: [hint('limited-draft', 1.0)],
        profileTagsBoost: ['Wachstum', 'Spontan'],
      },
    ],
  },
]

const REF = (title, subtitle, tags, hints) => ({
  _key: _k(), _type: 'referenceExample', title, subtitle, profileTagsBoost: tags, outcomeGroupHints: hints,
})
const referenceExamples = [
  REF('Hearthstone', 'Digitales TCG', ['Standard', 'Digital'], [hint('competitive-standard', 0.7), hint('limited-draft', 0.3)]),
  REF('Pokémon TCG', null, ['TCG', 'Casual'], [hint('casual-commander', 0.5), hint('competitive-standard', 0.5)]),
  REF('Schach', null, ['Strategie', 'Wettbewerb'], [hint('competitive-standard', 1.0)]),
  REF('Brettspiel-Abende mit fester Gruppe', null, ['Sozial', 'Regelmäßig'], [hint('casual-commander', 1.0)]),
  REF('Poker-Abende mit Freunden', null, ['Sozial', 'Strategie'], [hint('casual-commander', 0.5), hint('limited-draft', 0.5)]),
  REF('Yu-Gi-Oh!', null, ['TCG', 'Combo'], [hint('competitive-standard', 0.7), hint('casual-commander', 0.3)]),
  REF('Online-Karten-Roguelikes (Slay the Spire)', null, ['Strategie', 'Deck-Bau'], [hint('limited-draft', 0.7), hint('competitive-standard', 0.3)]),
  REF('Civilization / Crusader Kings', 'Computerspiele', ['Optimierung', 'System'], [hint('competitive-standard', 1.0)]),
]

const inspireMeRecommendation = REC.commanderPrecon()

const closingBridge = pt(
`Magic ist seit dreißig Jahren das einzige Kartenspiel, das gleichzeitig ein professionelles Esport-Spiel, eine sozial-narrative Mehrspieler-Erfahrung und ein puzzlehaftes Limited-Format ist. Welche Variante dich am meisten erreicht, hängt davon ab, was du sonst magst.

**Wenn du Schach magst:** Standard und Modern bieten die tiefsten Optimierungs-Erfahrungen. *Channel Fireball* und *MTG Goldfish* sind die Anlaufstellen für Meta-Analysen.

**Wenn du Pen-and-Paper-Geschichten liebst:** Commander ist Magic mit Charakter. Jeder Commander erzählt eine Geschichte. *Game Knights* (YouTube) ist die beste Show dazu.

**Wenn du Lore und Worldbuilding magst:** Magic hat dreißig Jahre kuratiertes Multiverse. Lies *„The Brothers' War"*-Roman oder schau dir den Vorian-Lore-Channel an.

**Wenn du Sammlerei reizt:** Vintage-Karten und Reserved List — wer das Hobby zur Investition machen will, findet hier den vermutlich verrücktesten Sekundärmarkt aller Spielkarten weltweit.`)

const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  {
    _id: Q(2),
    title: 'Schau einer Commander-Pod-Runde zu',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 30, max: 50, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du Decks kaufst, schau dir an, wie eine echte Magic-Runde aussieht. Bei Commander sind vier Spieler:innen am Tisch, jede:r mit einem eigenen 100-Karten-Deck, die Partien dauern 60-90 Minuten — Editorial geschnittene Versionen davon zeigen dir das Format in 30-50 Min.

**Deine Aufgabe:** Eine *Game Knights*-Folge auf YouTube schauen. Channel: *The Command Zone*. Such „Game Knights" und nimm eine aktuelle Folge.

Achte auf: Wie redet das Pod miteinander zwischen den Zügen? Wie wirkt sich „Politik" aus — wer greift wen warum an? Wie unterschiedlich spielen sich die vier Commander? Du brauchst keine Karten zu erkennen — der soziale Modus ist der Punkt.

Wenn dich das anzieht, perfekt. Wenn nicht: Limited (Draft) oder Standard sind andere Welten, weiter mit dem nächsten Schritt.`),
      videos: [
        { _key: _k(), titel: 'Game Knights — neuste Folge', youtubeUrl: 'https://www.youtube.com/@TheCommandZone/videos', beschreibung: 'Editorial geschnittene Commander-Pod-Sessions' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'competitive-standard', skipInThisVariant: false,
        titleOverride: 'Schau ein Standard-Match',
        content: buildContent({
          body: pt(
`Standard ist Magic im Turnier-Modus: zwei Spieler:innen, 60-Karten-Decks, beste aus 3 Spielen pro Match. Profi-Niveau zu sehen, dauert 20-40 Min pro Match.

**Deine Aufgabe:** Schau ein Match von einem aktuellen Pro Tour oder Standard-Event auf YouTube. Channels: *Wizards of the Coast* (offiziell) oder *MTG Goldfish*.

Achte auf: Wie viel Zeit pro Zug? Wie sieht Sideboarding zwischen Spielen aus? Was sind die offensichtlichen „Antworten" auf die Aktionen des Gegners? Hier wird Magic als Schach gespielt.`),
          videos: [
            { _key: _k(), titel: 'Aktuelles Pro Tour Match', youtubeUrl: 'https://www.youtube.com/results?search_query=mtg+pro+tour+standard+finals', beschreibung: 'Profi-Niveau Standard-Turnier' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'limited-draft', skipInThisVariant: false,
        titleOverride: 'Schau einem Draft zu',
        content: buildContent({
          body: pt(
`Draft ist das pure Format: acht Spieler:innen, drei Booster pro Person, du wählst (draftest) Karten und baust daraus ein 40-Karten-Deck. Ein guter Draft-Mock zeigt dir, wie das funktioniert.

**Deine Aufgabe:** Schau eine Draft-Session auf YouTube. *Limited Resources* (Marshall Sutcliffe) ist der etablierte Channel — such „Limited Resources draft" oder „MTG Arena draft commentary".

Achte auf: Wie entscheidet die Person, was sie pickt? Wann signalisiert sie eine Farbe, wann „passt" sie eine Karte? Das ist die strategische Tiefe von Limited.`),
          videos: [
            { _key: _k(), titel: 'Limited Resources — Draft', youtubeUrl: 'https://www.youtube.com/results?search_query=limited+resources+mtg+draft', beschreibung: 'Marshall Sutcliffe kommentiert einen Draft' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(3),
    title: 'Probier MTG Arena',
    order: 3, phaseKey: 'verstehen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`MTG Arena ist die digitale Magic-Version — kostenlos, in 20 Minuten installiert, mit interaktivem Tutorial. Egal welchen Pfad du gewählt hast: Arena ist die niedrigschwelligste Möglichkeit, das Spiel überhaupt einmal zu erleben.

**Deine Aufgabe:** Arena installieren, das New-Player-Tutorial durchlaufen, dann 3-5 Spiele in einem Beginner-Modus spielen. Plan etwa 60-90 Min ein.

Was du dabei lernst:
**Wie das Spiel sich anfühlt** — Karten ziehen, Mana legen, Kreaturen ausspielen, angreifen. Das Basis-Vokabular.
**Welche Farben dich anziehen.** Magic hat fünf Farben (Weiß, Blau, Schwarz, Rot, Grün). Arena's Color-Challenge lässt dich jede Farbe einmal spielen — du wirst eine oder zwei finden, die dir liegen.
**Ob das Tempo zu dir passt.** Magic ist langsamer als Hearthstone, schneller als Pen-and-Paper-Magic. Wenn dir Arena gefällt, ist Papier-Magic auch deins.

Großer Vorteil: kostenlos. Wenn du dich gegen Magic entscheidest, hast du nichts ausgegeben.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'MTG Arena herunterladen', linkType: 'stream', url: 'https://magic.wizards.com/de/mtgarena/download' },
      ],
    }),
  },

  {
    _id: Q(4),
    title: 'Besorg dir dein erstes Deck',
    order: 4, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { min: 30, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Du hast Arena gespielt, das Spielgefühl kennengelernt — jetzt commitst du auf ein physisches Commander-Deck.

**Deine Aufgabe:** Ein Commander Precon Deck kaufen (~50 €). Wahl: aktuelles Set (Murders at Karlov Manor Commander oder Outlaws of Thunder Junction Commander), das Thema anzieht.

**Wie du wählst:**
**Schau die vier verfügbaren Decks online an** — meist gibt's auf Cardmarket Bilder der Schlüssel-Karten und Tabellen der Strategien.
**Welche Strategie spricht dich an?** Token-Schwärme produzieren? Karten aus dem Friedhof zurückrufen? Riesige Kreaturen ausspielen? Politik und Allianzen?
**Wähl nach Bauchgefühl.** Du wirst nach 5 Partien wissen, was zu dir passt — der erste Precon ist Lernmaterial, nicht eine Lebensentscheidung.

**Kostenrahmen:** ~50 € für das Deck, plus ggf. ein Aufbewahrungs-Box (~10 €). Du brauchst keine Sleeves zum Start.

**Variants:**`),
      recommendation: REC.commanderPrecon(),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'competitive-standard', skipInThisVariant: false,
        titleOverride: 'Bau dein erstes Standard-Deck (Arena)',
        content: buildContent({
          body: pt(
`Du bleibst zunächst in Arena. Ein gutes erstes Standard-Deck baust du dort mit den kostenlosen Wildcards plus dem Starter Bundle (5-10 €).

**Deine Aufgabe:** Auf *MTG Goldfish* oder *MTG Top 8* die aktuelle Standard-Meta-Liste anschauen, ein günstiges Tier-2-Deck wählen, in Arena nachbauen.

Wie du wählst:
**Tier 1 (Best Decks)** — teuer und komplex. Nicht für die erste Wahl.
**Tier 2 (Solid)** — gute Performance, weniger Mythics nötig. Hier startest du.
**Aggro vs. Midrange vs. Control** — Aggro ist zugänglicher, Control anspruchsvoller. Für den Einstieg: Aggro.

Wenn Arena nach 20-30 Spielen klickt, kannst du das Deck physisch nachbauen (~50-100 € auf Cardmarket).`),
          recommendation: REC.arenaStandard(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'MTG Goldfish — aktuelle Meta', linkType: 'external-info', url: 'https://www.mtggoldfish.com/metagame/standard' },
            { _key: _k(), _type: 'accessLink', label: 'MTG Arena Starter Bundle', linkType: 'stream', url: 'https://magic.wizards.com/de/mtgarena' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'limited-draft', skipInThisVariant: false,
        titleOverride: 'Plan deinen ersten FNM-Draft',
        content: buildContent({
          body: pt(
`Für Limited brauchst du kein physisches Deck — du draftest direkt vor Ort. Statt zu kaufen, planst du den Besuch.

**Deine Aufgabe:** Lokalen Hobby-Laden finden, FNM-Termin (meist Freitagabend) ermitteln, ggf. anmelden.

Wie du vorbereitest:
**WPN-Locator** (Wizards Premium Network) listet alle offiziellen Magic-Stores. Such einen in deiner Nähe.
**Anrufen oder Discord prüfen** — manche Stores wollen Anmeldung, andere walk-in. Frag, ob Anfänger:innen willkommen sind (fast immer ja).
**Eintritt:** ~15-20 €. Du bekommst 3 Booster, draftest 45 Karten, spielst 3 Match-Runden. Behältst die Karten.

Wenn vor Ort kein Store: MTG Arena hat ebenfalls Drafts, kostet 10000 Gold (3-5 Spielen) oder ~10 € echtes Geld.`),
          recommendation: REC.fnmDraft(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'WPN-Store-Locator', linkType: 'venue', url: 'https://locator.wizards.com/' },
            { _key: _k(), _type: 'accessLink', label: 'MTG Arena Draft', linkType: 'stream', url: 'https://magic.wizards.com/de/mtgarena' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(5),
    title: 'Lern die Kernregeln',
    order: 5, phaseKey: 'einstieg', questType: 'read',
    estimatedDuration: { min: 30, max: 45, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Magic hat eines der komplexesten Regelwerke aller Kartenspiele — aber die Kernregeln passen auf eine Seite. Was du brauchst, um deine erste Partie zu überleben.

**Deine Aufgabe:** Wizards' offiziellen „How to Play"-Guide einmal durchlesen. ~20 Min. Plus ein gutes Erklär-Video von *Tolarian Community College* (Professor) — er erklärt jedes Magic-Konzept klar und ruhig.

Schlüsselkonzepte, die du verstehen musst:
**Mana und Mana-Farben** — wie du Karten bezahlst.
**Karten-Typen** — Land, Kreatur, Zauberspruch, Verzauberung, Artefakt, Planeswalker.
**Der Stack** — wie Reihenfolge in komplexen Situationen funktioniert. Wichtigster, schwierigster Punkt.
**Priorität** — wer hat das Recht, etwas zu spielen. Geht mit dem Stack einher.
**Phasen einer Runde** — Untap, Upkeep, Draw, Main, Combat (Beginning, Declare Attackers, Declare Blockers, Combat Damage, End), Main 2, End.

Du musst keine Karten auswendig lernen — das passiert beim Spielen. Aber die Phasen und der Stack sollten sitzen.`),
      videos: [
        { _key: _k(), titel: 'Tolarian Community College — How to Play', youtubeUrl: 'https://www.youtube.com/@TolarianCommunityCollege', beschreibung: 'Professor erklärt Magic ruhig und didaktisch' },
      ],
    }),
  },

  {
    _id: Q(6),
    title: 'Find ein Pod oder eine Runde',
    order: 6, phaseKey: 'einstieg', questType: 'social-organize',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`Commander ist Social — du brauchst drei andere Spieler:innen, idealerweise mit eigenen Decks. Hier scheitern viele neue Spieler:innen: nicht am Spiel, sondern am Pod.

**Deine Aufgabe:** Drei Wege, einen wählen und ausführen.

**Weg 1: Lokaler Hobby-Laden, Commander-Night.** Viele Stores haben einen festen Abend (oft Mittwoch oder Donnerstag) für Commander. Du gehst hin, sagst „bin neu", die anderen freuen sich (Commander-Spieler:innen sind tendenziell willkommen). Wertvollste Option für langfristige Runden.

**Weg 2: Discord-Server für deine Stadt.** *Magic Spielort Berlin*, *Commander Deutschland* etc. — such „Commander [deine Stadt] Discord". Lokale Treff-Verabredungen.

**Weg 3: SpellTable (Online).** Webcam-basierte Magic-Plattform. Du hältst deine Karten in die Kamera. Niedrigste soziale Hürde — du sitzt zu Hause, suchst eine Lobby, spielst.

**Formulierungsvorlage für Anfänger:innen:**
*„Bin neu bei Commander, habe das [Deckname]-Precon. Habt ihr Lust auf ein Spiel? Ich kenne die Mechaniken aus Arena, brauche aber bei Stack-Situationen Hilfe."*`),
      socialHelpers: [
        {
          _key: _k(), _type: 'socialHelper',
          helperType: 'community-link',
          title: 'SpellTable für Online-Commander',
          content: pt(`Webcam-Plattform für Commander-Pods. Lobbies suchen, beitreten, eigene Karten in die Kamera halten. Sehr anfängerfreundliche Atmosphäre.`),
          externalLink: 'https://spelltable.wizards.com/',
        },
      ],
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'WPN-Store-Locator (Hobby-Läden)', linkType: 'venue', url: 'https://locator.wizards.com/' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'competitive-standard', skipInThisVariant: false,
        titleOverride: 'Bleib in Arena oder besuche FNM Standard',
        content: buildContent({
          body: pt(
`Standard hast du auf Arena schon — soziale Komponente ist optional. Wenn du sie willst, FNM Standard.

**Deine Aufgabe:** Entscheiden — Online (Arena Ranked) oder Vor-Ort (FNM Standard).

**Online:** Arena Ranked-Modus. Du spielst gegen vergleichbare Niveaus, klimme über Bronze → Silber → Gold → Platinum. Kein soziales Aufwand.

**Vor-Ort:** Friday Night Magic Standard, ~5-10 € Eintritt, 3-4 Match-Runden gegen lokale Spieler:innen. Geringe Hürde, aber mehr Reisezeit. Mit deinem Arena-Deck als Vorlage (du baust es physisch nach).`),
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'limited-draft', skipInThisVariant: false,
        skipInThisVariant: true,
      },
    ],
  },

  {
    _id: Q(7),
    title: 'Deine erste Partie',
    order: 7, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`Heute ist der Moment. **Deine Aufgabe:** Eine vollständige Commander-Partie spielen.

Drei Dinge, die schief gehen werden — und warum das produktiv ist:

**Du wirst Karten in deinem eigenen Deck nicht kennen.** Auch nach dem Kauf — 100 Karten sind 100 Karten. Beim Spielen liest du jede beim ersten Mal. Niemand erwartet, dass du dein Deck auswendig kennst.

**Du wirst eine Stack-Situation falsch spielen.** Wenn ein Spell auf den Stack kommt und jemand reagiert — das Timing fühlt sich anfangs verwirrend an. Frag dein Pod. Niemand wird genervt sein.

**Du wirst nicht gewinnen.** Commander-Partien dauern lang, und neue Spieler:innen werden oft früh als „kleinste Bedrohung" eingeschätzt. Das ist ein Vorteil — du beobachtest, lernst, spielst dein Deck, wirst spät relevant.

**Tipps:**
- Karten der Mitspieler:innen sind sichtbar — leg deine offen auf den Tisch wenn du angreifst.
- Bei Unklarheiten: *„Was macht diese Karte?"* fragen.
- Notier dir Karten, die du wegen Effekt loswerden willst, plus Karten, die du nach der Partie googelst.
- Pausen sind okay. Commander dauert 60-90 Min, manche länger.

Quest abschließen nach der Partie. Reflexion am nächsten Tag.`),
    }),
  },

  {
    _id: Q(8),
    title: 'Reflektion',
    order: 8, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Drei Fragen am Tag nach der ersten Partie.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Welche Karten haben sich nicht „richtig" angefühlt?', framing: 'Welche Karten in deinem Deck hast du gespielt, ohne dass sie etwas bewirkt haben? Oder die du nicht zogst, als du sie gebraucht hättest? Notier 3-5 — das sind Kandidaten zum Tauschen.' },
        { _key: _k(), prompt: 'Welche Karte hast du bei den anderen gesehen, die du gerne hättest?', framing: 'Notier sie. Das ist deine Wunschliste. Cardmarket-Suche später.' },
        { _key: _k(), prompt: 'Was war anstrengend, was hat Freude gemacht?', framing: 'Lange Züge der anderen anstrengend? Die soziale Politik anstrengend? Oder klickt es genau wegen des sozialen Tisch-Drumherums? Beides ist diagnostisch.' },
      ],
    }),
  },

  {
    _id: Q(9),
    title: 'Tausch 5-10 Karten in deinem Deck',
    order: 9, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Nach der ersten Partie hast du eine Vorstellung davon, was in deinem Deck nicht funktioniert. Jetzt machst du es zu *deinem* Deck.

**Deine Aufgabe:** 5-10 Karten austauschen — Singles auf Cardmarket bestellen (~10-30 €), die schwachen Karten rausnehmen, neue rein.

**Wie du vorgehst:**
**1. Liste die schwachen Karten** aus Q08 — Karten, die nichts bewirkt haben.
**2. Such Ersatz auf Cardmarket** — gib den Commander-Namen + „upgrades" auf YouTube ein, viele Channels erklären typische Tauschs.
**3. Wähl 5-10 günstige Singles** (jede unter 5 €). Teure Karten erst später.
**4. Bestell**, warte 2-3 Tage, tausch in deinem Deck.
**5. Optional: Sleeves besorgen** (~5-10 €). Wenn dir das Hobby gefällt, lohnen sie sich.

Großer Lerneffekt: du verstehst, was *Deck-Bau* eigentlich ist — nicht einmalig, sondern iterativ.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Cardmarket Singles', linkType: 'purchase', url: 'https://www.cardmarket.com/de/Magic' },
      ],
    }),
    variants: [
      { _key: _k(), _type: 'variant', outcomeGroupKey: 'limited-draft', skipInThisVariant: true },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'competitive-standard', skipInThisVariant: false,
        titleOverride: 'Optimier dein Standard-Deck',
        content: buildContent({
          body: pt(
`Nach 20-30 Spielen weißt du, welche Karten in deinem Deck schwächeln. Standard-Optimierung ist iterative Arbeit.

**Deine Aufgabe:** Mainboard und Sideboard analysieren, 2-4 Karten austauschen.

Wie du vorgehst:
**Mainboard-Schwächen** — welche Karten ziehst du und legst sie weg? Welche Mana-Kosten triffst du nie? Such bessere Optionen auf MTG Goldfish.
**Sideboard-Anpassung** — Standard-Meta verschiebt sich. Was siehst du auf Arena oft? Pass dein Sideboard an.
**In Arena testen, bevor du physisch tauschst** — Wildcards effizienter nutzen.`),
        }),
      },
    ],
  },

  {
    _id: Q(10),
    title: 'Find deine Community',
    order: 10, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine konkrete Community-Anlaufstelle einrichten oder besuchen.

**Reddit:**
**r/EDH** — größter Commander-Subreddit (englisch). Deck-Tech-Threads, Hilfe-Threads, Diskussionen.
**r/magicTCG** — allgemein Magic, alle Formate.

**EDHRec:** Pflicht für Commander-Spieler:innen. Du gibst deinen Commander ein, bekommst typische Karten-Empfehlungen + Statistik, wie oft welche Karte in welchem Deck steckt. Macht Deck-Bau dramatisch einfacher.

**YouTube-Channels:**
- *The Command Zone* — Commander-fokussiert, exzellent
- *Tolarian Community College* — alles Magic, ruhig und didaktisch
- *MTG Goldfish* — Meta-Analyse für Standard

**Lokal:** Lokaler Hobby-Laden ist immer eine gute Investition. Stammtisch-Atmosphäre nach 2-3 Besuchen.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'tool', title: 'EDHRec', content: pt(`Datenbank-Tool für Commander. Gib deinen Commander ein, bekomm die meist gespielten Karten — extrem hilfreich beim Deck-Bau.`), externalLink: 'https://edhrec.com/' },
      ],
    }),
  },

  {
    _id: Q(11),
    title: 'Bau dein zweites Deck',
    order: 11, phaseKey: 'vertiefen', questType: 'decide',
    estimatedDuration: { min: 60, max: 180, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Dein erstes Precon plus die ersten Tauschs sind dein Lehrdeck. Dein zweites Deck ist die Übung in Eigenverantwortung — du baust es von Grund auf.

**Deine Aufgabe:** Einen neuen Commander wählen und ein Deck dafür bauen.

**Wie du vorgehst:**
**1. Wähl einen Commander, der dich reizt.** Auf EDHRec siehst du, welche populär sind. Such einen, der einen anderen Stil hat als dein erstes Deck — wenn das erste Token-Schwarm war, nimm jetzt Combo oder Voltron.
**2. Baue um EDHRec.** Klick die Top-30-Karten an, schau, ob du sie willst. Cardmarket-Preise prüfen.
**3. Setz ein Budget.** Ein gutes Eigenbau-Deck kostet 50-150 €. Geh nicht über dein Budget — Magic kann teurer werden als ein neues Auto, wenn du nicht aufpasst.
**4. Bestell, baue, spiel.** Erste Partie wird sich besser anfühlen als die erste mit dem Precon — du kennst dein Deck.`),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'competitive-standard', skipInThisVariant: false,
        titleOverride: 'Wechsel das Archetype',
        content: buildContent({
          body: pt(
`Nach 30-50 Spielen mit deinem ersten Standard-Deck weißt du, welches Archetype dir liegt. Jetzt: wechsel und versuche einen anderen.

**Deine Aufgabe:** Anderes Archetype wählen und in Arena bauen.

Wenn dein erstes Aggro war, versuch jetzt Midrange. Wenn Midrange, versuch Control. Lernkurve neu, aber Magic-Verständnis vertieft sich dramatisch durch Archetype-Wechsel.

Tier 1-Liste auf MTG Goldfish anschauen, das günstigste nehmen, in Arena bauen, 10-15 Spiele testen.`),
        }),
      },
    ],
  },

  {
    _id: Q(12),
    title: 'Geh in die Tiefe',
    order: 12, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine Brücke zu deiner Identität schlagen. Wähl eine der vier Empfehlungen, recherchier sie, plan den nächsten Schritt.

**Wenn du Schach magst:** Standard oder Modern. Tiefste Optimierungs-Erfahrungen in Magic. *Channel Fireball* und *MTG Goldfish* für Meta-Analysen.

**Wenn du Pen-and-Paper-Geschichten liebst:** Commander vertieft sich — *Game Knights* ist die beste Show, *Brewers Kitchen* zeigt kreative Deck-Bauten, *Tappy McTappers* spielt zelebrative Commander-Politik aus.

**Wenn du Lore und Worldbuilding magst:** Magic hat 30 Jahre kuratiertes Multiverse. *„The Brothers' War"*-Roman, *Vorthos Cast*-Podcast, oder *Magic Story*-Page auf Wizards.com.

**Wenn du Sammelei reizt:** Vintage und Reserved List. Wer Magic zur Investition machen will, findet den verrücktesten Karten-Sekundärmarkt der Welt. *MTG Stocks* trackt Preise täglich.`),
    }),
  },
]

console.log('— Magic v2-Import —\n')
console.log(`Erstelle/aktualisiere ${QUESTS.length} Quest-Dokumente…`)
const questMutations = QUESTS.map((q) => ({
  createOrReplace: {
    _id: q._id, _type: 'quest', title: q.title,
    slug: { _type: 'slug', current: q._id.replace('quest-', '') },
    card: { _type: 'reference', _ref: CARD_ID },
    phaseKey: q.phaseKey, order: q.order, questType: q.questType,
    estimatedDuration: q.estimatedDuration, progressType: q.progressType,
    socialThreshold: q.socialThreshold, defaultContent: q.defaultContent,
    ...(q.variants?.length ? { variants: q.variants } : {}),
  },
}))
const r1 = await mutate(questMutations)
console.log(`  ✓ ${r1.results?.length ?? 0} Quests`)
for (const q of QUESTS) console.log(`    - ${String(q.order).padStart(2, '0')} ${q.title}`)

console.log(`\nPatch card-Dokument…`)
const questRefs = QUESTS.map((q) => ({ _key: _k(), _type: 'reference', _ref: q._id }))
await mutate([{
  patch: {
    id: CARD_ID,
    set: {
      firstQuestType: 'subcategory-quiz',
      outcomeGroups, reflectionQuestions, referenceExamples,
      inspireMeRecommendation, closingBridge,
      quests: questRefs,
    },
  },
}])
console.log(`  ✓ Card aktualisiert`)
console.log(`\n— Fertig. /cards/magic-the-gathering —`)
