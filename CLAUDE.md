# Side Quest Society

## Externer Claim
> „Dein nächstes Hobby kennst du noch nicht."

## Interne Prämisse
> „Für jede Leidenschaft gibt es eine tiefere Ebene. Side Quest Society zeigt dir wo."

## Projektmission
Eine Webplattform + Community, die Menschen hilft, neue Hobbys zu entdecken – solche, die zu ihren bestehenden Interessen passen, von denen sie aber nie gedacht hätten, dass sie dazu passen.
Ziel: Kein Appell um Akzeptanz – sondern Neugier wecken und einen natürlichen Einstieg ermöglichen.

---

## Primärer Zielnutzer: „Der Komplexe"
- Hat bereits affine Interessen (Schach, Strategie, Serien, History-Podcasts, etc.)
- Identifiziert sich **nicht** als Nerd
- Braucht keine Überzeugung – sondern eine Brücke zu bekannten Interessen
- **Ton:** Nicht „Nerd-Sein ist okay" – sondern „du machst das eigentlich schon"
- **Kein Nerd-Vokabular** im Einstieg – erst wenn der Nutzer drin ist

## Das Problem, das wir lösen
**Externe Barrieren:** Klischees, gesellschaftliche Abwertung, fehlende Sichtbarkeit moderner Nerd-Identitäten.
**Interne Barrieren:** Gatekeeping in Communities, komplexe Einstiegshürden, implizite Erwartungen.
Wir bauen eine Brücke zwischen zwei Welten, die sich gegenseitig misstrauen.

## Wettbewerbslandschaft
Kein direkter 1:1-Wettbewerber identifiziert. Der Markt ist fragmentiert:
- **Hobby Finder / QuizExpo** – rein funktionale Quiz-Tools, kein Nerd-Fokus, kein Einstiegssystem
- **Reddit / BoardGameGeek** – tiefe Community, aber einschüchternd für Einsteiger, starkes Gatekeeping
- **YouTube** – Tutorials vorhanden, kein kuratierter Einstiegspfad

**USP:** Einzige Plattform die Matching + konkreten Einstieg + Community kombiniert, mit explizitem Fokus auf „Der Komplexe".

---

## Personalisierungssystem (zentrales Feature, ✅ implementiert)

Der Einstiegspunkt der Plattform ist das Matching, nicht die Card.

**Flow:**
1. Nutzer landet auf der Startseite
2. Interaktiver Onboarding-Quiz (5 Fragen, ~2 Minuten) – startet sofort, kein Intro-Screen
3. Antworten generieren ein vielschichtiges Tag-Profil (5–7 Tags pro Antwort)
4. Tag-Profil matcht gegen Card-`matchTags` → Empfehlungen mit Resonanz-Score
5. Browsing aller Cards (Archiv) bleibt immer als Alternative verfügbar

**Aktuelle Quiz-Fragen (in Sanity, editierbar):**

| Frage | Antwortoptionen |
|---|---|
| Was machst du, wenn du einen freien Abend hast? | Serie/Film, Buch/Podcast, Spielen, Kreativ, Freunde |
| Was fasziniert dich mehr? | Komplexe Geschichte, Strategisches Problem, Welt erkunden, Erschaffen |
| Wie lernst du am liebsten? | Ausprobieren, Zuschauen dann nachmachen, Alles verstehen, Mit anderen |
| Was motiviert dich bei einem Hobby? | Entspannung, Herausforderung, Soziale Verbindung, Kreativer Ausdruck |
| Wie viel Zeit investierst du? | Spontan, Regelmäßig, Intensiv |

> Sowohl Fragen, Antworten als auch Tags pro Antwort sind im Sanity Studio voll editierbar – kein Code-Deploy nötig.

---

## Tagging-System (kritische Architekturanforderung)

**Wichtig:** Tags sind vielschichtig – keine 1:1-Zuordnung (Antwort → ein Tag → ein Hobby).
Stattdessen: Jede Antwort erzeugt mehrere Tags. Die Summe aller Tags über den Quiz hinweg ergibt ein Profil, das überraschende Matches ermöglicht.

**Beispiel:**
- Antwort „Serie/Film schauen" → Tags: `Narrativ`, `Weltenbau`, `passiv`, `visuell`, `Entspannung`
- Antwort „Komplexe Geschichte" → Tags: `Narrativ`, `Charaktertiefe`, `Emotion`, `Weltenbau`, `Tiefgang`
- → Überraschender Match: Solo-RPGs (nicht zwingend D&D oder Anime)

