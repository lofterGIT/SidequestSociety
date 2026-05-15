# Moderne Brettspiele — Editorial Content (v2)

> Vollständiger Copy-Stand, synchron mit Sanity (Stand: 2026-05).
> Prinzipien: jede Quest = Aufgabe, kein pures Editorial. Q01 → Phase 1 (engage with recommendation) → Phase 2 (test+commit) → Phase 3 (play) → Phase 4 (deepen).

---

## Card-Metadaten

- **Slug:** `moderne-brettspiele`
- **firstQuestType:** `subcategory-quiz`
- **Einstieg:** Moderne Brettspiele sind etwas für dich, wenn du Schach magst aber mehr Varianz willst – oder wenn du dachtest, Brettspiele wären nur Monopoly.

---

## Outcome Groups

### og-smart-zugaenglich
- **Label:** Smart und zugänglich
- **Kurzbeschreibung:** Moderne Spiele mit klugen Mechaniken in 60–90 Minuten. Genug Tiefe für echte Entscheidungen, ohne dass ein Lehrbuch nötig wäre.
- **profileTagsBoost:** `Eleganz`, `Strategie-Light`, `Regelmäßig`, `Sozial`, `Mid-Weight`, `Visuell`
- **Q05-Empfehlung:** Azul (Basisspiel, Spiel des Jahres 2018)

### og-tiefe-strategie *(Dominant)*
- **Label:** Tiefe Strategie
- **Kurzbeschreibung:** Eurogames mit System-Tiefe. Spiele, die im Kopf bleiben, wenn der Abend vorbei ist.
- **profileTagsBoost:** `Strategie`, `Tiefgang`, `Optimierung`, `System-Mastery`, `Heavy`, `Solo-fähig`
- **Q05-Empfehlung:** Castles of Burgundy (Stefan Feld)

### og-mit-freunden-lachen
- **Label:** Mit Freunden, viel Lachen
- **Kurzbeschreibung:** Spiele, bei denen das Spielen weniger zählt als der Abend. Partyspiele, Social Deduction, Kooperatives.
- **profileTagsBoost:** `Sozial`, `Gruppe`, `Party`, `Kooperativ`, `Spontan`, `Low-Pressure`
- **Q05-Empfehlung:** Just One (Spiel des Jahres 2019)

---

## Quest 01 — Welche Spielart passt zu dir?

**Typ:** `subcategory-quiz` · **Phase:** verstehen · **Dauer:** 3–5 Min

### Pfad A — Reflexion

**Frage 1: Welcher Abend klingt eher nach dir?**

| Option | Text | outcomeGroupHints |
|---|---|---|
| A | „Sechs Leute, Pizza, ständiges Lachen. Keine Regelerklärung länger als drei Minuten, jede Runde unter einer halben Stunde. Am Ende weiß niemand mehr so genau, wer gewonnen hat." | `mit-freunden-lachen: 1.0` |
| B | „Vier Leute, anderthalb Stunden, ein gutes Gespräch zwischendurch. Genug Tiefe für ein paar echte Entscheidungen, aber niemand braucht einen Notizblock." | `smart-zugaenglich: 1.0` |
| C | „Drei Leute, drei Stunden, lange Stille zwischen den Zügen. Manchmal ein leises ‚Ah, jetzt verstehe ich, was du machst.' Am Ende gewinnt jemand mit zwei Punkten Vorsprung." | `tiefe-strategie: 1.0` |

**Frage 2: Was zieht dich eher an?**

| Option | Text | outcomeGroupHints |
|---|---|---|
| A | „Die Idee selbst — was ich tue, fühlt sich besonders oder neu an." | `smart-zugaenglich: 0.7`, `mit-freunden-lachen: 0.3` |
| B | „Die Tiefe — wie viele Wege gibt es zu gewinnen, und wie weit kann ich besser werden?" | `tiefe-strategie: 1.0` |
| C | „Die Atmosphäre — wer am Tisch sitzt, was wir reden, wie sich der Abend anfühlt." | `mit-freunden-lachen: 1.0` |

