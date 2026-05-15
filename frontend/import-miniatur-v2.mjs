// Importiert die Miniatur-Bemalen-Card auf v2 mit dem „jede Quest = Aufgabe"-Prinzip.
// 14 Quest-Dokumente (Q02–Q15), first-choice Q01.
// Ausführen: node --env-file=.env.local import-miniatur-v2.mjs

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

const CARD_ID = 'v3QjxFUYj3BVCCmE1XaPHE'
const Q = (n) => `quest-miniatur-${String(n).padStart(2, '0')}`

// ─── Empfehlungen ────────────────────────────────────────────────────────────
const REC = {
  inspireMe: () => ({
    _type: 'recommendation',
    category: 'Reaper Bones', specificItem: 'Learn to Paint Kit — starte mit der Magier-Figur',
    reasoning: pt(
`Das Kit enthält drei Miniaturen, eine didaktische Reihenfolge und alles Material, das du brauchst (~40 €). Starte mit dem menschlichen Magier — nicht mit dem Werwolf oder Skelett.

Der Grund: Auf dem Magier lernst du **vier verschiedene Oberflächen auf einer Figur**: Haut, Stoff, Holz (Stab) und etwas Metall (Schmuck). Das ist die kompakte Vokabel-Übung der Basistechniken. Werwolf und Skelett kommen danach, mit weniger Stress.`),
    priceEstimate: 'ca. 40 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Reaper Bones Learn to Paint Kit', linkType: 'purchase', url: 'https://www.amazon.de/s?k=reaper+bones+learn+to+paint&tag=sideq-21', price: '~40 €' },
    ],
    alternatives: [],
  }),
  bemalenPur: () => ({
    _type: 'recommendation',
    category: 'Reaper Bones', specificItem: 'Almaran the Gold (oder vergleichbare menschliche Helden-Figur)',
    reasoning: pt(`Weiche Kunststoff-Figuren, die Anfängerfehler verzeihen. Eine menschliche Helden-Figur mit Schwert und Rüstung bietet die Vier-Oberflächen-Übung (Haut, Stoff, Metall, Leder).`),
    priceEstimate: '5–8 € pro Figur + Farben/Pinsel ~50 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Reaper Bones bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=reaper+bones+miniature&tag=sideq-21' },
    ],
    alternatives: [],
  }),
  dndBegleitung: () => ({
    _type: 'recommendation',
    category: 'WizKids Nolzur\'s Marvelous Miniatures', specificItem: 'Mensch-Magier oder Paladin (passend zur eigenen D&D-Klasse falls vorhanden)',
    reasoning: pt(`Offizielle D&D-Miniaturen, einzeln gekauft, 4–6 € pro Figur. Wenn du eine D&D-Figur spielst: such genau die Miniatur. Sonst: menschlicher Magier oder Paladin als generischer Lern-Kandidat.`),
    priceEstimate: 'Figur 5–6 € + Material ~30 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'WizKids Nolzur\'s bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=wizkids+nolzurs+marvelous+miniatures&tag=sideq-21' },
    ],
    alternatives: [],
  }),
  warhammer: () => ({
    _type: 'recommendation',
    category: 'Warhammer 40K oder Age of Sigmar', specificItem: 'Combat Patrol einer einfarbigen Armee — Ultramarines (blau), Blood Angels (rot), oder Stormcast Eternals (gold)',
    reasoning: pt(`Bevor du Combat Patrol kaufst: entscheid 40K oder AoS. Eine einfarbige Armee ist didaktisch ideal — du wiederholst dieselben Schritte mehrmals und siehst Fortschritt. Combat Patrol ~150 € enthält 8–10 Modelle. Bei knappem Budget: 5er-Truppen-Box (~30 €) + Paints+Tools Starter (~50 €).`),
    priceEstimate: '~150 € Combat Patrol oder ~80 € minimal',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Warhammer Webshop', linkType: 'purchase', url: 'https://www.warhammer.com/de-DE/shop' },
    ],
    alternatives: [],
  }),
  historisch: () => ({
    _type: 'recommendation',
    category: 'Wargames Atlantic', specificItem: 'Römer (Legionaries) oder Wikinger',
    reasoning: pt(`Plastik-Miniaturen für historisches Wargaming, 30+ Figuren pro Sprue (~25 €). Beide Epochen haben klare einfache Farbschemata — Römer rot/silber/gold, Wikinger braun/grau mit Schild als Akzent. Didaktisch ideal.`),
    priceEstimate: '~25 € + Vallejo Historisch-Farben ~30 €',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Wargames Atlantic Shop', linkType: 'purchase', url: 'https://wargamesatlantic.com/' },
    ],
    alternatives: [],
  }),
}

