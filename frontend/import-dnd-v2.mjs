// Importiert die D&D-Card auf v2 mit dem „jede Quest = Aufgabe"-Prinzip.
// 12 Quest-Dokumente (Q02–Q13).
// Ausführen: node --env-file=.env.local import-dnd-v2.mjs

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

const CARD_ID = 'hk5UyxH53cXmNDh0VdtfH5'
const Q = (n) => `quest-dnd-${String(n).padStart(2, '0')}`

const REC = {
  online: () => ({
    _type: 'recommendation',
    category: 'Online-Einstieg', specificItem: 'D&D 5e Free Basic Rules + Roll20 LFG oder r/lfg',
    reasoning: pt(`Du brauchst zum Anfangen kein einziges Buch zu kaufen — die offiziellen Basic Rules sind kostenlos als PDF. Online ist der schnellste Weg in deine erste Session: r/lfg oder Roll20 LFG bringen dich in wenigen Tagen an einen Tisch. Online statt lokal, weil minimal Aufwand bevor du weißt, ob D&D dein Hobby wird.`),
    priceEstimate: 'kostenlos',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Basic Rules PDF (kostenlos)', linkType: 'external-info', url: 'https://www.dndbeyond.com/sources/dnd/basic-rules-2014' },
      { _key: _k(), _type: 'accessLink', label: 'Roll20 LFG', linkType: 'external-info', url: 'https://app.roll20.net/lfg/search/' },
    ],
    alternatives: [
      { _key: _k(), _type: 'recommendationAlternative', category: 'Beginner Box', specificItem: 'Essentials Kit von Wizards of the Coast', whyAlternative: pt(`~30 €. Wenn du physisches Material brauchst, um dich zu fokussieren. Enthält ein Mini-Abenteuer als Einstieg.`) },
    ],
  }),
}

const hint = (key, weight) => ({ _key: _k(), _type: 'outcomeGroupHint', outcomeGroupKey: key, weight })

const outcomeGroups = [
  {
    _key: _k(), _type: 'outcomeGroup', key: 'geschichten-figuren',
    label: 'Geschichten und Figuren',
    shortDescription: 'Improv-Theater mit Würfeln. Charakter, Beziehung, Drama. Eine Figur werden, die du nicht bist.',
    profileTagsBoost: ['Storytelling', 'Roleplay', 'Charaktertiefe', 'Drama'],
    recommendation: REC.online(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'taktik-entscheidungen',
    label: 'Taktik und Entscheidungen',
    shortDescription: 'Encounter als Puzzle. Optimierung, Positionierung, System-Mastery.',
    profileTagsBoost: ['Strategie', 'Taktik', 'Crunch', 'Combat'],
    recommendation: REC.online(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'welten-entdeckung',
    label: 'Welten und Entdeckung',
    shortDescription: 'Sandbox, Erkundung, kollaboratives Worldbuilding.',
    profileTagsBoost: ['Worldbuilding', 'Erkunden', 'Lore', 'Setting'],
    recommendation: REC.online(),
  },
]

const reflectionQuestions = [
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Welcher Moment klingt eher nach dir?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Szene am Lagerfeuer. Dein Charakter erzählt zum ersten Mal, warum er eigentlich unterwegs ist. Die anderen am Tisch sind still.',
        outcomeGroupHints: [hint('geschichten-figuren', 1.0)],
        profileTagsBoost: ['Roleplay', 'Drama'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Karte, ein Raum, sechs Gegner. Du planst zwei Züge im Voraus und merkst, wie sich der Hinterhalt umdrehen lässt.',
        outcomeGroupHints: [hint('taktik-entscheidungen', 1.0)],
        profileTagsBoost: ['Strategie', 'Combat'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Ihr steht vor einer Tür in einer Bibliothek, die niemand seit zweihundert Jahren geöffnet hat. Du weißt nicht, was dahinter ist.',
        outcomeGroupHints: [hint('welten-entdeckung', 1.0)],
        profileTagsBoost: ['Erkunden', 'Setting'],
      },
    ],
  },
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Was reizt dich am meisten?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Figur zu werden, die ich nicht bin — und zu sehen, wie sie auf Druck reagiert.',
        outcomeGroupHints: [hint('geschichten-figuren', 1.0)],
        profileTagsBoost: ['Charaktertiefe'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Ein System zu durchdringen, in dem jede Entscheidung Konsequenzen hat.',
        outcomeGroupHints: [hint('taktik-entscheidungen', 1.0)],
        profileTagsBoost: ['System-Mastery'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Welt zu betreten, die sich anfühlt, als gäbe es sie wirklich.',
        outcomeGroupHints: [hint('welten-entdeckung', 1.0)],
        profileTagsBoost: ['Worldbuilding', 'Lore'],
      },
    ],
  },
]

