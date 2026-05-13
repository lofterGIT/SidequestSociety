# Quest-Architektur v2 — Inhalts-Entwürfe

Diese Datei sammelt die im Konzept-Prozess erarbeiteten Inhalts-Entwürfe für die Quest-Architektur v2. Sie ist Editorial-Arbeitsgrundlage für die spätere Sanity-Pflege, kein finaler Copy-Stand. Vier Cards sind konzeptionell vollständig durchgespielt: Brettspiele, Anime, D&D, Miniatur-Bemalen.

Konventionen:
- Quest-Nummern fortlaufend, Quest 01 ist die jeweilige Q1 (Subcategory-Quiz, First-Choice oder Direct-Content)
- Phasen: **Verstehen → Einstieg → Spielen/Erleben → Vertiefen**
- Empfehlungen folgen dem Schema *Category + Specific Item + Reasoning + Alternatives*

---

# 1. Brettspiele

## Subkategorien

1. **Smart und zugänglich** — moderne Gateway-/Mid-Weight-Spiele. 60–90 min, schlau aber nicht erdrückend.
2. **Tiefe Strategie** — Eurogames, lange Spielzeit, viel Nachdenken, klare Entscheidungstiefe.
3. **Mit Freunden, viel Lachen** — Party, Social Deduction, Kooperativ. Wenig Regelerklärung, viel Tisch-Dynamik.

## Quest 01 — Welche Spielart passt zu dir?

**Typ:** `subcategory-quiz`

### Pfad A: Reflexion (zwei Vignette-Fragen)

**Frage 1: Welcher Abend klingt eher nach dir?**

- A) „Sechs Leute, Pizza, ständiges Lachen. Keine Regelerklärung länger als drei Minuten, jede Runde unter einer halben Stunde. Am Ende weiß keiner mehr so genau, wer gewonnen hat."
  → *Mit Freunden, viel Lachen* (Gewicht 1.0)
- B) „Vier Leute, anderthalb Stunden, ein gutes Gespräch zwischendurch. Genug Tiefe für ein paar echte Entscheidungen, aber niemand braucht einen Notizblock."
  → *Smart und zugänglich* (Gewicht 1.0)
- C) „Drei Leute, drei Stunden, lange Stille zwischen den Zügen. Manchmal ein leises ‚Ah, jetzt verstehe ich, was du machst.' Am Ende gewinnt jemand mit zwei Punkten Vorsprung."
  → *Tiefe Strategie* (Gewicht 1.0)

**Frage 2: Was zieht dich eher an?**

- A) „Die Idee selbst — was ich tue, fühlt sich besonders oder neu an."
  → *Smart und zugänglich* (Gewicht 0.7), *Mit Freunden* (Gewicht 0.3)
- B) „Die Tiefe — wie viele Wege gibt es zu gewinnen, und wie weit kann ich besser werden?"
  → *Tiefe Strategie* (Gewicht 1.0)
- C) „Die Atmosphäre — wer am Tisch sitzt, was wir reden, wie sich der Abend anfühlt."
  → *Mit Freunden, viel Lachen* (Gewicht 1.0)

### Pfad B: Vorerfahrung (optional, kuratierte Multi-Select)

> „Sagt dir hiervon was zu?"

| Beispiel | Tag-Vektor (gekürzt) | Outcome-Hint |
|---|---|---|
| Catan | strategie-leicht, klassiker | Smart und zugänglich |
| Carcassonne | tile-laying, mid-weight | Smart und zugänglich |
| Azul | abstrakt, elegant | Smart und zugänglich |
| Ticket to Ride | familienspiel, einfach | Smart und zugänglich |
| Codenames | party, word | Mit Freunden, viel Lachen |
| Wingspan | mid-weight, engine-building, visuell | Smart 0.6 / Tiefe 0.4 |
| 7 Wonders | drafting, mittel | Smart 0.5 / Tiefe 0.5 |
| Terraforming Mars | heavy, engine-building | Tiefe Strategie |
| Pandemic | kooperativ, mittel | Mit Freunden 0.6 / Smart 0.4 |
| Just One | party, kooperativ | Mit Freunden, viel Lachen |

Skip-Option: „Noch nichts davon — zeig mir den Einstieg."

### „Inspiriere mich!"-Pfad

**Wir empfehlen dir: *Wingspan* (deutsche Erstausgabe, ohne Erweiterungen).**

Wingspan ist die seltene Brücke zwischen ästhetischer Zugänglichkeit und echter spielerischer Tiefe. Du sammelst Vögel, baust Lebensräume auf, und merkst nach drei Runden, dass jede Entscheidung Konsequenzen hat — ohne dass du je das Gefühl hattest, ein Lehrbuch lesen zu müssen. Die illustrierten Vogelkarten geben dem Spiel eine Wärme, die anderen Eurogames fehlt. Idealer Einstieg, wenn du nicht weißt, in welche Richtung du willst — Wingspan deckt das Spektrum von „smart und zugänglich" bis „angenehm tief" gut ab.

