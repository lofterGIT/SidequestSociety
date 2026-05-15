// Importiert die Anime-Card auf v2 mit dem „jede Quest = Aufgabe"-Prinzip.
// 11 Quest-Dokumente (Q02–Q12), Q01 als subcategory-quiz auf Card-Ebene.
// Ausführen: node --env-file=.env.local import-anime-v2.mjs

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

const CARD_ID = 'FKHNFj2yDpiqbMG2ef7fPF'
const Q = (n) => `quest-anime-${String(n).padStart(2, '0')}`

// ─── Empfehlungen ────────────────────────────────────────────────────────────
const REC = {
  monster: () => ({
    _type: 'recommendation',
    category: 'Monster', specificItem: 'TV-Serie 2004, 74 Folgen (Naoki Urasawa)',
    reasoning: pt(`Psychologischer Thriller in Düsseldorf und Prag, nicht in Japan. 74 Folgen klingen viel, aber die erste Hälfte spielt wie ein literarischer Krimi — vertrautes Terrain, keine fremde Konvention. Wer Dostojewski oder Tatortliteratur mag, fühlt sich sofort zuhause.`),
    priceEstimate: 'kostenlos auf Netflix',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Auf Netflix anschauen', linkType: 'stream', url: 'https://www.netflix.com/search?q=Monster+anime' },
    ],
    alternatives: [
      { _key: _k(), _type: 'recommendationAlternative', category: 'Steins;Gate', specificItem: '24-Folgen-Sci-Fi-Thriller', whyAlternative: pt(`Wenn dir 74 Folgen zu viel sind. Zeitreise als emotionales Puzzle, präzise gebauter Plot.`) },
    ],
  }),
  attackOnTitan: () => ({
    _type: 'recommendation',
    category: 'Attack on Titan', specificItem: 'TV-Serie ab 2013, 4 Staffeln (88 Folgen)',
    reasoning: pt(`Die seltene Serie, die als Einstieg in den Action-Kanon UND als Werk für Erwachsene überzeugt. Erste Folge ist eine der besten Pilot-Folgen im Anime. Wächst über die Staffeln zu einer politisch dichten Erzählung.`),
    priceEstimate: 'auf Crunchyroll / Netflix',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Crunchyroll', linkType: 'stream', url: 'https://www.crunchyroll.com/de/series/GR751KNZY/attack-on-titan' },
    ],
    alternatives: [],
  }),
  mushishi: () => ({
    _type: 'recommendation',
    category: 'Mushishi', specificItem: 'TV-Serie 2005, 26 Folgen (anthologisch)',
    reasoning: pt(`Jede Folge eine eigene Geschichte über unsichtbare Geister namens Mushi in einem präindustriellen Japan. Kontemplativ, fast meditativ — keine schreiende Action, kein Schul-Setting, keine Trope-Dichte. Schaubar in beliebiger Reihenfolge, eine Folge pro Abend mit Tee.`),
    priceEstimate: 'auf Crunchyroll',
    accessLinks: [
      { _key: _k(), _type: 'accessLink', label: 'Bei Crunchyroll', linkType: 'stream', url: 'https://www.crunchyroll.com/de/series/GR1J85X9R/mushi-shi' },
    ],
    alternatives: [],
  }),
}

const hint = (key, weight) => ({ _key: _k(), _type: 'outcomeGroupHint', outcomeGroupKey: key, weight })

