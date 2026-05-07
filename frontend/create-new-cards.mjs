// Erstellt 3 neue Side Quest Cards: Brettspiele, Miniatur-Bemalen, Solo-RPGs
// Ausführen mit: node --env-file=.env.local create-new-cards.mjs
const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) {
  console.error('Fehlende Env-Variablen. Starte mit: node --env-file=.env.local <script>.mjs')
  process.exit(1)
}

let keyCounter = 1
function k() { return 'key' + (keyCounter++).toString().padStart(4, '0') }

function block(text, style = 'normal') {
  return {
    _type: 'block', _key: k(), style,
    children: [{ _type: 'span', _key: k(), text, marks: [] }],
    markDefs: []
  }
}

async function mutate(mutations) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2023-01-01/data/mutate/${DATASET}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ mutations })
  })
  const data = await res.json()
  if (data.error) throw new Error(JSON.stringify(data.error))
  return data
}

// ─────────────────────────────────────────────────────────────────────────────
// CARD 1: Moderne Brettspiele
// ─────────────────────────────────────────────────────────────────────────────
const brettspiele = {
  _type: 'sidequestCard',
  title: 'Moderne Brettspiele',
  slug: { _type: 'slug', current: 'moderne-brettspiele' },
  einstieg: 'Moderne Brettspiele sind etwas für dich, wenn du Schach magst aber mehr Varianz willst – oder wenn du dachtest, Brettspiele wären nur Monopoly.',
  bewertung: {
    spielerzahl: '2–5',
    einstiegsflow: 'Kurze Einarbeitung',
    zeittyp: 'Regelmäßig (1–3h)',
    kreativerAusdruck: 'Gering',
    komplexitaetsgrad: 'Mittel',
    finanzielleHuerdeEuro: 45
  },
  tags: {
    themenwelt: ['Abstrakt', 'Modern'],
    mechanik: ['Strategie', 'Rätseln'],
    motivation: ['Herausforderung', 'Soziale Verbindung', 'Wettbewerb'],
    sozialerModusTag: ['Gruppe', 'Lokal'],
    zeittyp: ['Regelmäßig'],
    einstiegshuerde: 'mittel',
    lernstil: ['hands-on', 'sozial']
  },
  matchTags: [
    'Strategie', 'Logik', 'Optimierung', 'Herausforderung', 'Wettbewerb',
    'Sozial', 'Gruppe', 'Kommunikation', 'Verbindung', 'Gemeinschaft',
    'Regelmäßig', 'Routine', 'Planung', 'Interaktiv', 'Regeln',
    'Wachstum', 'Fokus', 'Tiefgang', 'Wissen', 'hands-on',
    'Neugier', 'Entdeckung', 'Lernen-durch-Austausch'
  ],
  inhalt: [
    block('Vergiss Monopoly. Das ist nicht das, wovon hier die Rede ist.'),
    block('Moderne Brettspiele – auch Eurogames genannt – funktionieren nach einem anderen Prinzip: Kein Spieler wird eliminiert. Glück spielt eine untergeordnete Rolle. Was zählt, sind deine Entscheidungen.'),
    block('Ob du Ressourcen verwaltest, Netzwerke aufbaust oder gegen andere optimierst – jedes Spiel ist ein System, das du durchdringen kannst. Ein Spiel wie Wingspan lässt sich in 20 Minuten erklären. Und trotzdem wirst du nach 50 Partien noch neue Strategien entdecken.'),
    block('Das Überraschende: Das Hobby zieht Menschen an, die sich nie als Brettspiel-Typ gesehen hätten. Wer gerne Podcasts hört, Strategie-Games spielt oder einfach gerne gewinnt – landet hier früher oder später.')
  ],
  einstiegsprodukte: [
    { _key: k(), name: 'Wingspan spielen', beschreibung: 'Das perfekte Einstiegsspiel: zugänglich, optisch beeindruckend, strategisch tief genug für hunderte Partien.' },
    { _key: k(), name: 'BoardGameGeek (BGG) entdecken', beschreibung: 'Die Datenbank aller Brettspiele. Erstelle ein kostenloses Profil, dokumentiere deine Spiele und finde heraus was als nächstes passt.' },
    { _key: k(), name: 'Ersten Spieleabend organisieren', beschreibung: 'Lad 2–4 Personen ein, erkläre Wingspan – und lass das Spiel den Rest tun. Brettspiele entfalten sich mit anderen.' }
  ],
  empfohleneProdukte: [
    { _key: k(), name: 'Wingspan', beschreibung: 'Der perfekte Einstieg. Naturthema, klare Regeln, überraschende Tiefe. Spielt sich auch solo.', preis: 55, amazonLink: 'https://www.amazon.de/dp/B07T87CCGF?tag=sideq-21' },
    { _key: k(), name: 'Terraforming Mars', beschreibung: 'Der nächste Schritt: Ressourcenmanagement, Enginebuilding, Weltraumsetting. Höhere Komplexität – höhere Befriedigung.', preis: 48, amazonLink: 'https://www.amazon.de/dp/B01GSYA4K2?tag=sideq-21' },
    { _key: k(), name: 'Scythe', beschreibung: 'Für alle die tiefer wollen. Asymmetrisch, strategisch, optisch ein Meisterwerk. Kein Spiel spielt sich zweimal gleich.', preis: 65, amazonLink: 'https://www.amazon.de/dp/B01LZ5LDYP?tag=sideq-21' }
  ],
  medien: [],
  quests: [
    {
      _key: k(),
      titel: 'Quest 1 – Deine erste Partie Wingspan',
      beschreibung: 'Wingspan ist das beste Einstiegsspiel das du dir vorstellen kannst: Das Thema – Vogelkunde – klingt unspektakulär. Und zieht dich trotzdem rein. Die Regeln lassen sich in 20 Minuten erklären. Deine erste Partie wirst du verlieren und sofort nochmal spielen wollen.',
      tipps: [
        'Lies die Kurzanleitung, nicht das vollständige Regelwerk – das Spiel erklärt sich beim Spielen.',
        'Spiel deine erste Partie ohne Strategiedruck. Lerne das System kennen.',
        'Wingspan hat einen Solomodus mit künstlichem Gegner – perfekt um Regeln zu üben.'
      ],
      produkte: [
        { _key: k(), name: 'Wingspan', beschreibung: 'Basisspiel, reicht vollständig für den Einstieg.', preis: 55, amazonLink: 'https://www.amazon.de/dp/B07T87CCGF?tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 2 – Ressourcen, Ketten, Systeme: Terraforming Mars',
      beschreibung: 'Terraforming Mars ist der Moment, wo du verstehst was Brettspiele wirklich sein können. Du terraformierst den Mars, indem du Unternehmen führst, Ressourcen verwaltest und über Generationen hinweg einen Planeten bewohnbar machst. Komplexer als Wingspan. Deutlich befriedigender, wenn eine Kette aufgeht.',
      tipps: [
        'Beginne ohne Erweiterungen – das Basisspiel hat genug Tiefe für viele Partien.',
        'Die App-Version (iOS/Android) ist perfekt zum Üben gegen KI.',
        'Jedes Unternehmen spielt sich anders – probiere verschiedene Startpositionen aus.'
      ],
      produkte: [
        { _key: k(), name: 'Terraforming Mars', beschreibung: 'Basisspiel ohne Erweiterungen – hier liegt die Tiefe.', preis: 48, amazonLink: 'https://www.amazon.de/dp/B01GSYA4K2?tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 3 – Deinen ersten Spieleabend hosten',
      beschreibung: 'Brettspiele sind besser mit anderen. Nicht wegen dem Wettbewerb – sondern wegen dem was danach passiert: Das Nachbesprechen, das "Beim nächsten Mal mache ich...", die gemeinsamen Entscheidungen. Organisiere einen Abend, wähle ein Spiel das du kennst, erkläre es – und beobachte was passiert.',
      tipps: [
        'Wähle ein Spiel das du bereits gespielt hast – kein Spiel das du selbst noch nicht kennst.',
        'Stelle sicher dass du die Regeln erklären kannst bevor die Runde beginnt.',
        'Catan oder Codenames sind gute Brückenspiele für Nicht-Brettspiel-Freunde.'
      ]
    },
    {
      _key: k(),
      titel: 'Quest 4 – Nächste Stufe: Scythe oder Spirit Island',
      beschreibung: 'Du hast Wingspan und Terraforming Mars gespielt. Jetzt bist du bereit für die nächste Stufe. Scythe ist asymmetrisch – jede Fraktion spielt sich anders – und optisch eines der beeindruckendsten Spiele überhaupt. Spirit Island ist kooperativ: ihr gewinnt oder verliert gemeinsam gegen das Spiel selbst.',
      tipps: [
        'Scythe für Wettbewerbsorientierte. Spirit Island für Teams die gemeinsam denken wollen.',
        'Schau dir eine Spielerklärung auf YouTube an bevor du das Regelwerk öffnest.',
        'Beide Spiele haben eine steile Lernkurve – die sich lohnt.'
      ],
      produkte: [
        { _key: k(), name: 'Scythe', beschreibung: 'Asymmetrisch, strategisch, optisch ein Meisterwerk.', preis: 65, amazonLink: 'https://www.amazon.de/dp/B01LZ5LDYP?tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 5 – BoardGameGeek & lokale Community',
      beschreibung: 'BoardGameGeek (BGG) ist die Wikipedia der Brettspiele und gleichzeitig eine aktive Community. Hier dokumentierst du deine Sammlung, entdeckst neue Spiele und findest lokale Spielegruppen. Viele Städte haben regelmäßige Spieleabende in Cafés oder Vereinen. Das ist der Punkt wo aus einem Hobby eine echte Welt wird.',
      tipps: [
        'Erstelle ein kostenloses BGG-Profil und trage deine bisherigen Spiele ein.',
        'Nutze die BGG-App für Regelsuche mitten im Spiel.',
        'Suche nach "Spieletreff" + deiner Stadt – du wirst überrascht sein wie viel los ist.'
      ],
      communityLink: 'https://boardgamegeek.com'
    }
  ],
  veroeffentlicht: true
}

// ─────────────────────────────────────────────────────────────────────────────
// CARD 2: Miniatur-Bemalen
// ─────────────────────────────────────────────────────────────────────────────
const miniaturBemalen = {
  _type: 'sidequestCard',
  title: 'Miniatur-Bemalen',
  slug: { _type: 'slug', current: 'miniatur-bemalen' },
  einstieg: 'Miniatur-Bemalen ist etwas für dich, wenn du als Kind LEGO geliebt hast, gerne mit den Händen arbeitest – oder einfach immer die aufwendigsten Halloween-Kostüme hattest.',
  bewertung: {
    spielerzahl: 'Solo',
    einstiegsflow: 'Kurze Einarbeitung',
    zeittyp: 'Intensiv (3h+)',
    kreativerAusdruck: 'Sehr hoch',
    komplexitaetsgrad: 'Mittel',
    finanzielleHuerdeEuro: 35
  },
  tags: {
    themenwelt: ['Fantasy', 'Geschichte'],
    mechanik: ['Erschaffen', 'Bauen'],
    motivation: ['Kreativität', 'Entspannung', 'Herausforderung'],
    sozialerModusTag: ['Solo', 'Online'],
    zeittyp: ['Intensiv', 'Regelmäßig'],
    einstiegshuerde: 'mittel',
    lernstil: ['visuell', 'hands-on']
  },
  matchTags: [
    'Erschaffen', 'Ausdruck', 'Hände', 'Solo', 'Prozess',
    'Kreativität', 'Individualität', 'Entspannung', 'low-pressure', 'Rückzug',
    'Genuss', 'visuell', 'Nachmachen', 'Tiefgang', 'Wissen',
    'Perfektion', 'Intensiv', 'Fokus', 'Wachstum', 'Weltenbau',
    'hands-on', 'Beobachtung', 'Kreativ'
  ],
  inhalt: [
    block('Eine Miniatur ist eine kleine Figur – oft 28 Millimeter groß, aus Plastik oder Metall. Du bemaist sie mit Acrylfarben, Pinsel für Pinsel, Schicht für Schicht.'),
    block('Das klingt nach einem Kinderhobby. Es ist das Gegenteil. Miniatur-Bemalen ist Meditation mit sichtbarem Ergebnis. Du sitzt, du konzentrierst dich auf einen einzigen Punkt – und nach einer Stunde hältst du etwas in den Händen, das vorher nicht existiert hat.'),
    block('Der Einstieg ist zugänglicher als du denkst. Mit Contrast Paints (Citadel) erreichst du in einer Stunde Ergebnisse, für die Profis früher Monate an Übung brauchten. Du brauchst kein Talent – nur Geduld und einen Pinsel.'),
    block('Und wenn du tiefer gehst: Es gibt keine Deckelung. Preisgekrönte Miniaturisten arbeiten mit Farbtönen, die das bloße Auge kaum unterscheiden kann. Dieses Hobby wächst mit dir – immer.')
  ],
  einstiegsprodukte: [
    { _key: k(), name: 'Starter-Set besorgen', beschreibung: 'Das Citadel Essentials Set enthält alles was du für die ersten Schritte brauchst: Pinsel, Basisfarben, Werkzeug. Kein separater Einkauf nötig.' },
    { _key: k(), name: 'Erste Miniatur grundieren', beschreibung: 'Grundierung sorgt dafür dass Farbe haftet und nicht absplittert. Spray oder Pinsel, schwarz oder weiß – das ist dein erster echter Schritt.' },
    { _key: k(), name: 'Mit Contrast Paints starten', beschreibung: 'Eine Schicht, fertig – und das Ergebnis sieht professionell aus. Contrast Paints sind speziell entwickelt damit Einsteiger sofort gute Resultate sehen.' }
  ],
  empfohleneProdukte: [
    { _key: k(), name: 'Citadel Colour Starter Set', beschreibung: 'Pinsel, Basisfarben, Werkzeug – alles für den Einstieg in einem Paket.', preis: 35, amazonLink: 'https://www.amazon.de/s?k=citadel+colour+starter+set&tag=sideq-21' },
    { _key: k(), name: 'Contrast Paints (Starterset)', beschreibung: 'Die Einstiegsfarben schlechthin: eine Schicht auftragen, professionelles Ergebnis erhalten.', preis: 28, amazonLink: 'https://www.amazon.de/s?k=citadel+contrast+paint+set&tag=sideq-21' },
    { _key: k(), name: 'Army Painter Pinsel-Set', beschreibung: 'Solide Qualität für den Einstieg ohne das Budget eines Profi-Pinsels zu benötigen.', preis: 18, amazonLink: 'https://www.amazon.de/s?k=army+painter+brush+set&tag=sideq-21' }
  ],
  medien: [],
  quests: [
    {
      _key: k(),
      titel: 'Quest 1 – Deine erste Miniatur grundieren',
      beschreibung: 'Grundierung ist das Fundament. Sie sorgt dafür dass deine Farbe haftet und nicht absplittert. Klingt technisch – ist es nicht. Du hältst eine Spraydose, hältst die Miniatur rein und drückst ab. 30 Sekunden. Fertig. Ab hier kannst du anfangen zu bemalen.',
      tipps: [
        'Spray draußen oder in gut belüfteten Räumen – der Geruch ist stark.',
        'Halte die Dose 25–30 cm von der Miniatur entfernt, mehrere kurze Stöße statt einen langen.',
        'Schwarz macht Schatten intensiver. Weiß lässt helle Farben strahlender wirken. Für den Einstieg: schwarz.'
      ],
      produkte: [
        { _key: k(), name: 'Citadel Chaos Black Spray', beschreibung: 'Die Standardgrundierung für dunkle Farbgebungen.', preis: 15, amazonLink: 'https://www.amazon.de/s?k=citadel+chaos+black+spray&tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 2 – Drybrushing: Deine erste richtige Technik',
      beschreibung: 'Drybrushing ist die wirksamste Technik für Einsteiger. Du tauchst einen Pinsel in eine helle Farbe, streichst fast alles wieder ab – und bürstest dann leicht über die Miniatur. Die Farbe setzt sich nur auf den Erhebungen ab und simuliert Lichtreflexion. Klingt simpel. Sieht professionell aus.',
      tipps: [
        'Teste auf einem Stück Papier wie trocken dein Pinsel ist – er sollte kaum noch Farbe abgeben.',
        'Wähle eine Farbe die 2–3 Töne heller ist als deine Basisfarbe.',
        'Drybrushing funktioniert am besten auf Texturen: Fell, Steine, Rüstungen, Holz.'
      ]
    },
    {
      _key: k(),
      titel: 'Quest 3 – Deine erste fertige Miniatur mit Contrast Paints',
      beschreibung: 'Contrast Paints sind eine Revolution im Hobbybereich. Du trägst sie auf die grundierte Miniatur auf – sie fließen automatisch in die Vertiefungen und lassen die Erhebungen heller erscheinen. Das ist normalerweise das, wofür Profis stundenlang üben. Das Ergebnis deiner ersten Miniatur wird besser sein als du erwartest.',
      tipps: [
        'Fange mit einer einfachen Figur an – kein Gesicht, keine feinen Details.',
        'Contrast Paints können zu dick aufgetragen werden: weniger ist mehr, lass sie fließen.',
        'Schicht über Schicht: Lass jede Schicht vollständig trocknen bevor du weitermachst.'
      ],
      produkte: [
        { _key: k(), name: 'Contrast Paints (3er Set)', beschreibung: 'Drei Farben reichen für eine komplette erste Miniatur.', preis: 20, amazonLink: 'https://www.amazon.de/s?k=citadel+contrast+paint&tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 4 – Basing: Das Fundament deiner Miniatur',
      beschreibung: 'Ein Sockel (Base) verwandelt eine bemalte Figur in eine fertige Miniatur. Sand, Steine, Gras, Wasser – der Sockel gibt der Figur einen Kontext und eine Welt. Es ist das letzte Prozent, das den Unterschied zwischen "gut bemalt" und "fertig" macht. Und es macht süchtig.',
      tipps: [
        'Weißleim + Sand ist das einfachste Basing-Material – und funktioniert perfekt.',
        'Farbe den Sockelrand immer dunkelbraun oder schwarz – das sieht professionell aus.',
        'Static Grass gibt dem Sockel Leben: einfach aufkleben auf nassen Leim, fertig.'
      ],
      produkte: [
        { _key: k(), name: 'Basing-Set (Static Grass & Steine)', beschreibung: 'Alles für professionelle Sockelgestaltung in einem Set.', preis: 12, amazonLink: 'https://www.amazon.de/s?k=miniature+basing+set+static+grass&tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 5 – Deine erste Miniatur zeigen',
      beschreibung: 'Miniatur-Bemalen ist ein Solohobby – aber die Community ist riesig und außergewöhnlich freundlich. r/minipainting auf Reddit ist der beste Einstieg: Zeige deine erste Miniatur, und du wirst Feedback und Ermutigung bekommen die dich überraschen werden. Niemand wird deine erste Arbeit kritisieren. Fast alle werden sich erinnern wie ihre eigene erste aussah.',
      tipps: [
        'Fotografiere auf einem neutralen Hintergrund mit guter Beleuchtung – das macht den größten Unterschied.',
        'r/minipainting ist bekannt für seine Freundlichkeit gegenüber Einsteigern.',
        'Hashtag #minipainting auf Instagram zeigt dir in Sekunden was in diesem Hobby möglich ist.'
      ],
      communityLink: 'https://www.reddit.com/r/minipainting/'
    }
  ],
  veroeffentlicht: true
}

// ─────────────────────────────────────────────────────────────────────────────
// CARD 3: Solo-RPGs
// ─────────────────────────────────────────────────────────────────────────────
const soloRpgs = {
  _type: 'sidequestCard',
  title: 'Solo-RPGs',
  slug: { _type: 'slug', current: 'solo-rpgs' },
  einstieg: 'Solo-RPGs sind etwas für dich, wenn du beim Serien-Schauen immer mitdenkst was du anders machen würdest – oder wenn du Geschichten lieber selbst schreibst als nur zu konsumieren.',
  bewertung: {
    spielerzahl: 'Solo',
    einstiegsflow: 'Sofort loslegen',
    zeittyp: 'Spontan (< 1h)',
    kreativerAusdruck: 'Sehr hoch',
    komplexitaetsgrad: 'Einsteiger',
    finanzielleHuerdeEuro: 0
  },
  tags: {
    themenwelt: ['Fantasy', 'Horror', 'Geschichte'],
    mechanik: ['Storytelling', 'Erkunden', 'Erschaffen'],
    motivation: ['Kreativität', 'Eskapismus', 'Emotion'],
    sozialerModusTag: ['Solo'],
    zeittyp: ['Spontan', 'Regelmäßig'],
    einstiegshuerde: 'niedrig',
    lernstil: ['theoretisch', 'hands-on']
  },
  matchTags: [
    'Narrativ', 'Charaktertiefe', 'Emotion', 'Weltenbau', 'Tiefgang',
    'Reflexion', 'Solo', 'Erschaffen', 'Kreativität', 'Ausdruck',
    'Prozess', 'Zeitflexibel', 'niedrige-Einstiegshürde', 'Entspannung',
    'Entdeckung', 'Abenteuer', 'Imagination', 'Rückzug', 'Neugier',
    'passiv', 'Buch/Podcast', 'Kreativ'
  ],
  inhalt: [
    block('Ein Solo-RPG ist ein Rollenspiel ohne Gruppe. Du spielst alleine – mit einem Regelwerk, einem Würfel, und einem Notizbuch.'),
    block('Das klingt seltsam. Es ist das Gegenteil von seltsam. Es ist eher wie ein interaktives Buch, bei dem du entscheidest was passiert – und ein Würfelsystem sicherstellt, dass du nicht einfach deine eigene perfekte Geschichte schreibst. Überraschungen sind Teil des Designs. Dein Charakter kann scheitern. Und das macht die Geschichte erst interessant.'),
    block('Ironsworn ist das beste Einstiegsspiel: kostenlos als PDF, spielt in einer nordisch inspirierten Welt, und hat ein elegantes System das dir Abenteuer ermöglicht ohne Spielleiter, ohne Termin, ohne Gruppe.'),
    block('Das Hobby passt zu dir wenn du gerne alleine schreibst, liest oder denkst. Keine Verpflichtung gegenüber anderen. Kein Termin. Du kannst eine Stunde spielen oder zwanzig Minuten. Die Geschichte gehört dir – und sie entwickelt sich in Richtungen die du nicht planst.')
  ],
  einstiegsprodukte: [
    { _key: k(), name: 'Ironsworn kostenlos herunterladen', beschreibung: 'Das PDF ist gratis auf ironswornrpg.com. Das beste Einstieg-Solo-RPG – keine Frage.' },
    { _key: k(), name: 'Notizbuch bereitlegen', beschreibung: 'Du brauchst einen Ort um deine Geschichte festzuhalten. Ein einfaches A5-Notizbuch reicht vollständig.' },
    { _key: k(), name: 'Ersten Charakter erschaffen', beschreibung: 'Ironsworn führt dich Schritt für Schritt durch die Charaktererstellung. Du brauchst kein Vorwissen – nur 30 Minuten.' }
  ],
  empfohleneProdukte: [
    { _key: k(), name: 'Ironsworn (Printversion)', beschreibung: 'Das PDF ist kostenlos – die gedruckte Version ist ein schönes Upgrade wenn du weißt dass du bleibst.', preis: 25, amazonLink: 'https://www.amazon.de/s?k=ironsworn+rpg+book&tag=sideq-21' },
    { _key: k(), name: 'Thousand Year Old Vampire', beschreibung: 'Journaling-RPG: Du spielst einen Vampir über Jahrhunderte. Atmosphärisch, einzigartig, perfekt für Erzählfreudige.', preis: 22, amazonLink: 'https://www.amazon.de/s?k=thousand+year+old+vampire+rpg&tag=sideq-21' },
    { _key: k(), name: 'Notizbuch A5 (liniert)', beschreibung: 'Für dein Kampagnen-Tagebuch. Kein besonderes Notizbuch nötig – aber ein schönes macht den Unterschied.', preis: 10, amazonLink: 'https://www.amazon.de/s?k=notizbuch+a5+liniert+hardcover&tag=sideq-21' }
  ],
  medien: [],
  quests: [
    {
      _key: k(),
      titel: 'Quest 1 – Ironsworn herunterladen und deinen ersten Charakter erschaffen',
      beschreibung: 'Ironsworn ist kostenlos. Geh auf ironswornrpg.com, lade das PDF herunter, und lies die ersten 20 Seiten. Die Charaktererstellung dauert 30 Minuten – am Ende hast du einen Charakter mit einer Vergangenheit, einem Schwur und einem klaren Ziel. Das ist der Beginn deiner Geschichte.',
      tipps: [
        'Lies nicht das gesamte Regelwerk zuerst – die ersten 20 Seiten reichen vollständig zum Starten.',
        'Dein Charakter braucht einen Schwur: ein persönliches Ziel das er verfolgt. Mach ihn konkret und emotional.',
        'Schreib deinen Charakter in ein Notizbuch – nicht in eine App. Der physische Akt macht einen spürbaren Unterschied.'
      ]
    },
    {
      _key: k(),
      titel: 'Quest 2 – Deine erste Session: Würfeln, Interpretieren, Schreiben',
      beschreibung: 'Eine Session kann 30 Minuten dauern oder drei Stunden. Du würfelst, das Ergebnis (Treffer, schwacher Treffer, Fehlschlag) gibt dir eine Richtung – und du schreibst was passiert. Das Spiel überrascht dich. Besonders der Fehlschlag. Das ist beabsichtigt.',
      tipps: [
        'Fang mit einer einfachen Situation an: Dein Charakter betritt eine fremde Stadt. Was passiert?',
        'Bei einem Fehlschlag: das ist nicht schlimm – es ist das Interessanteste was passieren kann.',
        'Schreib in der Vergangenheitsform als würdest du eine Geschichte aufschreiben, keine Notizen machen.'
      ]
    },
    {
      _key: k(),
      titel: 'Quest 3 – Eine Woche spielen: Dein Kampagnen-Tagebuch beginnt',
      beschreibung: 'Spiel eine Woche lang jeden Tag mindestens 20 Minuten. Deine Geschichte entwickelt eine Kontinuität die sich anders anfühlt als eine einzelne Session. Charaktere tauchen wieder auf. Entscheidungen haben Konsequenzen. Du merkst irgendwann dass du dir Sorgen um jemanden machst der nicht existiert.',
      tipps: [
        'Datiere jeden Eintrag – zeitliche Abläufe geben der Kampagne Gewicht.',
        'Lass Leerstellen. Nicht alles muss ausgeschrieben werden.',
        'Wenn du feststeckst: Würfle ein Oracle-Ergebnis. Ironsworn hat Zufallstabellen die neue Impulse geben.'
      ]
    },
    {
      _key: k(),
      titel: 'Quest 4 – Zweites Spiel: Einen anderen Stil entdecken',
      beschreibung: 'Ironsworn ist Abenteuer. Thousand Year Old Vampire ist Journaling und Verlust. Jedes Solo-RPG erschließt eine andere Art zu spielen und zu erzählen. Probiere ein Spiel das sich grundlegend von deinem ersten unterscheidet.',
      tipps: [
        'Thousand Year Old Vampire: Lies nur die Einleitung und fang an. Das Spiel erklärt sich selbst beim Spielen.',
        'Wenn du D&D magst: Scarlet Heroes ist perfekt – klassisches Fantasy, vollständig solo spielbar.',
        'Viele Solo-RPGs sind kostenlos oder günstig auf itch.io zu finden (Suchbegriff: "solo rpg").'
      ],
      produkte: [
        { _key: k(), name: 'Thousand Year Old Vampire', beschreibung: 'Atmosphärisch, einzigartig – ein völlig anderes Spielgefühl als Ironsworn.', preis: 22, amazonLink: 'https://www.amazon.de/s?k=thousand+year+old+vampire+rpg&tag=sideq-21' }
      ]
    },
    {
      _key: k(),
      titel: 'Quest 5 – Community: r/solorpg & itch.io',
      beschreibung: 'Die Solo-RPG-Community ist kleiner als D&D oder Brettspiele – aber proportional eine der aktivsten und kreativsten Szenen überhaupt. Auf itch.io findest du hunderte kostenlose Solo-RPGs. Auf r/solorpg teilen Spieler ihre Kampagnen-Berichte, Fragen und Empfehlungen. Teile deinen ersten Bericht – die Reaktion wird dich überraschen.',
      tipps: [
        'Teile deinen ersten Kampagnen-Bericht auf r/solorpg – die Community ist ausgesprochen freundlich.',
        'itch.io → Suche "solo rpg" → Filter "pay what you want" für kostenlose Einstiegsspiele.',
        'Deine besten Geschichten schreiben sich in diesem Hobby oft von selbst.'
      ],
      communityLink: 'https://www.reddit.com/r/solorpg/'
    }
  ],
  veroeffentlicht: true
}

// ─────────────────────────────────────────────────────────────────────────────
// Cards erstellen
// ─────────────────────────────────────────────────────────────────────────────
const cards = [brettspiele, miniaturBemalen, soloRpgs]

for (const card of cards) {
  console.log(`Erstelle: ${card.title}...`)
  const result = await mutate([{ create: card }])
  if (result.error) {
    console.error(`Fehler bei ${card.title}:`, JSON.stringify(result.error, null, 2))
  } else {
    console.log(`✓ ${card.title} → ID: ${result.results?.[0]?.id}`)
  }
}

console.log('\nAlle 3 Cards erstellt!')
