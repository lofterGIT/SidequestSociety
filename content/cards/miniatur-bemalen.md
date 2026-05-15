# Miniatur-Bemalen — Editorial Content (v2)

> Vollständiger Copy-Stand, synchron mit Sanity (Stand: 2026-05).
> Prinzipien: jede Quest = Aufgabe. First-choice Q01 (statt subcategory-quiz). Q01 → Phase 1 (Watch) → Phase 2 (Material + Setup) → Phase 3 (techniken einzeln) → Phase 4 (Vertiefung).

---

## Card-Metadaten

- **Slug:** `miniatur-bemalen`
- **firstQuestType:** `first-choice`
- **Einstieg:** Miniatur-Bemalen ist etwas für dich, wenn du gerne handwerklich arbeitest – und Stunden vor einer einzigen kleinen Sache verbringen kannst, ohne dass dir langweilig wird.

---

## Outcome Groups *(intern, bei first-choice teilweise nicht sichtbar)*

### og-bemalen-pur
- **Label:** Bemalen pur
- **Kurzbeschreibung:** Kunsthandwerk-Motivation. Das Bemalen selbst ist das Ziel.
- **profileTagsBoost:** `Handwerk`, `Solo`, `Detail`, `Kunst`
- **Q05-Empfehlung:** Reaper Bones — Almaran the Gold (oder vergleichbare Helden-Figur)

### og-dnd-begleitung
- **Label:** D&D-Begleitung
- **Kurzbeschreibung:** Die Miniatur dient dem Rollenspiel; Bemalen ist Mittel zum Zweck mit eigenem Wert.
- **profileTagsBoost:** `D&D`, `Rollenspiel`, `Charakter`
- **Q05-Empfehlung:** WizKids Nolzur's Marvelous Miniatures (passend zur D&D-Klasse oder generisch Mensch-Magier/Paladin)

### og-warhammer
- **Label:** Warhammer
- **Kurzbeschreibung:** System-Faszination. Das Universum trägt das Hobby.
- **profileTagsBoost:** `Warhammer`, `System`, `Armee`, `Lore`
- **Q05-Empfehlung:** Combat Patrol einer einfarbigen Armee — Ultramarines (40K), Blood Angels (40K), Stormcast Eternals (AoS)

### og-historisch
- **Label:** Historisch
- **Kurzbeschreibung:** Epochales Interesse. Antike, Mittelalter, Napoleonik.
- **profileTagsBoost:** `Geschichte`, `Realismus`, `Uniform`
- **Q05-Empfehlung:** Wargames Atlantic — Römer (Legionaries) oder Wikinger

### og-inspiriere-mich *(Dominant)*
- **Label:** Inspiriere mich!
- **Kurzbeschreibung:** Default-Pfad bei „weiß noch nicht genau".
- **profileTagsBoost:** `Handwerk`, `Anfänger`, `Didaktisch`
- **Q05-Empfehlung:** Reaper Bones „Learn to Paint Kit" — starte mit der Magier-Figur

---

## Quest 01 — Find deinen Einstieg

**Typ:** `first-choice` · **Phase:** verstehen · **Dauer:** 2–4 Min

### Eine Frage statt zwei (first-choice)

**Was zieht dich am ehesten an?**

| Option | Text | outcomeGroupKey |
|---|---|---|
| A | „Das Bemalen selbst. Kleine, detaillierte Arbeit klingt für mich nach Entspannung." | `bemalen-pur` |
| B | „Ich spiele D&D oder denke darüber nach — meine eigene Figur selbst bemalt zu haben wäre besonders." | `dnd-begleitung` |
| C | „Warhammer fasziniert mich seit Längerem — das ganze Universum, nicht nur das Bemalen." | `warhammer` |
| D | „Historische Welten — Antike, Mittelalter, Napoleonik. Eine Reihe Soldaten in Uniform." | `historisch` |
| E | „Inspiriere mich — ich weiß noch nicht genau, in welche Richtung." | `inspiriere-mich` |

### Pfad B — Reference Examples (optional)

| Beispiel | outcomeGroupHints |
|---|---|
| Schon mal eine Warhammer-Figur gesehen | `warhammer: 0.7` |
| Kenne D&D-Minis aus Computerspielen | `dnd-begleitung: 0.7` |
| Modellbau in der Kindheit (Flugzeuge, Schiffe) | `bemalen-pur: 0.6`, `historisch: 0.4` |
| Male allgemein (Aquarell, Acryl, künstlerisch) | `bemalen-pur: 1.0` |
| Schon mal einen Pinsel mit Ziel zu malen | `bemalen-pur: 0.6`, `inspiriere-mich: 0.4` |