const REF = (title, subtitle, tags, hints) => ({
  _key: _k(), _type: 'referenceExample', title, subtitle, profileTagsBoost: tags, outcomeGroupHints: hints,
})
const referenceExamples = [
  REF('Critical Role', 'Actual Play', ['Narrative', 'Roleplay'], [hint('geschichten-figuren', 1.0)]),
  REF('Stranger Things', null, ['Nostalgie', 'Setting'], [hint('geschichten-figuren', 0.5), hint('welten-entdeckung', 0.5)]),
  REF('Dimension 20', 'Actual Play', ['Comedy', 'Taktik'], [hint('geschichten-figuren', 0.4), hint('taktik-entscheidungen', 0.4), hint('welten-entdeckung', 0.2)]),
  REF('Baldur\'s Gate 3', 'CRPG', ['5e-Regeln', 'Taktik'], [hint('taktik-entscheidungen', 0.5), hint('geschichten-figuren', 0.5)]),
  REF('Honor Among Thieves', 'Film 2023', ['Abenteuer'], [hint('welten-entdeckung', 0.5), hint('geschichten-figuren', 0.5)]),
  REF('Herr der Ringe', null, ['Klassiker', 'Worldbuilding'], [hint('welten-entdeckung', 1.0)]),
  REF('Game of Thrones', null, ['Politik', 'Intrige'], [hint('geschichten-figuren', 0.5), hint('welten-entdeckung', 0.5)]),
  REF('The Adventure Zone', 'Podcast', ['Narrative', 'Comedy'], [hint('geschichten-figuren', 1.0)]),
]

const inspireMeRecommendation = REC.online()

const closingBridge = pt(
`D&D ist kein Spiel im klassischen Sinn. Es ist eher eine Form kollaborativer Literatur, die zufällig Würfel benutzt. Was es dir gibt, gibt dir kein anderes Medium: die Erfahrung, eine fiktive Figur über Wochen zu bewohnen, in einer Gruppe, die diese Figur mit dir gemeinsam ernst nimmt.

Was als nächstes folgt, hängt davon ab, was dich sonst beschäftigt.

**Wenn du Tolkien magst:** *Forgotten Realms* — das offizielle Standard-Setting. Die *Drizzt Do'Urden*-Reihe von R.A. Salvatore ist ein guter Einstieg.

**Wenn du historische Settings liebst:** *Birthright* (mittelalterliche Politik) oder *Eberron* (Steampunk-Magie mit Kolonialismus-Themen).

**Wenn du Krimis magst:** Das Abenteuer *Curse of Strahd* — gotische Mystery-Kampagne, *Sleepy Hollow* trifft Bram Stoker.

**Wenn du psychologische Tiefe willst:** Andere TTRPG-Systeme — *Wanderhome* (gewaltfrei, sanft), *Heart: The City Beneath* (Body-Horror), *Brindlewood Bay* (Murder-Mystery wie Murder, She Wrote).

**Wenn du selbst DM werden willst:** *„The Lazy Dungeon Master"* von Sly Flourish. Das beste DM-Buch je geschrieben.`)

