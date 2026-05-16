// Ergänzt jeden Q02-Body (default + variants) um eine Intro-Zeile,
// die die Quiz-Empfehlung als „Auf Basis deiner Antworten" einführt.
// Damit kann die Recommendation aus dem Q01-Result-Screen entfallen.
//
// Ausführen: node --env-file=.env.local update-q02-quiz-reference.mjs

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

// ─── Komplett neu geschriebene Q02-Bodies (mit Quiz-Intro) ───────────────────

// Brettspiele Q02 — Default: Castles of Burgundy
const brettspieleDefault = pt(
`Auf Basis deiner Antworten starten wir mit **Castles of Burgundy** (Stefan Feld) — dem archetypischen Eurogame für tiefe-Strategie-Spieler:innen.

Bevor du Geld ausgibst, schau dem Spiel beim Spielen zu. Ein guter Playthrough zeigt dir in 20–30 Minuten, was dich in deinem Wohnzimmer erwartet — Spieltempo, Atmosphäre, soziale Dynamik am Tisch.

**Deine Aufgabe:** Schau dir einen Playthrough von *Castles of Burgundy* an. Konzentriert, ohne anderes nebenher. Empfohlen: *Shut Up & Sit Down* oder *The Dice Tower*, beide auf YouTube.

Achte beim Schauen darauf:
**Wie viel reden die Spieler:innen während des Zugs einer anderen Person?** Das ist ein guter Indikator für die soziale Dichte des Spiels.
**Wie lange überlegen sie pro Zug?** Das gibt dir ein Gefühl für die mentale Investition.
**Wann lachen sie, wann wird es still?** Beides gehört dazu — und sagt dir, ob das Spielgefühl zu dir passt.

Wenn dich das Spiel nach zehn Minuten anzieht — perfekt, weiter zur nächsten Quest. Wenn nicht, ist das wertvolle Information: vielleicht passt eine andere Spielart besser zu dir. Du kannst den Pfad jederzeit unten neu wählen.`)

// Brettspiele Q02 — Variant „smart-zugaenglich": Azul
const brettspieleSmart = pt(
`Auf Basis deiner Antworten starten wir mit **Azul** (Michael Kiesling, Spiel des Jahres 2018) — ein elegantes Spiel, das in Partie 1 klickt.

Bevor du das Spiel kaufst, schau dir an, wie es am Tisch wirklich aussieht. Bei Azul reichen 15 Minuten — das Spiel erschließt sich beim Zuschauen schon fast komplett.

**Deine Aufgabe:** Schau dir einen kurzen Playthrough oder ein Hands-On-Review von *Azul* auf YouTube an. Empfohlen: *Shut Up & Sit Down — Azul Review* oder ein Playthrough von *Watch It Played*.

Achte besonders darauf, wie die Mechanik des Fliesensammelns funktioniert: Warum nehmen Spieler:innen manchmal nicht die offensichtliche Fliese? Was ist der „Strafstein"-Bereich am Rand? Diese zwei Fragen sind der ganze strategische Kern des Spiels.

Wenn dich die Optik und das Tempo nach zehn Minuten anziehen, hast du ein gutes Gefühl dafür, ob Azul deins ist.`)

// Brettspiele Q02 — Variant „mit-freunden-lachen": Just One
const brettspieleFreunde = pt(
`Auf Basis deiner Antworten starten wir mit **Just One** (Spiel des Jahres 2019) — das ideale Einstiegs-Partyspiel für 3–7 Personen.

Bei Party-Spielen ist das Schauen besonders wertvoll: Die Mechanik ist trivial, das Erlebnis liegt komplett in der Gruppendynamik. Ein guter Mitschnitt zeigt dir, wie sich der Abend anfühlt.

**Deine Aufgabe:** Schau dir eine Spielrunde *Just One* mit echten Menschen am Tisch an — am besten ein TableTop-Folge oder eine ähnliche Aufzeichnung. Such auf YouTube nach „Just One Playthrough Group" oder „Just One Wil Wheaton".

Achte beim Schauen darauf, wann der Lachmoment kommt — meist erst nachdem alle ihre Hinweise aufgeschrieben haben und doppelte gestrichen werden. Genau dieser Moment ist der Kern.

Wenn dich die Stimmung anzieht, weißt du: Das Spiel funktioniert genau so in deiner Runde.`)

