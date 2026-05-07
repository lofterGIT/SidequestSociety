// Run with: node --env-file=.env.local fix-data.mjs
// Fixes umlaut encoding and updates all card data with new quest/product structure

const TOKEN = process.env.SANITY_API_TOKEN
if (!TOKEN) { console.error('SANITY_API_TOKEN fehlt. Start: node --env-file=.env.local fix-data.mjs'); process.exit(1) }
const API = `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'}`

async function mutate(mutations) {
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  })
  const json = await res.json()
  if (json.error) throw new Error(JSON.stringify(json.error))
  return json
}

// ─── MAGIC: THE GATHERING ────────────────────────────────────────────────────
const magicPatch = {
  patch: {
    id: 'Y9kYytWkpKkSNwzciHiIQE',
    set: {
      title: 'Magic: The Gathering',
      einstieg: 'Magic ist etwas für dich, wenn du Schach magst, aber mehr Varianz willst – oder wenn Strategie für dich dann am schönsten ist, wenn keine zwei Partien gleich sind.',
      'bewertung.spielerzahl': '2–4',
      'bewertung.einstiegsflow': 'Kurze Einarbeitung',
      'bewertung.zeittyp': 'Spontan (< 1h)',
      'bewertung.kreativerAusdruck': 'Mittel',
      'bewertung.komplexitaetsgrad': 'Mittel',
      'bewertung.finanzielleHuerdeEuro': 15,
      inhalt: [
        {
          _type: 'block', _key: 'mtg-b1', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's1', marks: [], text: 'Magic: The Gathering ist das älteste und meistgespielte Sammelkartenspiel der Welt. Zwei Spieler treten gegeneinander an – jeder mit einem selbst zusammengestellten Deck aus 60 Karten. Ziel: den Gegner auf null Lebenspunkte bringen.' }]
        },
        {
          _type: 'block', _key: 'mtg-b2', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's2', marks: [], text: 'Was Magic so fesselnd macht: Jedes Deck ist ein Ausdruck deines Spielstils. Willst du aggressiv angreifen? Langsam Kontrolle übernehmen? Den Gegner mit Tricks überraschen? Das Deckbuilding ist fast so befriedigend wie das Spielen selbst.' }]
        },
        {
          _type: 'block', _key: 'mtg-b3', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's3', marks: [], text: 'Magic kann teuer werden – aber muss es nicht. Mit einem Starter Kit oder einem der vorgefertigten Commander-Decks steigst du sofort ein, ohne hunderte Euro zu investieren.' }]
        },
      ],
      einstiegsprodukte: [
        { _key: 'es1', name: 'Schau dir ein Tutorial-Video an', beschreibung: 'Bevor du Geld ausgibst: Lern die Grundregeln in 10 Minuten. Das Tolarian Community College auf YouTube ist der beste Einstieg.' },
        { _key: 'es2', name: 'Entscheide dich für ein Format', beschreibung: 'Standard Starter Kit (2 Spieler, direkt spielbereit) oder Commander Deck (2–4 Spieler, mehr Tiefe)? Die Quests führen dich Schritt für Schritt durch diese Entscheidung.' },
        { _key: 'es3', name: 'Spiel deine erste Partie', beschreibung: 'Leg alle Karten offen auf den Tisch, schaut gemeinsam drauf. Kein Blatt, kein Druck – einfach ausprobieren.' },
      ],
      empfohleneProdukte: [
        { _key: 'ep1', name: 'Magic: The Gathering – Bloomburrow Starter Kit', beschreibung: 'Zwei fertige 60-Karten-Decks für zwei Spieler. Sofort spielbereit, keine Zusätze nötig. Der einfachste Einstieg.', amazonLink: 'https://www.amazon.de/dp/B0DDQKG7W9?tag=sideq-21', preis: 15 },
        { _key: 'ep2', name: 'Magic: The Gathering – Starter Commander Deck', beschreibung: '100-Karten-Deck für 2–4 Spieler. Das Commander-Format ist das beliebteste – und dieses Deck ist speziell für Einsteiger gebaut.', amazonLink: 'https://www.amazon.de/dp/B0BJL2TJ7V?tag=sideq-21', preis: 25 },
      ],
      medien: [
        { _key: 'm1', titel: 'Magic: The Gathering für Einsteiger', youtubeUrl: 'https://www.youtube.com/watch?v=RZup8Jvz55k', beschreibung: 'Alle Grundregeln in unter 10 Minuten erklärt.' },
        { _key: 'm2', titel: 'Tolarian Community College – Starter Kit Review', youtubeUrl: 'https://www.youtube.com/watch?v=4Z2WEyBDG4E', beschreibung: 'Der beste Magic-YouTube-Kanal für Einsteiger erklärt das Starter Kit.' },
      ],
      quests: [
        {
          _key: 'q1',
          titel: 'Entscheide dich für ein Starter Set',
          beschreibung: 'Bevor du loslegst, brauchst du das richtige Material. Es gibt zwei ideale Einstiegsoptionen – je nachdem, mit wem du spielen willst. Lies dir die Beschreibungen durch und entscheide dich für eine. Keine falsche Wahl möglich.',
          tipps: [
            'Bloomburrow Starter Kit (15€): Ideal für genau 2 Spieler, sofort spielbereit, keine weiteren Käufe nötig.',
            'Commander Starter Deck (25€): Besser für Gruppen von 2–4 Personen. Mehr Tiefe, längere Spielzeit.',
            'Beide Optionen sind günstig genug um auszuprobieren – du kannst später immer noch wechseln.',
          ],
          videos: [
            { _key: 'v1', titel: 'Was ist das Commander-Format?', youtubeUrl: 'https://www.youtube.com/watch?v=lFq8FtXFenI', beschreibung: 'Kurze Erklärung warum Commander das beliebteste Magic-Format ist.' },
          ],
          produkte: [
            { _key: 'p1', name: 'Bloomburrow Starter Kit', beschreibung: 'Für genau 2 Spieler – direkt spielbereit.', amazonLink: 'https://www.amazon.de/dp/B0DDQKG7W9?tag=sideq-21', preis: 15 },
            { _key: 'p2', name: 'Starter Commander Deck', beschreibung: 'Für 2–4 Spieler – mehr Tiefe und Wiederspielwert.', amazonLink: 'https://www.amazon.de/dp/B0BJL2TJ7V?tag=sideq-21', preis: 25 },
          ],
          communityLink: 'https://www.reddit.com/r/magicTCG/',
        },
        {
          _key: 'q2',
          titel: 'Versteh die Kartentypen',
          beschreibung: 'Nimm dein Deck heraus und schau dir jede Karte an. Du musst nichts auswendig lernen – aber wenn du verstehst was die Symbole bedeuten, macht das Spielen sofort mehr Sinn. Diese Quest erklärt dir die wichtigsten Kartentypen.',
          tipps: [
            'Kreaturen (braune Karte): Greifen an und blocken. Die zwei Zahlen oben rechts bedeuten Angriffsstärke / Leben.',
            'Spontanzauber: Einmalige Effekte – auch außerhalb deines Zuges spielbar. Sehr mächtig.',
            'Hexereien: Wie Spontanzauber, aber nur in deinem Zug spielbar.',
            'Verzauberungen & Artefakte: Bleiben auf dem Spielfeld und wirken dauerhaft.',
            'Länder: Produzieren Mana (die Währung des Spiels). Keine Manakosten – einfach auslegen.',
            'Planeswalker: Mächtige Verbündete mit eigenen Fähigkeiten – eher selten im Starter Kit.',
          ],
          videos: [
            { _key: 'v1', titel: 'Magic Kartentypen erklärt (5 Min)', youtubeUrl: 'https://www.youtube.com/watch?v=RZup8Jvz55k', beschreibung: 'Alle Kartentypen visuell und verständlich erklärt.' },
          ],
          communityLink: 'https://www.reddit.com/r/magicTCG/',
        },
        {
          _key: 'q3',
          titel: 'Spiel deine erste Partie',
          beschreibung: 'Jetzt wird gespielt. Keine Angst vor Fehlern – in der ersten Partie geht es ums Verstehen, nicht ums Gewinnen. Legt alle Karten offen auf den Tisch wenn nötig. Nach der Partie: tauscht die Decks und spielt eine zweite Runde.',
          tipps: [
            'Handgröße: Beide Spieler ziehen 7 Karten zu Beginn.',
            'Pro Zug: 1 Land ausspielen, dann Karten spielen (Mana ausgeben), dann angreifen.',
            'Karten mit Eile können sofort angreifen – alle anderen Kreaturen müssen einen Zug warten.',
            'Trampeln: Überschussschaden geht an den Gegner durch.',
            'Nach der Partie: Was hat dir gefallen? Was hat dich verwirrt? Schreib es auf.',
          ],
          videos: [
            { _key: 'v1', titel: 'Erste Partie Magic – Schritt für Schritt', youtubeUrl: 'https://www.youtube.com/watch?v=2PEt5RlIBko', beschreibung: 'Eine komplette erste Partie als Tutorial gespielt.' },
          ],
          communityLink: 'https://www.reddit.com/r/magicTCG/',
        },
        {
          _key: 'q4',
          titel: 'Lern die häufigsten Effekte kennen',
          beschreibung: 'Magic hat hunderte verschiedene Karteneffekte – aber die meisten Spiele drehen sich um 10–15 häufige Mechaniken. Wenn du diese kennst, kannst du fast jede Karte einschätzen.',
          tipps: [
            'Eile: Kann sofort angreifen (kein "Summoning Sickness").',
            'Fliegend: Kann nur von anderen fliegenden Kreaturen geblockt werden.',
            'Erstschlag: Kämpft zuerst – tötet Angreifer bevor sie zurückschlagen.',
            'Todesberührung: Jeder Schadenspunkt tötet – egal wie viel Leben die Kreatur hat.',
            'Reichweite: Kann fliegende Kreaturen blocken.',
            'Hexensicher: Kann nicht mit Zaubern oder Fähigkeiten gezielt werden.',
            'Vigilanz: Angreifen erschöpft diese Kreatur nicht (bleibt aufrecht).',
          ],
          communityLink: 'https://www.reddit.com/r/magicTCG/',
        },
        {
          _key: 'q5',
          titel: 'Bau dein erstes eigenes Deck',
          beschreibung: 'Jetzt wird es persönlich: Du baust dein erstes eigenes Deck. Das ist der Moment wo Magic von einem Spiel zu einem Hobby wird. Du brauchst mindestens 60 Karten, davon ca. 24 Länder.',
          tipps: [
            'Bleib bei ein bis zwei Farben – mehr macht es komplizierter.',
            '4 Kopien der besten Karten geben Konsistenz.',
            'Mana-Kurve: Viele günstige Karten (1–2 Mana) + einige teure = gesunde Balance.',
            'Moxfield.com ist die beste kostenlose Plattform zum Deckbau.',
            'Beginne mit dem Starter-Deck als Basis und tausche Karten aus die dir nicht gefallen.',
          ],
          videos: [
            { _key: 'v1', titel: 'Wie baut man ein Magic Deck? (Einsteiger)', youtubeUrl: 'https://www.youtube.com/watch?v=XxnGIiHEAaE', beschreibung: 'Schritt-für-Schritt Anleitung für deinen ersten eigenen Deckbau.' },
          ],
          communityLink: 'https://www.reddit.com/r/magicTCG/',
        },
      ],
      veroeffentlicht: true,
    },
    unset: ['bewertung.sozialerModus', 'nextQuest'],
  },
}