*Alternativen:*
- *Azul* — wenn dir die Tier-Thematik nichts gibt und du eher abstrakte Eleganz suchst.
- *Castles of Burgundy* — wenn du sofort tiefer einsteigen willst und Ästhetik weniger wichtig ist.

## Quest-Pfad: „Tiefe Strategie" (14 Quests)

### Phase 1 — Verstehen

**02 · Was diese Art Spiele eigentlich ausmacht** *(5 min · read)*
Editorial-Text. Was unterscheidet ein Eurogame von einem klassischen Familienspiel. Keine Definition — eher: „Worum geht's beim Spielen wirklich, und warum lieben Leute es."

**03 · Schau einer Partie zu** *(20–40 min · watch)*
Ein kuratiertes Playthrough-Video. Keine Tutorials — eine echte Partie, geschnitten oder im Schnelldurchlauf. Du beobachtest, ohne Druck etwas zu verstehen.

**04 · Wie sich eine erste Partie anfühlt** *(3 min · read)*
Erfahrungsbericht in Ich-Perspektive. „Beim ersten Mal verstehst du die Hälfte nicht, und das ist okay." Erwartungsmanagement.

### Phase 2 — Dein Einstieg

**05 · Wähl dein erstes Spiel** *(5 min · decide)*

> **Wir empfehlen dir: *Castles of Burgundy***
>
> Es ist der archetypische Euro — Würfelplatzierung, viele kleine Entscheidungen, hohe Tiefe bei überschaubarer Komplexität. Spielt sich in 90 Minuten, hat eine sehr starke Solo-Variante (wichtig: du kannst es lernen, ohne sofort eine Gruppe zu brauchen), und es ist eines der am höchsten bewerteten Strategiespiele aller Zeiten — nicht zufällig.
>
> *Alternativen:*
> - *Wingspan* — wenn du visuell mehr brauchst und Tiefe für Zugänglichkeit eintauschen kannst.
> - *Concordia* — wenn du es kürzer und eleganter willst, dafür ohne die taktische Dichte.

**06 · Besorg dir das Spiel** *(Aktion außerhalb · acquire)*
Drei Wege: Kauf (Affiliate-Link, `sideq-21`), Brettspielcafé in deiner Nähe, Leih-Bibliothek. User wählt seinen Weg.

**07 · Lern die Regeln** *(30–45 min · read+watch)*
Zwei Werkzeuge nebeneinander: PDF-Anleitung querlesen + ein gutes Regelvideo. Mit Hinweis: „Du musst nicht alles verstanden haben. Eine Lücke pro Regel ist normal."

**08 · Find Mitspieler:innen** *(variabel · social-organize)*
Drei Pfade: Solo-Modus (falls das Spiel einen hat), eine andere Person aus deinem Umfeld, kleine Runde organisieren. Mit Wording-Hilfen — „So fragst du jemanden, ohne dass es nach Pflicht klingt."

### Phase 3 — Spielen und Reflektieren

**09 · Erste Partie** *(60–120 min · action-consume)*
Pre-Game-Block: „Drei Dinge, die in der ersten Partie schief gehen — und warum das gut ist." Mehr nicht. Quest abschließen nach der Partie.

**10 · Reflektion** *(5 min · reflect)*
Drei Fragen: Was hat sich überraschend angefühlt? Welche Entscheidung würdest du anders treffen? Was hat dir Spaß gemacht, was war anstrengend?

**11 · Zweite Partie** *(60–120 min · action-consume)*
Mit dem, was du jetzt weißt. Manchmal ist das die Partie, in der das Spiel „klickt".

### Phase 4 — Vertiefen

**12 · Find deine Community** *(15 min)*
Drei Anlaufstellen: BGG-Profil anlegen (mit Tutorial-Video, 3 min), lokaler Spieleverein / Brettspielcafé-Stammtisch, Discord-Empfehlung für deutschsprachige Eurogamer.

**13 · Dein zweites Spiel** *(10 min · decide)*
Empfehlungen, abhängig davon, was dir am ersten Spiel gefallen hat. Drei Pfade, kuratiert.

**14 · Geh in die Tiefe** *(variabel · bridge)*
Brücke zur Identität. Eine spezifischere Empfehlung: Strategie-Video für dein erstes Spiel, oder eine Erweiterung, oder ein verwandtes Spiel mit ähnlicher Mechanik aber höherer Tiefe. Wenn du Schach magst → Hinweis auf abstrakte Eurogames wie *Tigris & Euphrates*.

## Abweichungen für andere Pfade

