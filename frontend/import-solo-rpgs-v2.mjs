// Importiert die Solo-RPGs-Card auf v2.
// direct-content: kein Q01-Quiz, kein Outcome Groups — homogene Card mit linearem Pfad.
// 10 Quest-Dokumente (Q02–Q11), beginnt direkt mit Watch.
// Ausführen: node --env-file=.env.local import-solo-rpgs-v2.mjs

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

const CARD_ID = 'fkD5M1KKYhyQNDGpSL3tpo'
const Q = (n) => `quest-solo-rpgs-${String(n).padStart(2, '0')}`

const inspireMeRecommendation = {
  _type: 'recommendation',
  category: 'Ironsworn', specificItem: 'Kostenloses PDF von Shawn Tomkin',
  reasoning: pt(`Ironsworn ist das bestgeeignete Solo-RPG für den Einstieg. Kostenlos als PDF, nordisch inspiriertes Setting, elegantes Würfelsystem, gute Solo-Tabellen. Du brauchst nur das PDF, drei sechsseitige Würfel, zwei zehnseitige (oder eine App) und ein Notizbuch. Das Spiel führt dich durch Charaktererstellung und erste Aktionen.`),
  priceEstimate: 'kostenlos (PDF) + ~5 € Würfel + Notizbuch',
  accessLinks: [
    { _key: _k(), _type: 'accessLink', label: 'Ironsworn PDF (kostenlos)', linkType: 'external-info', url: 'https://www.ironswornrpg.com/' },
  ],
  alternatives: [
    { _key: _k(), _type: 'recommendationAlternative', category: 'Thousand Year Old Vampire', specificItem: 'Journaling-RPG von Tim Hutchings', whyAlternative: pt(`Wenn dich Journaling mehr reizt als Würfeln und Mechanik. Du spielst einen Vampir über Jahrhunderte, schreibst tagebuchartige Einträge. Erfordert keine Würfel.`) },
    { _key: _k(), _type: 'recommendationAlternative', category: 'The Quiet Year', specificItem: 'Kartografisches Solo/Co-Op-RPG', whyAlternative: pt(`Wenn dir Worldbuilding wichtiger ist als Charakterspiel. Du zeichnest eine Gemeinde im letzten ruhigen Jahr vor einer kommenden Krise.`) },
  ],
}

const closingBridge = pt(
`Solo-RPGs sind das stillste der Tabletop-Hobbys. Du brauchst niemanden, du brauchst keine Karten, du brauchst nicht einmal viel Material — und doch entstehen über Wochen oder Monate Geschichten, die dich überraschen.

**Wenn du Krimi-Erzählung liebst:** *Eat the Reich* oder *The Wretched* — kleinere Solo-RPGs mit klarem Erzählbogen.

**Wenn dich Worldbuilding mehr reizt als Charakterspiel:** *The Quiet Year* (kartografisch) oder *Microscope* (chronologisches Worldbuilding).

**Wenn du visuell denkst:** *Sketchbook RPGs* — Solo-Spiele, in denen Zeichnen Teil der Mechanik ist (*Apothecaria*, *The Wretched*).

**Wenn du systemverliebt bist:** *Mythic Game Master Emulator* — kein Setting, nur ein Werkzeug, das jedes Pen-and-Paper-System solo spielbar macht.

**Wenn du das Hobby verstehen willst:** Der r/solo_roleplaying-Subreddit ist der lebendigste Ort dafür. Plus *Solo Roleplaying Tales* auf YouTube.`)