// Anime Q02 — Default: Monster
const animeDefault = pt(
`Auf Basis deiner Antworten ist **Monster** (Naoki Urasawa, 74 Folgen) dein Einstieg — ein psychologischer Thriller in Düsseldorf und Prag, nicht in Japan.

Bevor du dich auf 74 Folgen einlässt, schau dir die ersten Minuten an. Ein guter Trailer plus das Opening geben dir in fünf Minuten ein klares Gefühl dafür, ob die Tonalität dich trägt.

**Deine Aufgabe:** Such auf YouTube nach „Monster anime opening" und „Monster anime trailer". Schau beides konzentriert, ohne anderes nebenher.

Achte beim Schauen darauf:
**Wie fühlt sich das Tempo an?** Monster ist langsam, beabsichtigt langsam. Stört dich das oder zieht es dich rein?
**Wie wirkt die Optik?** Naturalistische Zeichnung, keine übergroßen Augen — sehr nah an westlichem Animationsstil.
**Welche Stimmung baut sich auf?** Der Trailer ist deutlich düsterer als typischer Anime.

Wenn dich das anzieht — perfekt. Wenn nicht, ist Mushishi (Atmosphäre) oder Attack on Titan (Action) vielleicht der bessere Pfad.`)

// Anime Q02 — Variant „action-spannung": Attack on Titan
const animeAction = pt(
`Auf Basis deiner Antworten ist **Attack on Titan** dein Einstieg — eine der seltenen Serien, die als Einstieg in den Action-Kanon UND als Werk für Erwachsene überzeugt.

Bei Action-Anime ist der Trailer besonders aussagekräftig — Tempo, Kampfchoreografie, Tonart sind sofort spürbar.

**Deine Aufgabe:** Schau dir den Trailer der ersten Staffel von *Attack on Titan* an plus das Opening. Beides auf YouTube zu finden.

Wenn dich die Intensität anzieht, weißt du: das ist deine Spielart.`)

// Anime Q02 — Variant „atmosphaere-tiefgang": Mushishi
const animeAtmosphaere = pt(
`Auf Basis deiner Antworten ist **Mushishi** dein Einstieg — anthologisch, kontemplativ, jede Folge eine eigene Geschichte.

Mushishi ist atmosphärisch, nicht plot-getrieben. Statt eines Trailers, der Spannung verspricht, schaust du eine kuratierte Szene — eine ruhige Sequenz, die zeigt was die Serie wirklich tut.

**Deine Aufgabe:** Such auf YouTube nach „Mushishi best scenes" oder „Mushishi atmosphere". Schau 3-5 Minuten konzentriert.

Wenn die Ruhe dich zieht statt zu langweilen, weißt du: das ist deine Spielart.`)

// D&D Q02 — Default (alle drei Pfade haben aktuell dieselbe Empfehlung „Online-Einstieg")
const dndDefault = pt(
`Auf Basis deiner Antworten ist dein Einstieg in D&D ein **Online-Pfad** — Roll20 oder Foundry, mit den kostenlosen D&D 5e Basic Rules. Schneller Weg in deine erste Session ohne Bücher zu kaufen.

Bevor du dich um eine Gruppe kümmerst, schau dir an, wie D&D in der Praxis aussieht. **Keine 4-Stunden-Folge** — du brauchst eine editorial geschnittene Variante, die das Format in 15-20 Minuten zeigt.

**Deine Aufgabe:** Schau dir einen Highlight-Clip eines Actual Plays an. Empfohlen:

**Dimension 20** — kürzere Storyarcs (10-20 Folgen), straffer geschnitten als Critical Role, sehr produktionsstark. Such „Dimension 20 best moments" oder „A Crown of Candy highlights" auf YouTube.

**Critical Role** — „Best of Critical Role"-Compilations auf YouTube geben dir die emotionalen Momente, ohne vier Stunden Investment.

Achte beim Schauen darauf: 80% Gespräch, 20% Mechanik. Wie reagieren die Spieler:innen auf einander? Wann wird es still, wann wird gelacht? Du brauchst nichts über Regeln zu verstehen — das soziale und narrative Format wahrnehmen reicht.`)