**„Smart und zugänglich":**
- Q03 wird kürzer (15-min-Übersichtsvideo statt 40-min-Playthrough)
- Q05 schlägt *Azul*, *Ticket to Ride*, *Splendor* vor
- Phase 4 betont Breite statt Tiefe — „dein nächstes Spiel" zielt auf Variation
- Q11 entfällt evtl. — diese Spiele „klicken" oft schon in Partie 1

**„Mit Freunden, viel Lachen":**
- Q08 (Mitspieler:innen) rutscht *vor* Q07 (Regeln) — bei Party-Spielen organisierst du erst die Runde
- Q09 wird „Erster Spieleabend" statt „Erste Partie" — mehrere Spiele am selben Abend
- Q12 (Community) wird leichter — kein BGG-Profil, eher „mit wem spielst du regelmäßig?"
- Q14 wird Themen-basiert — „Co-op, das härter ist", „Social Deduction tiefer", „Storytelling-Spiele"

---

# 2. Anime

## Subkategorien

1. **Action und Spannung** — plot-getrieben, Tempo, klare Wendepunkte
2. **Atmosphäre und Tiefgang** — kontemplativ, ästhetisch, charakter-getrieben
3. **Komplex und erwachsen** — dichte Erzählung, philosophisch, oft fordernd

(Klassischer Komödie-Slice-of-Life-Pfad bewusst rausgelassen — drei Subkategorien reichen, vierte würde fragmentieren. Notfalls als Vertiefung in Phase 4.)

## Quest 01 — Welche Spielart passt zu dir?

**Typ:** `subcategory-quiz`

### Pfad A: Reflexion

**Frage 1: Welcher Abend klingt eher nach dir?**

- A) „Eine Stunde, intensive Action, am Ende kannst du es kaum erwarten bis die nächste Folge da ist." → Action und Spannung
- B) „Eine Folge pro Abend, in Ruhe, mit Tee. Manchmal eine Szene, die du noch eine Woche im Kopf hast." → Atmosphäre und Tiefgang
- C) „Eine Folge, danach lange Stille. Du denkst noch eine Stunde darüber nach, was eigentlich gemeint war." → Komplex und erwachsen

**Frage 2: Was zieht dich an?**

- A) „Figuren, die durch große Konflikte wachsen — sichtbar, mit klaren Wendepunkten." → Action und Spannung
- B) „Eine Welt, in der ich verweilen will. Geschichte wichtig, Stimmung mindestens genauso." → Atmosphäre und Tiefgang
- C) „Schichten. Erzählungen, die mehr meinen als sie zeigen. Manchmal unangenehm, oft offen." → Komplex und erwachsen

### Pfad B: Vorerfahrung (Multi-Select)

| Beispiel | Outcome-Hint |
|---|---|
| Studio Ghibli (Mononoke, Spirited Away) | Atmosphäre und Tiefgang |
| Attack on Titan | Action 0.6 / Komplex 0.4 |
| Death Note | Komplex und erwachsen |
| Demon Slayer | Action und Spannung |
| One Piece | Action und Spannung |
| Your Name | Atmosphäre und Tiefgang |
| Evangelion | Komplex und erwachsen |
| Spy×Family | Action 0.5 / Atmosphäre 0.5 |
| Cowboy Bebop | Komplex 0.5 / Atmosphäre 0.5 |
| Naruto | Action und Spannung |

Skip-Option: „Noch nichts davon — zeig mir den Einstieg."

### „Inspiriere mich!"-Pfad

**Wir empfehlen dir: *Mushishi***

Ein Anime, der aus dem Rahmen fällt — anthologisch, fast meditativ, jede Folge eine eigene kleine Geschichte über Geister namens Mushi in einem alten Japan, das es nie gab. Wenn du noch keinen Anime gesehen hast, ist *Mushishi* ein idealer Einstieg, weil es die typischen Genre-Konventionen umgeht: keine schreiende Action, kein Schul-Setting, keine Trope-Dichte. Du kannst es in beliebiger Reihenfolge schauen, eine Folge zur Zeit, mit Tee. Wenn du danach mehr willst, wird sich deine Richtung von selbst zeigen.

*Alternativen:*
- *Death Note* — wenn du sofort in die psychologisch-dichte Variante einsteigen willst.
- *Studio Ghibli* (Filme statt Serie) — wenn dir ein zweistündiges Werk lieber ist als eine Verpflichtung über viele Folgen.

## Quest-Pfad: „Komplex und erwachsen" (15 Quests)

### Phase 1 — Verstehen

**02 · Was Anime jenseits der Klischees ist** *(5 min · read)*
Editorial-Text, der das „ist das nicht alles Kinderkram?"-Vorurteil direkt addressiert — ohne defensiv zu werden. „Ein Medium, kein Genre. Inhaltlich näher an Roman als an Cartoon."