const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  {
    _id: Q(2),
    title: 'Schau einer Session zu',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 15, max: 20, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du dich um eine Gruppe kümmerst, schau dir an, wie D&D in der Praxis aussieht. **Keine 4-Stunden-Folge** — du brauchst eine editorial geschnittene Variante, die das Format in 15-20 Minuten zeigt.

**Deine Aufgabe:** Schau dir einen Highlight-Clip eines Actual Plays an. Empfohlen:

**Dimension 20** — kürzere Storyarcs (10-20 Folgen), straffer geschnitten als Critical Role, sehr produktionsstark. Such „Dimension 20 best moments" oder „A Crown of Candy highlights" auf YouTube.

**Critical Role** — „Best of Critical Role"-Compilations auf YouTube geben dir die emotionalen Momente, ohne vier Stunden Investment.

Achte beim Schauen darauf: 80% Gespräch, 20% Mechanik. Wie reagieren die Spieler:innen aufeinander? Wann wird es still, wann wird gelacht? Du brauchst nichts über Regeln zu verstehen — das soziale und narrative Format wahrnehmen reicht.`),
      videos: [
        { _key: _k(), titel: 'Dimension 20 — Highlights', youtubeUrl: 'https://www.youtube.com/results?search_query=dimension+20+best+moments', beschreibung: 'Editorial geschnittene Clips' },
        { _key: _k(), titel: 'Critical Role — Best Moments', youtubeUrl: 'https://www.youtube.com/results?search_query=best+of+critical+role+compilation', beschreibung: 'Emotionale Höhepunkte' },
      ],
    }),
  },

  {
    _id: Q(3),
    title: 'Finde deine Spielform',
    order: 3, phaseKey: 'einstieg', questType: 'decide',
    estimatedDuration: { min: 5, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du eine Gruppe suchst, brauchst du eine Entscheidung über die Form.

**Deine Aufgabe:** Wähl bewusst einen der drei Wege, basierend auf deiner aktuellen Situation.

**Pfad A — Bestehende Gruppe im Freundeskreis.** Optimal wenn möglich. Frag aktiv nach — manchmal gibt es eine Gruppe, von der du nichts wusstest.

**Pfad B — Neue lokale Gruppe.** Brettspielcafés, lokale Gaming-Stores, Conventions. Persönlicher Kontakt, langfristige Verbindungen. Aber: dauert Wochen.

**Pfad C — Online (empfohlen für den Einstieg).** Roll20, Foundry, Discord. Schnell, niedrige Hürde, du sitzt in wenigen Tagen am Tisch. Anders soziales Gefühl, aber niedrig-investiv — du kannst aussteigen ohne soziale Komplikationen.

Online ist für den ersten Einstieg fast immer die beste Wahl. Sobald klar ist, dass D&D dein Hobby ist, kommt der Wechsel zu einer lokalen Gruppe als natürlicher nächster Schritt.`),
    }),
  },

  {
    _id: Q(4),
    title: 'Find eine Gruppe',
    order: 4, phaseKey: 'einstieg', questType: 'social-organize',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'high',
    defaultContent: buildContent({
      body: pt(
`Hier wird's ehrlich: Eine Gruppe zu finden ist der schwierigste Schritt im D&D-Einstieg. Nicht das Spiel selbst, nicht die Regeln — die Gruppe.

**Deine Aufgabe:** Schreib eine LFG-Anfrage (Looking For Group) auf einem der unten verlinkten Portale. Akzeptier dann die erste Gruppe, die für deine Zeitfenster passt und freundlich kommuniziert.

**Online (schnell):**
**r/lfg** — größter englischsprachiger Pool, viele Optionen
**Roll20 LFG** — direkt auf der Plattform, in der du spielen wirst
**D&D Beyond Forums** — eingebaute LFG-Funktion
**Discord** — *Rollenspielwerkstatt* (deutsch) oder *The Roll20 Community*

**Lokal (langwieriger):**
Frag in lokalen Gaming-Stores nach Adventurers League. Brettspielcafés organisieren oft D&D-Abende. Universitäts-Spielegruppen, wenn du studierst.

Eine ehrliche Bemerkung: Du wartest möglicherweise mehrere Wochen, bis du am Tisch sitzt. Das ist normal. Halte parallel 3-4 Anfragen offen.`),
      socialHelpers: [
        {
          _key: _k(), _type: 'socialHelper',
          helperType: 'wording-template',
          title: 'Formulierungsvorlage: So stellst du dich vor, ohne dass es needy klingt',
          content: pt(
`„Bin neu bei D&D, suche nach einer Gruppe für 5e. Habe noch nie gespielt, kenne aber das Format aus Critical Role / Dimension 20 / [andere Quelle]. Ich kann [Wochentage und Zeiten]. Bevorzuge [online / lokal / hybrid]. Ich bin offen für jedes Genre, freue mich besonders auf [Story-Fokus / Taktik / Erkundung]. Über Antworten freue ich mich."

Drei Elemente:
„Bin neu" — markiert deinen Stand ehrlich. Gute Gruppen suchen Anfänger:innen aktiv.
Konkrete Verfügbarkeit — vermeidet wochenlanges Hin und Her.
„Bevorzuge" — gibt der Gruppe Info, ohne zu bestehen.`),
        },
      ],
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'r/lfg', linkType: 'external-info', url: 'https://www.reddit.com/r/lfg/' },
        { _key: _k(), _type: 'accessLink', label: 'Roll20 LFG', linkType: 'external-info', url: 'https://app.roll20.net/lfg/search/' },
        { _key: _k(), _type: 'accessLink', label: 'D&D Beyond Forums', linkType: 'external-info', url: 'https://www.dndbeyond.com/forums' },
      ],
      completionHint: 'Quest abschließen, sobald du eine Gruppe gefunden und einen ersten Termin hast.',
    }),
  },

  {
    _id: Q(5),
    title: 'Besorg dir Basic Rules und Würfel',
    order: 5, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`D&D hat ein Upsell-Problem. Die offiziellen Bücher kosten 30-60 € pro Stück, und es gibt viele. Für deinen Einstieg brauchst du **nichts davon**.

**Deine Aufgabe:** Drei kleine Beschaffungen, kostenlos oder unter 20 €.

**1. Basic Rules PDF herunterladen (kostenlos).** Vier Klassen (Fighter, Wizard, Cleric, Rogue), vier Rassen, komplette Grundregeln. Reicht für die ersten zehn Sessions.

**2. Würfelset besorgen (5-15 €).** Ein Polyset mit d4, d6, d8, d10, d12, d20. Für reine Online-Sessions reicht der Roll20-eingebaute Würfler — physische Würfel brauchst du erst am Tisch.

**3. D&D-Beyond-Account anlegen (kostenlos).** Charakterbau, Würfel, Regelwerk-Lookup. Wird dein digitales Zuhause.

**Was du nicht brauchst:** Player's Handbook (50 €), Dungeon Master's Guide, Monster Manual, Setting-Bücher. Alles später, wenn du dabei bleibst.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Basic Rules PDF (kostenlos)', linkType: 'external-info', url: 'https://www.dndbeyond.com/sources/dnd/basic-rules-2014' },
        { _key: _k(), _type: 'accessLink', label: 'Würfelset bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=dnd+w%C3%BCrfelset+polyset&tag=sideq-21', price: '~10 €' },
        { _key: _k(), _type: 'accessLink', label: 'D&D Beyond Account', linkType: 'external-info', url: 'https://www.dndbeyond.com/sign-up' },
      ],
    }),
  },

  {
    _id: Q(6),
    title: 'Bau deinen ersten Charakter',
    order: 6, phaseKey: 'einstieg', questType: 'action-create',
    estimatedDuration: { min: 45, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Auf dem Pfad „Geschichten und Figuren" gilt: **Backstory zuerst, Mechanik zweitens.** Anfänger:innen wählen oft erst eine Klasse, dann konstruieren sie eine Persönlichkeit dazu. Auf diesem Pfad funktioniert es andersrum besser.

**Deine Aufgabe:** Charakter bauen, etwa 45-60 Minuten Zeit einplanen.

**Schritt 1 — Beantworte zwei Fragen:**
*Wer ist diese Person, bevor sie zu Abenteurer:in wird?* Beruf, Familie, Heimat. Was hat sie vor sechs Monaten gemacht?
*Was treibt sie aus ihrem alten Leben heraus?* Verlust, Neugier, Schuld, Auftrag. Es gibt einen Grund.

**Schritt 2 — Wähl die Klasse passend zur Person:**
Wenn deine Figur **aus Beobachtung lebt** → *Rogue* oder *Wizard*
Wenn sie **körperlich präsent ist** → *Fighter*
Wenn sie **mit einer Überzeugung lebt** → *Cleric*

**Schritt 3 — Charakterbogen ausfüllen:**
D&D Beyond führt dich automatisch durch. Rasse wählen (Mensch oder Elf sind unkompliziert), Attribute (Point Buy oder Standard-Array), Background (Acolyte/Sage/Noble/Folk Hero geben Story-Hooks).

**Schritt 4 — Fünf-Sätze-Charakterbild auf der Rückseite:**
Wer ist deine Figur in drei Adjektiven? Was hat sie noch nie jemandem erzählt? Welche Stimme hat sie? Diese Notizen brauchst du in Session 2.`),
      tipps: [
        'd20 ist der zentrale Würfel. Skill Checks, Angriffe, Saves — fast alles.',
        'Advantage = zwei d20 würfeln, höheren nehmen. Disadvantage = niedrigeren.',
        'Die anderen Würfel kommen erst beim Combat — keine Panik.',
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'taktik-entscheidungen', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad gilt andere Reihenfolge: **Mechanik zuerst, Backstory zweitens.** Du wählst die Klasse, optimierst den Build, konstruierst die Backstory in Kohärenz dazu.

**Deine Aufgabe:** Charakter mechanisch bauen, 45-60 Min.

**Empfohlene Klassen für taktische Tiefe:**
**Fighter (Battle Master)** — taktischste Klasse im Grundregelwerk, Kombinations-Optionen
**Wizard (Evocation/Abjuration)** — Spell-Planning als Puzzle
**Cleric (War/Tempest)** — Flexibilität durch Spells + Combat-Präsenz

**Konkrete Schritte:**
**1.** Klasse wählen, Rasse mit Mechanik-Boni (Mountain Dwarf für Fighter, Hochelf für Wizard).
**2.** Attribute optimieren — Point Buy mit Fokus auf Klassen-Hauptattribut.
**3.** Build-Pfad festlegen — welche Subclass-Features, welche Feats.
**4.** Backstory zur Mechanik konstruieren — kohärent, kurz.

Recherche-Tipp: RPGBOT.net oder treantmonk.com haben ausführliche Klassen-Guides. Such einen Guide für deine gewählte Klasse, lies ihn durch.`),
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'welten-entdeckung', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Auf diesem Pfad ist deine Figur **Bewohner:in einer Welt, nicht Held:in einer Geschichte.**

**Deine Aufgabe:** Charakter als Welt-Element bauen, 45-60 Min.

Die Fragen verschieben sich:
*Woher kommt deine Figur in dieser Welt?* Welche Stadt, welche Region, welche Kultur?
*Was weiß sie über die Welt, was die anderen vielleicht nicht wissen?* Lokales Wissen ist eine narrative Ressource.

Charakter-Backgrounds wie *Hermit*, *Sage*, *Outlander*, *Far Traveler* sind besonders interessant — sie geben einen klaren Blick auf einen Welt-Aspekt.

Bitte deinen DM, dass deine Figur eine kleine Welt-Komponente mitbringen darf. Eine Heimatstadt, einen Glauben, ein Volk. Das wird in die Kampagne integriert und macht aus dir einen Mit-Worldbuilder.`),
        }),
      },
    ],
  },

  {
    _id: Q(7),
    title: 'Vorbereitung: Session Zero',
    order: 7, phaseKey: 'einstieg', questType: 'read',
    estimatedDuration: { min: 10, max: 20, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`Eine Session Zero ist die nullte Sitzung vor der ersten echten — ein Treffen zur Klärung von Erwartungen, Grenzen und Rahmenbedingungen. Viele neue Spieler:innen wissen nicht, dass es das gibt, und steigen direkt ein. Das funktioniert manchmal, aber häufig entstehen so vermeidbare Konflikte.

**Deine Aufgabe:** Bereit dich auf eure Session Zero vor, indem du dir zu vier Themen kurze Notizen machst — was DIR wichtig ist, was du brauchst, was du klären willst.

**1. Setting und Genre.** Welche Art Geschichte erzählen wir? Heroic Fantasy, dark and gritty, comedic, intrigue?

**2. Inhaltliche Grenzen.** Welche Themen sind off-limits für dich? Bekannte Mechanismen: *Lines and Veils* (Lines = nie thematisiert; Veils = thematisiert aber nicht im Detail) und die *X-Card* (jede:r kann eine Szene überspringen, ohne Begründung).

**3. Häufigkeit und Dauer.** Wie oft trifft sich die Gruppe? Wie lange pro Sitzung? Was passiert, wenn jemand absagt?

**4. Charakter-Hooks.** Wie verbinden sich die Charaktere mit der Welt und untereinander?

Falls deine Gruppe keine Session Zero plant, frag freundlich nach: *„Können wir vor der ersten Session 30 Minuten reden, um zu klären, was wir spielen wollen?"* Erfahrene DMs werden das begrüßen.`),
    }),
  },

  {
    _id: Q(8),
    title: 'Deine erste Session',
    order: 8, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 3, max: 4, unit: 'hours' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`Heute ist es so weit. **Deine Aufgabe:** Eine vollständige Session spielen, mit deiner gefundenen Gruppe.

Du wirst rot werden. Das passiert allen. Etwa zwanzig Minuten nach Start kommt der Moment, in dem dein Charakter etwas tun soll, was du beschreiben musst. Du wirst zögern. Niemand wird dich auslachen.

**Was du in der ersten Session erlebst:**
**Die ersten 30 Minuten sind verwaltungsintensiv** — Charakterbogen sortieren, Namen merken, Kontext verstehen. Normal.
**Zwischen Stunde 1 und 2 wirst du eine Entscheidung treffen, die du nicht geplant hast** — etwas, das aus dem Moment entsteht. Das ist der Punkt, an dem du im Spiel bist, nicht außerhalb.
**Du wirst danach erschöpft sein** — 3-4 Stunden konzentriertes Mit-Anderen-Imaginieren ist anstrengend, auch wenn es Spaß macht.`),
      tipps: [
        'Dein:e DM hilft dir durch die Regeln. Frag, wann immer etwas unklar ist.',
        'Mach dir keinen Druck wegen Stimmen. Beschreib in dritter Person ist genauso valide: „Mein Charakter sagt, dass er…"',
        'In emotional intensiven Szenen: sag „Ich bin im Moment unsicher" — die Gruppe wird unterstützen.',
        'Notizblock dabei. Namen aufschreiben. In Sitzung 3 wirst du auf diese Notizen zurückkommen.',
      ],
      completionHint: 'Reflektion kommt in Q09 — am Tag danach, nicht direkt nach der Session.',
    }),
  },

  {
    _id: Q(9),
    title: 'Reflexion',
    order: 9, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Drei Fragen am Tag nach der ersten Session beantworten.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Was hat sich überraschend angefühlt?', framing: 'Spielzeit, soziale Dynamik, eine Szene — was hattest du nicht erwartet?' },
        { _key: _k(), prompt: 'Wann warst du am stärksten „in der Figur"?', framing: 'Welcher Moment war der, in dem du nicht mehr außerhalb des Spiels gesessen hast, sondern darin? Notier ihn — das ist die Schiene, an der deine Figur sich entwickelt.' },
        { _key: _k(), prompt: 'Was war anstrengend?', framing: 'Ehrlich. Roleplay zu viel, Regeln zu viel, soziale Dynamik schwierig? Beides ist diagnostisch.' },
      ],
    }),
  },

  {
    _id: Q(10),
    title: 'Deine zweite Session',
    order: 10, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 3, max: 4, unit: 'hours' },
    progressType: 'single-action', socialThreshold: 'medium',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Zweite Session spielen. Du kennst jetzt die Mechaniken besser, du weißt, wer am Tisch sitzt, du verstehst die Sequenz.