const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  {
    _id: Q(2),
    title: 'Schau jemandem beim Solo-Spielen zu',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Solo-RPGs sind das ungewöhnlichste Sub-Genre der Tabletop-Welt — du sitzt allein, würfelst, schreibst, blätterst in Tabellen. Bevor du selbst startest, schau jemandem dabei zu.

**Deine Aufgabe:** Eine Solo-Play-Session auf YouTube schauen, 15-30 Min.

Empfohlen: *Me, Myself and Die!* (Trevor Devall, professionelle Solo-Plays mit Theatralik) oder *Solo Roleplaying Tales* (ruhige, dokumentarische Sessions). Such „Ironsworn solo play" auf YouTube.

Achte auf: Wie der/die Spielende zwischen verschiedenen Modi wechselt — Würfel werfen, dann eine Tabelle nachschlagen, dann den nächsten Schritt erzählen, dann notieren. Das ist der Rhythmus.

Was du dabei lernst: Solo-RPGs sind kein „Solo-Roman-schreiben" und kein „Solo-Computer-spielen". Sie sind eine eigene Form — Würfeln, Tabellen, Schreiben, Würfeln. Wenn dich der Rhythmus anzieht, ist es dein Hobby.`),
      videos: [
        { _key: _k(), titel: 'Me, Myself and Die — Ironsworn', youtubeUrl: 'https://www.youtube.com/results?search_query=me+myself+and+die+ironsworn', beschreibung: 'Solo-Play mit Theatralik' },
        { _key: _k(), titel: 'Solo Roleplaying Tales', youtubeUrl: 'https://www.youtube.com/results?search_query=solo+roleplaying+tales+ironsworn', beschreibung: 'Dokumentarisch, ruhig' },
      ],
    }),
  },

  {
    _id: Q(3),
    title: 'Lad Ironsworn herunter und besorg Würfel',
    order: 3, phaseKey: 'einstieg', questType: 'acquire',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Ironsworn ist eines der wenigen RPGs, das vollständig kostenlos als PDF verfügbar ist. Du brauchst keinen Account, kein Abonnement, keinen Versand zu warten.

**Deine Aufgabe:** Drei Dinge besorgen.

**1. Ironsworn PDF herunterladen** (kostenlos, ironswornrpg.com). 280 Seiten, aber du brauchst nur die ersten 50 zum Start. Drucken optional — Bildschirm reicht.

**2. Würfel besorgen.** Drei sechsseitige Würfel (W6) für „Action Dice" plus zwei zehnseitige (W10) für „Challenge Dice". Im Hobby-Laden ~5 €, oder eine Würfel-App auf dem Smartphone (kostenlos, gleich gut).

**3. Notizbuch + Stift.** Ein einfaches A5-Notizbuch reicht. Lieber mit Linien als blank — du wirst viel schreiben. ~5 €.

Optional: Ironsworn-Charakter-Sheet ausdrucken (auch kostenlos auf der Seite). Hilft beim Start.

Gesamtkosten: 5-10 € für Würfel und Notizbuch. Kein anderes Tabletop-Hobby ist so günstig zu starten.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Ironsworn PDF (kostenlos)', linkType: 'external-info', url: 'https://www.ironswornrpg.com/downloads' },
        { _key: _k(), _type: 'accessLink', label: 'Würfelset bei Amazon', linkType: 'purchase', url: 'https://www.amazon.de/s?k=rpg+würfelset+polyset&tag=sideq-21', price: '~10 €' },
      ],
    }),
  },

  {
    _id: Q(4),
    title: 'Lern das Würfelsystem',
    order: 4, phaseKey: 'einstieg', questType: 'read',
    estimatedDuration: { min: 30, max: 45, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Ironsworn nutzt ein elegantes Würfelsystem — du brauchst es einmal zu verstehen, dann wird es Routine.

**Deine Aufgabe:** Die Seiten 14-30 des PDFs lesen (Kernregeln). Etwa 30 Min.

**Was du verstehen musst:**

**Action Roll (Aktionswurf).** Du würfelst einen W6 (Action Die) plus einen Modifikator. Dagegen würfelst du zwei W10 (Challenge Dice). Wenn dein Action Die höher als beide Challenge Dice ist → starker Treffer. Höher als nur einer → schwacher Treffer. Niedriger als beide → Fehlschlag.

**Drei Ausgänge, nicht zwei.** Das ist das Geniale an Ironsworn — kein binäres Erfolg-oder-Fehlschlag. Schwacher Treffer bedeutet meist „du schaffst es, aber mit Komplikation". Daraus entstehen Geschichten.

**Momentum.** Ein Mechanik-Trick, der dich für gute Entscheidungen belohnt. Wird im PDF erklärt — wichtig zu kennen.

**Move-Liste.** Statt freier Aktionen wählst du aus ~30 vordefinierten „Moves" — *Face Danger*, *Secure an Advantage*, *Compel*, *Battle*, etc. Jeder Move sagt dir, was die Würfel bedeuten.

Du musst die Moves nicht auswendig lernen — du blätterst beim Spielen. Aber lies sie einmal durch.`),
    }),
  },

  {
    _id: Q(5),
    title: 'Erschaff deinen Charakter',
    order: 5, phaseKey: 'einstieg', questType: 'action-create',
    estimatedDuration: { min: 45, max: 90, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Charaktererstellung in Ironsworn ist halb Mechanik, halb Storytelling — und sie ist die wichtigste Vorarbeit für deine Sessions.

**Deine Aufgabe:** Charakter erschaffen, Schritt für Schritt durch die Seiten 32-50 des PDFs. Etwa 45-90 Min.

**Was du dabei festlegst:**

**Name und Hintergrund.** Ironsworn ist „Iron Age Norse" — nordische, fast schottisch-isländische Stimmung. Wikinger, Ritter, Eisen-und-Feuer-Welt.

**Stats** (Edge, Heart, Iron, Shadow, Wits). Du verteilst Punkte zwischen 1 und 3. Diese bestimmen, wie gut du in welchem Move bist.

**Bonds** (Bindungen) — drei Personen, Orte oder Dinge, an die dein Charakter emotional gebunden ist. Diese werden Story-Quellen.

**Iron Vow** (Eisenschwur) — was schwört dein Charakter zu erreichen? Das ist die zentrale Story-Frage deiner Kampagne. „Ich werde meinen Bruder rächen." „Ich werde das versunkene Dorf wiederfinden." „Ich werde die Heilung für meine kranke Mutter besorgen."

**Background-Asset.** Eine Sonderfähigkeit — z.B. Companion (Tiergefährte), Talent (Heiler:in, Schmied:in), oder Combat-Talent.

Schreib all das ins Notizbuch oder auf das Charakterbogen. Das sind 90 Minuten gut investiert — du lernst dabei die meisten Konzepte.`),
    }),
  },

  {
    _id: Q(6),
    title: 'Deine erste Session',
    order: 6, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 90, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Heute ist der Moment. **Deine Aufgabe:** Eine vollständige Session spielen, 60-90 Min. Notizbuch, Würfel, PDF in Reichweite.

**Wie du startest:**

**Setze die Eröffnungsszene.** Wo bist du? Was passiert gerade? Ironsworn hat *Oracle Tables* (Zufallstabellen), die dir helfen, eine Szene zu generieren — oder du beginnst mit deinem Iron Vow im Kopf und improvisierst.

**Mach den ersten Move.** Wenn dein Charakter „kämpft", nutzt du *Battle*. Wenn er reist, *Undertake a Journey*. Wenn er jemanden überredet, *Compel*. Würfel werfen, Ergebnis interpretieren, schreiben.

**Schreib alles auf.** Auch was scheinbar nebensächlich ist. NPC-Namen, Orte, Ereignisse. Du brauchst diese Notizen für Session 2.

**Drei Dinge, die schief gehen werden:**

**Du wirst eine Regel falsch anwenden.** Spiel weiter — am Ende der Session kannst du nachschlagen.

**Du wirst dich fragen: „bin ich am Spielen oder schreibe ich nur?"** Beides. Solo-RPG ist Schreiben mit Würfeln. Wenn dir das Gefühl gefällt, ist das Hobby für dich.

**Du wirst nach 30 Min in Flow geraten.** Plötzlich vergisst du, dass du die Würfel bedienst — die Geschichte zieht dich rein. Das ist der Moment, an dem das Hobby klickt.

**Tipps:**
- Setz dich an einen ruhigen Ort. Kein Telefon, keine Musik mit Lyrics.
- Tee oder Wein nebenan. Solo-RPG ist langsam.
- Eine Session = ~90 Min. Länger wird es anstrengend.

Quest abschließen nach der Session.`),
    }),
  },

  {
    _id: Q(7),
    title: 'Reflexion',
    order: 7, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Drei Fragen am Tag nach der ersten Session.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Welche Szene aus deiner Session bleibt im Kopf?', framing: 'Nicht plot-wichtig, sondern emotional resonant. Eine kleine NPC-Begegnung? Ein überraschender Würfelwurf? Ein Moment, in dem du nicht wusstest, was passieren würde? Das ist das Gefühl, das Solo-RPGs erzeugen.' },
        { _key: _k(), prompt: 'Welcher Move hat sich „richtig" angefühlt, welcher umständlich?', framing: 'Manche Moves werden schnell zur Routine, andere fühlen sich anfangs schwerfällig an. Notier es — du wirst nach der dritten Session sehen, ob es Geschmack oder Übung war.' },
        { _key: _k(), prompt: 'Willst du am Iron Vow weiterarbeiten?', framing: 'Wenn ja: weiter zu Q08 (zweite Session). Wenn dich die Geschichte nicht mehr packt, kannst du jederzeit eine neue Kampagne starten — Iron Vows sind nicht heilig.' },
      ],
    }),
  },

  {
    _id: Q(8),
    title: 'Deine zweite Session',
    order: 8, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 90, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Zweite Session spielen — Fortsetzung deiner Geschichte oder neuer Iron Vow.

Was du in Session 2 anders erlebst:

**Du kennst die Moves besser.** Nachschlagen geht schneller. Mehr Flow.

**Du beginnst, eigene Tabellen zu nutzen.** Ironsworn hat *Oracles* für fast alles — Wetter, NPC-Beschaffenheit, lokale Gerüchte. Probier sie aus. Sie machen die Welt lebendiger.

**Die Geschichte hat Kontinuität.** NPCs aus Session 1 tauchen wieder auf. Orte, die du etabliert hast, kommen zurück. Das ist der eigentliche Reiz — Solo-RPGs werden über Sessions hinweg, nicht in einer.

**Drei Dinge, die du in Session 2 tun kannst:**

**Vertief eine NPC-Beziehung.** Wenn du in Session 1 jemanden getroffen hast, der dich interessiert hat, mach einen Move, der diese Beziehung weiterführt. Sehr lohnenswert.

**Riskier etwas.** Solo-RPG bestraft nicht so hart wie Pen-and-Paper mit Gruppe. Lass deinen Charakter etwas tun, das du dich sonst nicht trauen würdest — und schau, was die Würfel sagen.

**Pause die Session bewusst, wenn du in einen langen Moment kommst.** Manchmal will eine Szene mehr Zeit als deine Sitzung hat. Notier den Zustand, mach am nächsten Abend weiter.`),
    }),
  },

  {
    _id: Q(9),
    title: 'Find deine Community',
    order: 9, phaseKey: 'vertiefen', questType: 'social-organize',
    estimatedDuration: { min: 15, max: 30, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'low',
    defaultContent: buildContent({
      body: pt(
`Solo-RPG ist privates Spielen — aber die Community ist überraschend warm und teilfreudig.

**Deine Aufgabe:** Eine konkrete Community-Anlaufstelle einrichten oder besuchen.

**r/Solo_Roleplaying.** Der zentrale Subreddit. Spieler:innen teilen Session-Reports, Tabellen, Toolkit-Ideen. Sehr willkommend gegenüber Anfänger:innen.

**Ironsworn-Discord (ironswornrpg.com).** Offizieller Discord-Server. Hilfe-Threads, Play-Logs, Charakter-Showcase.

**YouTube/Twitch:**
- *Me, Myself and Die* — performative Solo-Sessions, gut zum Vergleichen
- *Solo Roleplaying Tales* — ruhige dokumentarische Sessions
- *Geek Gamers* — Solo-Play und Mechanik-Tutorials

**Itch.io** — die größte Solo-RPG-Plattform. Hunderte Indie-Solo-RPGs, oft kostenlos oder Pay-What-You-Want. Lohnt sich, alle zwei Wochen einmal durchzuscrollen.

Pragmatisch: r/Solo_Roleplaying zuerst. Passiv (du musst nicht schreiben), gibt dir Einblick in die Community-Kultur.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'community-link', title: 'r/Solo_Roleplaying', content: pt(`Größter Solo-RPG-Subreddit. Session-Reports, Tools, sehr anfängerfreundlich.`), externalLink: 'https://www.reddit.com/r/Solo_Roleplaying/' },
        { _key: _k(), _type: 'socialHelper', helperType: 'tool', title: 'Itch.io Solo-RPG-Katalog', content: pt(`Hunderte Indie-Solo-RPGs. Filter nach Pay-What-You-Want, Genre, Mechanik.`), externalLink: 'https://itch.io/physical-games/genre-rpg/tag-solo' },
      ],
    }),
  },

  {
    _id: Q(10),
    title: 'Probier ein zweites System',
    order: 10, phaseKey: 'vertiefen', questType: 'decide',
    estimatedDuration: { min: 60, max: 180, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Nach 3-5 Ironsworn-Sessions weißt du, was Solo-RPG für dich ist. Jetzt: probiere ein anderes System, um die Bandbreite des Genres zu erkennen.

**Deine Aufgabe:** Ein zweites System wählen und mindestens eine Session spielen.

**Drei Pfade je nach Resonanz:**

**A) Du mochtest Mechanik und Würfel:** *Mythic Game Master Emulator* (10 €) — kein Setting, sondern ein Tool, das jedes Pen-and-Paper-System solo spielbar macht. Wenn du irgendwann D&D oder Call of Cthulhu solo spielen willst, ist Mythic das Werkzeug.

**B) Du mochtest die Geschichte mehr als das Würfeln:** *Thousand Year Old Vampire* (22 €, auch als kostenloses PDF demo verfügbar). Journaling-RPG ohne Würfel. Du spielst einen Vampir über Jahrhunderte, schreibst Tagebucheinträge, verlierst nach und nach Erinnerungen.