### Pfad B — Reference Examples

| Beispiel | outcomeGroupHints |
|---|---|
| Catan | `smart-zugaenglich: 1.0` |
| Carcassonne | `smart-zugaenglich: 1.0` |
| Azul | `smart-zugaenglich: 1.0` |
| Ticket to Ride | `smart-zugaenglich: 1.0` |
| Codenames | `mit-freunden-lachen: 1.0` |
| Wingspan | `smart-zugaenglich: 0.6`, `tiefe-strategie: 0.4` |
| 7 Wonders | `smart-zugaenglich: 0.5`, `tiefe-strategie: 0.5` |
| Terraforming Mars | `tiefe-strategie: 1.0` |
| Pandemic | `mit-freunden-lachen: 0.6`, `smart-zugaenglich: 0.4` |
| Just One | `mit-freunden-lachen: 1.0` |

### Inspiriere mich!

> **Wingspan** (Grundspiel, deutsche Ausgabe). Seltene Brücke zwischen ästhetischer Zugänglichkeit und echter spielerischer Tiefe. Deckt das Spektrum von „smart und zugänglich" bis „angenehm tief" zuverlässig ab.

---

## Quest-Pfad (Default = Tiefe Strategie, 12 Quests)

### Phase 1 — Verstehen

#### Q02 — Sieh dir *Castles of Burgundy* in Aktion an
`watch` · 20–30 Min · social: none

Bevor du Geld ausgibst, schau dem Spiel beim Spielen zu. Ein guter Playthrough zeigt dir in 20–30 Minuten, was dich in deinem Wohnzimmer erwartet — Spieltempo, Atmosphäre, soziale Dynamik am Tisch.

**Aufgabe:** Schau dir einen Playthrough von *Castles of Burgundy* an. Empfohlen: *Shut Up & Sit Down* oder *The Dice Tower* auf YouTube.

Achte auf: Wie viel reden die Spieler:innen während des Zugs einer anderen Person? Wie lange überlegen sie pro Zug? Wann lachen sie, wann wird es still?

**Variants:**
- *Smart und zugänglich:* 15-Min-Übersichtsvideo zu Azul (statt 20-40-Min-Playthrough). Empfehlung: *Shut Up & Sit Down — Azul Review*.
- *Mit Freunden, viel Lachen:* Just One mit Gruppe — 10-15 Min Mitschnitt, der den Lachmoment zeigt.

#### Q03 — Probier die digitale Variante
`action-consume` · 30–60 Min · social: none

Etwas im Kopf zu verstehen ist eine Sache. Es zu spielen ist eine andere. Die digitale Version macht den Brückenschlag: körperliche Erfahrung der Mechanik, ohne dass etwas gekauft sein muss.

**Aufgabe:** Castles-of-Burgundy-App (Digidiced, iOS/Android, ~8 €) installieren und eine vollständige Partie gegen die einfachste KI spielen. ~45 Min.

Lerneffekt: Wie sich die Würfelplatzierung anfühlt, welche Aktionen es gibt, wie die Punktezählung funktioniert. Nebeneffekt: Regelwissen für die spätere echte Partie.

**Variants:**
- *Smart und zugänglich:* Azul-App (iOS/Android, ~5 €). Eine Partie zu zweit gegen KI. ~25 Min. Azul klickt in Runde 1.
- *Mit Freunden, viel Lachen:* *just-one.online* (Browser, kostenlos, Multiplayer). Mit 2-3 Freund:innen über Video-Call. ~15 Min.

### Phase 2 — Einstieg

#### Q04 — Test es im Brettspielcafé
`action-consume` · 2–4 h · social: low

Bevor du 40 € ausgibst, spiel es einmal im Café. Brettspielcafés existieren in fast jeder mittelgroßen deutschen Stadt — 3–8 €/h, Bibliothek umfasst hunderte Spiele, Personal kennt sich aus.

**Aufgabe:** Café in der Nähe finden, Besuch planen, mindestens eine Partie *Castles of Burgundy* dort spielen. Falls dich beim Schauen oder in der App noch ein zweites Spiel angezogen hat: fragen, ob es ebenfalls im Bestand ist.

