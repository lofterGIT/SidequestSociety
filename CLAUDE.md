# Side Quest Society

## Externer Claim
> „Dein nächstes Hobby kennst du noch nicht."

## Interne Prämisse
> „Für jede Leidenschaft gibt es eine tiefere Ebene. Side Quest Society zeigt dir wo."

## Projektmission
Eine Webplattform + Community, die Menschen hilft, neue Hobbys zu entdecken – solche, die zu ihren bestehenden Interessen passen, von denen sie aber nie gedacht hätten, dass sie dazu passen.
Ziel: Kein Appell um Akzeptanz – sondern Neugier wecken und einen natürlichen Einstieg ermöglichen.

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

## Personalisierungssystem (zentrales Feature)
Der Einstiegspunkt der Plattform ist das Matching, nicht die Card.

**Flow:**
1. Nutzer registriert sich
2. Interaktiver Onboarding-Quiz (5–7 Fragen, visuell, max. 2 Minuten)
3. Antworten generieren ein vielschichtiges Tag-Profil
4. Tag-Profil matcht gegen Card-Tags → Empfehlungen
5. Kategorien erweitern sich automatisch durch weiteres Nutzungsverhalten
6. Nutzer kann sein Tag-Profil im Profil einsehen und editieren
7. Browsing aller Cards bleibt immer als Alternative verfügbar

**Onboarding-Quiz (Entwurf):**
| Frage | Beispielantworten |
|---|---|
| Was machst du, wenn du einen freien Abend hast? | Serie/Film, Buch/Podcast, Spielen, Kreativ sein, Freunde treffen |
| Was fasziniert dich mehr? | Komplexe Geschichte, Strategisches Problem, Welt erkunden, Etwas erschaffen |
| Wie lernst du am liebsten? | Einfach ausprobieren, Zuschauen dann nachmachen, Alles verstehen zuerst, Mit anderen lernen |
| Was motiviert dich bei einem Hobby? | Entspannung, Herausforderung, Soziale Verbindung, Kreativer Ausdruck |
| Wie viel Zeit investierst du? | Spontan, Regelmäßig, Intensiv |

## Tagging-System (kritische Architekturanforderung)
**Wichtig:** Tags sind vielschichtig – keine 1:1-Zuordnung (Antwort → ein Tag → ein Hobby).
Stattdessen: Jede Antwort erzeugt mehrere Tags. Die Summe aller Tags über den Quiz hinweg ergibt ein Profil, das überraschende Matches ermöglicht.

**Beispiel:**
- Antwort „Serie/Film schauen" → Tags: `Narrativ`, `Weltenbau`, `passiv`
- Antwort „Komplexe Geschichte" → Tags: `Narrativ`, `Charaktertiefe`, `Emotion`
- Antwort „Zuschauen dann nachmachen" → Tags: `niedrige Einstiegshürde`, `visuell`
- Antwort „Entspannung" → Tags: `Solo`, `low-pressure`
- Antwort „Spontan" → Tags: `Zeitflexibel`
- → Überraschender Match: Visual Novels oder Solo-TTRPGs (nicht zwingend D&D oder Anime)

**Tag-Dimensionen (für jede Card zu befüllen):**
- Themenwelt (Fantasy, Japan, Sci-Fi, …)
- Mechanik (Storytelling, Strategie, Sammeln, …)
- Motivation (Kreativität, Wettbewerb, Entspannung, …)
- Sozialer Modus (Solo, Gruppe, Online, …)
- Zeittyp (Spontan, Regelmäßig, Intensiv)
- Einstiegshürde (niedrig, mittel, hoch)
- Lernstil (visuell, hands-on, theoretisch, sozial)

> ⚠️ Jede Card muss vor dem Launch vollständig und sorgfältig getaggt sein – das ist die Grundlage des gesamten Matching-Systems.

## Matching-Logik
- **MVP:** Regelbasiert (Tag-Kombinationen)
- **Architektur:** Von Anfang an KI-kompatibel aufbauen (Embedding-basiert) für spätere Erweiterung
- Ziel: Überraschungsmoment durch nicht-offensichtliche Tag-Kombinationen, nicht durch direkte Zuordnung