### Inspiriere mich!

> **Reaper Bones „Learn to Paint Kit"** — starte mit der Magier-Figur (~40 €). Drei Miniaturen, didaktische Reihenfolge, alles Material.
>
> Grund für die Magier-Figur zuerst: **vier verschiedene Oberflächen auf einer Figur** — Haut, Stoff, Holz (Stab), Metall (Schmuck). Kompakte Vokabel-Übung. Werwolf und Skelett kommen danach.

---

## Quest-Pfad (Default = Inspiriere mich / Bemalen pur, 14 Quests)

### Phase 1 — Verstehen

#### Q02 — Schau einer Maler:in über die Schulter
`watch` · 15–20 Min · social: none

Bevor du Material kaufst, schau, wie eine vollständige einfache Miniatur entsteht — Sequenz: zusammenbauen → grundieren → basecoat → wash → drybrush → highlights → base.

**Aufgabe:** Beginner-Tutorial schauen.

**Squidmar Miniatures** — kanadischer Maler, ruhig, klar. Such „How to paint your first miniature".

**Doctor Faust's Painting Clinic** — Veteran. Such „Reaper Bones Painting Tutorial".

**Marco Frisoni** — italienischer Maler, sehr produktiv.

Achte auf: Wie hält die Maler:in den Pinsel (nicht wie Bleistift). Wie viel Farbe auf dem Pinsel (weniger als du denkst). Zeit pro Technik (Drybrushing in Sekunden, Highlights können 30 Min dauern).

### Phase 2 — Einstieg

#### Q03 — Besorg dir Material und erste Miniatur
`acquire` · 30–60 Min · social: none

Miniatur-Bemalen hat ein Upsell-Problem. Du kannst leicht 200 € ausgeben, bevor du den ersten Pinselstrich gemacht hast. Du brauchst nichts davon.

**Aufgabe:** Grundausstattung besorgen.

**Was wirklich nötig ist (~70 €):**
- 3 Pinsel (Größe 0, 1, 2), Army Painter oder Citadel. ~20 €
- 6 Farben (Hautton, Braun, Rot, Schwarz, Weiß, Metallic). ~20 €
- Primer-Spray, schwarz. ~12 €
- Wash (Agrax Earthshade). ~6 €
- Brush Soap (Masters Brush Cleaner). ~8 €

**Plus erste Miniatur** (5-15 €).

**NICHT brauchen:** Airbrush, 50 Farben, Magnifying Glasses, Setting-Spray, Layer-Mediums.

**Variants:**
- *Bemalen pur:* Reaper Bones — Almaran the Gold (weiche Kunststoff-Figur, verzeiht Anfängerfehler, 5-8 €). Gesamtkosten ~58 €.
- *D&D-Begleitung:* WizKids Nolzur's — passend zur D&D-Klasse falls vorhanden, sonst Mensch-Magier oder Paladin. 4-6 € pro Figur. Gesamtkosten ~55 €.
- *Warhammer:* Vor dem Kauf entscheiden 40K oder Age of Sigmar (YouTube „Warhammer 40K lore in 5 minutes" / „Age of Sigmar setting"). Combat Patrol ~150 € (8-10 Modelle) ODER 5er-Truppen-Box + Paints+Tools Starter ~80 € minimal. Einfarbige Armee: Ultramarines (blau), Blood Angels (rot), Stormcast Eternals (gold).
- *Historisch:* Wargames-Atlantic-Sprue (Römer oder Wikinger, ~25 €) + Vallejo Model Color (historische Farben, ~30 €) + Osprey-Monografie zur Epoche (~15 €).

#### Q04 — Bereite deinen Arbeitsplatz vor
`action-create` · 15–30 Min · social: none

Ein guter Arbeitsplatz ist die Hälfte des Hobbys.

**Aufgabe:** Sieben Dinge in greifbarer Nähe platzieren.

1. **Unterlage** — Schneidematte oder alte Tischdecke.
2. **Lampe** — neutralweißes Licht von schräg oben. LED-Schreibtischlampe (~20 €).
3. **Zwei Wasserbecher** — sauber + dreckig.
4. **Palette** — Eierkarton tut's. Oder Wet Palette (~15 €).
5. **Tücher / Küchenrolle** — fusselarm.
6. **Miniatur-Halterung** — Korkpfropfen mit Heißkleber, Filmdose, oder Citadel Painting Handle (~12 €).
7. **Farben + Pinsel sortiert** — Farben nach Verwendungsreihenfolge, Pinsel nach Größe.

Wenn alles steht: 2-Min-Setup statt 20-Min-Vorbereitung jedes Mal.

### Phase 3 — Spielen (Techniken einzeln)