**03 · Ein erster visueller Eindruck** *(3–5 min · watch)*
Eine kuratierte Compilation, die die Bandbreite zeigt — von Mononoke bis Monster bis Evangelion. Kein Tutorial. Kein „so funktionieren Anime". Nur: schau, was es gibt.

**04 · Wie sich der erste Anime anfühlt** *(3 min · read)*
Erfahrungsbericht. „Die ersten 20 Minuten fühlst du dich, als würdest du eine fremde Konvention lernen. Nach Folge 3 ist sie unsichtbar geworden."

### Phase 2 — Dein Einstieg

**05 · Wähl deinen ersten Anime** *(5 min · decide)*

> **Wir empfehlen dir: *Monster***
>
> Es ist langsam, das ist Absicht. 74 Folgen klingt nach viel, aber die erste Hälfte spielt wie ein psychologischer Thriller in Düsseldorf, nicht wie ein Anime. Genau deshalb empfehlen wir es als ersten — du landest in vertrautem Terrain, nicht in fremder Konvention. Wenn du Tatortliteratur oder Dostojewski magst, wird dir das Tempo nicht zu langsam sein.
>
> *Alternativen:*
> - *Steins;Gate* — wenn dich präzise gebaute Plots reizen, Zeitreise als emotionales Puzzle.
> - *Mushishi* — wenn du Atmosphäre über Spannung stellst und Anthologie-Erzählung bevorzugst.

**06 · Wo du schauen kannst** *(3 min · decide)*
Crunchyroll, Netflix, Prime — Übersicht, wo dein gewählter Anime verfügbar ist. Hinweis auf legale Optionen, ohne moralisch zu werden.

**07 · Sub oder Dub?** *(2 min · decide)*
Ehrliche Mini-Empfehlung. „Beides ist legitim. Sub fühlt sich für die meisten nach 2–3 Folgen natürlich an. Dub ist gut, wenn du nebenbei zeichnen oder kochen willst."

**08 · Schau die erste Folge** *(20–25 min · action-consume)*
Mit kurzem Pre-Quest-Hinweis: „Die ersten zehn Minuten sind oft langsam — das ist Absicht. Bleib dran bis zum Cliffhanger."

### Phase 3 — Schauen und Reflektieren

**09 · Reflektion nach Folge 1** *(5 min · reflect)*
Was war ungewohnt? Welche Szene ist hängen geblieben? Willst du weitermachen?

**10 · Schau drei Folgen** *(60–75 min · action-consume, multi-stage)*
Ohne den Begriff zu nennen: die „Three-Episode Rule". „Nach Folge 3 weißt du, ob es deins ist. Bis dahin ist Geduld fair."

**11 · Schau die Serie zu Ende** *(variabel · action-consume, multi-stage)*
Größerer Meilenstein, kann Wochen dauern. UI-State „in Bearbeitung". Optional kleiner Mid-Run-Check: „Wie fühlt sich Folge 12 an?"

**12 · Reflektion** *(5 min · reflect)*
Was ist hängen geblieben? Wovon willst du mehr? Was hat genervt?

### Phase 4 — Vertiefen

**13 · Dein zweiter Anime** *(10 min · decide)*
Drei Pfade je nach Reflektion: ähnlich (mehr vom Gleichen), kontrastierend (anderer Ton), oder eine Vertiefungsempfehlung (das definierende Werk in der Subkategorie, falls du es noch nicht hast).

**14 · Find deine Community** *(15 min · social-organize)*
MyAnimeList-Profil als kuratorisches Werkzeug (nicht als Social-Network — als persönliche Liste mit Recommendations-Engine). Plus: ein deutschsprachiger Anime-Subreddit oder Discord. Plus: ein gutes Video-Essay-Channel für die Subkategorie (z.B. Under the Scope, Super Eyepatch Wolf).

**15 · Geh in die Tiefe** *(variabel · bridge)*
Brücke zur Identität: Ein Film als Pause vom Serial-Modus (Mamoru Hosoda, Satoshi Kon). Oder der Manga zur Serie. Oder ein thematisch verwandtes literarisches Werk — bei *Monster* z.B. ein Hinweis auf den japanischen Krimi-Roman als Quelle.

## Abweichungen für andere Pfade

**„Action und Spannung":**
- Q05 suggests AoT, Demon Slayer, JJK
- Sub/Dub Quest wichtiger — viele Action-Anime haben gute englische Dubs
- Q11 (Serie zu Ende) wird „Schau die erste Staffel" — Shonen sind lang
- Phase 4 betont Breite und Tournament-Arc vs Plot-driven Subtypen