Lerneffekt: ob das Spiel sich physisch anders anfühlt als digital. Ob die Spielzeit zu deinem Alltag passt. Ob du jetzt kaufen willst.

**Café-Liste (DACH):** Spielwiese (Berlin), Funtainment (Hamburg), Würfel und Zucker (München), Brettsommer (Köln), Spielbar Frankfurt, Hobbeasy (Stuttgart), Spielmeile (Zürich), Spiel-Stop (Wien). Plus: Google-Maps-Suche „Brettspielcafé" für lokale Treffer.

#### Q05 — Besorg dir das Spiel
`acquire` · variabel · social: none

Du hast geschaut, digital gespielt, vielleicht im Café getestet. Jetzt: bestellen, kaufen, in der Sammlung haben.

**Aufgabe:** Bezugsweg wählen und ausführen.

Drei Optionen: online (Amazon, Spiele-Offensive, ~40 € Basisspiel), lokaler Spielladen (etwas teurer, persönliche Beratung), Café selbst (manche verkaufen Top-Titel direkt).

**Variants:**
- *Smart:* Azul, ~35 €.
- *Mit Freunden:* Just One, ~25 €. Rechtzeitig vor dem geplanten Spieleabend bestellen.

#### Q06 — Lern die Regeln
`read` + `watch` · 30–45 Min · social: none

Regeln lernen funktioniert anders als bei Monopoly. Du wirst sie nicht einmal durchlesen und perfekt spielen.

**Aufgabe:** Beide Werkzeuge nacheinander.

**Werkzeug 1:** Regelheft einmal durchlesen — Struktur, Aktionen, Endwertung. Lücken sind okay.

**Werkzeug 2:** Regelvideo mit dem Regelheft in der Hand. Empfohlen *Watch It Played* (Rodney Smith, englisch) oder *JonGetsGames* (deutsch).

Wichtigster Hinweis: Video *nach* dem Heft, nicht davor.

#### Q07 — Find Mitspieler:innen
`social-organize` · variabel · social: medium

Hier scheitern die meisten neuen Spieler:innen — nicht am Spiel, sondern an der Organisation.

**Aufgabe:** Solo planen ODER eine konkrete Person fragen ODER kleine Gruppe arrangieren.

Solo-Modus: Castles of Burgundy hat exzellente Solo-Variante (60 Min). Niedrigste Hürde.

Zu zweit: schnell (45-60 Min), ruhig, gut spielbar. Andere Person lernt mit.

Kleine Gruppe (3-4): voller Effekt, sozial aufwendiger.

**Formulierungsvorlage:**
> „Ich habe mir ein neues Brettspiel besorgt — Castles of Burgundy. Lust auf einen ruhigen Abend? 90 Minuten, kein Druck, ich lerne es auch erst. Würde mich freuen, wenn du dabei bist."

Drei Elemente: „Ich lerne es auch erst" (Druck raus), „Kein Druck" (kein Wettkampf), „90 Minuten" (klarer Rahmen).

### Phase 3 — Spielen

#### Q08 — Erste Partie
`action-consume` · 60–120 Min · social: low

Heute ist der Moment. **Aufgabe:** Eine vollständige Partie spielen, solo oder mit Mitspieler:innen.

Drei Dinge, die schief gehen werden — und warum das produktiv ist:

**Du wirst Aktionen vergessen.** Erfahrene Spieler:innen vergessen pro Partie 2-3 Möglichkeiten. Du mehr. Egal.

**Du wirst eine Strategie versuchen, die nicht funktioniert.** Das ist der Lerneffekt. Verlieren ist produktiver als gewinnen.

**Du wirst dich fragen, warum du das eigentlich machst.** Etwa in Minute 40, wenn das System nicht greifbar ist. Bleib dran — der Klick kommt meistens in der letzten Runde.

**Tipps:**
- Regelheft liegt neben dir. Nachschlagen ist nicht peinlich.
- Erfahrene am Tisch — frag bewusst nach.
- Pausen zwischen Runden okay.
- Trinken und essen — es sind 90 Min.