#### Q05 — Zusammenbauen
`action-create` · 15–30 Min · social: none

**Aufgabe:** Miniatur clippen, Mold Lines entfernen, ggf. zusammenkleben.

Reaper Bones entfällt zusammenkleben (Einzelfigur). Bei Citadel/Wargames Atlantic erster echter Schritt.

1. **Aus Sprue clippen** mit Knipszange. 2 mm Abstand halten.
2. **Mold Lines entfernen** mit Bastelmesser oder Feile.
3. **Zusammenkleben** (Plastikkleber bei Plastik, Sekundenkleber bei Resin/Metall).

Pose: einfache wählen, keine übermäßigen Drehungen.

Auf Painting Handle kleben.

#### Q06 — Grundieren
`action-create` · 15–90 Min · social: none

Grundierung sorgt für Farbhaftung. Nicht verhandelbar.

**Aufgabe:** Miniatur grundieren, 30+ Min trocknen lassen.

**Spray-Primer** (schnell): Miniatur draußen oder gut belüftet, Dose 20-25 cm entfernt, gleichmäßige Bewegungen, alle Seiten.

**Brush-on Primer** (langsamer, drinnen möglich): Vallejo Surface Primer oder Citadel Wraithbone, mit Pinsel Größe 1 sehr dünn auftragen.

**Schwarz oder Weiß?** Für erste Miniatur: schwarz. Verstärkt Schatten, verzeiht Fehler.

#### Q07 — Basecoat
`action-create` · 30–60 Min · social: none

Erste echte Farbschicht. Grundfarben für jeden Bereich.

**Aufgabe:** Miniatur in Grundfarben anlegen.

**Drei Prinzipien:**
- **Verdünn die Farbe.** Wie Milch, nicht wie Joghurt.
- **Arbeite bereichsweise.** Eine Farbe nach der anderen — Haut, dann Stab, dann Stoff.
- **Geh über Konturen hinaus.** Korrigier mit der angrenzenden Farbe in der nächsten Runde.