// Magic Q02 — Default „casual-commander": Commander
const magicDefault = pt(
`Auf Basis deiner Antworten ist **Commander** (auch EDH genannt) dein Einstieg — das soziale, langlaufende 100-Karten-Format mit eigenen Decks, vier Spieler:innen am Tisch, persönlichem Spielstil.

Bevor du dich um Karten kümmerst, schau dir an, wie ein Commander-Pod in der Praxis aussieht. Commander ist anders als Standard oder Limited — es lebt von der Gruppe, vom Storytelling, von politischen Entscheidungen am Tisch.

**Deine Aufgabe:** Such auf YouTube nach „Commander Game Knights" (von The Command Zone) oder „MTG Commander Gameplay". Schau eine vollständige Partie oder eine geschnittene Highlights-Version, 30-50 Min.

Achte besonders darauf, wie sich die soziale Dynamik unterscheidet von kompetitiven Formaten: Wer wird zur Bedrohung erklärt? Wie werden Deals geschlossen? Wann wird gelacht, wann wird verhandelt?

Wenn dich diese Atmosphäre anzieht, ist Commander dein Format.`)

// Magic Q02 — Variant „competitive-standard": Standard
const magicCompetitive = pt(
`Auf Basis deiner Antworten ist **Standard** (oder Pioneer) dein Einstieg — das kompetitive 60-Karten-Format mit klarer Meta-Hierarchie, optimierten Decks, turniertaugliches Spiel.

Bevor du Karten kaufst oder ein Standard-Deck baust, schau dir kompetitives Spiel an. Standard hat ein klares Meta — bestimmte Decks dominieren, Match-Ups sind berechenbar.

**Deine Aufgabe:** Schau dir ein Pro-Match auf MTG Arena Twitch oder YouTube an (z.B. MTGGoldfish, Numot the Nummy, oder Magic Pro Tour Aufnahmen). 30-40 Minuten konzentriert.

Achte besonders darauf, wie Spieler:innen Mulligan-Entscheidungen treffen, welche Karten in der Eröffnungsphase gespielt werden und wie das Sideboard zwischen den Spielen angepasst wird. Das ist der Kern kompetitiven Magic.

Wenn dich diese Optimierungs-Tiefe reizt, ist Standard dein Format.`)

// Magic Q02 — Variant „limited-draft": Draft
const magicLimited = pt(
`Auf Basis deiner Antworten ist **Limited / Draft** dein Einstieg — du baust dein Deck jedes Mal frisch aus zufällig gezogenen Karten. Kein Sammlungs-Druck, alle starten von Null.

Bevor du dein erstes Draft spielst, schau dir an, wie sich das Format anfühlt — die Pick-Logik, das Deckbau-Spektrum, das Spielerlebnis nach 30 Min Drafting.

**Deine Aufgabe:** Such auf YouTube nach „LimitedResources MTG Draft" oder „LSV Draft Walkthrough". Schau eine vollständige Draft-Aufnahme inklusive Picks, 30-40 Min.

Achte besonders darauf, welche Picks sich als „signal" lesen lassen — wenn eine starke rote Karte spät im Pack 1 noch da war, drafted offenbar niemand rot in deiner Tisch-Richtung. Diese Lese-Fähigkeit ist der Kern von Draft.

Wenn dich diese „jedes Mal anders"-Erfahrung reizt, ist Limited dein Format.`)