**Was meistens passiert:** Du löst dich auf. Das Gefühl, beobachtet zu werden, lässt nach. Deine Figur reagiert in Echtzeit. Du wirst Momente erleben, in denen du auf andere Spieler:innen antwortest, ohne erst zu überlegen, was dein Charakter sagen würde — du *bist* deine Figur, kurzzeitig.

**Was du in Sitzung 2 besonders tun kannst:**
**Bezieh dich auf andere Charaktere.** Frag die Person neben dir etwas, das ihre Figur betrifft. „Was machst du eigentlich, wenn die ganze Truppe schläft?" — solche Fragen schaffen Verbindung.
**Treff eine Entscheidung, die deinen Charakter weiter ausdefiniert.** Vielleicht hilft dein Charakter jemandem, den die Gruppe ignoriert. Vielleicht trifft er eine moralische Wahl, die nicht offensichtlich ist.
**Frag um Backstory-Hooks.** Nach der Session: *„Gibt es etwas in meiner Backstory, das du in die Kampagne einbauen willst?"* Gute DMs greifen das auf.

Wenn die zweite Session nicht funktioniert: auch okay. Vielleicht passt die Gruppe nicht, vielleicht der DM-Stil. Wechseln ist legitim, du bist nicht verpflichtet.`),
    }),
  },

  {
    _id: Q(11),
    title: 'Find deine Community',
    order: 11, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 15, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine Community-Anlaufstelle einrichten oder besuchen.

**D&D Beyond.** Die offizielle digitale Plattform. Charakterbau, Würfel, Regelwerk-Lookup, Kampagnen-Management. Kostenloser Account reicht.

**r/DnD & r/DungeonsAndDragons.** Größte Subreddits. Mischung aus Showcase, Hilfe-Threads, Diskussion. Anfänger-freundlicher Ton.

**Lokale Conventions und AL.** *Spiel* in Essen (Oktober), kleinere RPG-Conventions in Berlin/Köln/München/Hamburg. *Adventurers League* — offizielle organisierte Spielform, in vielen lokalen Gaming-Stores wöchentlich.

**Anmerkung zu Critical Role:** Wenn dir das Format gefällt, schau es — aber nicht als Maßstab für deine Sessions. Die Cast sind professionelle Schauspieler:innen, ihr Spiel ist Performance. Wenn du deine Sessions daran misst, kommst du in eine ungesunde Vergleichs-Schleife.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'tool', title: 'D&D Beyond Profil', content: pt(`Account anlegen, deine Charaktere hinterlegen, Würfelfunktionen für Online-Sessions nutzen.`), externalLink: 'https://www.dndbeyond.com/sign-up' },
        { _key: _k(), _type: 'socialHelper', helperType: 'community-link', title: 'r/DnD', content: pt(`Größter D&D-Subreddit. Anfänger-Threads, Showcase, Diskussion.`), externalLink: 'https://www.reddit.com/r/DnD/' },
      ],
    }),
  },

  {
    _id: Q(12),
    title: 'Entwickel deine Figur weiter',
    order: 12, phaseKey: 'vertiefen', questType: 'action-create',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eines der drei Werkzeuge unten aktiv nutzen, idealerweise nach jeder Session.

**Charakter-Tagebuch.** Nach jeder Sitzung schreibst du 2-3 Absätze aus der Perspektive deiner Figur. Was hat sie erlebt? Was denkt sie über die anderen? Was hat sich verändert? Wirkstärkste Methode, um eine Figur in eine Person zu verwandeln.

**Voice und Mannerism.** Nicht jede:r spielt mit Stimme — aber kleine Mannerisms machen eine Figur sichtbar. Deine Figur wischt sich vor wichtigen Antworten kurz übers Gesicht. Sie sagt nie „ja", sondern „in Ordnung". Kleine Marker reichen.

**Backstory-Vertiefung.** Nach 3-4 Sitzungen, wenn die Figur lebt: schick deinem DM ein Dokument mit drei Personen und drei Orten aus der Vergangenheit. Gute DMs lassen mindestens einen davon in der Kampagne auftauchen.`),
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'taktik-entscheidungen', skipInThisVariant: false,
        titleOverride: 'Optimier deinen Build',
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Build-Pfad recherchieren und für die nächsten Level konkret planen.

