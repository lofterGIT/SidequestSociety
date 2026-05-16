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

## Aktueller Projektstand (Mai 2026)

### ✅ Erledigt — Foundation
- Brand: Konzept, Zielgruppe, Claim, Prämisse definiert
- Personalisierungssystem (Quiz + Tag-Matching) live
- Tagging-Architektur definiert und implementiert (strukturiert + flach + kanonische Tag-Listen für Outcome Groups)
- Matching-Logik (regelbasiert) implementiert: Score = `|userTags ∩ cardTags| / |cardTags|`
- Tech-Stack: Next.js 16 + Tailwind v4 + Sanity (Project `uctk51pk`)
- Editorial-Design-System: Fraunces + Inter, gedämpftes Gold, Lucide-Icons, asymmetrisches Layout
- PortableText-Renderer mit eigener Editorial-Typografie
- Repository-Setup mit env-basierter Token-Verwaltung
- 5-Fragen-Quiz im Sanity Studio voll editierbar
- `.mjs`-Skripte für Sanity-Daten-Management (alle Token-frei via `process.env`)

### ✅ Erledigt — Quest-Architektur v2 (komplett umgesetzt)
- **Sanity-Schema v2 deployed** — neue Dokumenttypen `quest` und `partner`, 11 wiederverwendbare Objekt-Typen (recommendation, accessLink, outcomeGroup, outcomeGroupHint, reflectionQuestion, reflectionOption, referenceExample, questContent, variant, recommendationAlternative, socialHelper). Card-Erweiterung um v2-Felder (firstQuestType, outcomeGroups, reflectionQuestions, referenceExamples, inspireMeRecommendation, quests-Refs, closingBridge). Non-breaking Migration: v1-Daten als JSON-Backup gesichert, v1-only-Felder aus Sanity-Dokumenten entfernt.
- **Frontend-Logik v2 implementiert** — `scoreOutcomeGroup`, `resolveQuestContent`, `filterQuestsForOutcomeGroup`, `suggestOutcomeGroupFromProfile` in `src/lib/questResolver.ts`. Pro-Card-Progress-Hook `useCardProgress` mit localStorage-Persistenz. Komponente `QuestSystemV2` als Client-Side-Orchestrator.
- **Alle 6 Cards auf v2 migriert mit task-orientierten Quests** — jede Quest enthält eine konkrete Handlung (kein pures Editorial), Reihenfolge folgt vier Phasen (Verstehen → Einstieg → Spielen/Erleben → Vertiefen):
  - **Moderne Brettspiele** (subcategory-quiz, 12 Quests, 3 Outcome Groups) — inkl. Brettspielcafé-Liste mit 8 DACH-Locations
  - **Anime** (subcategory-quiz, 11 Quests, 3 Outcome Groups) — multi-stage Watching mit Folgen-Checkpoints
  - **Dungeons & Dragons** (subcategory-quiz, 12 Quests, 3 Outcome Groups) — Gruppensuche mit LFG-Wording-Templates
  - **Magic: The Gathering** (subcategory-quiz, 11 Quests, 3 Outcome Groups) — MTG Arena als path-übergreifende Probier-Quest
  - **Miniatur-Bemalen** (first-choice, 14 Quests, 5 Motivationen) — jede Maltechnik als eigene Quest
  - **Solo-RPGs** (direct-content, 10 Quests, kein Q01-Quiz) — Ironsworn als kostenloser Einstieg
- **Interaktiver Q01-Quiz im Frontend** — Pfad A (Reflexionsfragen mit Vignetten), Pfad B (Reference Examples Multi-Select), Inspire-Me-Pfad mit Wingspan/Ironsworn/etc.
- **Sequenzieller Quest-Stream mit Erfolgsmomenten** — aktuelle Quest expandiert, abgeschlossene kollabiert mit Häkchen, gesperrte gedimmt mit Schloss; „Quest abschließen"-Button + Trophäen-Celebration am Ende
- **Variant-Resolver** — pro Outcome Group eigene Quest-Inhalte (z.B. Q05 Brettspiele: Castles of Burgundy vs. Azul vs. Just One); Skip-Variants für Pfade, die bestimmte Quests nicht brauchen
- **Plattform-Quiz ↔ Card-Q01 verknüpft** — `suggestOutcomeGroupFromProfile` matched die globalen Quiz-Tags gegen `profileTagsBoost` der Outcome Groups; bei klarem Sieger zeigt Pre-Suggestion-Screen statt direktem Quiz
- **Editorial-Markdown-Quellen** in `content/cards/*.md` für alle 6 Cards, synchron mit Sanity