**„Atmosphäre und Tiefgang":**
- Q05 suggests Ghibli-Filme, Mushishi, Violet Evergarden — Filme inkludiert, nicht nur Serien
- Q03 wichtiger (visueller Eindruck) — Atmosphäre schwer in Text zu beschreiben
- Q11 hat andere Form — viele in dieser Kategorie sind anthologisch (Mushishi) oder Filme, nicht serial
- Phase 4 inkludiert „Slow-Anime-Kultur" — Manga-Adaptionen literarischer Werke, Art-House-Filme

---

# 3. Dungeons & Dragons

## Subkategorien

1. **Geschichten und Figuren** — Improv-Theater, Charakter, Beziehung
2. **Taktik und Entscheidungen** — Encounter als Puzzle, Optimierung
3. **Welten und Entdeckung** — Sandbox, Discovery, kollaboratives Worldbuilding

## Quest 01 — Welche Spielart passt zu dir?

**Typ:** `subcategory-quiz`

### Pfad A: Reflexion

**Frage 1: Welcher Moment klingt eher nach dir?**

- A) „Eine Szene am Lagerfeuer. Dein Charakter erzählt zum ersten Mal, warum er eigentlich unterwegs ist. Die anderen am Tisch sind still." → Geschichten und Figuren
- B) „Eine Karte, ein Raum, sechs Gegner. Du planst zwei Züge im Voraus und merkst, wie du den Hinterhalt umdrehen kannst." → Taktik und Entscheidungen
- C) „Ihr steht vor einer Tür in einer Bibliothek, die niemand seit zweihundert Jahren geöffnet hat. Du weißt nicht, was dahinter ist. Niemand weiß es." → Welten und Entdeckung

**Frage 2: Was reizt dich am meisten?**

- A) „Eine Figur zu werden, die ich nicht bin — und zu sehen, wie sie auf Druck reagiert." → Geschichten und Figuren
- B) „Ein System zu durchdringen, in dem jede Entscheidung Konsequenzen hat." → Taktik und Entscheidungen
- C) „Eine Welt zu betreten, die sich anfühlt, als gäbe es sie wirklich." → Welten und Entdeckung

### Pfad B: Vorerfahrung (Multi-Select)

Framing: „Was hiervon hast du gesehen, gehört, oder gespielt?"

| Beispiel | Outcome-Hint |
|---|---|
| Critical Role | Geschichten und Figuren |
| Stranger Things | Geschichten 0.5 / Welten 0.5 |
| Dimension 20 | Geschichten 0.4 / Taktik 0.4 / Welten 0.2 |
| Baldur's Gate 3 | Taktik 0.5 / Geschichten 0.5 |
| Honor Among Thieves (Film) | Welten 0.5 / Geschichten 0.5 |
| The Adventure Zone | Geschichten und Figuren |
| Vox Machina (Serie) | Geschichten und Figuren |
| Herr der Ringe | Welten und Entdeckung |
| Game of Thrones | Geschichten 0.5 / Welten 0.5 |
| Ein echtes Pen-and-Paper schon mal gespielt | — (boostet Erfahrungs-Profil) |

### „Inspiriere mich!"-Pfad

**Wir empfehlen dir: *D&D 5e Free Basic Rules* + Online-Einstieg via Roll20 oder Foundry**

Du brauchst zum Anfangen kein einziges Buch zu kaufen — die offiziellen Basic Rules sind als PDF kostenlos und enthalten genug, um eine erste Session zu spielen. Wenn du noch keine Gruppe hast, ist Online der schnellste Weg in deine erste Session: r/lfg oder Roll20-LFG bringen dich in wenigen Tagen an einen Tisch. Online statt lokal, weil's am wenigsten Aufwand kostet, bevor du weißt, ob es dein Hobby ist. Wenn dich's packt, suchst du dir später eine lokale Gruppe.

*Alternativen:*
- Lokale Gruppe via Brettspielcafé oder Spieleverein — wenn dir Präsenz wichtig ist und du Zeit für die Suche hast.
- Beginner Box von Wizards of the Coast (~30 €) — wenn du physisches Material brauchst, um dich zu fokussieren.

## Quest-Pfad: „Geschichten und Figuren" (16 Quests)

### Phase 1 — Verstehen

**02 · Was D&D wirklich ist** *(5 min · read)*
„Improv-Theater mit Würfeln. Die Regeln sind Werkzeug, nicht Ziel."

**03 · Schau einer Session zu** *(15–20 min · watch)*
*Keine* 4-Stunden-Folge. Ein editorial geschnittener Critical-Role- oder Dimension-20-Highlight, der zeigt was möglich ist.

**04 · Wie sich die erste Session anfühlt** *(3 min · read)*
Erfahrungsbericht. „Du wirst rot werden. Das passiert allen."

### Phase 2 — Dein Einstieg

**05 · Finde deine Spielform** *(5 min · decide)*
Drei Pfade ehrlich gegenübergestellt: bestehende Gruppe im Freundeskreis (am besten, selten verfügbar), neue Gruppe lokal suchen (langwierig, aber lohnt sich), Online (am schnellsten, andere Dynamik).

