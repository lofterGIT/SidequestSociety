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

### Quest-System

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
- Quest-System mit sequenziellem Fortschritt (localStorage)
- Editorial-Design-System: Fraunces + Inter, gedämpftes Gold, Lucide-Icons, asymmetrisches Layout
- PortableText-Renderer mit eigener Editorial-Typografie
- Repository-Setup mit env-basierter Token-Verwaltung
- 5-Fragen-Quiz im Sanity Studio voll editierbar

### ❌ Offen
- Schematische Quest-Illustrationen (Phase 1: erste Test-Illustration anstehend)
- Sanity-Schema-Erweiterung um `illustration`-Feld pro Quest (offene Entscheidung)
- Vercel-Deployment
- User-Login / Auth-System (geplant: Switch von localStorage zu Account-basiert via `useUserProgress` Hook)
- Badges-System
- Test mit echten Nutzer:innen
- Creator-System: Auswahlprozess, Guidelines, Revenue Share
- Mehr Cards (jenseits der aktuellen 6)

---

## Nächste Schritte (priorisiert)

1. **Erste Test-Illustration** (Drybrushing-Quest in Miniatur-Bemalen) – Stil validieren
2. **Sanity-Schema** um `illustration`-Feld pro Quest erweitern (wenn Stil passt)
3. **5–8 Quest-Illustrationen** für die erklärungsbedürftigsten Schritte produzieren
4. **Vercel-Deployment** vorbereiten
5. **Test mit echten Nutzer:innen** – Kernfrage: Verstehen sie sofort, was sie tun sollen?
6. **Ersten Creator manuell einbinden**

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