// ─── Outcome Groups ──────────────────────────────────────────────────────────
const outcomeGroups = [
  {
    _key: _k(), _type: 'outcomeGroup', key: 'action-spannung',
    label: 'Action und Spannung',
    shortDescription: 'Plot-getriebene Serien mit Tempo und klaren Wendepunkten. Cliffhanger, Figuren die durch Druck wachsen.',
    profileTagsBoost: ['Plot-Driven', 'Tempo', 'Shonen', 'Long-Run'],
    recommendation: REC.attackOnTitan(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'atmosphaere-tiefgang',
    label: 'Atmosphäre und Tiefgang',
    shortDescription: 'Kontemplative, ästhetische Werke. Eine Folge pro Abend, mit Tee.',
    profileTagsBoost: ['Atmosphäre', 'Slow', 'Ästhetisch', 'Charaktertiefe'],
    recommendation: REC.mushishi(),
  },
  {
    _key: _k(), _type: 'outcomeGroup', key: 'komplex-erwachsen',
    label: 'Komplex und erwachsen',
    shortDescription: 'Dichte Erzählungen, oft psychologisch. Werke, über die du nach der Folge eine Stunde nachdenkst.',
    profileTagsBoost: ['Komplex', 'Psychologisch', 'Anspruchsvoll'],
    recommendation: REC.monster(),
  },
]

// ─── Q01-Quiz: Reflection Questions ──────────────────────────────────────────
const reflectionQuestions = [
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Welcher Abend klingt eher nach dir?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Stunde, intensive Action, am Ende kannst du es kaum erwarten bis die nächste Folge da ist.',
        outcomeGroupHints: [hint('action-spannung', 1.0)],
        profileTagsBoost: ['Tempo', 'Spannung'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Folge pro Abend, in Ruhe, mit Tee. Manchmal eine Szene, die du noch eine Woche im Kopf hast.',
        outcomeGroupHints: [hint('atmosphaere-tiefgang', 1.0)],
        profileTagsBoost: ['Slow', 'Atmosphäre'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Folge, danach lange Stille. Du denkst noch eine Stunde darüber nach, was eigentlich gemeint war.',
        outcomeGroupHints: [hint('komplex-erwachsen', 1.0)],
        profileTagsBoost: ['Komplex', 'Reflexion'],
      },
    ],
  },
  {
    _key: _k(), _type: 'reflectionQuestion',
    question: 'Was zieht dich an?',
    options: [
      { _key: _k(), _type: 'reflectionOption',
        text: 'Figuren, die durch große Konflikte wachsen — sichtbar, mit klaren Wendepunkten.',
        outcomeGroupHints: [hint('action-spannung', 1.0)],
        profileTagsBoost: ['Wachstum', 'Wendepunkte'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Eine Welt, in der ich verweilen will. Geschichte wichtig, Stimmung mindestens genauso.',
        outcomeGroupHints: [hint('atmosphaere-tiefgang', 1.0)],
        profileTagsBoost: ['Weltenbau', 'Atmosphäre'],
      },
      { _key: _k(), _type: 'reflectionOption',
        text: 'Schichten. Erzählungen, die mehr meinen, als sie zeigen. Manchmal unangenehm, oft offen.',
        outcomeGroupHints: [hint('komplex-erwachsen', 1.0)],
        profileTagsBoost: ['Tiefgang', 'Mehrdeutigkeit'],
      },
    ],
  },
]

// ─── Reference Examples (Pfad B) ─────────────────────────────────────────────
const REF = (title, subtitle, tags, hints) => ({
  _key: _k(), _type: 'referenceExample', title, subtitle, profileTagsBoost: tags, outcomeGroupHints: hints,
})
const referenceExamples = [
  REF('Studio Ghibli (Mononoke, Spirited Away)', 'Film-Klassiker', ['Ghibli', 'Atmosphäre'], [hint('atmosphaere-tiefgang', 1.0)]),
  REF('Attack on Titan', null, ['Action', 'Wendepunkte'], [hint('action-spannung', 0.6), hint('komplex-erwachsen', 0.4)]),
  REF('Death Note', null, ['Psychologisch', 'Cat-and-Mouse'], [hint('komplex-erwachsen', 1.0)]),
  REF('Demon Slayer', null, ['Action', 'Visuell'], [hint('action-spannung', 1.0)]),
  REF('One Piece', null, ['Long-Run', 'Abenteuer'], [hint('action-spannung', 1.0)]),
  REF('Your Name', null, ['Film', 'Atmosphäre'], [hint('atmosphaere-tiefgang', 1.0)]),
  REF('Evangelion', null, ['Philosophisch', 'Mecha'], [hint('komplex-erwachsen', 1.0)]),
  REF('Spy×Family', null, ['Slice-of-Life', 'Comedy'], [hint('action-spannung', 0.5), hint('atmosphaere-tiefgang', 0.5)]),
  REF('Cowboy Bebop', null, ['Noir', 'Episodisch'], [hint('komplex-erwachsen', 0.5), hint('atmosphaere-tiefgang', 0.5)]),
  REF('Naruto', null, ['Shonen', 'Long-Run'], [hint('action-spannung', 1.0)]),
]

// ─── Inspire-Me ──────────────────────────────────────────────────────────────
const inspireMeRecommendation = {
  _type: 'recommendation',
  category: 'Mushishi', specificItem: 'TV-Serie 2005, 26 anthologische Folgen',
  reasoning: pt(`Wenn du noch keinen Anime gesehen hast, ist Mushishi ein idealer Einstieg, weil es die typischen Genre-Konventionen umgeht: keine schreiende Action, kein Schul-Setting, keine Trope-Dichte. Du kannst die Folgen in beliebiger Reihenfolge schauen, eine pro Abend, mit Tee. Wenn danach mehr Interesse entsteht, wird sich die Richtung von selbst zeigen.`),
  priceEstimate: 'auf Crunchyroll',
  accessLinks: [
    { _key: _k(), _type: 'accessLink', label: 'Bei Crunchyroll', linkType: 'stream', url: 'https://www.crunchyroll.com/de/series/GR1J85X9R/mushi-shi' },
  ],
  alternatives: [
    { _key: _k(), _type: 'recommendationAlternative', category: 'Death Note', specificItem: 'TV-Serie 2006, 37 Folgen', whyAlternative: pt(`Wenn du sofort in die psychologisch-dichte Variante einsteigen willst.`) },
    { _key: _k(), _type: 'recommendationAlternative', category: 'Spirited Away', specificItem: 'Film, Studio Ghibli', whyAlternative: pt(`Wenn dir ein zweistündiges Werk lieber ist als eine Verpflichtung über viele Folgen.`) },
  ],
}

// ─── Closing Bridge ──────────────────────────────────────────────────────────
const closingBridge = pt(
`Anime sprechen einen Aufmerksamkeitsmuskel an, der bei vielen Erwachsenen unterversorgt ist. Wer regelmäßig Streaming-Serien wie *Better Call Saul* oder *Babylon Berlin* schaut, ist trainiert auf langsame, sorgfältige Erzählung — und genau dort liegt die Überlappung mit anspruchsvollem Anime.

Was als nächstes folgt, hängt davon ab, was dich sonst beschäftigt.

**Wenn du Krimi-Literatur magst:** lies *Monster* als Manga (Urasawa, sehr nah am Anime). Plus japanische Krimi-Autor:innen wie Keigo Higashino.

**Wenn du psychologische Thriller magst:** *Paranoia Agent* (Satoshi Kon). Urbanes Japan, halluzinatorisches Erzählen.

**Wenn du historisches Erzählen magst:** *Vinland Saga*. Wikingerzeit, sorgfältig recherchiert.

**Wenn du philosophisch interessiert bist:** *Ghost in the Shell: Stand Alone Complex*. Politisches Sci-Fi mit echter dialogischer Tiefe.

**Wenn du das Medium selbst verstehen willst:** *„Anime: A History"* von Jonathan Clements. Akademisch, gründlich, eine Kulturgeschichte.`)

// ─── Quest-Definitionen ──────────────────────────────────────────────────────
const buildContent = (parts) => ({ _type: 'questContent', ...parts })

const QUESTS = [
  {
    _id: Q(2),
    title: 'Sieh dir den Trailer von Monster an',
    order: 2, phaseKey: 'verstehen', questType: 'watch',
    estimatedDuration: { min: 3, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du dich auf 74 Folgen einlässt, schau dir die ersten Minuten an. Ein guter Trailer plus das Opening geben dir in fünf Minuten ein klares Gefühl dafür, ob die Tonalität dich trägt.

**Deine Aufgabe:** Such auf YouTube nach „Monster anime opening" und „Monster anime trailer". Schau beides konzentriert, ohne anderes nebenher.

Achte beim Schauen darauf:
**Wie fühlt sich das Tempo an?** Monster ist langsam, beabsichtigt langsam. Stört dich das oder zieht es dich rein?
**Wie wirkt die Optik?** Naturalistische Zeichnung, keine übergroßen Augen — sehr nah an westlichem Animationsstil.
**Welche Stimmung baut sich auf?** Der Trailer ist deutlich düsterer als typischer Anime.

Wenn dich das anzieht — perfekt. Wenn nicht, ist Mushishi (Atmosphäre) oder Attack on Titan (Action) vielleicht der bessere Pfad.`),
      videos: [
        { _key: _k(), titel: 'Monster — Opening', youtubeUrl: 'https://www.youtube.com/results?search_query=monster+anime+opening', beschreibung: '~1:30 Min' },
        { _key: _k(), titel: 'Monster — Trailer', youtubeUrl: 'https://www.youtube.com/results?search_query=monster+anime+trailer', beschreibung: '~2 Min' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'action-spannung', skipInThisVariant: false,
        titleOverride: 'Sieh dir den Trailer von Attack on Titan an',
        content: buildContent({
          body: pt(
`Bei Action-Anime ist der Trailer besonders aussagekräftig — Tempo, Kampfchoreografie, Tonart sind sofort spürbar.

**Deine Aufgabe:** Schau dir den Trailer der ersten Staffel von *Attack on Titan* an plus das Opening. Beides auf YouTube zu finden.

Wenn dich die Intensität anzieht, weißt du: das ist deine Spielart.`),
          videos: [
            { _key: _k(), titel: 'AoT Trailer Staffel 1', youtubeUrl: 'https://www.youtube.com/results?search_query=attack+on+titan+season+1+trailer', beschreibung: '~2 Min' },
            { _key: _k(), titel: 'AoT Opening "Guren no Yumiya"', youtubeUrl: 'https://www.youtube.com/results?search_query=attack+on+titan+opening+1', beschreibung: '~1:30 Min' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'atmosphaere-tiefgang', skipInThisVariant: false,
        titleOverride: 'Sieh dir eine Mushishi-Szene an',
        content: buildContent({
          body: pt(
`Mushishi ist atmosphärisch, nicht plot-getrieben. Statt eines Trailers, der Spannung verspricht, schaust du eine kuratierte Szene — eine ruhige Sequenz, die zeigt was die Serie wirklich tut.

**Deine Aufgabe:** Such auf YouTube nach „Mushishi best scenes" oder „Mushishi atmosphere". Schau 3-5 Minuten konzentriert.

Wenn die Ruhe dich zieht statt zu langweilen, weißt du: das ist deine Spielart.`),
          videos: [
            { _key: _k(), titel: 'Mushishi — Atmosphärische Szenen', youtubeUrl: 'https://www.youtube.com/results?search_query=mushishi+best+scenes+atmosphere', beschreibung: '~5 Min' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(3),
    title: 'Wähl deine Streaming-Plattform',
    order: 3, phaseKey: 'einstieg', questType: 'decide',
    estimatedDuration: { min: 5, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Bevor du Folge 1 startest, klär die praktische Frage: wo schaust du? Monster ist aktuell vor allem auf Netflix verfügbar (in DE).

**Deine Aufgabe:** Prüf, ob du Netflix bereits hast. Falls ja — perfekt, du kannst direkt mit Quest 5 weitermachen. Falls nein, entscheide:

**Option A:** Netflix-Probemonat oder günstigster Tarif (~5 €/Monat). Lohnt sich, wenn du auch andere Serien schauen willst.

**Option B:** Such die Serie auf *Werstreamt.es* oder *JustWatch.de* — manchmal wechseln Anime zwischen Plattformen.

**Option C:** Wenn du regelmäßig Anime schauen willst, ist Crunchyroll (~7 €/Monat) langfristig die bessere Investition — größte Anime-Auswahl in DE.`),
      acquireOptions: [
        { _key: _k(), _type: 'accessLink', label: 'Werstreamt.es prüfen', linkType: 'external-info', url: 'https://www.werstreamt.es/film-serie/?q=Monster' },
        { _key: _k(), _type: 'accessLink', label: 'Netflix abonnieren', linkType: 'stream', url: 'https://www.netflix.com/signup' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'action-spannung', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Attack on Titan ist auf Crunchyroll, Netflix und Amazon Prime Video. Crunchyroll hat die meisten Anime — wenn du regelmäßig schauen willst, ist es langfristig die beste Wahl.

**Deine Aufgabe:** Crunchyroll-Account anlegen (Free-Tier oder Premium für ~7 €/Monat) oder prüfen, welche deiner bestehenden Streamingdienste die Serie haben.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Crunchyroll Anmeldung', linkType: 'stream', url: 'https://www.crunchyroll.com/' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'atmosphaere-tiefgang', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Mushishi läuft auf Crunchyroll. Wenn du regelmäßig kontemplative Anime schauen willst, lohnt sich das Abonnement (~7 €/Monat).

**Deine Aufgabe:** Crunchyroll-Account anlegen, Mushishi suchen, in die Watchlist setzen.`),
          acquireOptions: [
            { _key: _k(), _type: 'accessLink', label: 'Crunchyroll Anmeldung', linkType: 'stream', url: 'https://www.crunchyroll.com/' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(4),
    title: 'Sub oder Dub?',
    order: 4, phaseKey: 'einstieg', questType: 'decide',
    estimatedDuration: { min: 2, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Eine der ältesten Debatten der Anime-Community. Beide Varianten sind legitim, welche für dich besser ist, hängt von deiner Situation ab.

**Deine Aufgabe:** Stell vor dem Start der ersten Folge bewusst die Sprache ein.

**Sub (japanisch + Untertitel):** Original-Schauspielleistung bleibt erhalten, Übersetzung näher am Text. Nachteil: du musst lesen.

**Dub (deutsch oder englisch synchronisiert):** Praktisch wenn du nebenbei etwas anderes machst. Bei *Monster* ist die deutsche Synchronisation sehr gut — die Serie spielt teilweise in Deutschland, Düsseldorf-Stimmen wirken natürlich.

**Pragmatisch:** Für *Monster* ist Dub eine echte Option. Bei den meisten anderen Anime ist Sub die sicherere Wahl, weil japanische Schauspielleistung Teil des Werks ist. Nach 2-3 Folgen wird Lesen automatisch.`),
    }),
  },

  {
    _id: Q(5),
    title: 'Schau die erste Folge',
    order: 5, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 20, max: 25, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Heute ist es so weit. **Deine Aufgabe:** Eine Folge konzentriert schauen, ohne Handy, ohne anderes nebenher.

Drei Hinweise vor dem Start:

**Die ersten zehn Minuten sind oft langsam.** Das ist Absicht. *Monster* beginnt mit Operationsszene, Lebensentscheidung, Familienaufstellung — keiner davon liefert sofortige Auflösung. Bleib dran bis zum Cliffhanger, der etwa in Minute 18 liegt.

**Notier dir Namen.** Die erste Folge führt etwa acht Figuren ein. Schreib dir die drei wichtigsten auf (Dr. Tenma, Eva, Johan).

**Die Folge muss dich nicht überzeugen.** Pilot-Folgen anspruchsvoller Anime sind selten Sales-Pitches. Was du nach Folge 1 wissen sollst, ist nicht „mag ich das?", sondern „bin ich neugierig genug auf das, was als nächstes passiert?".`),
      completionHint: 'Quest abschließen nach der Folge. Reflexion kommt in Q06.',
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'action-spannung', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Die Pilot-Folge von *Attack on Titan* ist eine der besten Auftakt-Folgen im Anime — Welt, Tempo, Setting in 20 Minuten etabliert. Sie packt dich oder packt dich nicht, sehr schnell klar.

**Deine Aufgabe:** Folge 1 konzentriert schauen.

Eine Warnung: die letzten 5 Minuten sind brutal. Das ist Teil des Tons.`),
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'atmosphaere-tiefgang', skipInThisVariant: false,
        content: buildContent({
          body: pt(
`Mushishi ist anthologisch — jede Folge eine eigene Geschichte. **Deine Aufgabe:** Schau Folge 1 („The Green Throne"). 24 Minuten.

Lass dich auf das Tempo ein. Mushishi belohnt Aufmerksamkeit, aber nicht in Plot-Wendungen — eher in kleinen visuellen Momenten und atmosphärischen Bildern.`),
        }),
      },
    ],
  },

  {
    _id: Q(6),
    title: 'Reflexion nach Folge 1',
    order: 6, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 5, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Drei Fragen direkt nach der Folge beantworten — *Monster* baut Spannung über Folgen auf, der Eindruck der ersten Folge ist am Tag danach bereits verändert.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Was war ungewohnt?', framing: 'Nicht ungewohnt gut oder schlecht — einfach: was hat dich überrascht oder befremdet?' },
        { _key: _k(), prompt: 'Welche Szene ist hängengeblieben?', framing: 'Nicht inhaltlich wichtig — emotional wichtig. Welches Bild, welcher Moment?' },
        { _key: _k(), prompt: 'Willst du weiterschauen?', framing: 'Wenn ja: weiter zu Q07. Wenn nein: das ist eine valide Antwort — probier eine Alternative oder eine andere Spielart.' },
      ],
    }),
  },

  {
    _id: Q(7),
    title: 'Schau drei Folgen',
    order: 7, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { min: 60, max: 75, unit: 'minutes' },
    progressType: 'multi-stage', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`In der Anime-Community gibt es eine inoffizielle Regel: die *Three-Episode Rule*. Nach drei Folgen weißt du, ob eine Serie deins ist. Bis dahin ist Geduld fair.

Warum drei? Weil viele anspruchsvolle Anime in Folge 1 etablieren, in Folge 2 erweitern und in Folge 3 das eigentliche Versprechen einlösen. *Monster* zeigt erst in Folge 3, wohin die Erzählung wirklich geht.

**Deine Aufgabe:** Folge 2 und 3 schauen. Nicht zwingend hintereinander — eine pro Abend funktioniert auch. Nach Folge 3 weißt du, ob du dabei bist.`),
      multiStageCheckpoints: [
        { _key: _k(), label: 'Folge 2 — die Erweiterungsfolge' },
        { _key: _k(), label: 'Folge 3 — die Entscheidungsfolge' },
      ],
      completionHint: 'Wenn du nach Folge 3 noch dabei bist: weiter zu Q08. Wenn nicht, ist das ein klares Signal — wechsel zu einer Alternative aus Q01.',
    }),
  },

  {
    _id: Q(8),
    title: 'Schau die Serie zu Ende',
    order: 8, phaseKey: 'spielen', questType: 'action-consume',
    estimatedDuration: { unit: 'variable' },
    progressType: 'multi-stage', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`Die längste Quest auf deinem Pfad. Bei *Monster*: 74 Folgen à 24 Minuten, verteilt über mehrere Wochen oder Monate.

**Deine Aufgabe:** Die Serie zu Ende schauen, in deinem Tempo.

Eine Folge am Tag ist nachhaltig — Monster verlangt Verarbeitung. Bingen funktioniert hier schlechter als bei Action-Serien.

Pausen sind erlaubt. Wenn du nach Folge 30 zwei Wochen Pause brauchst, ist das normal — Monster hat eine Mid-Run-Phase, die manche als zäh empfinden. Sie zahlt sich aus.

Falls du das Interesse verlierst: ehrlich mit dir selbst sein. Manche Werke sind objektiv gut, aber subjektiv nichts für dich. Kein Verlust, weiter zu Q10 (zweiter Anime).`),
      multiStageCheckpoints: [
        { _key: _k(), label: 'Folge 12 — Ende erster Arc' },
        { _key: _k(), label: 'Folge 30 — Mitte der Serie' },
        { _key: _k(), label: 'Folge 50 — drei Viertel' },
        { _key: _k(), label: 'Folge 74 — Ende' },
      ],
    }),
    variants: [
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'action-spannung', skipInThisVariant: false,
        titleOverride: 'Schau Staffel 1 zu Ende',
        content: buildContent({
          body: pt(
`Shonen-Serien sind lang — 88 Folgen bei AoT, 130+ bei Demon Slayer. Statt „die ganze Serie" ist „die erste Staffel" ein fairer Entscheidungspunkt.

**Deine Aufgabe:** Staffel 1 von *Attack on Titan* zu Ende schauen (25 Folgen). Danach entscheidest du, ob du in Staffel 2 weitergehst.`),
          multiStageCheckpoints: [
            { _key: _k(), label: 'Folge 12 — Mitte Staffel 1' },
            { _key: _k(), label: 'Folge 25 — Ende Staffel 1' },
          ],
        }),
      },
      {
        _key: _k(), _type: 'variant', outcomeGroupKey: 'atmosphaere-tiefgang', skipInThisVariant: false,
        titleOverride: 'Schau fünf bis sieben Folgen',
        content: buildContent({
          body: pt(
`Anthologien wie Mushishi funktionieren in kleinen Dosen. Du musst nicht alle 26 schauen — eine Auswahl ist genug, um zu wissen, ob das Format deins ist.

**Deine Aufgabe:** Fünf bis sieben Folgen über die kommenden Wochen schauen, in deinem Tempo. Eine pro Abend, mit Tee.`),
          multiStageCheckpoints: [
            { _key: _k(), label: 'Folge 3 — drei Mushi-Geschichten erlebt' },
            { _key: _k(), label: 'Folge 7 — du hast deinen Rhythmus gefunden' },
          ],
        }),
      },
    ],
  },

  {
    _id: Q(9),
    title: 'Reflexion nach der Serie',
    order: 9, phaseKey: 'spielen', questType: 'reflect',
    estimatedDuration: { min: 5, max: 10, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(`**Deine Aufgabe:** Gönn dir ein paar Tage, dann beantworte drei Fragen. Anspruchsvolle Anime brauchen Zeit, sich zu setzen.`),
      reflectionPrompts: [
        { _key: _k(), prompt: 'Was ist hängengeblieben?', framing: 'Nicht im Plot — im Gefühl. Welche Szene, welche Figur, welches Bild verfolgt dich noch?' },
        { _key: _k(), prompt: 'Wovon willst du mehr?', framing: 'Ähnlicher Ton? Ähnliche Komplexität? Anderes Genre, gleiche Tiefe? Diese Antwort bestimmt deinen zweiten Anime.' },
        { _key: _k(), prompt: 'Was hat genervt?', framing: 'Ehrlich. Tempo, Plot-Löcher, offene Enden — was war Engpass? Beides ist diagnostisch.' },
      ],
    }),
  },

  {
    _id: Q(10),
    title: 'Dein zweiter Anime',
    order: 10, phaseKey: 'vertiefen', questType: 'decide',
    estimatedDuration: { min: 10, max: 15, unit: 'minutes' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Wähl dein zweites Werk und füg es zu deiner Watchlist hinzu. Drei Pfade je nach Resonanz mit Monster:

**Pfad A — Du wolltest mehr von dieser Tiefe:** *Steins;Gate* (24 Folgen, Sci-Fi, präzise gebauter Plot)

**Pfad B — Du wolltest weniger Plot, mehr Atmosphäre:** *Mushishi* (26 Folgen, anthologisch, kontemplativ)

**Pfad C — Du willst die andere Kategorie ausprobieren:** *Cowboy Bebop* (26 Folgen, episodischer Noir mit Jazz)

**Falls die Entscheidung schwerfällt:** Steins;Gate. Funktioniert am verlässlichsten nach Monster.`),
      recommendation: {
        _type: 'recommendation',
        category: 'Steins;Gate', specificItem: 'TV-Serie 2011, 24 Folgen',
        reasoning: pt(`Langsamer Start, brillantes letztes Drittel. Zeitreise als emotionales Puzzle. Kürzeres Commitment als Monster, ähnlich anspruchsvoll.`),
        priceEstimate: 'auf Crunchyroll',
        accessLinks: [
          { _key: _k(), _type: 'accessLink', label: 'Bei Crunchyroll', linkType: 'stream', url: 'https://www.crunchyroll.com/de/series/G6QWE3GR0/steinsgate' },
        ],
      },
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
`Drei Anlaufstellen, eine reicht.

**Deine Aufgabe:** Eine Community-Anlaufstelle aktiv einrichten oder besuchen.

**MyAnimeList (MAL):** Kuratorisches Werkzeug. Trag deine gesehenen Serien ein, bekomm passende Empfehlungen. Die Funktion „Anime ähnlich zu Monster" ist Gold wert. Profil anlegen: 5 Minuten.

**Video-Essays:** Anime hat eine außergewöhnliche Essay-Kultur auf YouTube. Drei Channels, die anspruchsvolle Werke ernst nehmen: *Under the Scope*, *Super Eyepatch Wolf*, *Mother's Basement*. Such einen Essay zu deinem ersten Anime.

**Communities:** *r/anime* (englisch, groß), *r/TrueAnime* (kleiner, anspruchsvoller), *r/Anime_de* (deutsch).

**Pragmatische Empfehlung:** Starte mit MAL — passiv, hoher Nutzen. Video-Essays kommen, wenn du Vertiefung suchst.`),
      socialHelpers: [
        { _key: _k(), _type: 'socialHelper', helperType: 'tool', title: 'MyAnimeList-Profil einrichten', content: pt(`Profil anlegen: 5 Minuten. Username genügt. Trag deine gesehenen Werke ein und nutze die „Recommendations"-Engine.`), externalLink: 'https://myanimelist.net/register.php' },
      ],
    }),
  },

  {
    _id: Q(12),
    title: 'Geh in die Tiefe',
    order: 12, phaseKey: 'vertiefen', questType: 'bridge',
    estimatedDuration: { unit: 'variable' },
    progressType: 'single-action', socialThreshold: 'none',
    defaultContent: buildContent({
      body: pt(
`**Deine Aufgabe:** Eine Brücke zu dem schlagen, was du sonst magst. Wähl aus den fünf Empfehlungen unten eine, recherchier sie kurz, setz sie auf deine MAL-Watchlist oder bestell den Manga.

**Wenn du Krimi-Literatur magst:** *Monster*-Manga (sehr nah am Anime, zusätzliche Nuancen) + Keigo Higashino auf Deutsch.

**Wenn du psychologische Thriller magst:** *Paranoia Agent* von Satoshi Kon. 13 Folgen, urbanes Japan, halluzinatorisches Erzählen.

**Wenn du historisches Erzählen magst:** *Vinland Saga*. Wikingerzeit, sorgfältig recherchiert.

**Wenn du philosophisch interessiert bist:** *Ghost in the Shell: Stand Alone Complex*. Politisches Sci-Fi mit echter dialogischer Tiefe.

**Wenn du das Medium selbst verstehen willst:** „Anime: A History" von Jonathan Clements.`),
    }),
  },
]

// ─── Execution ───────────────────────────────────────────────────────────────
console.log('— Anime v2-Import —\n')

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
const r3 = await mutate([{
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
console.log(`\n— Fertig. /cards/anime —`)