// ─── DUNGEONS & DRAGONS ───────────────────────────────────────────────────────
const dndPatch = {
  patch: {
    id: 'hk5UyxH53cXmNDh0VdtfH5',
    set: {
      title: 'Dungeons & Dragons',
      einstieg: 'D&D ist etwas für dich, wenn du Serien wie Game of Thrones liebst, gerne in andere Welten abtauchst – und dir manchmal vorstellst, selbst Teil der Geschichte zu sein.',
      'bewertung.spielerzahl': '3–6',
      'bewertung.einstiegsflow': 'Kurze Einarbeitung',
      'bewertung.zeittyp': 'Regelmäßig (1–3h)',
      'bewertung.kreativerAusdruck': 'Sehr hoch',
      'bewertung.komplexitaetsgrad': 'Mittel',
      'bewertung.finanzielleHuerdeEuro': 30,
      inhalt: [
        {
          _type: 'block', _key: 'dnd-b1', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's1', marks: [], text: 'Dungeons & Dragons ist ein kooperatives Rollenspiel, bei dem eine Gruppe von 3–5 Spielern gemeinsam Abenteuer erlebt – angeführt von einem Dungeon Master, der die Welt beschreibt und die Geschichte leitet. Es gibt keine Gewinner und Verlierer: Ihr spielt gemeinsam gegen die Welt.' }]
        },
        {
          _type: 'block', _key: 'dnd-b2', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's2', marks: [], text: 'Was D&D so besonders macht: Du spielst nicht eine Figur, du bist eine Figur. Du entscheidest, was sie sagt, denkt und tut – und die Konsequenzen sind echt (innerhalb der Geschichte). Das erzeugt eine Art Immersion, die kein Film und kein Videospiel replizieren kann.' }]
        },
        {
          _type: 'block', _key: 'dnd-b3', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's3', marks: [], text: 'Der häufigste Irrtum: Du musst kein Regelexperte sein. Das Starter Set wurde genau für Menschen wie dich gebaut – kein Vorwissen nötig, einfach einsteigen.' }]
        },
      ],
      einstiegsprodukte: [
        { _key: 'es1', name: 'Schau Critical Role an', beschreibung: 'Eine Folge Critical Role zeigt dir besser als jede Erklärung wie sich D&D anfühlt. Staffel 3, Folge 1 ist ein guter Einstieg.' },
        { _key: 'es2', name: 'Entscheide wer Dungeon Master wird', beschreibung: 'Einer von euch leitet das Spiel. Das muss nicht perfekt sein – das Starter Set enthält einen fertigen Abenteuer-Guide der das einfach macht.' },
        { _key: 'es3', name: 'Schau dir die Charakterbögen an', beschreibung: 'Das Starter Set enthält vorgefertigte Charaktere. Such dir einen aus, der sich interessant anfühlt – Klasse, Hintergrund, Fähigkeiten.' },
      ],
      empfohleneProdukte: [
        { _key: 'ep1', name: 'D&D Starter Set: Dragons of Stormwreck Isle', beschreibung: 'Das offizielle Einstiegspaket. Enthält Regeln, ein fertiges Abenteuer, vorgefertigte Charaktere und Würfel. Für 2–6 Spieler.', amazonLink: 'https://www.amazon.de/dp/B0BD8YMW25?tag=sideq-21', preis: 18 },
        { _key: 'ep2', name: 'Chessex Würfel-Set 7-teilig', beschreibung: 'Persönliche Würfel gehören zur D&D-Kultur. Dieses 7-teilige Set von Chessex enthält alle Würfel die du brauchst.', amazonLink: 'https://www.amazon.de/dp/B00OU6NWFK?tag=sideq-21', preis: 10 },
      ],
      medien: [
        { _key: 'm1', titel: 'D&D in 5 Minuten erklärt', youtubeUrl: 'https://www.youtube.com/watch?v=2PEt5RlIBko', beschreibung: 'Was ist D&D, wie funktioniert es, und warum macht es Spaß?' },
        { _key: 'm2', titel: 'Critical Role – Kampagne 3 Folge 1', youtubeUrl: 'https://www.youtube.com/watch?v=52-eAqMXH9E', beschreibung: 'Professionelle Schauspieler spielen D&D – unterhaltsam auch ohne Vorkenntnisse.' },
      ],
      quests: [
        {
          _key: 'q1',
          titel: 'Hol dir das Starter Set',
          beschreibung: 'Das D&D Starter Set ist dein Einstieg – und mit ca. 18€ der günstigste Weg ins Hobby. Es enthält alles: Regeln, ein fertiges Abenteuer, vorgefertigte Charaktere und Würfel. Du brauchst nichts anderes um loszulegen.',
          tipps: [
            'Das Starter Set "Dragons of Stormwreck Isle" ist die aktuelle Edition – ideal für Gruppen von 2–6 Spielern.',
            'Alternativ geht es auch digital: D&D Beyond (dndbeyond.com) hat eine kostenlose Basic-Version.',
            'Du brauchst mindestens 3 Personen: 1 Dungeon Master + 2 Spieler. Ideal sind 4–5 Personen.',
          ],
          produkte: [
            { _key: 'p1', name: 'D&D Starter Set: Dragons of Stormwreck Isle', beschreibung: 'Alles was du brauchst – Regeln, Abenteuer, Charaktere, Würfel.', amazonLink: 'https://www.amazon.de/dp/B0BD8YMW25?tag=sideq-21', preis: 18 },
          ],
          videos: [
            { _key: 'v1', titel: 'Was ist Dungeons & Dragons? (5 Min Erklärung)', youtubeUrl: 'https://www.youtube.com/watch?v=2PEt5RlIBko', beschreibung: 'Perfekter Einstieg bevor du das Starter Set öffnest.' },
          ],
          communityLink: 'https://www.reddit.com/r/DnD/',
        },
        {
          _key: 'q2',
          titel: 'Entscheide wer Dungeon Master wird',
          beschreibung: 'Der Dungeon Master (DM) beschreibt die Welt, spielt alle Nicht-Spieler-Charaktere und leitet die Geschichte. Das klingt nach viel – ist es aber nicht, wenn man das Starter-Abenteuer verwendet: Es erklärt dir alles Schritt für Schritt.',
          tipps: [
            'Der DM muss kein Experte sein. Das Starter Set hat einen fertigen Leitfaden der dir alles erklärt.',
            'Wer am meisten vorliest oder Geschichten mag ist oft der natürliche DM.',
            'Als DM hast du die kreativste Rolle – du erschaffst die Welt.',
            'Als Spieler hast du die freieste Rolle – du entscheidest was deine Figur tut.',
            'Der DM liest das Abenteuer vorher durch (ca. 30 Min). Die Spieler nicht.',
          ],
          videos: [
            { _key: 'v1', titel: 'Wie wird man Dungeon Master? (Für Anfänger)', youtubeUrl: 'https://www.youtube.com/watch?v=zTD2RZz6mlo', beschreibung: 'Alles was du als neuer DM wissen musst – in 10 Minuten.' },
          ],
          communityLink: 'https://www.reddit.com/r/DMAcademy/',
        },
        {
          _key: 'q3',
          titel: 'Wähle deinen ersten Charakter',
          beschreibung: 'Das Starter Set enthält vorgefertigte Charaktere – du musst keinen selbst erstellen. Such dir einen aus der sich interessant anfühlt. Die Klasse bestimmt deinen Spielstil.',
          tipps: [
            'Krieger (Fighter): Robust, einfach zu spielen, kämpft gut. Perfekt für Einsteiger.',
            'Magier (Wizard): Mächtige Zauber, aber zerbrechlich. Gut für taktische Denker.',
            'Schurke (Rogue): Beweglich, hinterhältig, überraschend. Gut für Kreative.',
            'Kleriker (Cleric): Heiler der Gruppe, aber auch kampfstark. Gut wenn du anderen helfen willst.',
            'Gib deinem Charakter einen Namen und überlege dir 2–3 Persönlichkeitseigenschaften.',
          ],
          communityLink: 'https://www.reddit.com/r/DnD/',
        },
        {
          _key: 'q4',
          titel: 'Spielt eure erste Session',
          beschreibung: 'Plant zwei Stunden ein. Der DM liest die erste Szene vor, ihr reagiert. Es gibt kein Richtig oder Falsch – Würfel entscheiden, Kreativität gewinnt. Nach der Session: kurze Runde – was hat Spaß gemacht?',
          tipps: [
            'Sagt alles laut was eure Figur denkt oder tut.',
            'Würfel entscheiden – auch wenn das Ergebnis schlecht ist. Das sind die besten Geschichten.',
            'Der DM kann Regeln improvisieren. Perfektheit ist kein Ziel.',
            'Snacks und gute Stimmung sind wichtiger als perfekte Regelkenntnis.',
            'Macht eine kurze Pause nach 60–90 Minuten.',
          ],
          videos: [
            { _key: 'v1', titel: 'Critical Role – Kampagne 3, Folge 1', youtubeUrl: 'https://www.youtube.com/watch?v=52-eAqMXH9E', beschreibung: 'Profis beim Spielen zuschauen – perfekte Inspiration für deine erste Session.' },
          ],
          communityLink: 'https://www.reddit.com/r/DnD/',
        },
        {
          _key: 'q5',
          titel: 'Beendet euer erstes Abenteuer',
          beschreibung: 'Das Starter-Abenteuer dauert 3–5 Sessions. Zieht es durch – auch wenn nicht jede Session perfekt ist. Das Finale eines gemeinsam erlebten Abenteuers ist ein Gefühl das süchtig macht.',
          tipps: [
            'Regelmäßige Termine sind wichtiger als lange Sessions. 2 Stunden alle 2 Wochen schlägt 6-Stunden-Marathons.',
            'Nach dem ersten Abenteuer könnt ihr eigene Charaktere erstellen.',
            'Ab Level 3 bekommt jede Klasse ihre "Signature"-Fähigkeiten – da wird es richtig interessant.',
            'Wenn euch das Starter-Abenteuer Spaß macht: "Lost Mine of Phandelver" ist der nächste Schritt.',
          ],
          produkte: [
            { _key: 'p1', name: 'Chessex Würfel-Set – persönliche Würfel für alle', beschreibung: 'Nach dem ersten Abenteuer wollen alle eigene Würfel. Jedes Mitglied sucht sich ein Set aus.', amazonLink: 'https://www.amazon.de/dp/B00OU6NWFK?tag=sideq-21', preis: 10 },
          ],
          communityLink: 'https://www.reddit.com/r/DnD/',
        },
      ],
      veroeffentlicht: true,
    },
    unset: ['bewertung.sozialerModus', 'nextQuest'],
  },
}