**Tag-Dimensionen pro Card (im Sanity-Schema strukturiert):**
- Themenwelt (Fantasy, Japan, Sci-Fi, …)
- Mechanik (Storytelling, Strategie, Sammeln, …)
- Motivation (Kreativität, Wettbewerb, Entspannung, …)
- Sozialer Modus (Solo, Gruppe, Online, …)
- Zeittyp (Spontan, Regelmäßig, Intensiv)
- Einstiegshürde (niedrig, mittel, hoch)
- Lernstil (visuell, hands-on, theoretisch, sozial)

Zusätzlich: **`matchTags`** als flache Liste – das ist das Feld, gegen das die Quiz-Antworten gematcht werden. Aktuelle Cards haben 19–23 matchTags pro Card.

> ⚠️ Jede Card muss vor dem Launch vollständig und sorgfältig getaggt sein – das ist die Grundlage des gesamten Matching-Systems.

## Matching-Logik (✅ implementiert)
- **Aktuell:** Regelbasiert. Score = `|userTags ∩ cardTags| / |cardTags|`
- **Architektur:** Bewusst einfach, aber Embedding-kompatibel für spätere Erweiterung
- **Anzeige:** Resonanz in Prozent + erklärende Tag-Liste („Resonanz durch: Narrativ, Solo, Tiefgang…")

---

## Kernformat: Side Quest Cards (✅ implementiert)

Jede Card hat diese feste Struktur:

1. **Einstieg** – „[Hobby] ist etwas für dich, wenn du …" → Brücke zu bekannten Interessen
2. **Bewertungssystem** – standardisierte Kategorien (Sidebar):
   - Spielerzahl
   - Einstiegsflow
   - Zeittyp
   - Kreativer Ausdruck
   - Komplexität
   - Finanzielle Einstiegshürde (€)
3. **Inhaltlicher Einstieg** (`inhalt`) – Was ist das? Warum macht es Spaß?
4. **Empfohlene Produkte** – kuratierte Affiliate-Empfehlungen mit Amazon-Tag `sideq-21`
5. **Medienintegration** – YouTube Videos
6. **Creator Layer** – Gastautor:innen mit persönlichen Tipps (optional)
7. **Quest-System** – sequentielle Schritt-für-Schritt-Heranführung

### Quest-System (v1 — wird durch v2 abgelöst)

> ⚠️ **Diese v1-Architektur wird durch die unten dokumentierte Quest-Architektur v2 abgelöst.** v1 bleibt vorerst aktiv im Frontend, ist aber bereits konzeptionell überholt. Siehe Abschnitt „Quest-Architektur v2" weiter unten.

Jede Card hat 5 Quests, die sequenziell freigeschaltet werden:
- Aktuelle Quest: voll expandiert mit Beschreibung, Tipps, Videos, Produkten, Community-Link
- Abgeschlossene Quest: kollabiert mit Häkchen
- Gesperrte Quest: gedimmt mit Schloss-Icon

Fortschritt wird per **localStorage** gespeichert (über `useUserProgress` Hook abstrahiert – auth-ready für späteren Account-basierten Switch ohne UI-Änderungen).

### Aktuelle Cards (✅ 6 veröffentlicht)

| Card | Funktion | Slug |
|---|---|---|
| Dungeons & Dragons | Herzstück / Glaubwürdigkeit | `dungeons-and-dragons` |
| Magic: The Gathering | Struktur & Strategie | `magic-the-gathering` |
| Anime | Mass Appeal & Einstiegstor | `anime` |
| Moderne Brettspiele | Strategy-Bridge für „Der Komplexe" | `moderne-brettspiele` |
| Miniatur-Bemalen | Kreatives Solohobby, hohe Quest-Tiefe | `miniatur-bemalen` |
| Solo-RPGs | Narratives Solohobby, niedrige Einstiegshürde | `solo-rpgs` |

---

## Tech-Stack (✅ implementiert)

| Layer | Technologie | Notiz |
|---|---|---|
| Frontend | **Next.js 16.2** (App Router, Turbopack) | Achtung: Breaking Changes vs. älteren Versionen – siehe `frontend/AGENTS.md` |
| Styling | **Tailwind CSS v4** (inline `@theme`-Block) | Kein separates `tailwind.config` – Tokens direkt in `globals.css` |
| CMS | **Sanity.io** (Project: `uctk51pk`, Dataset: `production`) | Studio embedded unter `/studio` |
| Icons | **lucide-react** | Schematic-Editorial-Stil, 1.5px stroke |
| Fonts | **Fraunces** (Display) + **Inter** (Body) | via `next/font/google` |
| Auth | **localStorage** (vorerst) | Über `useUserProgress` Hook abstrahiert – Switch zu Account-basiert ohne UI-Refactor möglich |
| Hosting | **Vercel** (geplant) | Noch nicht deployed |

---

## Design-System: „Editorial Restraint mit dezenter Wärme"

**Brand-Direction:** Editorial-getrieben (The Atlantic, Substack, A24, Linear) – nicht Nerd-Subkultur (Reddit, Twitch, GameStop). Magazin, nicht Marketplace.

### Farbpalette

| Rolle | Wert | Verwendung |
|---|---|---|
| Background | `#0F0E0C` (warmes Schwarz) | Body |
| Surface | `#1A1816` | Cards |
| Surface elevated | `#221F1C` | Hover-States |
| Border | `#2A2724` | Sichtbar |
| Border subtle | `#1F1D1B` | Trenner |
| Foreground | `#EDE8DF` (warmes Off-White) | Body Text |
| Foreground muted | `#8A8278` | Sekundärtext |
| Foreground subtle | `#5A544C` | Eyebrow, Labels |
| **Accent** | `#C9A961` (gedämpftes Gold) | CTAs, Highlights, Resonanz |
| Accent hover | `#D9BA72` | Hover-State |

### Typografie

- **Headlines:** Fraunces (Variable Serif, opsz + SOFT Axes) → `font-display` + `tracking-tight`
- **Body:** Inter (mit Stylistic-Sets ss01, cv11) → Default
- **Numerale:** Tabular, Lining-Numerals → `.numeral` Klasse für Inhaltsverzeichnis-Optik (01, 02, 03)
- **Lesebreite:** max 65 Zeichen (`max-w-[65ch]`) im Body
- **Lineheight:** 1.75 für Long-Form, 1.05 für Display-Headlines

### Komponenten-Konventionen

- `rounded-lg` / `rounded-xl` (nicht `rounded-2xl`) – sophistizierter
- Borders statt Shadows – auf Dark-Backgrounds eleganter
- Subtle Hover-States: Border-Farbe wechselt, kein Lift, kein Scale
- Eyebrows: `text-[11px] uppercase tracking-[0.2em]` + Foreground-Subtle

### Iconographie

- **Lucide-Icons** statt Emojis – schematisch, 1.5px stroke
- UI-Icons: 12–16px, monochrom in `--foreground` oder `--accent`
- Quiz-Antwort-Icons: 20–32px in `--accent`
- Mapping in `src/lib/quizIcons.tsx` (Keyword-basiert auf Antwort-Label)

### Microcopy (Editorial-Tone)

| Funktion | Wording |
|---|---|
| CTA Homepage | „Finde deine neue Sidequest" |
| Cards-Liste | „Im Archiv stöbern" |
| Match-Anzeige | „Stärkste Resonanz" / „Ebenfalls in deinem Profil" |
| Match-Erklärung | „Resonanz durch: …" |
| Card-CTA | „Side Quest beginnen" |
| Quest-Abschluss | „Quest abschließen" |
| Creator | „Aus erster Hand" |

### Bildsprache (Vorschlag, noch nicht produziert)

- **Standard:** Keine Bilder. Typografisch starker Hero, Editorial-Layout.
- **Ausnahme:** Schematische Single-Stroke-SVG-Illustrationen pro Quest, **nur** wenn Erklärungswert.
  Beispiel: Drybrushing-Technik (ja). „BGG-Profil erstellen" (nein).
- **Stil:** 1.5–2px Stroke, monochrom in `--accent`, max 240×180px.
- **Phase 1:** handgecodete SVGs für 5–8 erklärungsbedürftige Quests
- **Phase 2:** Style-Prompt-basierte KI-Generation
- **Phase 3:** Dedizierte:r Illustrator:in (erst bei Traffic)

---

## Quest-Architektur v2 (Spezifikation, noch nicht implementiert)

Die v1-Quest-Architektur (5 sequentielle Quests pro Card, statisches Skelett) hat im konzeptionellen Stresstest mehrere Cards strukturell nicht getragen. Dieser Abschnitt ist die vollständige Spezifikation der überarbeiteten Architektur.

### Warum v2

Drei Probleme der v1-Architektur:

1. **Audience-Divergenz innerhalb einer Card.** Viele Hobbys haben intern unterschiedliche Spielarten mit unterschiedlichen Zielgruppen (Brettspiele: Gateway vs Expert; Anime: Action vs Slice-of-Life vs Komplex; D&D: Narrativ vs Taktisch vs Exploration). Ein einziger sequentieller 5-Quest-Pfad versucht für alle gleichzeitig zu funktionieren und scheitert für jeden.
2. **Quests waren zu groß.** Eine Quest wie „Erstes Spiel besorgen und spielen" verbindet drei tatsächliche Schritte. Niedrigschwellige Fortschritts-Logik (kleine, oft abhakbare Schritte) ging dadurch verloren.
3. **Empfehlungen waren Optionsmenüs, nicht Beratung.** Drei Brand-Namen nebeneinander stellen den Nutzer vor genau die Auswahl-Lähmung, die das Tool eigentlich abnehmen soll.

### Sechs Kernprinzipien

1. **Mikro-Quests statt Makro-Quests.** 10–18 Quests pro Card, jede ein abgrenzbarer Schritt von 5 Minuten bis maximal einer Sitzung. Lieber mehr kleinteilige Quests als wenige große.
2. **Drei Quest-1-Typen.** Quest 1 ist nicht überall ein Subkategorie-Quiz — sie ist das, was die jeweilige Card als erste Klärung braucht.
3. **Begründete Empfehlung statt Optionsliste.** Jede Empfehlung benennt die konkrete Marke + das konkrete Item + die didaktische Begründung. Alternativen werden als Alternativen markiert, nicht als gleichwertige Optionen.
4. **Vier Phasen als universelles Skelett.** Verstehen → Einstieg → Spielen/Erleben → Vertiefen. Jede Card durchläuft alle vier, aber die Quest-Zahl pro Phase ist hobby-spezifisch.
5. **Brücke zurück zur Identität in Phase 4.** Die letzte Quest jeder Card („Geh in die Tiefe") verbindet das neue Hobby explizit mit bestehenden Interessen. Bsp. Anime → literarische Krimis, D&D → Tolkien/historische Settings, Brettspiele → Strategie-Tiefe in verwandten Hobbys.
6. **Subkategorisierung ist optional pro Card.** Cards mit homogenem inneren Erlebnis (z.B. Miniaturen, vermutlich Solo-RPGs) haben keine Subkategorien; ihre Q1 ist eine konkrete Erst-Entscheidung oder direkter Einstieg.

### Quest-1-Typen

| Typ | Wann | Wie es funktioniert |
|---|---|---|
| `subcategory-quiz` | Hobby hat unterschiedliche Spielarten | Reflexions-Quiz (Pfad A) + optional kuratierte Multi-Select (Pfad B) → Outcome Group → Empfehlung |
| `first-choice` | Hobby hat unterschiedliche Motivationen / Use-Cases | Motivations-Quiz → Empfehlung mit konkreter Marke + Item |
| `direct-content` | Hobby ist intern homogen | Quest 1 ist eine normale Content-Quest (z.B. „Was diese Welt eigentlich ist") |

**Pfad A (Reflexion) — bei `subcategory-quiz` und `first-choice`:**
2 Vignette-Fragen mit projektions-basierten Optionen. Nie „test and learn" (würde Aufwand voraussetzen, den die Plattform abnimmt). Nie Nerd-Vokabular. Erlebnis-Sprache statt Insider-Begriffe.

**Pfad B (Vorerfahrung) — optional pro Card:**
Kuratierte Multi-Select mit 6–10 bekannten Beispielen. Jedes Beispiel hat einen Tag-Vektor, der die Outcome-Group-Entscheidung mitbestimmt und das globale `matchTags`-Profil schärft (Cross-Card-Effekt). **Kein Freitext** in v1 (Mapping-Problem, Friction, Confidence-Probleme). Skip-Option ohne Gatekeeping-Untertöne: „Noch nichts davon — zeig mir den Einstieg."

**„Inspiriere mich!" als Default-Pfad:**
Statt einer passiven „Ich weiß nicht"-Option bietet jede Card mit Q1-Quiz einen aktiven „Inspiriere mich — du entscheidest, wo's los geht"-Pfad mit voller begründeter Empfehlung. Editorial-Anspruch: Die Plattform übernimmt für einen Moment die Verantwortung.

### Vier Phasen

| Phase | Funktion | Quest-Zahl (typisch) |
|---|---|---|
| **Verstehen** | Was ist das, wie sieht das aus, wie fühlt sich der Einstieg an | 3–4 |
| **Einstieg** | Konkrete Entscheidungen, Material/Zugang, soziale Organisation | 3–5 |
| **Spielen / Erleben** | Erste echte Erfahrung, Reflektion, zweite Erfahrung | 2–6 |
| **Vertiefen** | Community, zweites Projekt, Brücke zur Identität | 3–5 |

Quest-Zahl pro Phase ist card-spezifisch. Bei technik-getriebenen Hobbys (Miniaturen) wird Phase 3 fein granuliert (jede Technik = eine Quest). Bei erlebnis-getriebenen Hobbys gröber.

### Quest-Typen (10)

Quests haben einen `questType` der ihre Inhalts-Struktur bestimmt:

| Typ | Verwendung |
|---|---|
| `read` | Reiner Editorial-Text, 3–10 min |
| `watch` | Kuratiertes Video, eingebettet oder verlinkt |
| `decide` | Entscheidungs-Quest mit Empfehlung + Alternativen |
| `action-consume` | Aktive Erfahrung als Konsument (eine Folge schauen, eine Partie spielen) |
| `action-create` | Erschaffen (Charakter bauen, Modell bemalen) |
| `acquire` | Beschaffung (Spiel kaufen, Streaming-Setup, Material besorgen) |
| `social-organize` | Soziale Organisation (Gruppe finden, Mitspieler überzeugen) |
| `reflect` | Reflexion mit 3 Fragen — auch Daten-Hebel für globales Profil |
| `bridge` | Die finale Phase-4-Quest mit Brücke zur Identität |
| `subcategory-quiz` / `first-choice` | Nur Quest 1 |

Zusatzfelder pro Quest:
- `progressType`: `single-action` (eine Sitzung) vs. `multi-stage` (mehrere Checkpoints im selben Werk — z.B. Anime „Folge 1 → 3 → Serienende")
- `socialThreshold`: `none | low | medium | high` — bei high zeigt UI zusätzliche Wording-Hilfen und Community-Empfehlungen
- `estimatedDuration`: min/max in Minuten oder Stunden

### Outcome Groups (Subkategorien) — wo zutreffend

Outcome Groups sind die internen „Spielarten" einer Card. **Nutzerseitig benannt** bei `subcategory-quiz`-Cards (sichtbare Labels), **intern** bei `first-choice`-Cards (nicht sichtbar, nur logische Gruppierung).

Beispiele (durchgespielt):

| Card | Q1-Typ | Outcome Groups |
|---|---|---|
| Brettspiele | subcategory-quiz | Smart und zugänglich · Tiefe Strategie · Mit Freunden, viel Lachen |
| Anime | subcategory-quiz | Action und Spannung · Atmosphäre und Tiefgang · Komplex und erwachsen |
| D&D | subcategory-quiz | Geschichten und Figuren · Taktik und Entscheidungen · Welten und Entdeckung |
| Miniaturen | first-choice | Bemalen pur · D&D-Begleitung · Warhammer · Historisch · („Inspiriere mich!") |

Jede Outcome Group hat:
- `profileTagsBoost`: Tags, die bei Wahl ins globale User-Profil geboosted werden (beeinflusst Match-Scores anderer Cards)
- `recommendation`: die Q5-Empfehlung für diese Spielart

### Empfehlungs-Tiefe (kritische Editorial-Anforderung)

Jede Empfehlung in Q1, Q5 oder anderswo besteht aus:

1. **Category** — Marke oder Set („Reaper Bones", „Wingspan", „WizKids Nolzur's")
2. **Specific Item** — die konkrete Figur, Box, Ausgabe („Magier-Figur aus dem Learn-to-Paint-Kit", „deutsche Erstausgabe ohne Erweiterungen")
3. **Reasoning** — die editoriale Begründung *warum genau das* (didaktisch, ästhetisch, kontextuell)
4. **Access Links** — Wege zum Erwerb/Zugriff (Kauf via Affiliate, Brettspielcafé, Streaming, Bibliothek)
5. **Alternatives** — 1–2 Alternativen mit eigener Begründung *warum zweite Wahl*

> Das Tool ersetzt nicht den Marktplatz, sondern den kuratierten Freund, der einem das richtige Item zeigt und erklärt warum. Brand-Namen allein sind keine Empfehlung — sie sind nur eine Kategorie. Die Spezifität bis zum konkreten Item ist essentiell, weil „Der Komplexe" gerade dieses Wissen nicht hat.

### Partner-Strategie (Monetarisierung & Kooperationen)

Affiliate-Links und Partner werden über einen eigenen `partner`-Dokumenttyp zentral gepflegt — nicht hardcoded in einzelnen Recommendations. Vorteile:
- Tag-/URL-Änderungen an einer Stelle, nicht in Dutzenden Cards
- Neue Partner (Brettspielcafés, regionale Retailer, Inhalts-Partner) ohne Card-Edits
- Pausierung von Kooperationen via `isActive`-Flag
- Strukturierte Partner-Typen: `affiliate-merchant`, `content-partner`, `community-partner`, `retailer`

Recommendation-Access-Links referenzieren Partner + Produkt-ID; URL wird aus `partner.affiliateConfig.urlTemplate` gebaut. → Das Feature ist explizit so designed, dass Affiliate-Platzierungen und Partner-Einbindungen über das Backend pflegbar sind, ohne Code zu deployen.

### Sanity-Schema (Spezifikation)

**Drei Dokument-Typen:** `card` (erweitert), `quest` (neu), `partner` (neu).

**Wiederverwendbare Objekt-Typen:** `recommendation`, `recommendationAlternative`, `accessLink`, `outcomeGroup`, `question`, `option`, `referenceExample`, `questContent`, `socialHelper`, `variant`.

#### `card` — erweitert

Bestehende Felder bleiben: `title`, `slug`, `claim`, `inhalt`, `matchTags`, `structuredTags`, `sidebarRatings`, `youtubeVideos`.

Neu:
- `firstQuestType`: enum `subcategory-quiz | first-choice | direct-content`
- `outcomeGroups`: `outcomeGroup[]` (optional, nur bei Quiz-Typen)
- `reflectionQuestions`: `question[]` (optional, Pfad A für Q1)
- `referenceExamples`: `referenceExample[]` (optional, Pfad B für Q1)
- `inspireMeRecommendation`: `recommendation` (optional, der „Inspiriere mich!"-Default)
- `quests`: `reference[]` → quest-Dokumente, geordnet
- `closingBridge`: portableText (Editorial-Text der finalen Bridge-Quest)

Validierung:
- `subcategory-quiz`: `outcomeGroups` ≥2 mit Labels, `reflectionQuestions` ≥1
- `first-choice`: `outcomeGroups` ≥2 (Labels optional), `reflectionQuestions` ≥1
- `direct-content`: keine Q1-Felder Pflicht

#### `quest`

Eigenes Dokument (Wiederverwendung, individuelle URLs, Studio-Performance).

```
quest {
  title, slug
  card: reference
  phaseKey: enum [verstehen | einstieg | spielen | vertiefen | custom]
  customPhaseLabel: string (optional)
  order: number
  questType: enum (siehe oben)
  estimatedDuration: { min, max, unit }
  progressType: enum [single-action | multi-stage]
  socialThreshold: enum [none | low | medium | high]
  defaultContent: questContent
  variants: variant[]  (optional, pro outcomeGroup)
}
```

#### `partner` — neu

```
partner {
  name
  partnerType: enum [affiliate-merchant | content-partner | community-partner | retailer]
  logo
  baseUrl
  affiliateConfig: { tag, urlTemplate, attributionNote }
  defaultRegion: enum [DE | AT | CH | EU | global]
  notes: text (intern)
  isActive: boolean
}
```

#### `recommendation` — Objekt-Typ

```
recommendation {
  category: string         // "Reaper Bones"
  specificItem: string     // "Magier-Figur aus dem Learn-to-Paint-Kit"
  reasoning: portableText  // didaktisch + Editorial-Stimme
  pedagogicalNote: portableText (optional)
  image (optional)
  priceEstimate: string (optional)
  accessLinks: accessLink[]                     // ≥1
  alternatives: recommendationAlternative[]     // optional
}
```

#### `accessLink` — Objekt-Typ

```
accessLink {
  label: string                       // "Bei Amazon ansehen"
  url: url (optional)                 // direkter Link …
  partner: reference (optional)       // … oder via Partner
  partnerProductId: string (optional) // wird ins urlTemplate eingesetzt
  linkType: enum [purchase | stream | library | venue | external-info]
  price: string (optional, falls vom Partner-Default abweichend)
}
```

#### Weitere Objekt-Typen

- `recommendationAlternative`: kompakte Empfehlung mit `whyAlternative`-Begründung (ein Absatz: „Wenn dir … wichtiger ist, dann das hier — aber …")
- `outcomeGroup`: `key`, `label`, `shortDescription`, `profileTagsBoost`, `recommendation`
- `question` + `option`: für Reflexions-Quiz; Optionen haben gewichtete `outcomeGroupHints` (z.B. 0.7 für Tiefe Strategie, 0.3 für Smart und zugänglich) und `profileTagsBoost`
- `referenceExample`: `title`, `subtitle`, `image`, `profileTagsBoost`, `outcomeGroupHints`
- `questContent`: `body`, `videos`, `recommendation`, `reflectionPrompts`, `acquireOptions`, `socialHelpers`, `creationGuide`, `completionHint`
- `socialHelper`: `helperType` (`wording-template | community-link | venue-suggestion | tool`), `title`, `content`, `externalLink`
- `variant`: `outcomeGroupKey`, `content` (überschreibt defaultContent), `titleOverride` (optional)

### Frontend-Logik (drei neue Funktionen)

1. `scoreOutcomeGroup(answers, references)` — summiert gewichtete Stimmen aus Pfad A und Pfad B; liefert die führende Outcome Group.
2. `resolveQuestContent(quest, selectedOutcomeGroupKey)` — gibt `variants.find(v => v.outcomeGroupKey === selected)?.content ?? quest.defaultContent`.
3. `buildAccessUrl(accessLink, partners)` — wenn Partner referenziert, baut URL aus Template; sonst nimmt `url` direkt.

### UI-Anforderungen

- **Phasen-Gruppierung** als zweite Ebene im Card-View (4 Phasen mit jeweils 3–8 Quests darunter). Leere Phasen werden nicht gerendert.
- **„In Bearbeitung"-Status** zwischen offen und abgeschlossen für `acquire`- und `social-organize`-Quests, die real Tage/Wochen dauern können.
- **Multi-stage-Quests** brauchen Checkpoint-Anzeige (z.B. Anime: „Folge 1 ✓ — Folge 3 ✓ — Serienende ☐").

### Studio-UX-Empfehlungen

- Card-Editor mit eingebetteter, sortierbarer Quest-Liste (Custom Structure Builder)
- Variant-Editor mit Tab-Layout pro Outcome Group
- Recommendation-Inspector als Preview-Komponente (zeigt Empfehlung wie im Frontend)
- Partner-Quick-Add aus dem Recommendation-Editor heraus

### Beispiel-Pfade (vier Cards konzeptionell durchgespielt)

| Card | Quest 1 Typ | Outcome Groups | Quest-Zahl (Dominant-Pfad) |
|---|---|---|---|
| Brettspiele | subcategory-quiz | 3 | 14 (Tiefe Strategie) |
| Anime | subcategory-quiz | 3 | 15 (Komplex und erwachsen) |
| D&D | subcategory-quiz | 3 | 16 (Geschichten und Figuren) |
| Miniaturen | first-choice | 4 + Inspiriere mich | 18 (Bemalen pur) |

Die vollständigen Quest-Texte und Empfehlungs-Inhalte für diese vier Pfade liegen in den Konzept-Notizen vor und werden beim Implementation-Start als erste konkrete Sanity-Inhalte gepflegt.

### Migrations-Pfad

Bestehende Card-Felder bleiben unverändert; neue Felder sind alle optional. Schema kann sofort deployed werden, ohne dass bestehende v1-Cards brechen.

Editorial-Arbeit pro Card (nach Schema-Deployment):
1. `firstQuestType` setzen
2. `outcomeGroups` definieren (wo zutreffend)
3. `reflectionQuestions` schreiben
4. `referenceExamples` kuratieren (optional)
5. `inspireMeRecommendation` schreiben
6. Vollständigen Quest-Pfad als `quest`-Dokumente anlegen

Bestehende v1-Quest-Inhalte werden per `.mjs`-Migrationsskript zu neuen `quest`-Dokumenten überführt.

---

## Repository & Operations

**Repository:** https://github.com/lofterGIT/SidequestSociety
**Branch:** `main`
**Struktur:** Monorepo mit `frontend/` als Next.js-App. Root-Level: `CLAUDE.md`, `.gitignore`.

### Lokales Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Sanity-Werte eintragen
npm run dev   # → http://localhost:3000
```

### Sanity-Daten-Skripte

Im `frontend/`-Ordner liegen mehrere `.mjs`-Skripte zum Management der Sanity-Daten:

- `create-new-cards.mjs` – Cards in Sanity anlegen
- `fix-data.mjs` – Bestehende Cards updaten
- `fix-quiz-data.mjs` – Quiz-Fragen anlegen/aktualisieren
- `fix-quiz-subtitle.mjs` – Einzelne Quiz-Felder patchen

**Ausführung (Node 20+):**
```bash
node --env-file=.env.local <script>.mjs
```

Alle Skripte lesen `SANITY_API_TOKEN` aus `.env.local` – **niemals hartcodieren.**

### Sicherheit

- `.env.local` ist gitignored (auch `.env*` global im Root-`.gitignore`)
- API-Token mit **Editor**-Rechten (nicht Contributor – sonst keine Schreibrechte)
- Bei Token-Leak: revoken im Sanity Manage Console (sanity.io/manage), neuen erstellen, in `.env.local` eintragen

---

## Creator-Strategie
- Podcast-Bekanntheit als Türöffner
- Erster Kontaktansatz: Appell an Ambition – „Sei von Anfang an dabei und werde das Gesicht für [Hobby X]"
- Ersten Creator manuell einbinden, bevor ein System gebaut wird
- Kein Revenue Share / Affiliate vor vorhandenem Traffic

## Monetarisierungsstrategie
- **Kurzfristig:** Affiliate Links (Amazon-Tag `sideq-21`), Creator Traffic
- **Mittelfristig:** Sponsoring, Kooperationen
- **Langfristig:** Starter Kits, physische Side Quest Boxen, Plattform-Features

> ⚠️ Monetarisierung darf nie wie Verkauf wirken – immer wie Einstiegshilfe.

---

## Aktueller Projektstand

### ✅ Erledigt
- Brand: Konzept, Zielgruppe, Claim, Prämisse definiert
- Personalisierungssystem (Quiz + Tag-Matching) live
- Tagging-Architektur definiert und implementiert (strukturiert + flach)
- Matching-Logik (regelbasiert) implementiert
- Tech-Stack entschieden und aufgesetzt: Next.js 16 + Tailwind v4 + Sanity
- 6 Side Quest Cards veröffentlicht (D&D, Magic, Anime, Brettspiele, Miniatur-Bemalen, Solo-RPGs)
- Quest-System v1 mit sequenziellem Fortschritt (localStorage)
- Editorial-Design-System: Fraunces + Inter, gedämpftes Gold, Lucide-Icons, asymmetrisches Layout
- PortableText-Renderer mit eigener Editorial-Typografie
- Repository-Setup mit env-basierter Token-Verwaltung
- 5-Fragen-Quiz im Sanity Studio voll editierbar
- **Quest-Architektur v2 spezifiziert** (siehe oben): drei Q1-Typen, Mikro-Quests, vier Phasen, Outcome Groups, begründete Empfehlungen, Partner-Schema. Vier Cards konzeptionell durchgespielt (Brettspiele, Anime, D&D, Miniaturen)

### ❌ Offen
- **Quest-Architektur v2 implementieren** (Sanity-Schema + Frontend-Logik + Studio-UX) — höchste Priorität
- **Editorial-Content für v2 erstellen**: pro Card outcome groups, reflection questions, reference examples, inspireMe-Empfehlung, vollständiger Mikro-Quest-Pfad
- **Partner-Dokumenttyp aktivieren** für Affiliate- und Kooperations-Management
- Schematische Quest-Illustrationen (Phase 1: erste Test-Illustration anstehend)
- Sanity-Schema-Erweiterung um `illustration`-Feld pro Quest (offene Entscheidung, kann mit v2-Schema mitgehen)
- Vercel-Deployment
- User-Login / Auth-System (geplant: Switch von localStorage zu Account-basiert via `useUserProgress` Hook)
- Badges-System
- Test mit echten Nutzer:innen
- Creator-System: Auswahlprozess, Guidelines, Revenue Share
- Mehr Cards (jenseits der aktuellen 6)

---

## Nächste Schritte (priorisiert)

1. **Sanity-Schema v2 implementieren** — neue Dokumenttypen (`quest`, `partner`), Card-Erweiterung, alle Objekt-Typen (recommendation, accessLink, outcomeGroup, etc.) gemäß Spezifikation. Schema-Deployment ist non-breaking (alle neuen Felder optional).
2. **Frontend-Logik v2**: `scoreOutcomeGroup`, `resolveQuestContent`, `buildAccessUrl` implementieren. Card-View um Phasen-Gruppierung und Multi-Stage-Quest-Checkpoints erweitern.
3. **Studio-UX-Anpassungen**: Custom Structure Builder für Card+Quest-Verbindung, Variant-Tab-Editor, Recommendation-Inspector.
4. **Erste Card komplett auf v2 migrieren** — empfohlen: Brettspiele (durchgespielter Referenz-Pfad). Editorial-Content (outcome groups, reflection questions, reference examples, inspireMe-Empfehlung, vollständiger Mikro-Quest-Pfad) in Sanity pflegen.
5. **Weitere Cards auf v2 migrieren** (Anime, D&D, Miniaturen — Pfade durchgespielt).
6. **Erste Test-Illustration** (Drybrushing-Quest in Miniatur-Bemalen) – Stil validieren, ggf. parallel zu v2-Implementation.
7. **Vercel-Deployment** vorbereiten.
8. **Test mit echten Nutzer:innen** – Kernfrage: Verstehen sie sofort, was sie tun sollen?
9. **Ersten Creator manuell einbinden**.

---

## Offene Fragen
- Creator-System: Auswahlprozess, Guidelines, Revenue Share
- Onboarding-Quiz: finale Validierung mit echten Nutzer:innen ausstehend
- Auth-Migration: Wann Switch von localStorage zu Account-basiert? Welcher Provider (NextAuth, Clerk, Supabase)?
- Illustrationen: Eigenproduktion oder externe Illustrator:in beauftragen?

## Kritische Risiken
- **Tagging-Qualität:** Schlechte Tags = schlechtes Matching = kein USP
- **Fokusverlust:** Nicht gleichzeitig alles bauen
- **Balance:** Zu nerd-lastig → verliert Einsteiger. Zu mainstream → verliert Glaubwürdigkeit
- **Editorial vs Funktional:** Design-Anspruch („Quiet Authority") darf Conversion nicht abwürgen – CTAs müssen klar bleiben