// Miniaturen Q02 — Default (inspiriere-mich): Reaper Bones Learn-to-Paint
const miniDefault = pt(
`Auf Basis deiner Wahl starten wir mit dem **Reaper Bones Learn-to-Paint-Kit** — drei Miniaturen mit didaktischer Reihenfolge, Pinsel und Farben in einem Paket. Wir empfehlen, mit der Magier-Figur zu beginnen: vier verschiedene Oberflächen auf einer Figur (Haut, Stoff, Holz, Metall) als kompakte Vokabel-Übung.

Bevor du Material kaufst, schau, wie eine vollständige einfache Miniatur entsteht — Sequenz: zusammenbauen → grundieren → basecoat → wash → drybrush → highlights → base.

**Deine Aufgabe:** Beginner-Tutorial schauen.

**Squidmar Miniatures** — kanadischer Maler, ruhig, klar. Such „How to paint your first miniature".

**Doctor Faust's Painting Clinic** — Veteran. Such „Reaper Bones Painting Tutorial".

**Marco Frisoni** — italienischer Maler, sehr produktiv.

Achte auf: Wie hält die Maler:in den Pinsel (nicht wie Bleistift). Wie viel Farbe auf dem Pinsel (weniger als du denkst). Zeit pro Technik (Drybrushing in Sekunden, Highlights können 30 Min dauern).`)

// Miniaturen Q02 — Variant „bemalen-pur": Reaper Bones einzelne Helden-Figur
const miniBemalen = pt(
`Auf Basis deiner Wahl ist eine **Reaper Bones Helden-Figur** (z.B. Almaran the Gold) dein Einstieg — eine menschliche Figur mit Schwert und Rüstung, die Vier-Oberflächen-Übung bietet (Haut, Stoff, Metall, Leder).

Bevor du das Material besorgst, schau jemandem zu, der eine vergleichbare Figur bemalt. Die Sequenz ist dieselbe für jede Miniatur: zusammenbauen → grundieren → basecoat → wash → drybrush → highlights → base.

**Deine Aufgabe:** Beginner-Tutorial mit einer ähnlichen Figur schauen.

Empfohlene Channels: **Squidmar Miniatures**, **Doctor Faust's Painting Clinic**, **Marco Frisoni**.

Achte auf: Wie hält die Maler:in den Pinsel. Wie viel Farbe auf dem Pinsel. Zeit pro Technik.`)

// Miniaturen Q02 — Variant „dnd-begleitung": WizKids Nolzur's
const miniDnD = pt(
`Auf Basis deiner Wahl ist eine **WizKids Nolzur's-Miniatur** dein Einstieg — offizielle D&D-Miniaturen, einzeln 4-6 €, in weichem Kunststoff. Wenn du eine D&D-Figur spielst, kannst du genau die Miniatur kaufen.

Bevor du das Material besorgst, schau jemandem über die Schulter — die Maltechniken sind dieselben wie bei jeder Fantasy-Figur.

**Deine Aufgabe:** Beginner-Tutorial schauen, idealerweise mit einer ähnlichen Figur (Mensch-Magier oder Krieger).

Empfohlene Channels: **Squidmar Miniatures**, **Doctor Faust's Painting Clinic**.

Achte besonders auf das Bemalen von Gesicht und Augen — bei D&D-Miniaturen kommt das oft besonders zur Geltung, weil sie auf dem Spieltisch in Vergrößerung wahrgenommen werden.`)

// Miniaturen Q02 — Variant „warhammer": Combat Patrol
const miniWarhammer = pt(
`Auf Basis deiner Wahl ist eine **Warhammer-Armee** (40K oder Age of Sigmar) dein Einstieg — Combat Patrol als kompakter Einstiegsweg oder kleinere Truppe für niedrigeres Budget.

Bevor du dich entscheidest, schau eine Maler:in beim Warhammer-Bemalen zu — die Techniken überschneiden sich mit anderen Miniaturen, aber Warhammer hat spezifische Konventionen (Edge Highlighting auf Rüstungen, klare Fraktionsfarben).

**Deine Aufgabe:** Warhammer-spezifisches Tutorial schauen.

Empfohlene Channels: **Squidmar Miniatures** (für Display-Standard), **Tabletop Minions** (für Tabletop-Standard und Effizienz), **Duncan Rhodes Painting Academy** (für klassische Citadel-Methode).

Achte besonders darauf, wie Maler:innen pro Modell ein Effizienz-Ziel setzen — du wirst nicht jedes Modell wie ein Display-Stück bemalen können, wenn du eine 20-30-Mann-Armee aufbaust.`)