**06 · Find eine Gruppe** *(variabel · social-organize, high threshold)*
Kann Wochen dauern. Detaillierte Hilfen: r/lfg, Roll20-LFG, lokale Brettspielcafés, Discord-Empfehlungen, Wording-Beispiele für „Ich suche eine Gruppe" das nicht needy klingt.

**07 · Welche Bücher du wirklich brauchst** *(3 min · read)*
Free Basic Rules (PDF, kostenlos) reichen für den Start. Player's Handbook erst wenn du dabeibleibst. Klare Anti-Upselling-Haltung.

**08 · Bau deinen ersten Charakter** *(45–60 min · action-create)*
Für die Narrative-Subkategorie: Backstory zuerst, Mechanik zweitens. „Wer ist dein Charakter, bevor er Würfel rollt?"

**09 · Versteh die Würfel** *(5 min · read)*
d20, Skill Checks, Advantage. Mehr braucht es nicht für die erste Session.

### Phase 3 — Spielen und Reflektieren

**10 · Session Zero** *(5 min · read + Vorbereitung)*
Was das ist, was du fragen kannst, welche Erwartungen du klären solltest. Critical: die Quest, die viele neue Spieler übersehen.

**11 · Deine erste Session** *(3–4 h · action-consume)*
Mit Pre-Quest-Tipps: Notizblock, kein Druck Regeln zu kennen, dein:e GM/SL hilft.

**12 · Reflektion** *(5 min · reflect)*
Drei Fragen.

**13 · Deine zweite Session** *(3–4 h · action-consume)*
Die Session, in der du dich auflöst und einfach spielst.

### Phase 4 — Vertiefen

**14 · Find deine Community** *(15 min · social-organize)*
r/DnD, Tabletop Discord, lokale Conventions, Cons in deiner Region.

**15 · Deine Figur weiterentwickeln** *(variabel · action-create)*
Charakter-Tagebuch führen, Backstory ausbauen, Roleplay-Werkzeuge (Voices, Mannerisms).

**16 · Geh in die Tiefe** *(variabel · bridge)*
Brücke zur Identität: wenn du Tolkien magst → Settings wie Forgotten Realms / Critical Role's Exandria. Wenn du historisch interessiert bist → historische Settings (Rappan Athuk, Birthright). Wenn du Krimi-affin bist → Investigations-fokussierte Settings.

## Abweichungen für andere Pfade

**„Taktik und Entscheidungen":**
- Q08 (Charakter) setzt Mechanik vor Backstory
- Q03 wählt taktischeres Video-Beispiel (z.B. Dimension 20s combat-heavy Arcs)
- Phase 4 emphasizes character optimization, encounter design, system mastery

**„Welten und Entdeckung":**
- Phase 4 lehnt sich an Settings (Forgotten Realms, Eberron, homebrew), Maps, Worldbuilding-Tools
- Q08 fokussiert auf den Charakter als „Beobachter dieser Welt", nicht als Hauptfigur
- Q15 wird zu „Bau dein erstes Homebrew-Element"

---

# 4. Miniatur-Bemalen

## Outcome Groups (intern, nicht als Labels gezeigt)

`first-choice`-Card. Keine nutzersichtbaren Subkategorie-Labels — die Quiz-Antworten führen direkt zu einer der Empfehlungen unten.

1. **Bemalen pur** (Kunsthandwerk-Motivation)
2. **D&D-Begleitung** (Rollenspiel-Motivation)
3. **Warhammer** (System-Faszination)
4. **Historisch** (epochales Interesse)
5. **Inspiriere mich!** (Default-Pfad bei „weiß noch nicht")

## Quest 01 — Find deinen Einstieg

**Typ:** `first-choice`

### Pfad A: Motivations-Quiz

**Frage 1: Was zieht dich am ehesten an?**

- A) „Das Bemalen selbst. Kleine, detaillierte Arbeit klingt für mich nach Entspannung." → Bemalen pur
- B) „Ich spiele D&D oder denke darüber nach — meine eigene Figur selbst bemalt zu haben wäre besonders." → D&D-Begleitung
- C) „Warhammer fasziniert mich seit Längerem — das ganze Universum, nicht nur das Bemalen." → Warhammer
- D) „Historische Welten — Antike, Mittelalter, Napoleonik. Eine Reihe Soldaten in Uniform." → Historisch
- E) „Inspiriere mich — ich weiß noch nicht genau." → Inspiriere mich!

**Frage 2 (nur bei A oder E): Welche Welt zieht dich an?**

- Fantasy (Drachen, Magier, Elfen)
- Sci-Fi (Space-Marines, futuristische Soldaten)
- Realistisch / Charaktere (Tiere, Menschen, alles mögliche)