const hint = (key, weight) => ({ _key: _k(), _type: 'outcomeGroupHint', outcomeGroupKey: key, weight })

const outcomeGroups = [
  {
    _key: _k(), _type: 'outcomeGroup', key: 'bemalen-pur',
    label: 'Bemalen pur',
    shortDescription: 'Kunsthandwerk-Motivation. Das Bemalen selbst ist das Ziel; Spiel-Drumherum sekundär.',
    profileTagsBoost: ['Handwerk', 'Solo', 'Detail', 'Kunst'],
    recommendation: REC.bemalenPur(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'dnd-begleitung',
    label: 'D&D-Begleitung',
    shortDescription: 'Die Miniatur dient dem Rollenspiel; Bemalen ist Mittel zum Zweck mit eigenem Wert.',
    profileTagsBoost: ['D&D', 'Rollenspiel', 'Charakter'],
    recommendation: REC.dndBegleitung(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'warhammer',
    label: 'Warhammer',
    shortDescription: 'Das Universum (40K oder Age of Sigmar) trägt das Hobby — Lore, Spiel, Bemalen gehen zusammen.',
    profileTagsBoost: ['Warhammer', 'System', 'Armee', 'Lore'],
    recommendation: REC.warhammer(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'historisch',
    label: 'Historisch',
    shortDescription: 'Epochales Interesse. Antike, Mittelalter, Napoleonik in epochengetreuer Akkuratesse.',
    profileTagsBoost: ['Geschichte', 'Realismus', 'Uniform'],
    recommendation: REC.historisch(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'inspiriere-mich',
    label: 'Inspiriere mich!',
    shortDescription: 'Default-Pfad bei „weiß noch nicht genau". Maximale Didaktik, klare Empfehlung.',
    profileTagsBoost: ['Handwerk', 'Anfänger', 'Didaktisch'],
    recommendation: REC.inspireMe(),
  },
]

const reflectionQuestions = [
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Was zieht dich am ehesten an?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Das Bemalen selbst. Kleine, detaillierte Arbeit klingt für mich nach Entspannung.',
        outcomeGroupHints: [hint('bemalen-pur', 1.0)],
        profileTagsBoost: ['Handwerk', 'Solo'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Ich spiele D&D oder denke darüber nach — meine eigene Figur selbst bemalt zu haben wäre besonders.',
        outcomeGroupHints: [hint('dnd-begleitung', 1.0)],
        profileTagsBoost: ['D&D', 'Rollenspiel'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Warhammer fasziniert mich seit Längerem — das ganze Universum, nicht nur das Bemalen.',
        outcomeGroupHints: [hint('warhammer', 1.0)],
        profileTagsBoost: ['Warhammer', 'Lore'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Historische Welten — Antike, Mittelalter, Napoleonik. Eine Reihe Soldaten in Uniform.',
        outcomeGroupHints: [hint('historisch', 1.0)],
        profileTagsBoost: ['Geschichte', 'Realismus'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Inspiriere mich — ich weiß noch nicht genau, in welche Richtung.',
        outcomeGroupHints: [hint('inspiriere-mich', 1.0)],
        profileTagsBoost: ['Anfänger'],
      },
    ],
  },
]

const REF = (title, subtitle, tags, hints) => ({
  _key: _k(), _type: 'referenceExample', title, subtitle, profileTagsBoost: tags, outcomeGroupHints: hints,
})
const referenceExamples = [
  REF('Schon mal eine Warhammer-Figur gesehen', null, ['Warhammer-Awareness'], [hint('warhammer', 0.7)]),
  REF('Kenne D&D-Minis aus Computerspielen (Baldur\'s Gate 3 o.ä.)', null, ['D&D', 'CRPG'], [hint('dnd-begleitung', 0.7)]),
  REF('Habe in der Kindheit Modellbau gemacht (Flugzeuge, Schiffe, etc.)', null, ['Modellbau', 'Handwerk'], [hint('bemalen-pur', 0.6), hint('historisch', 0.4)]),
  REF('Male schon mal generell (Aquarell, Acryl, irgendetwas Künstlerisches)', null, ['Kunst', 'Farbe'], [hint('bemalen-pur', 1.0)]),
  REF('Schon mal einen Pinsel in der Hand gehabt mit dem Ziel zu malen', null, ['Handwerk'], [hint('bemalen-pur', 0.6), hint('inspiriere-mich', 0.4)]),
]

const inspireMeRecommendation = REC.inspireMe()

const closingBridge = pt(
`Miniatur-Bemalen ist eines der wenigen modernen Hobbys, in dem reine Handarbeit ein sichtbares, dauerhaftes Ergebnis erzeugt. Was du in den nächsten Jahren bemalst, wirst du in zehn Jahren noch im Regal stehen sehen.

Was als nächstes folgt, hängt davon ab, was dich sonst beschäftigt.

**Wenn du eine Technik vertiefen willst:** *Edge Highlighting* (Vince Venturella hat ein gutes Tutorial), *Glazing* (extreme Verdünnung für sanfte Übergänge), oder *Object Source Lighting* (Lichtquellen innerhalb der Miniatur simulieren).

**Wenn du in eine spezifische Welt einsteigen willst:** Warhammer 40K oder Age of Sigmar (Combat Patrol ~150 €), D&D-Sammlung (eigener Charakter + Begleiter), historische Miniaturen (Wargames Atlantic).

**Wenn du Miniaturen als Skulpturen siehst:** Display Painting. Maler:innen wie Roman Lappat, Sergio Calvo Rubio oder Karol Rudyk arbeiten 50+ Stunden pro Miniatur — mehr Skulptur als Hobby.

**Wenn du gerne mit den Händen baust:** Conversion und Scratch-Building. Mit Green Stuff (Modellier-Knete) eigene Elemente sculptieren.

**Wenn du dich auf den Spieltisch bewegen willst:** Tabletop-Spiele wie *Warhammer 40K*, *Bolt Action* (WW2), *Frostgrave* (Skirmish-Fantasy). Dein Hobby wird sozial.`)

const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  {
    _id: Q(2),
    title: 'Schau einer Maler:in über die Schulter',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 15, max: 20, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du Material kaufst, schau, wie eine vollständige einfache Miniatur entsteht — von der grundierten Figur bis zum fertigen Sockel. Ein guter Tutorial-Channel zeigt dir in 15-20 Min die Sequenz: zusammenbauen → grundieren → basecoat → wash → drybrush → highlights → base.

**Deine Aufgabe:** Schau dir ein vollständiges Beginner-Tutorial an. Empfohlen:

**Squidmar Miniatures** — kanadischer Maler, ruhiger Stil, klare Erklärungen. Such „How to paint your first miniature".

**Doctor Faust's Painting Clinic** — der Veteran. Such „Reaper Bones Painting Tutorial".

**Marco Frisoni** — italienischer Maler, sehr produktiv. Schritt-für-Schritt für Anfänger:innen.

Achte beim Schauen darauf: Wie hält die Maler:in den Pinsel (nicht wie einen Bleistift). Wie viel Farbe ist auf dem Pinsel (oft weniger als du denkst). Wie viel Zeit pro Technik vergeht (Drybrushing in Sekunden, Highlights können 30 Min dauern). Die Techniken lernst du in Phase 3 einzeln — hier geht es um den Überblick.`),
      videos: [
        { _key: _k(), titel: 'Squidmar — How to paint your first miniature', youtubeUrl: 'https://www.youtube.com/results?search_query=squidmar+how+to+paint+your+first+miniature', beschreibung: 'Vollständige Anfänger-Miniatur' },
      ],
    }),
  },

  {
    _id: Q(3),
    title: 'Besorg dir Material und erste Miniatur',
    order: 3, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { min: 30, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Miniatur-Bemalen hat ein Upsell-Problem. Walk in einen Hobby-Laden, und du kannst leicht 200 € ausgeben, bevor du den ersten Pinselstrich gemacht hast. Du brauchst nichts davon.

**Deine Aufgabe:** Die wirklich nötige Grundausstattung besorgen. Online oder im lokalen Hobby-Laden.

**Was wirklich nötig ist (~70 €):**

**3 Pinsel** (Größe 0, 1, 2) — Army Painter oder Citadel. ~20 €.

**6 Farben** — Hautton, Braun, Rot, Schwarz, Weiß, Metallic. Acrylfarben, je 3-4 €. ~20 €.

**Primer** — Spray (schwarz für Einsteiger:innen, verstärkt Schatten). ~12 €.

**Wash** — Agrax Earthshade (universell einsetzbar). ~6 €.

**Brush Soap** — *The Masters Brush Cleaner*. Sehr wichtig, oft vergessen. ~8 €.

**Plus eine erste Miniatur** (5-15 €). Siehe Empfehlung unten.

**Was du NICHT brauchst:** Airbrush, 50 Farben, Magnifying Glasses, Setting-Spray, Layer-Mediums. Alles späteres Upgrade.`),
      recommendation: REC.inspireMe(),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Citadel Essentials Set bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=citadel+colour+starter+set&tag=sideq-21', price: '~50 €' },
        { _key: _k(), _type: 'accessLink', label: 'Army Painter Brush Set', linkType: 'purchase', url: 'https://www.amazon.de/s?k=army+painter+mega+brush+set&tag=sideq-21', price: '~18 €' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'dnd-begleitung', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Miniatur + Material besorgen.

**Miniatur:** WizKids Nolzur's — wenn du eine D&D-Figur spielst, such genau die Miniatur (z.B. „Tiefling Warlock"). Sonst: menschlicher Magier oder Paladin als generischer Lern-Kandidat.

**Material:** Grundausstattung wie oben (Pinsel, 6 Farben, Primer, Wash, Brush Soap) — etwa 50 €.

**Gesamtkosten Einstieg:** ~55 €.`),
          recommendation: REC.dndBegleitung(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'WizKids Nolzur\'s bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=wizkids+nolzurs+marvelous+miniatures&tag=sideq-21' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'warhammer', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Bevor du Material kaufst: **entscheid dich für 40K oder Age of Sigmar**. Schau auf YouTube „Warhammer 40K lore in 5 minutes" oder „Age of Sigmar setting introduction". Wähl nach Bauchgefühl.

**Deine Aufgabe nach der Entscheidung:** Combat Patrol kaufen oder die kleinere Einstiegskombination.

**40K-Empfehlung:** Ultramarines (blau), Blood Angels (rot), oder Necrons (Metallic-Grün).
**AoS-Empfehlung:** Stormcast Eternals (gold/blau).

**Combat Patrol-Box** ~150 € — 8-10 Modelle einer Fraktion plus alle nötigen Regeln.
**Knappes Budget:** 5er-Truppen-Box ~30 € + Paints+Tools Starter ~50 €.`),
          recommendation: REC.warhammer(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Warhammer Webshop', linkType: 'purchase', url: 'https://www.warhammer.com/de-DE/shop' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'historisch', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Wargames-Atlantic-Sprue bestellen + Vallejo-Historisch-Farben.

**Empfehlung:** Römer (Legionaries) oder Wikinger — beide haben einfache, klare Farbschemata. Komplexere Epochen (Napoleonik, WW2) als zweites Projekt.

**Plus:** Vallejo Model Color hat eine historisch genaue Farblinie (besser als Citadel für Realismus). 6 Farben passend zu deiner Epoche ~30 €.

**Plus:** *Osprey Publishing*-Monografie zu deiner Epoche — 60 Seiten, alle Informationen für historisch akkurate Bemalung, ~15 €.`),
          recommendation: REC.historisch(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Wargames Atlantic Shop', linkType: 'purchase', url: 'https://wargamesatlantic.com/' },
            { _key: _k(), _type: 'accessLink', label: 'Vallejo Model Color bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=vallejo+model+color&tag=sideq-21' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'bemalen-pur', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`**Deine Aufgabe:** Reaper Bones-Figur + Grundausstattung besorgen.

**Miniatur:** Eine menschliche Helden-Figur mit Schwert und Rüstung — *Almaran the Gold* oder vergleichbar. Weiche Kunststoff-Figur, verzeiht Anfängerfehler. 5-8 €.

**Material:** Grundausstattung wie oben (Pinsel, 6 Farben, Primer, Wash, Brush Soap) — etwa 50 €.

Gesamtkosten Einstieg: ~58 €.`),
          recommendation: REC.bemalenPur(),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Reaper Bones bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=reaper+bones+miniature&tag=sideq-21' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(4),
    title: 'Bereite deinen Arbeitsplatz vor',
    order: 4, phaseKey: 'einstieg', questType: 'action-create',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Ein guter Arbeitsplatz ist die Hälfte des Hobbys. Du wirst Stunden hier sitzen. Investier zehn Minuten in Vorbereitung.

**Deine Aufgabe:** Folgende sieben Dinge in greifbarer Nähe platzieren:

**Unterlage** — Schneidematte (A3 oder A4) oder alte Tischdecke. Farbe wird verschüttet werden.

**Lampe** — helles, neutralweißes Licht von schräg oben. Billige LED-Schreibtischlampe reicht (~20 €).

**Zwei Wasserbecher** — einer für sauberes Pinselwasser, einer „zum Auswaschen". Wenn du nur einen nimmst, wird er nach 3 Pinselstrichen braun.

**Palette** — Eierkarton tut's. Oder *Wet Palette* (~15 €, hält Farbe stundenlang feucht — sehr empfehlenswertes frühes Upgrade).

**Tücher / Küchenrolle** — zum Abwischen des Pinsels. Fusselarm wichtig.

**Miniatur-Halterung** — Korkpfropfen mit Heißkleber, Filmdose, oder Citadel Painting Handle (~12 €). Du willst die Miniatur nicht an der Base anfassen — Farbe verwischt.

**Farben + Pinsel sortiert** — Farben nach Verwendungsreihenfolge, Pinsel nach Größe.

Wenn alles steht, hast du einen Hobby-Bereich, der in 2 Minuten einsatzbereit ist. Wenn jedes Setup 20 Min Vorbereitung braucht, malst du seltener.`),
    }),
  },

  {
    _id: Q(5),
    title: 'Zusammenbauen',
    order: 5, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Die Miniatur aus dem Sprue clippen, Mold Lines entfernen, ggf. zusammenkleben.

Bei Reaper Bones entfällt das Zusammenkleben — sie kommen als Einzelfigur. Bei Citadel-Plastik oder Wargames Atlantic ist es der erste echte Arbeitsschritt.

**Drei Schritte:**

**1. Aus dem Sprue clippen.** Mit Knipszange. 2 mm Abstand vom Teil halten — Rest später wegschneiden.

**2. Mold Lines entfernen.** Mit Bastelmesser oder Feile vorsichtig wegarbeiten. Wenn du das überspringst, sieht die fertige Miniatur immer „unfertig" aus.

**3. Zusammenkleben** (wenn mehrere Teile). Plastikkleber bei Plastik. Sekundenkleber bei Resin oder Metall.

**Anmerkung zur Pose:** Wenn die Miniatur mehrere Pose-Optionen erlaubt, wähl eine einfache. Vermeide übermäßige Drehungen — sie sehen cool aus, sind aber beim Bemalen anstrengend wegen schwer erreichbarer Bereiche.

Sobald die Miniatur zusammengebaut ist, kleb sie auf deinen Painting Handle.`),
    }),
  },

  {
    _id: Q(6),
    title: 'Grundieren',
    order: 6, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 15, max: 90, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Grundierung (Primer) sorgt dafür, dass die Acrylfarbe haftet und nicht absplittert. Nicht verhandelbar — eine ungrundierte Miniatur blättert in einem Jahr ab.

**Deine Aufgabe:** Die Miniatur grundieren, dann mindestens 30 Minuten trocknen lassen (lieber eine Stunde).

**Methode 1 — Spray-Primer (schnell, gleichmäßig):**
Miniatur auf Painting Handle, draußen oder in gut belüftetem Raum. Spraydose 20-25 cm entfernt halten. In gleichmäßigen Bewegungen sprühen, nicht zu lange auf einem Punkt verweilen. Von allen Seiten.

**Methode 2 — Brush-on Primer:**
Vallejo Surface Primer oder Citadel Wraithbone. Mit mittelgroßem Pinsel (Größe 1) sehr dünn auftragen. Eine Stunde trocknen.

**Schwarz oder Weiß?**
**Schwarz** verstärkt Schatten. Ideal für Fantasy mit dunklen Themen. Verzeiht mehr Anfängerfehler.
**Weiß** lässt Farben strahlender wirken. Besser für helle Themen.

**Für deine erste Miniatur: schwarz.**`),
    }),
  },

  {
    _id: Q(7),
    title: 'Basecoat',
    order: 7, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 30, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Der Basecoat ist die erste echte Farbschicht. Du legst die Grundfarben für jeden Bereich fest — Haut, Stoff, Metall, Leder.

**Deine Aufgabe:** Die Miniatur in den Grundfarben anlegen, etwa 30-60 Minuten.

**Drei Prinzipien:**

**Verdünn die Farbe.** Acrylfarbe direkt aus dem Topf ist meistens zu dick. 1-2 Tropfen Wasser auf einem Klecks auf der Palette anmischen. Konsistenz wie „Milch", nicht „Joghurt".

**Arbeite bereichsweise.** Bemal nicht „den ganzen Magier". Bemal „die Haut", dann „den Stab", dann „den Stoff". Eine Farbe nach der anderen.

**Geh über die Konturen hinaus — vorsichtig.** Du wirst nicht perfekt bleiben. Korrigier mit der angrenzenden Farbe in der nächsten Runde.

**Empfohlene Reihenfolge für einen Magier:**
1. Haut (Bugman's Glow)
2. Stoff/Roben (Mephiston Red)
3. Lederteile (Mournfang Brown)
4. Holz/Stab (Mournfang Brown verdünnt)
5. Metall (Leadbelcher)

**Erste-Mal-Erwartung:** Die Miniatur sieht nach dem Basecoat *flach* aus. Keine Tiefe, keine Schatten. Das ist normal — die nächste Quest (Wash) ist die erste „Magie".

Lass den Basecoat 30 Min trocknen.`),
    }),
  },

  {
    _id: Q(8),
    title: 'Wash',
    order: 8, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Wash ist die erste echte Magie beim Miniatur-Bemalen. Du verstehst es, wenn du es siehst.

**Was es ist:** Eine sehr verdünnte, dunkle Farbe, die du über die gesamte Miniatur aufträgst. Sie fließt automatisch in die Vertiefungen (Falten, Risse, Spalten) und tont sie dunkler. Auf Erhebungen bleibt sie kaum hängen. Ergebnis: deine flache Miniatur bekommt sofort dreidimensionale Tiefe.

**Deine Aufgabe:** Wash auftragen, mindestens eine Stunde (idealerweise über Nacht) trocknen lassen.

**Wie:**
1. Wash ist meistens schon perfekt verdünnt im Topf — du musst nichts mischen.
2. Mit mittelgroßem Pinsel (Größe 1 oder 2) auf den Bereich auftragen, den du tönen willst.
3. **Großzügig** auftragen — soll wirklich überall hinfließen.
4. Wenn sich an einer Stelle eine zu große Lache bildet, mit trockenem Pinsel absaugen.
5. Trocknen lassen.

**Welcher Wash:**
**Agrax Earthshade** (braun) — universell einsetzbar. Wenn du nur einen kaufst, diesen.
**Nuln Oil** (schwarz) — für Metalle und dunkle Bereiche.

**Für deine erste Miniatur:** Agrax Earthshade auf allem. Sehr verzeihend.

**Was du erleben wirst:** Wenn du nach dem Trocknen zurückkommst, wirst du den ersten *Wow-Moment* dieses Hobbys haben. Die Miniatur sieht plötzlich aus, wie eine Miniatur aussehen sollte — dreidimensional, mit Tiefe, mit Atmosphäre. Du hast sehr wenig dafür getan. Das ist die Mechanik.`),
    }),
  },

  {
    _id: Q(9),
    title: 'Drybrush',
    order: 9, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Drybrush ist die zweite Magie. Wenn der Wash dir Schatten schenkt, schenkt der Drybrush dir Highlights.

**Was es ist:** Du tauchst einen Pinsel in helle Farbe, streifst fast alles ab, bürstest dann leicht über die Miniatur. Die wenige verbleibende Farbe setzt sich nur auf den Erhebungen ab — simuliert Lichtreflexion.

**Deine Aufgabe:** Drybrush auf den Texturen der Miniatur anwenden.

**Wie:**
1. Wähl eine Farbe, die 2-3 Töne heller ist als die Basisfarbe.
2. Mittelgroßen Pinsel (Größe 1) eintauchen.
3. Pinsel an Küchenrolle abstreichen — 10-15 Streiche. Kaum noch sichtbar Farbe.
4. *Leicht* über die Erhebungen bürsten. Nicht streichen, nicht klecksen — bürsten.
5. Kreisförmige Bewegungen oder kurze Striche.

**Wo Drybrushing funktioniert:**
Stoff und Falten, Fell und Haare, Steine und Erde, Rüstung und Metall.

**Wo es nicht funktioniert:**
Glatte Flächen (kein Effekt), Gesichter (sieht staubig aus — feinere Techniken nötig).

**Was du erleben wirst:** Nach dem Drybrushing klickt für viele Maler:innen das Hobby. Du siehst, was die Kombination aus Basecoat + Wash + Drybrush leistet. Die Methode ist nicht magisch, aber das Ergebnis ist es.`),
    }),
  },

  {
    _id: Q(10),
    title: 'Highlights setzen',
    order: 10, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 30, max: 60, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Drybrushing schafft große weiche Highlights. Echte Highlights sind kleiner, präziser und gehen dorthin, wo Licht *direkt* hinkommen würde.

**Was es ist:** Du wählst eine sehr helle Farbe und setzt sie gezielt auf die Punkte, an denen Licht von oben direkt auftreffen würde. Schulter, Stirn, Nasenspitze, Knöpfe, Schwertkante.

**Deine Aufgabe:** Highlights auf 5-8 gezielten Stellen der Miniatur setzen.

**Wie:**
1. Kleinen Pinsel (Größe 0).
2. Farbe deutlich heller als die Drybrush-Farbe. Bei rotem Stoff z.B. helles Beige. Bei Metall z.B. Silber.
3. Pinsel eintauchen, an Küchenrolle abstreichen (weniger trocken als beim Drybrush).
4. Gezielte Striche — nicht bürsten. Wo die Erhebung am höchsten ist.

**Drei Konzepte:**

**Licht von oben.** Lampe über der Miniatur — was wäre direkt beleuchtet? Schulter (ja). Brust (nein, indirekt). Stirn (ja). Kinn (nein). Dies ist die Logik.

**Edge Highlighting.** Spezielle Form: feiner Strich entlang einer Kante (Rüstungskante, Schwertschneide). Sehr präzise, sehr effektvoll, schwer zu meistern. Optional für die erste Miniatur.

**Weniger ist mehr.** Anfänger:innen setzen zu viele Highlights. Wenn du unsicher bist, weniger.

**Was du erleben wirst:** Highlights sind die Technik, die du am längsten lernst. Übung, Augenmaß, ruhige Hand. Deine erste Miniatur wird Highlights haben, die nicht ganz sitzen. Die zehnte wird besser.

Eine Stunde für Highlights ist nicht zu viel — das ist normal.`),
    }),
  },

  {
    _id: Q(11),
    title: 'Base finishen',
    order: 11, phaseKey: 'spielen', questType: 'action-create',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Der Sockel verwandelt eine bemalte Figur in eine fertige Miniatur. Ohne Base wirkt jede Miniatur unfertig.

**Deine Aufgabe:** Sockel gestalten und Sockelrand bemalen.

**Drei Grundprinzipien:**

**Der Sockel gibt Kontext.** Sand, Steine, Gras, Wasser zeigen, wo die Miniatur steht.

**Der Sockelrand MUSS bemalt werden.** Auch wenn du sonst nichts machst. Ein unbemalter Sockelrand sieht immer unfertig aus.

**Einfach genügt am Anfang.** Komplexe Sockel sind ein eigenes Sub-Hobby.

**Standardlösung:**

**1. Weißleim auftragen** auf der Oberseite des Sockels.
**2. Sand oder feine Steine aufstreuen.** Modellbau-Sand aus dem Bastelladen oder gesiebter echter Sand. Mindestens eine Stunde trocknen.
**3. Überschuss abklopfen.**
**4. Sand bemalen** — braune Grundfarbe, dann helleres Drybrush. Wenige Minuten.
**5. Static Grass auftragen** (optional, sehr empfehlenswert). Kleinen Klecks Weißleim, Static Grass darüber streuen. Sofort sichtbarer Effekt. ~5 € im Hobby-Store.
**6. Sockelrand schwarz oder dunkelbraun bemalen** — mit Pinsel, vorsichtig.

**Du bist fertig.**`),
    }),
  },

  {
    _id: Q(12),
    title: 'Reflexion',
    order: 12, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Drei Fragen am Tag nach Fertigstellung der ersten Miniatur beantworten.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Welche Technik hat geklickt?', framing: 'Welche hat dir die meiste Freude gemacht — Wash, Drybrush, Highlights? Diese Antwort sagt dir, in welche Richtung sich dein Hobby entwickeln wird.' },
        { _key: _k(), prompt: 'Welche Technik war frustrierend?', framing: 'Wo solltest du in der nächsten Miniatur fokussierter üben? Frustration zeigt den Engpass.' },
        { _key: _k(), prompt: 'Willst du eine zweite?', framing: 'Ehrliche Antwort. Manche lernen nach einer Miniatur, dass das Hobby nichts für sie ist — wertvolle Information.' },
      ],
    }),
  },

  {
    _id: Q(13),
    title: 'Zweite Miniatur',
    order: 13, phaseKey: 'vertiefen', questType: 'action-create',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Die zweite Miniatur ist immer schneller als die erste. Du kennst die Sequenz, du hast Werkzeuge sortiert, du weißt was Wash macht. Typische Zeitersparnis: 30-40%.

**Deine Aufgabe:** Eine zweite Miniatur bemalen, mit gezieltem Fokus.

**Was du anders machen kannst:**

**Eine neue Herausforderung wählen.** Wenn dein Magier menschlich war, nimm einen Werwolf — Fell als neue Oberfläche. Wenn dein erster Krieger eine Robe trug, nimm Plattenrüstung — Metall als zentrale Übung.

**Fokus auf eine Technik, die in Miniatur 1 frustrierend war.** Wenn dir Highlights schwerfielen, übe sie bewusst.

**Eine neue Technik versuchen.** Wenn Drybrushing leicht fiel, versuch *Edge Highlighting*. Wenn Wash leicht fiel, versuch *Zenithal Priming*.

**Was du nicht tun solltest:** Eine komplexe Miniatur nehmen — Charaktermodelle mit 30 Details, Vehicles, große Monster. Bleib bei vergleichbarer Größe.`),
    }),
  },

  {
    _id: Q(14),
    title: 'Find deine Community',
    order: 14, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Miniatur-Bemalen ist ein Solohobby — aber die Community ist eine der lebendigsten in der Tabletop-Welt.

**Deine Aufgabe:** Eine konkrete Community-Anlaufstelle nutzen.

**r/minipainting.** Größter Subreddit. Außergewöhnliche Freundlichkeit gegenüber Einsteiger:innen. Lad ein gutes Foto deiner ersten Miniatur hoch, schreib „First miniature, looking for feedback".

**Instagram und YouTube.** Hashtags #minipainting, #warhammer40k zeigen in Sekunden, was möglich ist. Folge 2-3 Maler:innen, deren Stil dir gefällt — als Inspiration, nicht als Maßstab.

**YouTube für Vertiefung:**
Squidmar Miniatures (klare moderne Tutorials)
Doctor Faust's Painting Clinic (Veteran)
Vince Venturella (theoretische Tiefe)
Tabletop Minions / Atom Smasher (Hobby-Kultur, Werkzeuge)

**Lokale Painting-Stammtische.** In vielen deutschen Städten gibt es regelmäßige Treffs. Such „Painting Stammtisch [deine Stadt]". Oft auf Discord oder Facebook.

**Pragmatische Empfehlung:** Starte mit r/minipainting. Passiv (du musst nicht reden), liefert sofort Wert.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'community-link', title: 'r/minipainting', content: pt(`Bekannt für Freundlichkeit gegenüber Einsteiger:innen. Lad dein erstes Foto hoch mit "First miniature" im Titel.`), externalLink: 'https://www.reddit.com/r/minipainting/' },
      ],
    }),
  },

  {
    _id: Q(15),
    title: 'Geh in die Tiefe',
    order: 15, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Wähl eine Vertiefungsrichtung aus den fünf unten — recherchier sie kurz, plan den nächsten Schritt.

**Wenn du eine Technik vertiefen willst:** *Edge Highlighting* (Vince Venturellas Tutorial), *Glazing* (sanfte Übergänge, braucht Wet Palette), *Object Source Lighting* (Lichtquellen innerhalb der Miniatur simulieren — sehr schwer, sehr effektvoll).

**Wenn du in eine spezifische Welt einsteigen willst:** Warhammer 40K Combat Patrol (~150 €), D&D-Miniaturen-Sammlung, oder historische Linie (Wargames Atlantic).

**Wenn du Miniaturen als Skulpturen siehst:** Display Painting. Maler:innen wie Roman Lappat, Sergio Calvo Rubio, Karol Rudyk — 50+ Stunden pro Miniatur, Wettbewerbsniveau.

**Wenn du gerne mit den Händen baust:** Conversion (Miniaturen umbauen) und Scratch-Building (eigene aus Material bauen). Green Stuff für eigene Elemente.

**Wenn du dich auf den Spieltisch bewegen willst:** Tabletop-Spiele wie *Warhammer 40K*, *Age of Sigmar*, *Bolt Action*, *Frostgrave*. Dein Hobby wird sozial.`),
    }),
  },
]

console.log('— Miniatur-Bemalen v2-Import —\n')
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
      firstQuestType: 'first-choice',
      outcomeGroups, reflectionQuestions, referenceExamples,
      inspireMeRecommendation, closingBridge,
      quests: questRefs,
    },
  },
}])
console.log(`  ✓ Card aktualisiert`)
console.log(`\n— Fertig. /cards/miniatur-bemalen —`)