// Miniaturen Q02 — Variant „historisch": Wargames Atlantic
const miniHistorisch = pt(
`Auf Basis deiner Wahl sind **historische Miniaturen** (Römer oder Wikinger von Wargames Atlantic) dein Einstieg — beide Epochen haben klare einfache Farbschemata, didaktisch ideal.

Bevor du das Material besorgst, schau einer historischen Maler:in zu. Bei historischen Miniaturen ist Akkuratesse wichtiger als bei Fantasy — Uniformen folgen realen Vorbildern.

**Deine Aufgabe:** Tutorial für deine gewählte Epoche schauen.

Für Römer: such „painting roman legionaries miniatures" auf YouTube. Für Wikinger: „painting viking miniatures". Wargames-Foundry-Tutorials sind oft sehr lehrreich.

Achte besonders auf Schild-Designs und Tunika-Details — bei historischen Miniaturen sind das die zentralen Identifikations-Elemente.`)

// ─── Mutations zusammenstellen ───────────────────────────────────────────────
const updates = [
  // Brettspiele Q02
  {
    id: 'quest-brettspiele-02',
    sets: { 'defaultContent.body': brettspieleDefault },
    variantUpdates: [
      { ogKey: 'smart-zugaenglich', body: brettspieleSmart },
      { ogKey: 'mit-freunden-lachen', body: brettspieleFreunde },
    ],
  },
  // Anime Q02
  {
    id: 'quest-anime-02',
    sets: { 'defaultContent.body': animeDefault },
    variantUpdates: [
      { ogKey: 'action-spannung', body: animeAction },
      { ogKey: 'atmosphaere-tiefgang', body: animeAtmosphaere },
    ],
  },
  // D&D Q02 (keine Variants — alle drei Pfade haben aktuell denselben Default)
  {
    id: 'quest-dnd-02',
    sets: { 'defaultContent.body': dndDefault },
    variantUpdates: [],
  },
  // Magic Q02
  {
    id: 'quest-magic-02',
    sets: { 'defaultContent.body': magicDefault },
    variantUpdates: [
      { ogKey: 'competitive-standard', body: magicCompetitive },
      { ogKey: 'limited-draft', body: magicLimited },
    ],
  },
  // Miniaturen Q02
  {
    id: 'quest-miniatur-02',
    sets: { 'defaultContent.body': miniDefault },
    variantUpdates: [
      { ogKey: 'bemalen-pur', body: miniBemalen },
      { ogKey: 'dnd-begleitung', body: miniDnD },
      { ogKey: 'warhammer', body: miniWarhammer },
      { ogKey: 'historisch', body: miniHistorisch },
    ],
  },
]

// ─── Execution ────────────────────────────────────────────────────────────────
console.log('— Q02-Bodies mit Quiz-Referenz patchen —\n')

for (const u of updates) {
  const mutations = []

  // 1. Default-Body
  mutations.push({
    patch: { id: u.id, set: u.sets },
  })

  // 2. Variants — wir müssen den ganzen variants-Array setzen, weil wir nicht
  // einzelne Array-Items über GROQ-style-Selektoren patchen können.
  // Strategie: Quest-Dokument lesen, variants-Array mit neuen Bodies aktualisieren, set.
  if (u.variantUpdates.length > 0) {
    const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(
      `*[_id == "${u.id}"][0]{variants}`
    )}`
    const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
    const data = await res.json()
    const variants = data.result?.variants ?? []

    const updatedVariants = variants.map((v) => {
      const update = u.variantUpdates.find((vu) => vu.ogKey === v.outcomeGroupKey)
      if (!update) return v
      return {
        ...v,
        content: { ...(v.content ?? {}), body: update.body },
      }
    })

    mutations.push({
      patch: { id: u.id, set: { variants: updatedVariants } },
    })
  }

  const result = await mutate(mutations)
  console.log(`  ✓ ${u.id} — default + ${u.variantUpdates.length} variants`)
}

console.log('\n— Fertig. Reload /cards/<slug>, starte Q01 und teste Q02. —')