### Pfad B: Vorerfahrung (Multi-Select, optional)

Beispiel-Items wie „Schon mal eine Warhammer-Figur gesehen", „Kenne D&D-Minis aus Spielen", „Habe Modellbau aus Kindheit" — als optionale Profil-Verfeinerung. Skip-Option immer da.

## Empfehlungen pro Pfad

### „Inspiriere mich!"

> **Wir empfehlen dir: Reaper Bones „Learn to Paint Kit" — und starte mit der Magier-Figur.**
>
> Das Kit kommt mit drei Figuren, einer didaktischen Reihenfolge und allem Material, das du brauchst (40 €). Wir empfehlen dir, mit dem menschlichen Magier zu beginnen — nicht mit dem Werwolf oder dem Skelett. Warum? Auf dem Magier lernst du **vier verschiedene Oberflächen auf einer Figur**: Haut, Stoff, Holz (Stab) und etwas Metall (Schmuck). Das ist die kompakte Vokabel-Übung der Basistechniken. Werwolf und Skelett kommen danach, mit weniger Stress.

### „Bemalen pur" + Fantasy

> **Reaper Bones — konkret die Figur „Almaran the Gold" oder eine vergleichbare menschliche Helden-Figur mit Schwert und Rüstung.**
>
> Reaper macht weiche Kunststoff-Figuren, die Anfängerfehler verzeihen (kein Splittern beim Schneiden). Wir empfehlen einen menschlichen Helden, weil er dieselbe Vier-Oberflächen-Logik bietet wie der Magier-Pfad. Eine reine Tier-Figur (Wolf, Bär) wäre einfacher, aber didaktisch ärmer — du würdest die Übung in Stoff und Metall verpassen.

### „D&D-Begleitung"

> **WizKids Nolzur's Marvelous Miniatures — die Figur, die zu deiner D&D-Klasse passt, oder ein Mensch-Magier / Mensch-Paladin als generischer Einstieg.**
>
> Nolzur's sind die offiziellen D&D-Miniaturen, einzeln gekauft, 4–6 € pro Figur — ungrundiert, weicher Kunststoff. Du kommst mit ungefähr 30 € für Figur, Primer, Farben und Pinsel aus. Falls deine Figur in der Kampagne z.B. eine Tiefling-Hexenmeisterin ist, kauf genau die. Falls du noch nicht spielst, ist ein menschlicher Paladin der bessere Lern-Kandidat (klare Oberflächen-Vielfalt).

### „Warhammer"

> **Welches Warhammer-Universum dich reizt, entscheidet alles weitere. Wir empfehlen dir, hier kurz zu pausieren und Quest 02 zu lesen — wir gehen die zwei Welten 40K und Age of Sigmar durch.**
>
> Sobald die Richtung klar ist: Für 40K empfehlen wir **Space Marines einer einfarbigen Armee — Ultramarines (Blau) oder Blood Angels (Rot)**. Warum einfarbig: Du wiederholst dieselben Schritte mehrmals und siehst echten Fortschritt, ohne dich in Farbentscheidungen zu verlieren. Für Age of Sigmar: **Stormcast Eternals**, vergleichbare Logik (überwiegend Gold/Silber).
>
> Konkrete Startbox: „Combat Patrol" der gewählten Armee (~150 €) oder, falls günstiger Einstieg wichtig: nur die kleine **5er-Truppen-Box** (~30 €) plus „Paints + Tools" Starter (~50 €).

### „Historisch"

> **Wargames Atlantic — wir empfehlen Römer (Legionaries) oder Wikinger als Einstieg.**
>
> Beide Epochen haben einen entscheidenden Vorteil für Anfänger: **klare, einfache Farbschemata.** Römer sind rot/silber/gold mit minimalen Variationen pro Figur. Wikinger sind braun/grau mit einem Farbakzent pro Schild. Das ist didaktisch ideal. Komplexere Uniform-Epochen (Napoleonik, Britische Rotröcke, Zweiter Weltkrieg) sind besser als zweites Projekt — sie verlangen Recherche und sauberere Detailarbeit, die du auf den Römern entwickelst.

## Quest-Pfad: Bemalen pur / Inspiriere mich (18 Quests)

### Phase 1 — Verstehen

**02 · Was Miniaturen-Bemalen eigentlich ist** *(5 min · read)*
„Meditation für ungeduldige Menschen. Eine Tätigkeit, bei der man nichts erreichen muss außer beim nächsten Pinselstrich aufmerksam zu sein."

**03 · Schau einer Maler:in über die Schulter** *(15–20 min · watch)*
Squidmar, Doctor Faust, oder Marco Frisoni für eine vollständige einfache Miniatur. Zeigt die Sequenz: zusammenbauen → grundieren → basecoat → wash → drybrush → highlights → base.

