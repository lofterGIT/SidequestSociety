// Restrukturiert die Brettspiele-Quests nach dem „jede Quest = Aufgabe"-Prinzip.
// Wesentliche Änderungen:
// - Q02 (editorial „Was diese Spiele ausmacht") → entfällt
// - Q03 (generischer Watch) → wird zu Q02 (spielspezifischer Watch)
// - Q04 (editorial „Wie sich erste Partie anfühlt") → entfällt, Inhalte wandern in Q08 Pre-Game
// - NEU Q03: Digital-Variante probieren (App-Install + eine Partie)
// - NEU Q04: Brettspielcafé-Besuch (mit kuratierter Café-Liste + Google-Maps-Suche)
// - Q05 (Decide „Wähl dein erstes Spiel") → fusioniert mit Q06 (Acquire) — Empfehlung am Q01-Result, hier nur noch der Kauf
// - Renumber 14 → 13 Quests
//
// Ausführen mit: node --env-file=.env.local restructure-brettspiele.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env. Start: node --env-file=.env.local restructure-brettspiele.mjs')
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

const CARD_ID = 'jX6Ka2TIi7u2j1JautezkS'
const Q = (n) => `quest-brettspiele-${String(n).padStart(2, '0')}`

// ─── Empfehlungen ────────────────────────────────────────────────────────────
const REC = {
  castlesOfBurgundy: () => ({
    _type: 'recommendation',
    category: 'Castles of Burgundy',
    specificItem: 'Basisspiel von Stefan Feld',
    reasoning: pt(`Der archetypische Eurogame: Würfelplatzierung mit echter Wahl, viele kleine Entscheidungen, hohe spielerische Tiefe bei überschaubarer Regelkomplexität. Sehr starke Solo-Variante zum Lernen ohne Gruppendruck.`),
    priceEstimate: 'ca. 40 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=castles+of+burgundy&tag=sideq-21' },
      { _key: _k(), _type: 'accessLink', label: 'Bei Spiele-Offensive', linkType: 'purchase', url: 'https://www.spiele-offensive.de/Produkt/Die-Burgen-von-Burgund.html' },
    ],
    alternatives: [],
  }),
  azul: () => ({
    _type: 'recommendation',
    category: 'Azul',
    specificItem: 'Basisspiel (Spiel des Jahres 2018)',
    reasoning: pt(`Tile-Placement mit eleganter Mechanik. Erschließt sich in fünf Minuten, hat strategische Tiefe. Klickt schon in Partie 1.`),
    priceEstimate: 'ca. 35 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=azul+brettspiel&tag=sideq-21' },
    ],
    alternatives: [],
  }),
  justOne: () => ({
    _type: 'recommendation',
    category: 'Just One',
    specificItem: 'Basisspiel (Spiel des Jahres 2019)',
    reasoning: pt(`Kooperatives Wortspiel für 3–7. Regeln in 90 Sekunden erklärt. Funktioniert mit fast jeder Gruppe.`),
    priceEstimate: 'ca. 25 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=just+one+brettspiel&tag=sideq-21' },
    ],
    alternatives: [],
  }),
  scythe: () => ({
    _type: 'recommendation',
    category: 'Scythe', specificItem: 'Basisspiel',
    reasoning: pt(`Asymmetrisch, strategisch, optisch eindrucksvoll. Etwas länger und komplexer als Castles of Burgundy.`),
    priceEstimate: 'ca. 65 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Amazon ansehen', linkType: 'purchase', url: 'https://www.amazon.de/s?k=scythe+brettspiel&tag=sideq-21' },
    ],
    alternatives: [],
  }),
}

// ─── Brettspielcafé-Liste (kuratiert, DACH) ──────────────────────────────────
function venue(name, city, query) {
  return {
    _key: _k(), _type: 'accessLink',
    label: `${name} (${city})`,
    linkType: 'venue',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  }
}