Reflexion erst am nächsten Tag.

**Variants:**
- *Mit Freunden:* Titel wird zu **Erster Spieleabend**. Statt einer Partie: mehrere kurze Spiele über zwei Stunden. Ablauf: 30 Min Ankommen + Snacks → 20 Min Just One → 5 Min Pause → 20 Min nächste Runde → offenes Ende. Drei realistische Erwartungen: eine Person wird Just One nicht mögen (Alternativspiel einplanen), Abend wird kürzer als geplant (Party-Spiele brennen schnell aus), Erinnerung bleibt an Gespräche, nicht Spiele (Funktion, kein Mangel).

#### Q09 — Reflektion
`reflect` · 5 Min · social: none

Reflektion direkt nach der Partie ist nicht produktiv. Am nächsten Tag besser.

**Aufgabe:** Drei Fragen beantworten — schriftlich wenn möglich.

**1. Was hat sich überraschend angefühlt?**
*Nicht überraschend gut oder schlecht — einfach: was hattest du nicht erwartet?* Mechanik, soziale Situation, Empfindung.

**2. Welche Entscheidung würdest du anders treffen?**
*Nicht „welche war falsch" — eher: welche Möglichkeit hast du gar nicht versucht, die du beim nächsten Mal probieren würdest?* Strategie für Partie 2.

**3. Was hat Spaß gemacht, was war anstrengend?**
*Beides ist wichtig.* Spaß zeigt, welche Spielarten dir liegen. Anstrengung zeigt den Engpass. Beides ist diagnostisch.

#### Q10 — Zweite Partie
`action-consume` · 60–120 Min · social: low

**Aufgabe:** Zweite Partie spielen — solo oder mit derselben oder einer neuen Gruppe.

Die zweite Partie unterscheidet sich von der ersten. Du weißt jetzt was du tust. Du planst zwei Züge im Voraus.

Etwa in Runde 3 wird klar: das Spiel ist im Kern einfach. Möglichkeiten, die in Partie 1 unsichtbar waren, treten hervor. Der *Klick* — der Moment, in dem das System anfängt, Sinn zu ergeben.

Wenn der Klick eintritt: Strategie versuchen, die du in Partie 1 nicht versucht hast.

Wenn er nicht eintritt: auch legitim. Wenn du nach Partie 3 noch denkst „Ich verstehe nicht, warum Menschen das mögen" — dann ist Castles of Burgundy nicht dein Spiel.

**Tipps:**
- Versuch, das Regelheft nicht zu öffnen. Spiel intuitiv.
- Im Solo: Schwierigkeit eine Stufe erhöhen.

**Variants:**
- *Smart und zugänglich:* **Übersprungen.** Bei Azul tritt der Klick in Partie 1 ein. Wenn du dann weißt, dass es dir gefällt → direkt Phase 4.

### Phase 4 — Vertiefen

#### Q11 — Find deine Community
`social-organize` · 15 Min · social: low

**Aufgabe:** Eine konkrete Community-Anlaufstelle einrichten oder besuchen.

**BGG (BoardGameGeek):** Datenbank für alles Brettspiel. Kostenloses Profil, Spiele eintragen, Bewertungen, Foren. Kein Social-Network — passiv, hoher Nutzen.

**Lokal:** Brettspielcafé-Stammtisch, Spieleverein. Suchbegriffe „Spieleverein [deine Stadt]" oder „Brettspielcafé Stammtisch [Stadt]".

**Online:** r/boardgames (groß, englisch), r/Brettspiele (deutsch, freundlich), Brettspielwelt-Discord (Online-Runden).

Pragmatisch: BGG zuerst. Lokale Gruppen kommen, wenn das Hobby etabliert ist.

**Variants:**
- *Mit Freunden:* BGG zweitrangig. Wichtiger: *„Mit wem spielst du regelmäßig?"* Party-Spiele leben von wiederholten Abenden mit denselben Menschen. Drei Schritte: 3-5 Personen identifizieren, die deinen ersten Abend mochten → nächsten Abend in 2-3 Wochen vereinbaren → wenn zwei aufeinanderfolgende Abende stattfinden, hast du eine etablierte Runde.