### ✅ Erledigt — User-Preferences, Card-Dismissal, Reflection-Branching
- **`useUserPreferences`-Hook** mit `positiveTags` / `negativeTags` / `dismissedCards` (localStorage `sqs-user-preferences-v1`)
- **`CardDismissControl`-Modal** mit zwei Pfaden: „Kenne ich schon" (→ positive Tag-Boost) vs. „Mag ich nicht" (→ negative Tag-Penalty). Reaktivieren möglich.
- **Matching berücksichtigt Preferences**: Boost +0.2 / Penalty -0.3 pro Tag, dismissed Cards komplett ausgeschlossen.
- **Reflection-Branching umgesetzt**: `reflectionAbort`-Feld im `questContent`-Schema (Label + jumpToQuestOrder + preferenceSavePrompt). Alle 7 reflect-Quests befüllt mit didaktisch entschiedenen Jump-Targets und kontextspezifischer Präferenz-Speicherung (z.B. Anime Q06 nach 1 Folge: kein Save, Q09 nach kompletter Serie: Save).

### ✅ Erledigt — TF-IDF-Matching + Quiz-Tag-Rebalance
- **TF-IDF-Gewichtung**: Score = sharedWeight / √normWeight. Seltene Card-Tags zählen mehr als Allerwelts-Tags.
- **Active-Tags-Normalisierung**: nur Quiz-erreichbare Card-Tags fließen in den Nenner — verhindert Verzerrung durch „tote" Card-Tags.
- **Inflation-Filter**: Tags die in ≥ `floor(n/2)+2` Cards vorkommen → IDF=0 (vorher `+1`, bewusst gelockert damit Tags wie „Weltenbau" in 4/6 Cards noch Discriminationskraft behalten).
- **Quiz um 19 neue Tags erweitert** (Tiefgang, Reflexion, Wissen, Prozess, Hände, Logik, Verbindung, Gemeinschaft, Ausdruck, Neugier, Entdeckung, Rückzug, Buch/Podcast, Nachmachen, Beobachtung, Routine, Imagination, Perfektion, Optimierung) — damit auch Brettspiele / Miniaturen / Solo-RPGs im Matching gefunden werden, die vorher 0–1% Top-1 hatten.
- **Bugfix Solo-RPGs**: `niedrige-Einstiegshürde` (Bindestrich) → `niedrige Einstiegshürde` (Quiz-Konvention).
- **Aktuelle Verteilung** (TF-IDF, 960 Quiz-Kombinationen): Brettspiele 29%, Miniaturen 26%, Solo-RPGs 22%, D&D 17%, Magic 5%, Anime 1%. Anime-Schwäche ist kein Matching-Bug mehr, sondern strukturelle Tag-Überlappung mit Solo-RPGs.

### ✅ Erledigt — Quest-Stream-Subpage + Cross-Card-Discovery
- **Card-Detail (`/cards/[slug]`)** zeigt nur noch Editorial + Sidebar-Stats + Dismiss-Control; eigene CTA leitet zu `/cards/[slug]/quests`. Trennt Lese- von Tu-Erlebnis.
- **Quest-Subpage** ist isoliert vom Card-Editorial — voller Quest-Stream, eigene Header-Komponente.
- **Cross-Card-Empfehlungen** via `getRelatedCards` (IDF-gewichtete Tag-Überschneidung, dismissed Cards excluded) — werden im QuestSystemV2 nach Quest-Abschluss als „Diese Cards passen zu deinem Profil" gerendert.

### ✅ Erledigt — Mobile-First-Pass (Mai 2026)
- **Layout-Reihenfolge auf Card-Detail invertiert**: auf Mobile kommt der Editorial-Content zuerst, Sidebar (Stats, CTA, Dismiss) darunter. Auf `lg:` greift das klassische asymmetrische Layout.
- **Quest-Card-Paddings entdichtet**: `px-8` → `px-5 sm:px-8`, `pt-8` → `pt-6 sm:pt-8`, `py-7` → `py-6 sm:py-7` durchgängig in QuestSystemV2.
- **Quiz-Result-Cards**: Bild von `w-20` auf `w-16` auf Mobile, `p-7 gap-5` → `p-5 sm:p-7 gap-4 sm:gap-5`, Headline `text-2xl` → `text-xl sm:text-2xl`. Vorher waren auf 375px nur ~220px für Content übrig.
- **Cards-Liste**: Nummer-Spalte `w-8` → `w-6 sm:w-8`, Card-Titel `text-3xl` → `text-2xl sm:text-3xl`, Listen-Gap `gap-8` → `gap-4 sm:gap-8`.
- **Headline-Skala durchgängig responsive**: `text-4xl sm:text-5xl md:text-6xl` statt fixer Desktop-Größen.
- **Navigation**: Padding & Gap responsive (`px-5 sm:px-8`, `gap-5 sm:gap-8`).
- **viewport-Export** in `layout.tsx`: `width=device-width, initialScale=1, themeColor=#0F0E0C` — Brand-Farbe für Mobile-Status-Bar.
- **Touch-Targets**: alle primären CTAs ≥44px durch `py-3` / `py-4`.
- **Offen**: Lighthouse-Mobile-Score messen, Test auf echtem Endgerät (braucht Cross-Device-Setup).

### ✅ Erledigt — Supabase-Auth-Foundation (Phase A — Mai 2026)
**Auth-Provider-Entscheidung**: Supabase (statt NextAuth / Clerk), weil Auth + DB + RLS in einer Plattform und Free-Tier (50k MAU + 500MB DB) lange tragen.

Code-Foundation steht:
- `@supabase/supabase-js` + `@supabase/ssr` installiert
- `src/lib/supabase/client.ts` — Browser-Client für Client-Components
- `src/lib/supabase/server.ts` — Server-Client für RSC / Route-Handler (`await cookies()` für Next 16)
- `src/lib/supabase/proxy.ts` + `src/proxy.ts` — Next-16-Proxy (vormals `middleware.ts`) refresht Session-Cookies bei jedem Request
- `src/components/AuthProvider.tsx` — Client-Context mit `useAuth()` (gibt `user`, `session`, `supabase`, `loading`)
- `src/components/HeaderAuth.tsx` — Nav-Slot mit „Anmelden" oder User-Initial + Dropdown
- `/login` — Magic-Link-Form mit Loading-/Success-/Error-States
- `/auth/callback` — Token-Exchange GET-Route
- `/auth/signout` — POST-Route
- `.env.local.example` erweitert um `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- DB-Schema vorbereitet als SQL-Block für Supabase-Konsole: drei Tabellen (`user_progress`, `card_progress`, `user_preferences`) mit RLS-Policies + `updated_at`-Trigger

**Offen (Phase B)**: Hook-Migration (siehe ❌ Offen).

### ❌ Offen
- **Supabase Auth Phase B** — `useUserProgress` / `useCardProgress` / `useUserPreferences` auf Supabase-DB-Lesen/-Schreiben umstellen wenn `user` gesetzt. Beim ersten Login: localStorage-Inhalt einmalig in DB syncen und localStorage clearen. Optimistic Updates mit Rollback bei Fehler. *Effort: 2-3 Tage.*
- **Cross-Device-Test-Setup** — Cloudflare Tunnel (`cloudflared tunnel --url http://localhost:3000`) als HTTPS-Public-Tunnel; Supabase-Redirect-URLs entsprechend erweitern. Ermöglicht Magic-Link-Tests auf Mobile + Endgeräte-Layout-Validation. Alternativ ngrok. *Effort: 30 min.*
- **Lighthouse-Mobile-Score messen** und letzte Schwachstellen fixen (Ziel ≥85). Nach Cross-Device-Setup.
- **Analytics** — kein Funnel-Tracking. Plausible oder Posthog noch nicht entschieden.
- **Schematische Quest-Illustrationen** (Phase 1: erste Test-Illustration anstehend).
- **Sanity-Schema-Erweiterung um `illustration`-Feld pro Quest** (offene Entscheidung).
- **Vercel-Deployment** vorbereitet, aber nicht durchgeführt.
- **Test mit echten Nutzer:innen** — qualitative Interviews + quantitative Funnel-Analyse ausstehend.
- **Creator-System** komplett offen (Auswahlprozess, Guidelines, Revenue Share).
- **Katalog-Expansion** — aktuell 6 Cards, strukturell zu wenig (siehe Post-Mortem).

---

## Post-Mortem-Diagnose (hypothetisch nach 6 Monaten am Markt)

Strategische Bewertung: Wenn die Plattform 6 Monate live wäre und wenig zufriedene Nutzer:innen hätte, wären die Gründe vermutlich folgende. Diese Diagnose dient als Grundlage für die v3-Roadmap unten.

### Strukturelle Probleme

**Mathematischer Überraschungs-Mangel.** Der Claim „Dein nächstes Hobby kennst du noch nicht" verlangt einen Möglichkeitsraum, in dem genuine Empfehlungen entstehen können. Mit 6 Cards — fünf davon tabletop-adjacent — ist Überraschung strukturell ausgeschlossen. Für Bildungsbürger:innen unter 40 sind alle sechs Kategorien bekannt.

**Persona-Fata-Morgana.** „Der Komplexe" wurde nie validiert. Die beschriebene demografische Schicht (gehobener Bildung, kulturell anschlussfähig, ohne Hobby, mit Selbstreflexion über diese Lücke, bereit eine Plattform statt eines Freundes zu fragen) ist sehr schmal. Vermutlich 1-2% der erreichbaren Bevölkerung.

**Drei-fach-halb-Produkt.** Wir kombinieren Magazin-Tiefe (Editorial-Restraint, 30k+ Wörter pro Card), App-Mechanik (Sequenzielle Quests, Häkchen, Fortschritt) und Affiliate-Blog-Monetarisierung — bedienen aber keine dieser drei Zielgruppen ganz.

### Operationale Probleme

**Phase-1-Funnel kollabiert vor Phase 2.** Q02-Q03 (Watch + Digital probieren) sind passiv, leicht. Q04+ (Café besuchen, Mitspieler:innen finden, Spiel kaufen, erste echte Partie) sind realweltliche Commitment-Schritte. Hypothese: <10% der Nutzer:innen schaffen Phase 2.

**LocalStorage als einziger State-Layer** ist für Multi-Week-Journeys unangemessen. Datenverlust bei Browser-/Geräte-Wechsel.

**Kanonisches Tag-System fehlt.** Drei parallele Tag-Vokabulare (Quiz-Answer-Tags, Card matchTags, Outcome-Group profileTagsBoost) überlappen unvollständig. Die Plattform-Quiz-Card-Q01-Verknüpfung feuert nur bei zufälligem Tag-Overlap, nicht systematisch.

**Mobile-Erfahrung unterentwickelt.** Editorial-Layout wurde im Desktop-Demo entwickelt. Auf Mobile rendert das asymmetrische Sidebar-Layout schlecht, Editorial-Schriften wirken weniger sauber.

**Affiliate-Links sind Suchanfragen, keine ASINs.** Editorial verspricht Präzision („Castles of Burgundy, Basisspiel von Stefan Feld"), Link führt zu Amazon-Suchergebnis-Seite. Vertrauensbruch in jedem einzelnen Affiliate-Klick.

**Analytik-Blindheit.** Wir wissen nicht, wo Nutzer:innen aussteigen. Iteration ohne Daten = Schuss ins Dunkle.

### Strategische Probleme

**Editorial-Investition zu früh, zu tief.** ~50.000 Wörter Editorial-Content über 6 Cards. Schwer iterierbar, kein A/B-Testing möglich. Die hochpräzise Tonart („Editorial Restraint mit dezenter Wärme") ist fragil und nicht skalierbar.

**Cross-Card-Discovery nie gebaut.** Die genuine USP — „du magst Schach, also probier Solo-RPGs (weil ähnliche Denkstruktur)" — existiert nur konzeptionell. Die Plattform produziert intra-Card-Matches (Subkategorie innerhalb eines Hobbys), nicht inter-Card-Empfehlungen.

**Community nach außen verlagert.** Jede Card endet mit Verweis auf BGG, r/anime, MAL etc. Wir geben unsere Nutzer:innen ab, sobald sie sozial einsteigen. Kein Social Proof innerhalb der Plattform.

**Business-Modell nie festgelegt.** Affiliate, Magazin, App, Wirecutter-Clone — Elemente aus allen vier sind drin, keines ist vollständig.

---

## v3-Roadmap (20 konkrete TODOs)

Geordnet nach strategischer Priorität. Phase 0 blockt alles andere — wir wiederholen die Hauptfehler nicht.

### Strategische Vorentscheidungen *(2 Tage, blockt alles)*

**TODO 1** — Business-Modell festlegen. Workshop mit Unit-Economics-Modellierung für drei Optionen (Magazin-Abo / Tool-Freemium / Affiliate-Blog). *Akzeptanz:* dokumentiertes Modell mit Conversion-Annahmen.

**TODO 2** — Zielpersona re-validieren. 15 strukturierte Interviews mit Persona-Kandidaten + 5 Kontroll-Interviews. *Akzeptanz:* Persona-Dokument basierend auf realen Aussagen.

**TODO 3** — Katalog-Scope definieren. 25 Kandidaten-Hobbys auswählen, davon 6 Carry-Over aus v2. *Akzeptanz:* Liste mit Begründung pro Kandidat.

### Phase 0 — Validation *(4 Wochen, blockt Build-Phase)*

**TODO 4** — Paper-Prototyping mit 25 Karteikarten und 10 Testnutzer:innen. Frage: „Welche Empfehlung hat dich überrascht?" *Akzeptanz:* Wenn <30% Überraschung erleben, Kern-Hypothese gescheitert — Re-Strategie.

**TODO 5** — Mobile-Wireframes für eine Card (Brettspiele) komplett im 375×812-Format. Test mit 5 Personen auf eigenen Phones. *Akzeptanz:* Quiz + Phase-1-Quest auf Mobile ohne Frustration absolviert.

**TODO 6** — Wirtschaftlichkeits-Modell rechnen. Sensitivity-Analyse zu Conversion-Rates. *Akzeptanz:* realistisches Volumen-Break-Even.

### Phase 1 — Foundation Reset *(4 Wochen)*

**TODO 7** — Account-System. **Phase A ✅ erledigt (Mai 2026):** Supabase als Auth-Provider gewählt (statt NextAuth/Clerk); Browser- & Server-Client, Next-16-Proxy, AuthProvider-Context, `/login` mit Magic-Link, `/auth/callback`, `/auth/signout`, `HeaderAuth`-Komponente, DB-Schema mit RLS. **Phase B ❌ offen:** Hook-Migration — `useUserProgress` / `useCardProgress` / `useUserPreferences` lesen/schreiben Supabase wenn authentifiziert; beim ersten Login localStorage → DB syncen und clearen; Optimistic Updates mit Rollback. *Effort Phase B:* 2-3 Tage.

**TODO 8** — Analytics einbauen (Plausible oder Posthog). Funnel-Events: quiz_started, quiz_completed, card_viewed, quest_started, quest_completed, affiliate_clicked, user_returned_after_24h. *Effort:* 3 Tage.

**TODO 9** — Kanonische Tag-Taxonomie definieren (40-60 Tags in 5 Dimensionen). Sanity-Schema-Validation: alle drei Tag-Systeme dürfen nur aus der Taxonomie schöpfen. Migration bestehender Cards. *Effort:* 1 Woche.

**TODO 10** — Mobile-First Design-System. **Layout-Pass ✅ erledigt (Mai 2026):** Card-Detail-Order auf Mobile invertiert (Content vor Sidebar), Quest-Card-Paddings entdichtet, Quiz-Result-Cards passen jetzt auf 375px, Touch-Targets ≥44px, Headline-Skala responsive, `viewport`-Export mit Brand-`themeColor`. **❌ Offen:** Lighthouse-Mobile-Score messen (Ziel ≥85), Test auf echtem Endgerät. *Restl. Effort:* 1-2 Tage nach Cross-Device-Setup.

### Phase 2 — Katalog-Expansion *(8-12 Wochen, parallel zur Phase 1)*

**TODO 11** — 19 neue Hobby-Cards in 4er-Tranchen produzieren. Empfohlene Tranchen: T1 *(adult mainstream)* — Cycling, Photography, Cooking, Sourdough. T2 *(outdoor/contemplative)* — Bouldering, Birdwatching, Astronomy, Plants. T3 *(craft/aesthetic)* — Knitting, Bookbinding, Pottery, Vinyl. T4 *(physical practice)* — Skiing, Climbing, Trail-Running, Yoga. T5 *(culinary)* — Bartending, Wine, Coffee, Cheese-making. *Effort:* 7-10 Wochen Editorial-Arbeit.

**TODO 12** — Editorial-Tiefe pro Card reduzieren. Cap: max. 4.000 Wörter Body + max. 12 Quests + max. 30% Variant-Body relativ zu Default. Bridge nur als kurzer Schluss-Absatz. *Effort:* in TODO 11 enthalten.

### Phase 3 — Cross-Card Discovery Engine *(4-6 Wochen)*

**TODO 13** — Cross-Card-Matching im Frontend rendern. Quiz-Ergebnis-Seite zeigt Top-3 erwartete + 1 echte Überraschung („Du würdest [Card] nicht selbst gewählt haben — aber dein Profil hat 7 Tags gemeinsam"). *Effort:* 2 Wochen.

**TODO 14** — Inter-Card-Bridge-Quests. Jede Card-Bridge bekommt Link zu mindestens einer thematisch verwandten anderen Card mit editorial begründeter Brücke. *Effort:* Editorial pro Card + Renderer-Anpassung.

### Phase 4 — Community-Minimum *(4 Wochen)*

**TODO 15** — Anonymisierte Aktivitäts-Signale auf jeder Card. Counter für Quest-Begin/Abschluss, regionale Aktivität. *Effort:* 1 Woche.

**TODO 16** — Optional Foto-Showcase für Make-Kategorien (Miniaturen, Pottery, Sourdough, Photography). Pro Card ein Karussell mit Auth-verpflichteten Uploads. *Effort:* 2 Wochen.

### Aktiv Loswerden *(parallel, kontinuierlich)*

**TODO 17** — localStorage-only-Persistenz abschalten. Nach TODO 7 mit erledigt.

**TODO 18** — Pre-Suggestion-Screen reformulieren. Statt „Wir empfehlen [Pfad]" → Top-3-Outcome-Groups mit matched Tags, Nutzer:in wählt aktiv. *Effort:* 3 Tage.

**TODO 19** — „Inspire Me!"-Pfad mit Dominant-Path verschmelzen. Neues Card-Feld `dominantPath`. Inspire-Me-Klick setzt outcomeGroupKey auf dominantPath. *Effort:* 2 Tage.

**TODO 20** — Variants-System auf das Wesentliche reduzieren. Variants nur noch für Q5 (Decide/Acquire) und Q13/14 (Bridge). *Effort:* 1 Woche Migration.

### Neu hinzugefügt (Mai 2026)

**TODO 21** — **Cross-Device-Test-Setup.** Cloudflare Tunnel als HTTPS-Public-Tunnel auf `localhost:3000`:
```bash
winget install --id Cloudflare.cloudflared
cloudflared tunnel --url http://localhost:3000
```
Liefert eine `https://*.trycloudflare.com`-URL ohne Account-Pflicht. In Supabase → Authentication → URL Configuration zusätzlich als Site-URL + Redirect-URL eintragen. Ermöglicht Magic-Link-Tests auf Mobile (sonst landet der Callback auf `localhost`, was am Handy 404 ergibt) und reale Endgeräte-Layout-Validierung. *Effort: 30 min Setup, danach pro Test-Session ein Befehl.*

**TODO 22** — **Anime/Solo-RPGs konzeptionell schärfen.** TF-IDF-Iteration hat gezeigt: Anime bleibt bei ~1% Top-1, weil es strukturell mit Solo-RPGs überlappt (beide: Narrativ, Charaktertiefe, Emotion, Weltenbau, Solo, passiv, Zeitflexibel, niedrige Einstiegshürde, Entspannung). Solo-RPGs hat zusätzlich Tiefgang/Reflexion/Imagination/Buch-Podcast/Schreiben. Lösung muss editorial sein, nicht algorithmisch: Anime stärker als „visuell-konsumierend, atmosphärisch" taggen, Solo-RPGs stärker als „schreibend-erschaffend, introspektiv". *Effort: 2-3h Editorial pro Card.*

**TODO 23** — **Supabase Email-Template auf Brand-Tone bringen.** Default-Magic-Link-Mail ist generisch. Im Supabase-Studio (Authentication → Email Templates → Magic Link) auf Editorial-Tonalität umschreiben („Hier ist dein Magic-Link für deine Side Quest"). *Effort: 30 min.*

---

## Aktiv behalten und stärken

- **Editorial-Schreib-Qualität** — die Substanz ist das Asset. Auf Newsletter/Substack-Kanal repackagen als Marketing.
- **„Jede Quest = Aufgabe"-Prinzip** — zentraler struktureller Insight, nicht aufweichen.
- **4-Phasen-Skelett** — als Content-Modell behalten, als UI-Pflicht abschwächen.
- **Quest-Resolver-Architektur** — `scoreOutcomeGroup`, `resolveQuestContent`, `suggestOutcomeGroupFromProfile` sind sauber gebaut. Bleiben.
- **Sanity als CMS** — Studio bietet ausreichend für Editorial-Workflow.
- **Lucide + Fraunces/Inter Design-System** — visuelle Identität bleibt.

---

## Reihenfolge & Timeline

| Wochen | Phase |
|---|---|
| 1-2 | TODO 1-3 (Strategische Vorentscheidungen) |
| 3-6 | TODO 4-6 (Validation) — *parallel:* TODO 7-10 starten |
| 7-10 | TODO 7-10 finalisieren |
| 7-18 | TODO 11-12 (Katalog) — *parallel zu Phase 1/3* |
| 11-16 | TODO 13-14 (Discovery Engine) |
| 17-20 | TODO 15-16 (Community-Minimum) |
| Kontinuierlich | TODO 17-20 (Aktiv Loswerden) |

**Realistische Timeline für v3-Launch: ~5 Monate**, mit hartem Stop nach Phase 0 (TODO 1-6). Wenn die Validation zeigt, dass die Grundhypothese gescheitert ist, ist das ein gutes Ergebnis — besser jetzt erkennen als weitere 6 Monate Arbeit reinstecken.

---

## Übergangsstrategie für bestehende Plattform

Während v3 entwickelt wird, drei Optionen für v2:
1. **Live lassen** — Risiko: schlechter Eindruck verfestigt sich
2. **Sunset-Page** — *„Wir bauen v3, Newsletter-Anmeldung"* sammelt eine Vorhut
3. **Reduzieren auf 2-3 Cards mit Premium-Editorial** — Beta als kuratiertes Magazin weiterlaufen lassen

Empfehlung: Option 2 oder 3. Option 1 verlängert nur das Reputations-Problem.

---

## Offene Fragen
- Welche der drei Übergangsoptionen für v2 (siehe oben)?
- Wer macht die 15 Persona-Interviews und in welchem Zeitrahmen?
- Externes Editorial-Team für die 19 neuen Cards oder einzelne:r Autor:in?
- ~~Auth-Provider final~~ **→ entschieden: Supabase** (Phase A umgesetzt Mai 2026).
- Welche Analytics-Plattform: Plausible (Selbst-gehostet) oder Posthog (mehr Features)?

## Kritische Risiken
- **Validation-Ignorierung:** Wenn TODO 4 zeigt, dass die Kern-Hypothese gescheitert ist, dem Ergebnis trauen statt weitermachen.
- **Katalog-Verzögerung:** 19 Cards in 10 Wochen erfordert disziplinierte Produktion. Wenn Editorial-Standards aus v2 1:1 übernommen werden, dauert es doppelt so lang.
- **Foundation-Skip:** Auth + Analytics + Tag-Taxonomie sind Infrastruktur, nicht Features. Versuchung, sie zu überspringen, ist groß und war v2-Versagen.
- **Business-Modell-Drift:** Nach TODO 1 das Modell durchziehen. Wenn wir wieder „auch noch Affiliate dazu" sagen, wiederholen wir den Drei-fach-Halb-Fehler.