**04 · Wie es sich anfühlt beim ersten Mal** *(3 min · read)*
„Deine erste Miniatur wird okay aussehen. Das ist Absicht. Das Spielfeld ist nicht Instagram."

### Phase 2 — Material und Setup

**05 · Die wirklich nötige Grundausstattung** *(5 min · read)*
3 Pinsel (Größe 0, 1, 2), 6 Farben (Skin, Brown, Red, Black, White, Metal), Primer, Wash, Brush Soap. Mehr nicht. Anti-Upselling.

**06 · Besorg dir das Material** *(Aktion · acquire)*
Affiliate-Links `sideq-21`.

**07 · Bereite deinen Arbeitsplatz vor** *(15 min · action-create)*
Licht, Unterlage, Wasserbecher, Palette (Eierkarton tut's). Konkrete Setup-Anleitung.

### Phase 3 — Erste Techniken (granular, je eine pro Quest)

**08 · Zusammenbauen** *(20 min · action-create)* — clippen, Mold Lines entfernen, kleben.

**09 · Grundieren** *(15 min + Trocknen · action-create)* — Spray vs. Pinsel, wann du was nimmst.

**10 · Basecoat** *(30 min · action-create)* — flache Grundfarben für alle Bereiche.

**11 · Wash** *(15 min · action-create)* — die erste „Magie": warum die Miniatur plötzlich aussieht.

**12 · Drybrush** *(20 min · action-create)* — die zweite „Magie", oft der Moment wo das Hobby klickt.

**13 · Highlights setzen** *(30 min · action-create)* — wo Licht hinkommen würde.

**14 · Base finishen** *(15 min · action-create)* — Sand, Gras, Stein. Die Miniatur „landet".

**15 · Reflektion** *(5 min · reflect)* — drei Fragen: was hat geklickt, was war frustrierend, willst du noch eine machen.

### Phase 4 — Vertiefen

**16 · Zweite Miniatur** *(variabel · action-create)* — gleicher Ablauf, schneller, sichtbarer Fortschritt.

**17 · Find deine Community** *(15 min · social-organize)* — r/minipainting, Instagram als Inspirationsquelle (nicht als Maßstab), lokale Painting-Stammtische, Conventions.

**18 · Geh in die Tiefe** *(variabel · bridge)* — Eine fortgeschrittenere Technik zur Wahl: Edge Highlighting, Glazing, oder Object Source Lighting. Drei Pfade. Brücke zur Identität: wenn du grundsätzlich Kunst-affin bist → Hinweis auf Miniatur-Bemalen als skulpturale Mini-Kunst; wenn du Spiele-affin bist → Übergang zu Display-Pieces für deine Spieltisch-Sammlung.

---

# Strukturelle Erkenntnisse aus den vier Tests

Diese sind in die Schema-Spezifikation in CLAUDE.md eingeflossen, hier zusammenfassend dokumentiert.

1. **Drei Q1-Typen kristallisieren sich aus den vier Cards:** `subcategory-quiz` (Brettspiele, Anime, D&D), `first-choice` (Miniaturen), `direct-content` (vermutlich Solo-RPGs — noch nicht durchgespielt).

2. **Granularität von Phase 3 ist hobby-spezifisch.** Brettspiele 3 Quests, Anime 4, D&D 4, Miniaturen 8. Technik-getriebene Hobbys werden in Phase 3 fein granuliert.

3. **Soziale Organisation ist eine eigene Quest-Klasse** mit eigenen Anforderungen (Wording-Hilfen, hohe Latenz, Community-Empfehlungen). Bei D&D zentral, bei Anime/Miniaturen abwesend.

4. **Creation-Quests** als eigenständiger Quest-Typ (Charakter bauen, Modell zusammenbauen). Verlangt anderen Content-Slot als Konsum-Quests.

5. **Multi-Stage Consumption Checkpoints** sind neu und wichtig: Anime „Folge 1 → 3 → Ende". Pattern wiederholt sich bei Solo-RPGs (mehrere Sessions) und vermutlich D&D-Kampagnen.

6. **„Geh in die Tiefe" als Brücke zur Identität** ist ein robustes Editorial-Pattern. Anime → literarische Krimis. D&D → Tolkien / historische Settings. Brettspiele → verwandte Strategie-Tiefe. Miniaturen → Skulpturale Kunst oder Spieltisch-Display. Das ist USP-Material — kein anderes Tool macht das.

7. **„Inspiriere mich!" als aktiver Default-Pfad** ist wichtiger als „Ich weiß nicht" als passiver Notausgang. Editorial-Anspruch.

8. **Empfehlungs-Tiefe muss bis zum konkreten Item gehen.** „Reaper Bones" reicht nicht — „Reaper Bones Learn to Paint Kit, und starte mit der Magier-Figur, weil vier verschiedene Oberflächen" ist die Mindesttiefe.