**C) Du mochtest das Worldbuilding:** *The Quiet Year* (Karten-Spiel-basiert, 15 €) oder *Microscope* (10 €) — beide bauen Welten/Gemeinden statt Charaktere zu spielen.

Bei allen: PDFs auf itch.io oder bei den Publishern. Plan eine Session ein, nicht eine ganze Kampagne — du probierst nur aus.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Thousand Year Old Vampire', linkType: 'purchase', url: 'https://thousandyearoldvampire.com/' },
        { _key: _k(), _type: 'accessLink', label: 'Mythic GME bei DriveThruRPG', linkType: 'external-info', url: 'https://www.drivethrurpg.com/product/20798/Mythic-GameMaster-Emulator' },
      ],
    }),
  },

  {
    _id: Q(11),
    title: 'Geh in die Tiefe',
    order: 11, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine der fünf Brücken wählen, recherchier sie kurz, plan den nächsten Schritt.

**Wenn du Krimi-Erzählung liebst:** *Eat the Reich* (alternativ-historisch, WW2-Vampir-Heist) oder *The Wretched* (Sci-Fi-Horror, du bist allein auf einem Wrack). Kleinere Solo-RPGs mit klarem Erzählbogen.

**Wenn dich Worldbuilding reizt:** *The Quiet Year*, *Microscope*, oder *Beak, Feather, and Bone* (du baust eine Karte einer Stadt mit anderen Vögeln). Alle ~10-15 €, alle kartografisch oder welt-aufbauend.

**Wenn du visuell denkst:** *Sketchbook-RPGs* — *Apothecaria* (Mittelalter-Apothekerin, du zeichnest deinen Garten und Patienten), *The Wretched* (Tagebuch + Zeichnungen).

**Wenn du systemverliebt bist:** *Mythic Game Master Emulator* + jedes vorhandene Pen-and-Paper-System (D&D, Call of Cthulhu, etc.) — du machst Solo-Sessions in Welten, die du sonst nur mit Gruppe gespielt hättest.

**Wenn du Schreiben magst:** Solo-RPGs sind eines der wenigen Hobbys, die als „Schreibübung mit Würfeln" funktionieren. Wenn du gerne schreibst, sind sie ein Trainingsfeld — und manche Spieler:innen veröffentlichen ihre Session-Logs als Romane.`),
    }),
  },
]