// ─── ANIME ────────────────────────────────────────────────────────────────────
const animePatch = {
  patch: {
    id: 'FKHNFj2yDpiqbMG2ef7fPF',
    set: {
      title: 'Anime',
      einstieg: 'Anime ist etwas für dich, wenn du Serien wie Breaking Bad oder Game of Thrones liebst – und offen bist für Geschichten, die noch tiefer gehen, noch mehr riskieren und Dinge zeigen, die westliche Produktionen sich nicht trauen.',
      'bewertung.spielerzahl': '1',
      'bewertung.einstiegsflow': 'Sofort loslegen',
      'bewertung.zeittyp': 'Spontan (< 1h)',
      'bewertung.kreativerAusdruck': 'Keiner',
      'bewertung.komplexitaetsgrad': 'Einsteiger',
      'bewertung.finanzielleHuerdeEuro': 0,
      inhalt: [
        {
          _type: 'block', _key: 'anime-b1', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's1', marks: [], text: 'Anime ist japanische Animation – aber das ist ungefähr so präzise wie zu sagen, Serien sind "bewegte Bilder". Anime ist ein Medium, kein Genre. Es gibt Anime über Kochen, über Politik, über Trauer, über Krieg – und ja, auch über Ninjas und Drachen.' }]
        },
        {
          _type: 'block', _key: 'anime-b2', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's2', marks: [], text: 'Was Anime von westlichen Serien unterscheidet: Anime hat keine Budget-Limitierungen beim Storytelling. Charaktere sterben. Moralische Fragen bleiben offen. Enden sind nicht immer happy. Das macht viele Anime narrativ mutiger als das meiste, was Netflix produziert.' }]
        },
        {
          _type: 'block', _key: 'anime-b3', style: 'normal', markDefs: [],
          children: [{ _type: 'span', _key: 's3', marks: [], text: 'Der Einstieg ist denkbar einfach: Crunchyroll oder Netflix, eine Serie auswählen, Folge 1 starten. Die einzige Hürde sind Vorurteile – und die lösen sich meist nach der ersten richtigen Serie von selbst auf.' }]
        },
      ],
      einstiegsprodukte: [
        { _key: 'es1', name: 'Erstelle einen Crunchyroll-Account', beschreibung: 'Crunchyroll ist kostenlos nutzbar. Kein Abo nötig um anzufangen.' },
        { _key: 'es2', name: 'Entscheide dich für eine Einstiegsserie', beschreibung: 'Die Quests helfen dir die richtige Serie für deinen Geschmack zu finden.' },
        { _key: 'es3', name: 'Schau die ersten drei Folgen', beschreibung: 'Anime brauchen oft 2–3 Folgen um ihren Stil zu zeigen. Gib jeder Serie mindestens drei Folgen.' },
      ],
      empfohleneProdukte: [
        { _key: 'ep1', name: 'Crunchyroll Geschenkkarte (3 Monate Premium)', beschreibung: 'Werbefrei, neue Folgen sofort nach Japan-Ausstrahlung. Ideal sobald du weißt dass Anime etwas für dich ist.', amazonLink: 'https://www.amazon.de/dp/B00EEJZPAE?tag=sideq-21', preis: 20 },
      ],
      medien: [
        { _key: 'm1', titel: 'Warum Anime anders ist – ein Essay', youtubeUrl: 'https://www.youtube.com/watch?v=7XQLoz_EZYU', beschreibung: 'Was Anime als Medium von westlichen Serien unterscheidet.' },
      ],
      quests: [
        {
          _key: 'q1',
          titel: 'Finde deinen Einstiegspunkt',
          beschreibung: 'Anime ist riesig – der erste Schritt ist die richtige Serie für deinen Geschmack zu finden. Schau dir die Genre-Liste an und entscheide dich für eine erste Serie. Kein Vorwissen nötig.',
          tipps: [
            'Wenn du epische Abenteuer magst (Game of Thrones-Stil): → Attack on Titan',
            'Wenn du Psycho-Thriller magst (Breaking Bad-Stil): → Death Note',
            'Wenn du Superhelden magst aber mit Humor: → One Punch Man',
            'Wenn du das beste Storytelling willst: → Fullmetal Alchemist Brotherhood',
            'Wenn du mit einem Film starten willst: → Your Name oder Spirited Away',
          ],
          videos: [
            { _key: 'v1', titel: 'Anime für Einsteiger – welche Serie passt zu dir?', youtubeUrl: 'https://www.youtube.com/watch?v=q0BO3HhZgM4', beschreibung: 'Kuratierte Empfehlungen nach Serien-Geschmack.' },
          ],
          communityLink: 'https://www.reddit.com/r/anime/',
        },
        {
          _key: 'q2',
          titel: 'Erstelle einen kostenlosen Account',
          beschreibung: 'Crunchyroll ist die größte Anime-Plattform weltweit – und kostenlos nutzbar. Alternativ hat Netflix eine große Auswahl. Beide reichen für den Einstieg.',
          tipps: [
            'Crunchyroll (crunchyroll.com): Größtes Anime-Angebot, neue Folgen direkt aus Japan.',
            'Netflix: Gute Auswahl, besonders Attack on Titan, Death Note, und viele Klassiker.',
            'Das kostenlose Crunchyroll-Tier reicht für den Start – kein Abo nötig.',
            'Untertitel oder Synchronisation? Die Originalsprache (Japanisch mit Untertiteln) gilt als die bessere Erfahrung – versuch es zumindest einmal.',
          ],
          communityLink: 'https://www.reddit.com/r/anime/',
        },
        {
          _key: 'q3',
          titel: 'Schau die ersten 3 Folgen deiner Wahl',
          beschreibung: 'Anime-Serien brauchen oft 2–3 Folgen um ihren Stil zu zeigen. Gib deiner ersten Wahl diese Chance – und dann entscheide ob du weiterschaust.',
          tipps: [
            'Folge 1 ist oft die Einstiegsfolge – nicht immer die beste.',
            'Folge 2–3 zeigen das echte Tempo und den Stil der Serie.',
            'Wenn du nach 3 Folgen kein Interesse hast: Probier eine andere Serie.',
            'Lass dich nicht von der Animation ablenken – Stil variiert stark zwischen Serien.',
          ],
          communityLink: 'https://www.reddit.com/r/anime/',
        },
        {
          _key: 'q4',
          titel: 'Beende deine erste Serie',
          beschreibung: 'Zieh eine Serie durch bis zum Ende. Das Gefühl nach einem starken Anime-Finale – besonders wenn du die Charaktere lieben gelernt hast – ist einer der Hauptgründe warum Menschen dabei bleiben.',
          tipps: [
            'Death Note: 37 Folgen – ca. 13 Stunden. Einer der besten Einstiege.',
            'Attack on Titan Staffel 1: 25 Folgen – ca. 9 Stunden. Episch von Anfang an.',
            'One Punch Man Staffel 1: 12 Folgen – ca. 4 Stunden. Kürzester Einstieg.',
            'Kein Binge-Zwang: 1–2 Folgen pro Tag ist ein gesundes Tempo.',
          ],
          communityLink: 'https://www.reddit.com/r/anime/',
        },
        {
          _key: 'q5',
          titel: 'Erkunde ein zweites Genre',
          beschreibung: 'Nach deiner ersten Serie weißt du mehr über deinen Geschmack. Jetzt ist der Moment um ein anderes Genre auszuprobieren – und zu merken wie vielfältig Anime wirklich ist.',
          tipps: [
            'Action/Shonen: Demon Slayer, Jujutsu Kaisen, Naruto Shippuden',
            'Sci-Fi/Psychologisch: Steins;Gate, Neon Genesis Evangelion, Cowboy Bebop',
            'Horror/Mystery: Made in Abyss, Parasyte, Another',
            'Emotionale Filme: A Silent Voice, Grave of the Fireflies, Your Lie in April',
            'MyAnimeList.net ist die beste Datenbank für Empfehlungen – kostenlos.',
          ],
          videos: [
            { _key: 'v1', titel: 'Die besten Anime-Serien pro Genre', youtubeUrl: 'https://www.youtube.com/watch?v=7XQLoz_EZYU', beschreibung: 'Übersicht der besten Serien nach Genre sortiert.' },
          ],
          communityLink: 'https://www.reddit.com/r/anime/',
        },
      ],
      veroeffentlicht: true,
    },
    unset: ['bewertung.sozialerModus', 'nextQuest'],
  },
}

// ─── Run ──────────────────────────────────────────────────────────────────────
console.log('Fixing Magic: The Gathering...')
await mutate([magicPatch])
console.log('✓ Magic done')

console.log('Fixing Dungeons & Dragons...')
await mutate([dndPatch])
console.log('✓ D&D done')

console.log('Fixing Anime...')
await mutate([animePatch])
console.log('✓ Anime done')

console.log('\n✅ Alle Karten aktualisiert!')