#### Q12 — Dein zweites Spiel
`decide` · 10 Min · social: none

**Aufgabe:** Zweites Spiel entscheiden und besorgen.

Drei Pfade je nach Resonanz mit Castles of Burgundy:

**A) Tableau-Building + kleine Entscheidungen:** **Concordia** (Mac Gerdts). Eleganter, kürzer, fast keine Glücks-Komponente.

**B) Thematische Welt + Bauen:** **Wingspan** (Elizabeth Hargrave). Engine-Building mit thematischer Wärme.

**C) Tiefe + mehr Konfrontation:** **Scythe** (Jamey Stegmaier). Asymmetrisch, optisch eindrucksvoll.

Falls schwierig: Wingspan. Funktioniert in den meisten Situationen.

**Variants:**
- *Smart und zugänglich:* **Breite statt Tiefe.** Splendor (Optimierung-Light), Ticket to Ride (Familienabende), Codenames (Party-Anteil). Sammlung für jeden Anlass aufbauen.
- *Mit Freunden:* **Themen, nicht Komplexitäts-Stufen.** „Co-op härter": The Crew, Just One: Big Box. „Social Deduction tiefer": The Resistance, Werwolf. „Storytelling": Dixit, Mysterium. „Musik/Pop": Hitster, Wavelength.

#### Q13 — Geh in die Tiefe
`bridge` · variabel · social: none

**Aufgabe:** Brücke zu deiner Identität schlagen. Eine der fünf Empfehlungen wählen, recherchieren, auf BGG-Wunschliste setzen.

Beobachtung: Die meisten Menschen, die in moderne Brettspiele einsteigen, kommen nicht aus Brettspielen. Sie kommen aus Schach, aus Strategie-Computerspielen, aus historischer Lektüre, aus Berufen, in denen Optimierung Freude bereitet.

**Wenn du Schach magst:** **Tigris & Euphrates** — das Schach unter den Eurogames. Abstrakt, fast kein Glück.

**Wenn du Strategie-Computerspiele magst:** **Twilight Imperium** (4. Edition). 6-8 Stunden, Sci-Fi, das Brettspiel-Äquivalent zu Civilization.

**Wenn du historisch interessiert bist:** **Cole-Wehrle-Spiele** — Pax Pamir, Root, Oath. Asymmetrische historische Spiele.

**Wenn du eher narrativ bist:** **Pandemic Legacy**. Über 12-24 Sitzungen eine Geschichte mit dauerhaften Brett-Veränderungen.

**Wenn du eher künstlerisch denkst:** **Photosynthesis** oder **Spirit Island**. Welten gebaut wie Skulpturen.

**Variants:**
- *Smart:* Anlass-basierte Empfehlungen — Weihnachten (TtR, Carcassonne), Abend zu zweit (Patchwork, Targi), für jede:n (Codenames, Just One), nächste Stufe (Wingspan).
- *Mit Freunden:* Funktions-basiert — Familie lachen (Just One, Codenames, Hitster), Stammtisch erweitern (Wavelength, The Mind), Geschichten statt Wettkampf (Dixit, Mysterium, Once Upon a Time), strategischer werden (Codenames Duet, Wingspan).

---

## Closing Bridge (Q13-Default-Body, zusätzlich auf card.closingBridge)

Wenn du es bis hierher geschafft hast, hast du zwei oder drei Partien gespielt, vermutlich ein zweites Spiel besorgt — du beginnst zu ahnen, was an diesem Hobby anziehend ist.

Eurogames sprechen einen bestimmten Denkmuskel an — den, der gerne Systeme durchdringt. Dieser Muskel ist bei vielen Menschen trainiert, nur ohne den passenden Spielplatz. Brettspiele sind dieser Spielplatz. Sie sind das einzige Format, in dem sich dieses Denken in 90 Minuten in echtem sozialem Kontext anwenden lässt.