**Reihenfolge für Magier:** Haut (Bugman's Glow) → Stoff (Mephiston Red) → Lederteile (Mournfang Brown) → Holz/Stab → Metall (Leadbelcher).

Miniatur sieht nach Basecoat *flach* aus. Normal — Wash kommt als erste Magie.

#### Q08 — Wash
`action-create` · 15–30 Min · social: none

Erste echte Magie. Du verstehst es, wenn du es siehst.

**Was:** Sehr verdünnte dunkle Farbe, fließt in Vertiefungen, tont sie dunkler. Auf Erhebungen bleibt sie kaum hängen.

**Aufgabe:** Wash auftragen, Stunde trocknen.

1. Wash ist im Topf perfekt verdünnt.
2. Mittelgroßer Pinsel (Größe 1-2), großzügig auftragen.
3. Zu große Lachen mit trockenem Pinsel absaugen.

**Welcher Wash:** **Agrax Earthshade** (braun, universell) — wenn du nur einen kaufst. **Nuln Oil** (schwarz) für Metalle.

Wow-Moment: flache Miniatur bekommt dreidimensionale Tiefe. Du hast sehr wenig getan dafür.

#### Q09 — Drybrush
`action-create` · 15–30 Min · social: none

Zweite Magie. Wash gibt Schatten, Drybrush gibt Highlights.

**Was:** Pinsel in helle Farbe, fast alles abstreifen, leicht über Miniatur bürsten. Farbe setzt sich nur auf Erhebungen ab.

**Aufgabe:** Drybrush auf Texturen anwenden.

1. Farbe 2-3 Töne heller als Basisfarbe.
2. Pinsel Größe 1 eintauchen, 10-15× an Küchenrolle abstreichen — kaum noch Farbe sichtbar.
3. Leicht bürsten. Nicht streichen.

**Wo es funktioniert:** Stoff/Falten, Fell/Haare, Steine/Erde, Rüstung/Metall.
**Wo nicht:** Glatte Flächen, Gesichter.

Nach Drybrushing klickt das Hobby für viele Maler:innen.

#### Q10 — Highlights setzen
`action-create` · 30–60 Min · social: none

Drybrush macht weiche Highlights. Echte Highlights sind kleiner, präziser — dorthin, wo Licht direkt hinkommen würde.

**Aufgabe:** Gezielte Highlights auf 5-8 Stellen.

1. Pinsel Größe 0.
2. Farbe deutlich heller als Drybrush.
3. Pinsel eintauchen, an Küchenrolle abstreichen (weniger trocken als Drybrush).
4. Gezielte Striche, nicht bürsten — wo die Erhebung am höchsten ist.

**Konzepte:**
- **Licht von oben:** Schulter ja, Brust nein. Stirn ja, Kinn nein.
- **Edge Highlighting:** feiner Strich entlang einer Kante. Optional für erste Miniatur.
- **Weniger ist mehr.**

Highlights brauchen Übung. Erste Miniatur wird nicht ganz sitzen. Zehnte besser.

#### Q11 — Base finishen
`action-create` · 15–30 Min · social: none

Sockel verwandelt Figur in fertige Miniatur.

**Aufgabe:** Sockel gestalten und Rand bemalen.

**Drei Prinzipien:**
- Sockel gibt Kontext (Sand, Steine, Gras).
- **Sockelrand MUSS bemalt werden.** Ohne sieht es immer unfertig aus.
- Einfach genügt am Anfang.

**Standardlösung:**
1. Weißleim auf Sockel-Oberseite.
2. Sand aufstreuen, Stunde trocknen.
3. Überschuss abklopfen.
4. Sand bemalen — braun + helleres Drybrush.
5. Static Grass auftragen (optional, ~5 €).
6. Sockelrand schwarz oder dunkelbraun.

Fertig.

#### Q12 — Reflexion
`reflect` · 5 Min · social: none

**Aufgabe:** Drei Fragen am Tag nach Fertigstellung.

**1. Welche Technik hat geklickt?** *Wash, Drybrush, Highlights — was hat dir die meiste Freude gemacht?*

**2. Welche Technik war frustrierend?** *Wo solltest du in der nächsten Miniatur fokussierter üben?*

**3. Willst du eine zweite?** *Ehrlich. Manche lernen nach einer Miniatur, dass das Hobby nichts für sie ist.*

### Phase 4 — Vertiefen

#### Q13 — Zweite Miniatur
`action-create` · variabel · social: none

Zweite Miniatur ist immer schneller. ~30-40% Zeitersparnis.

**Aufgabe:** Zweite Miniatur bemalen, mit gezieltem Fokus.

**Optionen:**
- **Neue Herausforderung.** Magier war menschlich → nimm Werwolf (Fell). Krieger trug Robe → nimm Plattenrüstung (Metall).
- **Fokus auf frustrierende Technik.** Highlights schwer gefallen → bewusst üben.
- **Neue Technik versuchen.** Edge Highlighting, Zenithal Priming.

**Nicht tun:** Komplexes Modell (30 Details, Vehicle, Monster). Bleib bei vergleichbarer Größe.

#### Q14 — Find deine Community
`social-organize` · 15–30 Min · social: low

**Aufgabe:** Eine konkrete Community-Anlaufstelle nutzen.

**r/minipainting.** Bekannt für Freundlichkeit gegenüber Einsteiger:innen. Lad erstes Foto hoch, „First miniature, looking for feedback".

**Instagram/YouTube.** Hashtags #minipainting, #warhammer40k. 2-3 Maler:innen folgen — als Inspiration, nicht Maßstab.

**YouTube für Vertiefung:** Squidmar Miniatures, Doctor Faust's Painting Clinic, Vince Venturella, Tabletop Minions / Atom Smasher.

**Lokale Painting-Stammtische.** Such „Painting Stammtisch [deine Stadt]". Oft Discord oder Facebook.

#### Q15 — Geh in die Tiefe
`bridge` · variabel · social: none

**Aufgabe:** Vertiefungsrichtung wählen, recherchieren, nächsten Schritt planen.

**Eine Technik vertiefen:** Edge Highlighting (Vince Venturellas Tutorial), Glazing (sanfte Übergänge, braucht Wet Palette), Object Source Lighting (Lichtquellen in der Miniatur — sehr schwer, sehr effektvoll).

**Spezifische Welt einsteigen:** Warhammer 40K Combat Patrol (~150 €), D&D-Miniaturen-Sammlung, historische Linie (Wargames Atlantic).

**Miniaturen als Skulpturen:** Display Painting. Roman Lappat, Sergio Calvo Rubio, Karol Rudyk — 50+ Stunden pro Miniatur, Wettbewerbsniveau.

**Mit den Händen bauen:** Conversion und Scratch-Building. Green Stuff für eigene Elemente.

**Auf den Spieltisch:** Tabletop-Spiele — Warhammer 40K, Age of Sigmar, Bolt Action, Frostgrave. Dein Hobby wird sozial.

---

## Closing Bridge (card.closingBridge)

Miniatur-Bemalen ist eines der wenigen modernen Hobbys, in dem reine Handarbeit ein sichtbares, dauerhaftes Ergebnis erzeugt. Was du in den nächsten Jahren bemalst, wirst du in zehn Jahren noch im Regal stehen sehen.