## Kernformat: Side Quest Cards
Jede Card hat diese feste Struktur:

1. **Einstieg** – „[Hobby] ist etwas für dich, wenn du …" → Brücke zu bekannten Interessen (z.B. „Magic ist etwas für dich, wenn du Schach magst aber mehr Varianz willst")
2. **Bewertungssystem** – standardisierte Kategorien, gleichwertig formuliert:
   - Sozialer Modus (inkl. Gruppengröße)
   - Einstiegsflow
   - Zeittyp
   - Kreativer Ausdruck
   - Finanzielle Einstiegshürde
3. **Inhaltlicher Einstieg** – Was ist das? Warum macht es Spaß?
4. **Konkreter Einstieg** – konkrete Produktempfehlungen, klare erste Schritte (USP!)
5. **Medienintegration** – YouTube Tutorials, Creator Content
6. **Creator Layer** – Gastautor:innen mit persönlichen Tipps
7. **Next Quest** – nächste Handlung, Community-Einstieg, Challenge

## MVP-Hobbys (in dieser Reihenfolge)
| Hobby | Funktion im System |
|---|---|
| Dungeons & Dragons | Herzstück / Glaubwürdigkeit (eigener Podcast) |
| Magic: The Gathering | Struktur & Strategie |
| Anime | Mass Appeal & Einstiegstor |

## Tech-Stack
- **CMS:** Sanity.io (kostenloses Tier, Card-Schema + Tag-System perfekt abbildbar)
- **Frontend:** Next.js
- **Vorteil:** Inhalte ohne Code pflegbar, Frontend modern und skalierbar

## Creator-Strategie
- Podcast-Bekanntheit als Türöffner
- Erster Kontaktansatz: Appell an Ambition – „Sei von Anfang an dabei und werde das Gesicht für [Hobby X]"
- Ersten Creator manuell einbinden, bevor ein System gebaut wird
- Kein Revenue Share / Affiliate vor vorhandenem Traffic

## Monetarisierungsstrategie
- **Kurzfristig:** Affiliate Links, Creator Traffic
- **Mittelfristig:** Sponsoring, Kooperationen
- **Langfristig:** Starter Kits, physische Side Quest Boxen, Plattform-Features

> ⚠️ Monetarisierung darf nie wie Verkauf wirken – immer wie Einstiegshilfe.

## Design & UX
- Mischung aus clean + nerdigem Flair
- Nicht zu verspielt (→ Glaubwürdigkeit), nicht zu steril (→ Emotion)
- Bewertungssystem steht ganz oben auf jeder Card
- Textqualität ist entscheidend

## Aktueller Projektstand
- ✅ Konzept, Zielgruppe, Claim, Prämisse definiert
- ✅ Personalisierungssystem konzipiert
- ✅ Onboarding-Quiz entworfen
- ✅ Tagging-Architektur definiert
- ✅ Matching-Logik entschieden
- ✅ Tech-Stack entschieden
- ✅ Wettbewerbslandschaft analysiert
- ❌ Cards noch nicht gebaut
- ❌ Keine echten Nutzer:innen
- ❌ Creator-System noch offen

## Nächste Schritte (priorisiert)
1. **Tag-System vollständig definieren** bevor Cards gebaut werden
2. **3 Cards bauen** (D&D, Magic, Anime) – vollständig getaggt
3. **Test mit echten Nutzern** – Kernfrage: Verstehen sie sofort, was sie tun sollen?
4. **Distribution vor Plattform** – kein komplexes Tech-Setup am Anfang
5. **Ersten Creator manuell einbinden**

## Offene Fragen
- Creator-System: Auswahlprozess, Guidelines, Revenue Share
- Onboarding-Quiz: finale Fragen und Antwortoptionen noch zu validieren

## Kritische Risiken
- **Tagging-Qualität:** Schlechte Tags = schlechtes Matching = kein USP
- **Fokusverlust:** Nicht gleichzeitig alles bauen
- **Balance:** Zu nerd-lastig → verliert Einsteiger. Zu mainstream → verliert Glaubwürdigkeit