**Build-Guide lesen.** Auf RPGBOT.net oder treantmonk.com gibt es ausführliche Klassen-Guides. Such einen Guide für deine Klasse und Subclass, lies ihn durch — auch wenn du nicht alles übernimmst, lernst du, wie Optimierer denken.

**Synergie mit der Gruppe analysieren.** Welche Rollen sind ungedeckt? Wenn niemand Healer ist, schieb deinen Build in Support-Richtung.

**Encounter-Design verstehen.** Lies ein Kapitel im Dungeon Master's Guide über Encounter-Building. Du musst kein DM werden, aber Encounter zu verstehen macht dich zum besseren Combat-Spieler.`),
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'welten-entdeckung', skipInThisVariant: false,
        titleOverride: 'Erkund die Welt',
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Aktiv ein Welt-Element vertiefen.

**Welt-Tagebuch.** Notier, was deine Figur über die Welt entdeckt. Karten skizzieren, NPCs und ihre Verbindungen festhalten.

**Setting-Buch lesen.** Wenn dir Forgotten Realms gefällt: *Forgotten Realms Campaign Setting*. Wenn Eberron: *Eberron: Rising from the Last War*.

**Eigenes Setting-Element vorschlagen.** Frag deinen DM, ob deine Figur eine kleine Welt-Komponente mitbringen darf — Heimatstadt, Glaube, Volk. Mit-Worldbuilder werden.`),
        }),
      },
    ],
  },

  {
    _id: Q(13),
    title: 'Geh in die Tiefe',
    order: 13, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Wähl eine der fünf Brücken aus, recherchier sie kurz, plan den nächsten Schritt.

**Wenn du Tolkien magst:** *Forgotten Realms* und R.A. Salvatores *Drizzt Do'Urden*-Reihe.

**Wenn du historische Settings liebst:** Setting-Bücher *Birthright* (mittelalterliche Politik) oder *Eberron* (Steampunk-Magie, Kolonialismus-Themen).

**Wenn du Krimis magst:** Abenteuer *Curse of Strahd* — gotische Mystery-Kampagne in einem isolierten Tal.

**Wenn du psychologische Tiefe willst:** Andere TTRPG-Systeme. *Wanderhome* (gewaltfrei, sanft, reisende Tiermenschen), *Heart: The City Beneath* (Body-Horror), *Brindlewood Bay* (Murder-Mystery wie Murder, She Wrote).

**Wenn du selbst DM werden willst:** *„The Lazy Dungeon Master"* von Sly Flourish. Das beste DM-Buch je geschrieben.`),
    }),
  },
]

console.log('— D&D v2-Import —\n')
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
console.log(`\n— Fertig. /cards/dungeons-and-dragons —`)