const VENUES = [
  venue('Spielwiese', 'Berlin', 'Spielwiese Berlin Bergmannstraße'),
  venue('Funtainment', 'Hamburg', 'Funtainment Hamburg Brettspielcafé'),
  venue('Würfel und Zucker', 'München', 'Würfel und Zucker München'),
  venue('Brettsommer', 'Köln', 'Brettsommer Köln'),
  venue('Spielbar Frankfurt', 'Frankfurt', 'Spielbar Frankfurt Brettspielcafé'),
  venue('Hobbeasy', 'Stuttgart', 'Hobbeasy Stuttgart Brettspielcafé'),
  venue('Spielmeile', 'Zürich', 'Spielmeile Zürich Brettspielcafé'),
  venue('Spiel-Stop', 'Wien', 'Spiel-Stop Wien Brettspielcafé'),
]

const venueSearch = () => ({
  _key: _k(), _type: 'accessLink',
  label: 'Brettspielcafés in deiner Nähe finden',
  linkType: 'venue',
  url: 'https://www.google.com/maps/search/?api=1&query=Brettspielcaf%C3%A9',
})

// ─── Quest-Definitionen ──────────────────────────────────────────────────────
const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  // ── Q02 — Watch (spielspezifisch) ────────────────────────────────────────
  {
    _id: Q(2),
    title: 'Sieh dir Castles of Burgundy in Aktion an',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 20, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du Geld ausgibst, schau dem Spiel beim Spielen zu. Ein guter Playthrough zeigt dir in 20–30 Minuten, was dich in deinem Wohnzimmer erwartet — Spieltempo, Atmosphäre, soziale Dynamik am Tisch.

**Deine Aufgabe:** Schau dir einen Playthrough von *Castles of Burgundy* an. Konzentriert, ohne anderes nebenher. Empfohlen: *Shut Up & Sit Down* oder *The Dice Tower*, beide auf YouTube.

Achte beim Schauen darauf:
**Wie viel reden die Spieler:innen während des Zugs einer anderen Person?** Das ist ein guter Indikator für die soziale Dichte des Spiels.
**Wie lange überlegen sie pro Zug?** Das gibt dir ein Gefühl für die mentale Investition.
**Wann lachen sie, wann wird es still?** Beides gehört dazu — und sagt dir, ob das Spielgefühl zu dir passt.

Wenn dich das Spiel nach zehn Minuten anzieht — perfekt, weiter zur nächsten Quest. Wenn nicht, ist das wertvolle Information: vielleicht passt eine andere Spielart besser zu dir. Du kannst den Pfad jederzeit unten neu wählen.`),
      videos: [
        { _key: _k(), titel: 'Castles of Burgundy — Shut Up & Sit Down', youtubeUrl: 'https://www.youtube.com/results?search_query=castles+of+burgundy+playthrough+shut+up+sit+down', beschreibung: 'Editorial geschnittene Partie, ca. 30 Min.' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        titleOverride: 'Sieh dir Azul in Aktion an',
        content: buildContent({
          body: pt(
`Bevor du das Spiel kaufst, schau dir an, wie es am Tisch wirklich aussieht. Bei Azul reichen 15 Minuten — das Spiel erschließt sich beim Zuschauen schon fast komplett.

**Deine Aufgabe:** Schau dir einen kurzen Playthrough oder ein Hands-On-Review von *Azul* auf YouTube an. Empfohlen: *Shut Up & Sit Down — Azul Review* oder ein Playthrough von *Watch It Played*.

Achte besonders darauf, wie die Mechanik des Fliesensammelns funktioniert: Warum nehmen Spieler:innen manchmal nicht die offensichtliche Fliese? Was ist der „Strafstein"-Bereich am Rand? Diese zwei Fragen sind der ganze strategische Kern des Spiels.

Wenn dich die Optik und das Tempo nach zehn Minuten anziehen, hast du ein gutes Gefühl dafür, ob Azul deins ist.`),
          videos: [
            { _key: _k(), titel: 'Azul — Shut Up & Sit Down Review', youtubeUrl: 'https://www.youtube.com/results?search_query=azul+shut+up+sit+down+review', beschreibung: 'Editorial-Review, ca. 12 Min.' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        titleOverride: 'Sieh dir Just One mit einer Gruppe an',
        content: buildContent({
          body: pt(
`Bei Party-Spielen ist das Schauen besonders wertvoll: Die Mechanik ist trivial, das Erlebnis liegt komplett in der Gruppendynamik. Ein guter Mitschnitt zeigt dir, wie sich der Abend anfühlt.

**Deine Aufgabe:** Schau dir eine Spielrunde *Just One* mit echten Menschen am Tisch an — am besten ein TableTop-Folge oder eine ähnliche Aufzeichnung. Such auf YouTube nach „Just One Playthrough Group" oder „Just One Wil Wheaton".

Achte beim Schauen darauf, wann der Lachmoment kommt — meist erst nachdem alle ihre Hinweise aufgeschrieben haben und doppelte gestrichen werden. Genau dieser Moment ist der Kern.

Wenn dich die Stimmung anzieht, weißt du: Das Spiel funktioniert genau so in deiner Runde.`),
          videos: [
            { _key: _k(), titel: 'Just One Gameplay mit Gruppe', youtubeUrl: 'https://www.youtube.com/results?search_query=just+one+board+game+gameplay+group', beschreibung: 'Echte Spielrunde, ca. 10–15 Min.' },
          ],
        }),
      },
    ],
  },

  // ── Q03 — Digital-Variante ────────────────────────────────────────────────
  {
    _id: Q(3),
    title: 'Probier die digitale Variante',
    order: 3, phaseKey: 'verstehen', questType: 'action-consume',
    estimatedDuration: { min: 30, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Etwas im Kopf zu verstehen ist eine Sache. Es zu spielen ist eine andere. Die digitale Version macht den entscheidenden Brückenschlag: du erlebst die Mechanik körperlich, ohne dass etwas gekauft sein muss.

**Deine Aufgabe:** Installier die App-Version von *Castles of Burgundy* (Digidiced, iOS oder Android, ca. 8 €) und spiel eine vollständige Partie gegen die einfachste KI-Stufe. Plan etwa 45 Minuten ein.

Was du dabei lernst:
**Wie sich die Würfelplatzierung wirklich anfühlt.** Wann welche Aktion sinnvoll ist. Welche Plätze knapp werden.
**Welche Strategien greifen.** Du wirst wahrscheinlich verlieren. Das ist okay — es ist Lernpartie, nicht Wettkampf.
**Ob das Spiel sich für dich trägt.** Nach diesen 45 Minuten weißt du, ob du das physische Spiel kaufen willst.

Großer Nebeneffekt: Du bringst Regelwissen mit in die spätere echte Partie. Dein erstes Spiel am Tisch ist dann keine Vokabel-Arbeit mehr.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Castles of Burgundy bei App Store', linkType: 'stream', url: 'https://apps.apple.com/de/app/castles-of-burgundy/id1290866006', price: '~8 €' },
        { _key: _k(), _type: 'accessLink', label: 'Castles of Burgundy bei Google Play', linkType: 'stream', url: 'https://play.google.com/store/search?q=castles+of+burgundy+digidiced', price: '~8 €' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        titleOverride: 'Probier Azul digital',
        content: buildContent({
          body: pt(
`Azul digital ist eine der besten Brettspiel-Apps überhaupt — die Animationen lassen dich wirklich „sehen", was passiert, wenn eine Fliese ihren Platz findet.

**Deine Aufgabe:** Installier *Azul* auf iOS oder Android (ca. 5 €) und spiel eine Partie zu zweit gegen die KI. Plan etwa 25 Minuten ein.

Nach dieser einen Partie weißt du fast alles, was du wissen musst — Azul ist eines der Spiele, das in der ersten Runde klickt. Wenn dich danach das physische Spiel reizt, ist der Schritt zum Kauf klein.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Azul bei App Store', linkType: 'stream', url: 'https://apps.apple.com/de/app/azul-the-board-game/id1473299935', price: '~5 €' },
            { _key: _k(), _type: 'accessLink', label: 'Azul bei Google Play', linkType: 'stream', url: 'https://play.google.com/store/search?q=azul+board+game', price: '~5 €' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        titleOverride: 'Probier Just One online mit Freund:innen',
        content: buildContent({
          body: pt(
`Just One hat keine offizielle App — das Spiel lebt vom Tisch und der Gruppe. Aber: Es existiert eine sehr gute, kostenlose Browser-Version, *just-one.online*, die Multiplayer übers Internet erlaubt.

**Deine Aufgabe:** Trommel zwei oder drei Freund:innen kurz zusammen (per Videocall oder im selben Raum), öffnet gemeinsam *just-one.online*, spielt eine Runde von etwa 15 Minuten. Kein Account, kein Download — Link öffnen, los geht's.

Was du dabei lernst: ob das Format dich und deine Leute trägt. Wenn nach den ersten zwei Lachmomenten klar ist, dass das funktioniert, kannst du das physische Spiel mit Vertrauen kaufen — du weißt schon, dass es bei euch zündet.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'just-one.online (Browser, kostenlos)', linkType: 'external-info', url: 'https://just-one.online' },
          ],
        }),
      },
    ],
  },

  // ── Q04 — Brettspielcafé-Besuch ──────────────────────────────────────────
  {
    _id: Q(4),
    title: 'Test es im Brettspielcafé',
    order: 4, phaseKey: 'einstieg', questType: 'action-consume',
    estimatedDuration: { min: 2, max: 4, unit: 'hours' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Bevor du 40 € für ein Spiel ausgibst, das du noch nie am eigenen Tisch hattest: spiel es einmal im Café. Brettspielcafés existieren in fast jeder mittelgroßen deutschen Stadt — du zahlst 3–8 € pro Stunde, die Bibliothek umfasst hunderte Spiele, das Personal kennt sich aus.

**Deine Aufgabe:** Such ein Café in deiner Nähe, plan einen Besuch, spiel mindestens eine Partie *Castles of Burgundy* dort. Falls dich beim Schauen oder in der App noch ein zweites Spiel angezogen hat, frag, ob es ebenfalls in der Bibliothek steht — viele Cafés haben Top-100-Titel da.

Was du danach weißt:
**Ob das Spiel sich physisch genauso anfühlt wie digital.** Manche Spiele leben vom Material, manche nicht.
**Ob die Spielzeit zu deinem Alltag passt.** Castles of Burgundy zu zweit dauert tatsächlich 90 Minuten — fühlt sich das richtig an?
**Ob du jetzt bereit bist, es zu kaufen.** Wenn nicht: kein Verlust, du hast 5 € für einen schönen Abend bezahlt.

Falls in deiner Stadt kein Brettspielcafé existiert oder die Wege zu weit sind: kannst du diese Quest überspringen und direkt zum Kauf gehen. Die App-Erfahrung trägt dich dafür meistens schon weit genug.`),
      acquireOptions: [
        venueSearch(),
        ...VENUES,
      ],
    }),
  },

  // ── Q05 — Acquire (Kauf) ──────────────────────────────────────────────────
  {
    _id: Q(5),
    title: 'Besorg dir das Spiel',
    order: 5, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Du hast geschaut, digital gespielt, vielleicht im Café getestet. Jetzt ist der Moment der Entscheidung: Castles of Burgundy in deiner Sammlung.

**Deine Aufgabe:** Wähl deinen Bezugsweg und führe ihn aus. Drei Optionen:

**Online bestellen** — schneller, oft günstigster Preis. Amazon (Affiliate-Link unten) oder Spiele-Offensive. Ein gutes Eurogame bleibt zehn Jahre in der Sammlung — die ~40 € sind Investition, nicht Konsum.

**Im lokalen Spielladen** — wenn du in einer Stadt mit gutem Fachgeschäft wohnst, lohnt der Besuch. Etwas teurer, aber du unterstützt lokale Strukturen und kannst direkt die Deluxe-Variante (gepresste Materialien) ansehen.

**Im Café selbst kaufen** — viele Brettspielcafés verkaufen ihre Top-Titel direkt. Frag beim nächsten Besuch.

Quest abschließen, sobald das Spiel bestellt oder gekauft ist.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Bei Amazon (Basisspiel)', linkType: 'purchase', url: 'https://www.amazon.de/s?k=castles+of+burgundy&tag=sideq-21', price: '~40 €' },
        { _key: _k(), _type: 'accessLink', label: 'Bei Spiele-Offensive', linkType: 'purchase', url: 'https://www.spiele-offensive.de/Produkt/Die-Burgen-von-Burgund.html', price: '~40 €' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Du hast Azul geschaut, digital gespielt — Zeit, das physische Spiel zu besitzen. Die Plastik-Fliesen am Tisch sind ein anderer Reiz als die Animation; das willst du erleben.

**Deine Aufgabe:** Online oder im Spielladen kaufen. Etwa 35 €.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=azul+brettspiel&tag=sideq-21', price: '~35 €' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Just One ist günstig, kompakt, jede:r in deiner Runde wird es mögen. Bestell es jetzt — am besten rechtzeitig vor dem geplanten Spieleabend.

**Deine Aufgabe:** Online kaufen, ca. 25 €. Lokale Spielläden haben es meist auch im Regal.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=just+one+brettspiel&tag=sideq-21', price: '~25 €' },
          ],
        }),
      },
    ],
  },

  // ── Q06 — Regeln lernen ───────────────────────────────────────────────────
  {
    _id: Q(6),
    title: 'Lern die Regeln',
    order: 6, phaseKey: 'einstieg', questType: 'read',
    estimatedDuration: { min: 30, max: 45, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Falls du die App schon gespielt hast, kennst du die Mechaniken — aber für die echte Partie willst du die Regeln noch einmal sauber durchgehen. Bei diesen Spielen sind Regeln Werkzeug, nicht Inhalt. Du wirst sie überfliegen, nicht auswendig lernen.

**Deine Aufgabe:** Beide Werkzeuge nacheinander durchgehen, etwa 30–45 Minuten.

**Werkzeug 1:** Regelheft einmal durchlesen — Struktur der Runde, Aktionen, Endwertung. Wenn etwas unklar ist, weiter, du kommst zurück.

**Werkzeug 2:** Regelvideo mit dem Regelheft in der Hand. Empfohlen *Watch It Played* (Rodney Smith, englisch, didaktisch sauber) oder *JonGetsGames* (deutsch). Beim Spielen liegt das Heft sowieso neben dir — Lücken sind normal.

**Wichtigster Hinweis:** Video *nach* dem Regelheft, nicht davor. Das Video zeigt dir den Ablauf, das Heft liefert die Präzision. Umgekehrt fühlt es sich anstrengender an.`),
    }),
  },

  // ── Q07 — Mitspieler:innen finden ─────────────────────────────────────────
  {
    _id: Q(7),
    title: 'Find Mitspieler:innen',
    order: 7, phaseKey: 'einstieg', questType: 'social-organize',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`Hier scheitern die meisten neuen Spieler:innen — nicht am Spiel, sondern an der Organisation. Drei Wege, je nach Ausgangslage.

**Solo-Modus.** Castles of Burgundy hat eine ausgezeichnete Solo-Variante (60 Min). Niedrigste Hürde, du brauchst niemanden.

**Eine andere Person.** Zu zweit ist die Partie schnell (45–60 Min), ruhig, sehr gut spielbar. Frag jemanden aus deinem direkten Umfeld; idealerweise jemanden, der Spiele mag oder ohnehin regelmäßig Zeit mit dir verbringt.

**Kleine Gruppe (3–4).** Spielt sich zu dritt am besten. Sozial aufwendiger, aber lohnenswert.

**Deine Aufgabe:** Wähl einen Weg und führe die nötige Aktion aus — also entweder Solo planen (Datum festlegen) oder eine konkrete Person fragen.`),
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

  // ── Q08 — Erste Partie ────────────────────────────────────────────────────
  {
    _id: Q(8),
    title: 'Erste Partie',
    order: 8, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Heute ist der Moment. **Deine Aufgabe:** Eine vollständige Partie spielen, ob solo oder mit Mitspieler:innen.

Drei Dinge, die schief gehen werden — und warum das produktiv ist:

**Du wirst Aktionen vergessen.** Erfahrene Spieler:innen vergessen pro Partie zwei bis drei Möglichkeiten. Du wirst mehr vergessen. Das spielt keine Rolle.

**Du wirst eine Strategie versuchen, die nicht funktioniert.** Das ist der Lerneffekt. Wer in Partie 1 gewinnt, hat zufällig die passende Mechanik gewählt. Verlieren ist hier produktiver als gewinnen.

**Du wirst dich fragen, warum du das eigentlich machst.** Etwa in Minute 40, wenn das System noch nicht greifbar ist. Bleib dran — der Klick kommt fast immer in der letzten Runde.

Falls du die App schon gespielt hast: ein Teil des Vokabel-Stresses fällt weg. Du kennst die Aktionen, du verstehst die Wertung. Trotzdem wird Partie 1 am Tisch anders sein — physische Karten in der Hand, andere Geschwindigkeit, andere soziale Energie.`),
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
`Auf diesem Pfad spielst du nicht *eine Partie* — du veranstaltest *einen Abend*. Mehrere kurze Spiele hintereinander, mit Pausen, Snacks, Gesprächen dazwischen.

**Deine Aufgabe:** Lad 3–6 Personen ein, plan zwei bis drei Stunden, spielt mindestens zwei Runden Just One plus optional ein weiteres kurzes Spiel.

Empfohlener Ablauf:
30 Min Ankommen + Snacks → 20 Min Just One Runde 1 → 5 Min Pause → 20 Min Just One Runde 2 (oder ein anderes Party-Spiel) → offenes Ende.

**Drei Dinge, die schief gehen werden:**
**Eine Person wird Just One nicht mögen.** Plan ein Alternativspiel ein.
**Es wird kürzer als geplant.** Party-Spiele brennen schnell aus — nach zwei Stunden ist meist Schluss.
**Am nächsten Tag erinnerst du dich an die Gespräche, nicht an die Spiele.** Das ist die Funktion dieser Spielart, kein Mangel.`),
        }),
      },
    ],
  },

  // ── Q09 — Reflektion ──────────────────────────────────────────────────────
  {
    _id: Q(9),
    title: 'Reflektion',
    order: 9, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`Reflektion direkt nach der Partie ist meist nicht produktiv. Am nächsten Tag funktioniert es besser. **Deine Aufgabe:** Drei Fragen beantworten — schriftlich, wenn möglich. Notizen helfen, weil du beim zweiten Spiel auf sie zurückkommen kannst.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Was hat sich überraschend angefühlt?', framing: 'Nicht überraschend gut oder schlecht — einfach: was hattest du nicht erwartet? Manchmal eine Mechanik, manchmal die soziale Situation, manchmal eine Empfindung.' },
        { _key: _k(), prompt: 'Welche Entscheidung würdest du anders treffen?', framing: 'Nicht „welche war falsch" — eher: welche Möglichkeit hast du gar nicht versucht, die du beim nächsten Mal probieren würdest?' },
        { _key: _k(), prompt: 'Was hat Spaß gemacht, was war anstrengend?', framing: 'Beides ist wichtig. Spaß zeigt dir, welche Spielarten dir liegen. Anstrengung zeigt dir, wo dein Engpass liegt. Beides ist diagnostisch.' },
      ],
    }),
  },

  // ── Q10 — Zweite Partie ───────────────────────────────────────────────────
  {
    _id: Q(10),
    title: 'Zweite Partie',
    order: 10, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 120, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine zweite Partie spielen — solo oder mit der gleichen oder einer neuen Gruppe.

Die zweite Partie unterscheidet sich von der ersten. Du weißt jetzt, was du tust. Du verstehst die Sequenz der Runden, du planst zwei Züge im Voraus.

**Was meistens passiert:** Etwa in der dritten Runde wird deutlich, dass das Spiel im Kern einfach ist. Möglichkeiten, die in Partie 1 unsichtbar waren, treten hervor. Spieler:innen nennen das den *Klick* — den Moment, in dem das System anfängt, Sinn zu ergeben.

**Wenn der Klick eintritt:** Bleib im Modus. Konzentriere dich auf eine Strategie, die du in Partie 1 nicht versucht hast.

**Wenn der Klick nicht eintritt:** Auch legitim. Wenn du nach Partie 3 immer noch denkst „Ich verstehe nicht, warum Menschen das mögen" — dann ist Castles of Burgundy nicht dein Spiel. Wertvolle Information, keine Niederlage.`),
      tipps: [
        'Versuch, das Regelheft nicht zu öffnen. Spiel intuitiv.',
        'Im Solo-Modus die Schwierigkeit um eine Stufe erhöhen.',
      ],
    }),
    variants: [
      { _key: _k(), _type: 'variant', outcomeGroupKey: 'smart-zugaenglich', skipInThisVariant: true },
    ],
  },

  // ── Q11 — Community ───────────────────────────────────────────────────────
  {
    _id: Q(11),
    title: 'Find deine Community',
    order: 11, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 15, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine konkrete Community-Anlaufstelle einrichten oder besuchen. Drei Optionen, eine reicht.

**BoardGameGeek (BGG).** Die Datenbank für alles, was Brettspiel ist. Kostenloses Profil, Spiele eintragen, Bewertungen, Foren. Kein klassisches Social-Network — du musst niemandem folgen. Aber es ist die Quelle, wenn die Frage lautet „Was passt zu Castles of Burgundy?".

**Lokal — Brettspielcafé-Stammtisch, Spieleverein.** Viele Städte haben einen regelmäßigen Treff. Suchbegriffe: „Spieleverein [deine Stadt]" oder „Brettspielcafé Stammtisch [Stadt]".

**Online — r/boardgames, r/Brettspiele, Brettspielwelt-Discord.** Wenn du eher textbasiert kommunizierst.

**Pragmatische Empfehlung:** Starte mit BGG-Profil. Passiv, gibt den größten Nutzen. Lokale Gruppen kommen später, wenn das Hobby etabliert ist.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'tool', title: 'BoardGameGeek-Profil einrichten', content: pt(`Profil anlegen: 5 Minuten. Username genügt, weder Bio noch Foto sind nötig. Trag deine bisherigen Spiele ein und nutze die „Recommendations"-Engine für deinen nächsten Kauf.`), externalLink: 'https://boardgamegeek.com/register' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad spielt BGG eine geringere Rolle. Wichtiger: *„Mit wem spielst du regelmäßig?"*

Party-Spiele leben von wiederholten Abenden mit denselben Menschen.

**Deine Aufgabe:** Drei Schritte:
**Identifiziere 3–5 Personen**, die deinen ersten Abend mochten. Notier dir die Namen.
**Vereinbar den nächsten Abend** in zwei bis drei Wochen. Konkretes Datum, konkrete Personen.
**Wenn zwei aufeinanderfolgende Abende stattfinden, hast du eine etablierte Runde.**`),
        }),
      },
    ],
  },

  // ── Q12 — Zweites Spiel ───────────────────────────────────────────────────
  {
    _id: Q(12),
    title: 'Dein zweites Spiel',
    order: 12, phaseKey: 'vertiefen', questType: 'decide',
    estimatedDuration: { min: 10, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Entscheide dein zweites Spiel und besorg es. Drei Pfade, je nach Resonanz mit Castles of Burgundy:

**Pfad A — Du mochtest das Tableau-Building und die kleinen Entscheidungen:** Concordia (Mac Gerdts). Eleganter, kürzer, fast keine Glücks-Komponente.

**Pfad B — Du mochtest die thematische Welt und das Bauen:** Wingspan (Elizabeth Hargrave). Engine-Building mit thematischer Wärme.

**Pfad C — Du mochtest die Tiefe, willst aber mehr Konfrontation:** Scythe (Jamey Stegmaier). Asymmetrisch, optisch eindrucksvoll.

**Falls die Entscheidung schwerfällt:** Wingspan. Funktioniert in den meisten Situationen.`),
      recommendation: REC.scythe(),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad geht es um **Breite, nicht Tiefe**. Drei Spiele für unterschiedliche Situationen:

**Splendor** für Optimierung-Light. **Ticket to Ride** für Familienabende. **Codenames** für Partyabende mit Brettspiel-Anteil.

**Deine Aufgabe:** Such dir das aus, das zu deiner nächsten realistischen Spielsituation passt. Bestell es.`),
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
„Musik / Pop-Kultur": Hitster, Wavelength.

**Deine Aufgabe:** Wähl ein Thema, das deine Runde noch nicht abdeckt. Bestell ein Spiel daraus.`),
        }),
      },
    ],
  },

  // ── Q13 — Bridge ──────────────────────────────────────────────────────────
  {
    _id: Q(13),
    title: 'Geh in die Tiefe',
    order: 13, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Wenn du es bis hierher geschafft hast, hast du zwei oder drei Partien gespielt, vermutlich noch ein zweites Spiel besorgt — und du beginnst zu ahnen, was an diesem Hobby anziehend ist.

**Deine Aufgabe:** Eine Brücke zu dem schlagen, was du sonst magst. Drei spezifische Empfehlungen, such dir die passendste aus, recherchier sie kurz und nimm sie auf deine BGG-Wunschliste.

Die meisten Menschen, die in moderne Brettspiele einsteigen, kommen nicht aus Brettspielen. Sie kommen aus Schach, aus Strategie-Computerspielen, aus historischer Lektüre, aus jedem Beruf, in dem Optimierung Freude bereitet.

**Wenn du Schach magst:** *Tigris & Euphrates* — das Schach unter den Eurogames. Abstrakt, fast kein Glück.

**Wenn du Strategie-Computerspiele magst:** *Twilight Imperium* (4. Edition). Sci-Fi, 6–8 Stunden, das Brettspiel-Äquivalent zu Civilization.

**Wenn du historisch interessiert bist:** Die Spiele von Cole Wehrle — *Pax Pamir*, *Root*, *Oath*. Echte historische Konflikte modelliert.

**Wenn du eher narrativ bist:** *Pandemic Legacy*. Über 12–24 Sitzungen eine zusammenhängende Geschichte mit dauerhaften Veränderungen auf dem Spielbrett.

**Wenn du eher künstlerisch denkst:** *Photosynthesis* oder *Spirit Island*. Ungewöhnliche Ästhetik, Welten gebaut wie Skulpturen.`),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'smart-zugaenglich',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Eine Anlass-basierte Empfehlung auswählen und das passende Spiel besorgen oder vormerken.

**Für deine Familie an Weihnachten:** Ticket to Ride, Carcassonne.
**Für einen entspannten Abend zu zweit:** Patchwork, Targi.
**Für etwas, das jede:r mitspielen kann ohne Erklärung:** Codenames, Just One.
**Wenn du irgendwann in die nächste Stufe willst:** Wingspan.`),
        }),
      },
      {
        _key: _k(), _type: 'variant',
        outcomeGroupKey: 'mit-freunden-lachen',
        skipInThisVariant: false,
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Eine Funktion identifizieren, die deine Runde braucht — und das passende Spiel besorgen.

**Damit deine Familie an Weihnachten zusammen lacht:** Just One, Codenames, Hitster.
**Damit dein Stammtisch sich mit anderen Themen beschäftigt:** Wavelength, The Mind.
**Wenn du Geschichten erzählen statt zu gewinnen willst:** Dixit, Mysterium, Once Upon a Time.
**Wenn du strategischer werden willst:** Codenames Duet, Wingspan (Übergang zu „Smart und zugänglich").

Was diese Spiele leisten, leisten keine anderen Medien. Ein Abend mit Just One ist nicht ersetzbar durch einen Abend mit Netflix. Darin liegt der Wert.`),
        }),
      },
    ],
  },
]

// ─── Execution ────────────────────────────────────────────────────────────────
console.log('— Brettspiele-Quest-Restrukturierung —\n')

// 1. Alle neuen Quest-Dokumente createOrReplace
console.log(`Erstelle/überschreibe ${QUESTS.length} Quest-Dokumente…`)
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
const r1 = await mutate(questMutations)
console.log(`  ✓ ${r1.results?.length ?? 0} Quests aktualisiert`)
for (const q of QUESTS) console.log(`    - ${String(q.order).padStart(2, '0')} ${q.title}`)

// 2. Alte Q14 löschen (jetzt überflüssig — Bridge ist Q13)
console.log(`\nLösche alte quest-brettspiele-14…`)
try {
  const r2 = await mutate([{ delete: { id: 'quest-brettspiele-14' } }])
  console.log(`  ✓ ${r2.results?.length ?? 0} Dokument gelöscht`)
} catch (e) {
  console.log(`  (bereits gelöscht oder nicht vorhanden — weiter)`)
}

// 3. Card-Dokument: quests-Array aktualisieren
console.log(`\nAktualisiere card.quests-Referenzen…`)
const questRefs = QUESTS.map((q) => ({ _key: _k(), _type: 'reference', _ref: q._id }))
const r3 = await mutate([{
  patch: { id: CARD_ID, set: { quests: questRefs } },
}])
console.log(`  ✓ Card aktualisiert — ${questRefs.length} Quests verknüpft`)

console.log('\n— Fertig. Reload /cards/moderne-brettspiele für den neuen Pfad. —')