console.log('— Solo-RPGs v2-Import —\n')
console.log(`Erstelle/aktualisiere ${QUESTS.length} Quest-Dokumente…`)
const questMutations = QUESTS.map((q) => ({
  createOrReplace: {
    _id: q._id, _type: 'quest', title: q.title,
    slug: { _type: 'slug', current: q._id.replace('quest-', '') },
    card: { _type: 'reference', _ref: CARD_ID },
    phaseKey: q.phaseKey, order: q.order, questType: q.questType,
    estimatedDuration: q.estimatedDuration, progressType: q.progressType,
    socialThreshold: q.socialThreshold, defaultContent: q.defaultContent,
  },
}))
const r1 = await mutate(questMutations)
console.log(`  ✓ ${r1.results?.length ?? 0} Quests`)
for (const q of QUESTS) console.log(`    - ${String(q.order).padStart(2, '0')} ${q.title}`)

console.log(`\nPatch card-Dokument (direct-content)…`)
const questRefs = QUESTS.map((q) => ({ _key: _k(), _type: 'reference', _ref: q._id }))
await mutate([{
  patch: {
    id: CARD_ID,
    set: {
      firstQuestType: 'direct-content',
      // Kein outcomeGroups, kein reflectionQuestions, kein referenceExamples (direct-content)
      inspireMeRecommendation,
      closingBridge,
      quests: questRefs,
    },
    unset: ['outcomeGroups', 'reflectionQuestions', 'referenceExamples'],
  },
}])
console.log(`  ✓ Card aktualisiert (direct-content)`)
console.log(`\n— Fertig. /cards/solo-rpgs —`)
