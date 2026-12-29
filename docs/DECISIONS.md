# Architekturentscheidungen (ADR-Log)

Neue Einträge oben anfügen. Format: Datum · Entscheidung · Begründung · Konsequenz.

---

### 2026-12-29 · Plattform für Unternehmertum: drei Rubriken, Beiträge zuerst
**Begründung:** Dennis will einen eigenen Ort, an dem er vom Aufbau seiner Unternehmen, vom Alltag
als Unternehmer und von anderen Unternehmen berichtet. Die Website war dafür schon angelegt.
**Konsequenz:** Pflichtfeld `rubrik` (`aufbau`, `alltag`, `anderswo`) mit eigenen Seiten; die
Startseite zeigt zuerst den neuesten Beitrag; Themen, Medien und Presse stehen in der Fußzeile.
Sichtbar heißen die Texte „Beiträge“, die URLs `/explorationen/<slug>/` bleiben unverändert.
`anderswo` braucht immer Quellen. `LAUNCHED` bleibt `false`, bis Dennis den Livegang freigibt.
Projekte sind mit den Markenprofilen auf kapadel.com abgeglichen; was dort nicht steht, ist
`draft: true` und nicht gelöscht. Zeiträume zeigen nur Jahre, weil die Monate nicht belegt sind.

### 2026-11-28 · Platzhalter = digitale Visitenkarte (nur Name + E-Mail)
**Begründung:** Vorgabe von Dennis: Die Seite zeigt nur seinen Namen und
`hello@dennissteinmann.com`, „alles andere hat dort nichts zu suchen“. **Konsequenz:**
Wappen, Messinglinie, Rolle, „Im Aufbau“-Satz, GitHub-Link und ©-Zeile entfallen auf der
Startseite; Seitentitel = nur der Name, Description = Name + E-Mail. Mechanik unverändert
(`LAUNCHED = false`, siehe Eintrag vom 2026-11-19). **Bewusst behalten:** zwei kleine Links
zu Impressum und Datenschutz (§ 5 DDG / Art. 13 DSGVO – Server-Logs), sonst Abmahnrisiko.

### 2026-11-19 · Platzhalter-Modus bis zum Livegang
**Begründung:** Vorgabe von Dennis: vorerst eine minimalistische „Im Aufbau“-Seite statt der
vollständigen Website (offene TODOs: Profile, importierte Projekte, Themen, Über-Text).
Die fertige Seite soll dabei nicht gelöscht oder auf einen Branch verbannt werden, sondern
weiter im Hauptzweig gepflegt, gebaut und geprüft werden. **Konsequenz:**
- Schalter `LAUNCHED` in `src/site.config.ts` (Single Source of Truth). Bei `false` liefert
  der Produktions-Build nur Platzhalter-Startseite, Impressum, Datenschutz, 404, robots.txt,
  Sitemap (nur `/`), Icons und CMS aus; `npm run dev` zeigt weiter alles. Details und
  Dateiliste: `docs/DEPLOYMENT.md` → „Platzhalter-Modus“.
- Ausgeliefert wird bewusst **indexierbar**: Die Startseite trägt Name, Rolle und
  Person-/WebSite-JSON-LD mit unveränderten `@id`s (`personSchemaBase()` ohne Verweise auf
  noch nicht ausgelieferte Unterseiten). So kann die Domain schon jetzt für den Namen ranken.
- Die vollständige Seite wurde seit Oktober bereits ausgeliefert. Ihre Unterseiten liefern im
  Platzhalter-Modus **404** und kommen beim Livegang unter **unveränderten** URLs zurück – kein
  Slug ändert sich, der URL-Vertrag bleibt gewahrt. Bewusst keine Weiterleitung auf `/`
  (Google wertet das als Soft-404). llms.txt, llms-full.txt und RSS ruhen bis zum Livegang.
- Rechtsseiten bleiben erreichbar (Impressumspflicht), Kopf- und Fußzeile im Platzhalter-Modus
  ohne Navigation zu nicht ausgelieferten Bereichen. Kontakt-E-Mail neu als `SITE.email`.

### 2026-10-19 · Designsystem v5 „Weißes Kontor“: keine Serifen, Bauhaus-Schrift, mehr Weiß
**Begründung:** Vorgabe von Dennis: „No serifs, font style Bauhaus. More white.“ Die
institutionelle Struktur von v4 (Wappen, Zierlinie, Register, Sie-Form, keine Rundungen) bleibt;
Schrift und Grund werden modernisiert. **Konsequenz:**
- **Eine Schrift: Jost** (geometrische Grotesk in der Futura-/Bauhaus-Tradition, variabel, über
  `@fontsource` selbst gehostet, war bereits Abhängigkeit). EB Garamond und Archivo entfallen –
  auch als npm-Pakete. Token `--font` ersetzt `--serif`/`--sans`/`--grotesk`; Gewichte als
  Tokens (`--w-light/regular/medium`). Hierarchie nur über Größe, Gewicht, Versalien, Sperrung.
- **Kursive** nur noch für semantische Betonung (`em`); Leads/Zitate in Light statt kursiv.
  Initiale (Drop Cap) in Explorationen entfällt (Buchsatz-Mittel, passt nicht zur Grotesk).
- **Weiß:** `--paper` = `#ffffff`, Grautöne und Linien neutral statt warm (alle AA). Startseite:
  Projekte und Themen ohne Farbbühne; nur Kontakt + Fußzeile bleiben marineblau. Weiße Sektionen
  werden durch eine feine Tintenlinie geordnet (`.sec--ruled`). Größere Abstände (`--s-7/8`).
- **CI:** `scripts/check-dist.mjs` bricht jetzt auch bei Serifenschriften im gebauten CSS ab.
- OG-/Social-Bilder (`src/lib/og.ts`) in Jost; Folien auf Weiß.

### 2026-10-18 · Designsystem v4 „Kontor“ (ersetzt v3 „Daylight Technocracy“)
**Begründung:** Vorgabe von Dennis: Die Seite soll „extrem vertrauenswürdig“ und mit hohem
Status wirken, mit deutschem Market-Fit – wie die Website eines privaten Industrie-Clubs oder
des Übersee-Clubs Hamburg. **Keine Rundungen.** v3 (Anthropic-warm: Bone, Terrakotta,
Grotesk-Wortmarke im Modehaus-Stil, „Lass uns etwas bauen“) las sich eher nach Startup/Studio
als nach Institution. **Konsequenz:**
- **Palette:** Elfenbein-Papier (`--paper`), Blauschwarz (`--ink`), **Marineblau** als Hausfarbe
  (`--navy`), **Messing** als einziger Akzent (`--brass`). Clay/Kraft/Bone-Bühnen entfallen;
  neue Bühnen `.stage--paper` und `.stage--navy`. Grautöne auf WCAG AA angehoben (alt: 3.3:1).
- **Primitive Farb-Tokens (`--c-*`):** Bühnen leiten ihre Werte nur noch aus Primitiven ab.
  Behebt einen latenten Fehler: `.stage--bone` referenzierte `--ink/--grey/--line-strong`, die
  `.stage` selbst umdefiniert – ein CSS-Variablen-Zyklus, der die Werte ungültig machte.
- **Typografie:** EB Garamond wird zur Haus-Stimme: Wortmarke und Sektionstitel als gesperrte
  Versalien (`.mark`, `.khead`, wie graviert). Archivo nur noch für Funktion (`.label`,
  Navigation, Meta). Schriften bleiben dieselben zwei (EB Garamond hat im Subset keine echten
  Kapitälchen → Versalien + Sperrung).
- **Form:** keine Rundungen (Reset `border-radius: var(--radius)` = 0), keine Schatten – App-Icons
  und Autorenbild jetzt rechtwinklig. **CI-Prüfung** in `scripts/check-dist.mjs`.
- **Ornament:** Wappen in Kopfzeile, Startseite (groß, zentriert), Fußzeile (Messing), Favicon
  und OG-Bildern. Zierlinie (`.rule--double`) unter Briefkopf und Seitenköpfen. Faktentabellen
  als Registerauszug (`.ledger`). Porträt im Passepartout.
- **Startseite:** zentrierter Briefkopf → Verzeichnis → „Ausgewählte Projekte“ (strenges 4er-
  Raster statt horizontaler Leiste) → Explorationen → Themen (Marineblau) → Über → Kontakt
  (Marineblau, geht in die Fußzeile über). **Projektfeld** (`/projekte/`, Themen) als
  gleichmäßiges Katalograster statt asymmetrischer Versatz-Anordnung.
- **Ton:** Interface in Sie-Form (Kontakt-Seite, 404, „Über“-Zwischentitel). „Lass uns etwas
  bauen.“ → „Für Anfragen, Presse und Zusammenarbeit.“ Hover-Verschiebungen entfallen.
- **OG/Social** (`src/lib/og.ts`), Favicon und App-Icons auf Marineblau/Elfenbein/Messing.
- Nebenbei: `scripts/check-dist.mjs` übersprang `/admin/` (Sveltia, noindex) nicht – seit dem
  CMS-Commit schlug der SEO-Schritt in CI fehl. Jetzt ausgenommen wie `/404.html`.

### 2026-10-05 · Git-basiertes CMS (Sveltia) + kuratierte Startseite
**Begründung:** Dennis will Inhalte (v. a. Projekte & Unternehmen) einfach und „diskret"
pflegen, ohne die MDX-Struktur von Hand zu kennen. Außerdem: weniger erklärende „Warum"-Copy,
einfachere Landing, die zu den wichtigen Stücken führt (Referenzen: tiffanydevos.be,
askmidnight.com). **Konsequenz:**
- **Sveltia CMS** unter `public/admin/` (noindex, in `robots.txt` gesperrt). Git-basiert, kein
  Server/DB, kein Vendor-Lock-in – passt zum Astro-/Repo-Prinzip. Speichern = Commit = Deploy.
  Lokaler Modus funktioniert ohne jede Einrichtung; „von überall" via GitHub-OAuth optional.
  Mapping aller Collections in `public/admin/config.yml`. Doku: `docs/CMS.md`.
- **Projekte & Unternehmen = eine Collection**, `kind` unterscheidet (kein zweites Verzeichnis).
- Neues Feld `featured` (Projekt) → Startseite zeigt hervorgehobene Projekte zuerst.
- Startseiten-Copy entschlackt: Missions-/„Warum"-Band entfernt, Lead auf faktische Rolle
  gekürzt, Themen-Beschreibung neutralisiert. Volle Landing-Vereinfachung + Innenseiten-
  Redesign (askmidnight-Geist in warmer Palette) = nächster Schritt.

### 2026-10-05 · v3-Feinschliff: „Anthropic-warm“ + Medien tragen die Farbe
**Begründung:** Dennis hat „Serif und Braun“ hinterfragt und auf Anthropics Launch-Sprache
verwiesen (warm, filmisch, naturalistisch). Entscheidungen: **Serif bleibt** (Anthropic paart
selbst Serif + Grotesk). **Braun raus** als dominante Fläche. Grund wird **warmes Bone** statt
Weiß, Akzent ist **Clay/Terrakotta** (ein lauter Moment, kein Dauerton). **Farbe kommt aus
Medien** (Fotografie/Video), nicht aus flachen UI-Blöcken. Medienquelle: **KI-generiert**
(Midjourney/Flux + Runway/Veo), von Dennis erzeugt. **Konsequenz:**
- `tokens.css`: neue warme Grundpalette (`--bone`, `--kraft`, `--clay`, warmes `--ink`/`--coal`,
  warme Greys/Lines). `--bg` = Bone. Das v3-Verbot „kein Cremegrund / kein Orange“ ist damit
  **bewusst aufgehoben** (warmes Bone-Grund + erdiges Clay sind jetzt Kern, Neon-Orange bleibt tabu).
- Neue warme Bühnen `.stage--bone/kraft/clay/ink` (Startseite: Projekte=kraft, Themen=ink,
  Kontakt=clay). Tiefe Naturtöne (walnut/marble) bleiben nur für bild-/videohinterlegte Bühnen.
  Bug behoben: `.stage--ink` nutzt `--coal` (nicht `--ink`, das auf Bühnen umdefiniert wird).
- Neue Komponente **`MediaBand`** (`src/components/MediaBand.astro`) für randlose Bild-/Video-Bänder.
- **`docs/MEDIA.md`** neu: Art-Direction, Palette-Lock, Slot-Specs und ein **KI-Prompt-Pack**,
  damit generierte Assets konsistent sind und als Drop-in einrasten.
- OG-Palette (`src/lib/og.ts`) auf Bone/Clay umgestellt.
- Startseiten-Hero ist vorerst ein dunkles Text-Band (`.film`); wird zu `MediaBand`, sobald die
  KI-Atmosphäre existiert. Projekt-Cover/Medien-Galerie: Assets stehen noch aus.

### 2026-10-05 · Designsystem v3 „Daylight Technocracy“ (ersetzt v2 „Weißraum“)
**Begründung:** Vorgabe von Dennis: „100 % Wang“ (strenges, institutionelles Modehaus-Gefühl)
**plus** mehr Farbe, mehr Bewegung, mehr zu sehen, „AI-Frontier“ und „naturalistische
Technokratie“. Gewählte Synthese (von drei vorgelegten Richtungen): **„Daylight Technocracy“** –
weißes Grundgerüst bleibt (hell, lesbar, vertrauenswürdig), aber mit voller Wucht an Farbe/Leben.
**Konsequenz:**
- **Schrift:** Jost → **Archivo** (Grotesk) als `--sans`/`--grotesk`. EB Garamond bleibt als
  Serif-Stimme für Langform/Leads. Wortmarke & Struktur sind jetzt Grotesk-Caps.
- **Farbe:** Die Naturtöken werden von reinen Bild-Bühnen zu **aktiven, vollflächigen
  Farbbühnen** (`.stage--walnut/marble/velvet/cloud`). Das lockert das alte v2-Verbot
  „keine Farbe in der UI“. Neon/Orange (der „KI-Look“) bleibt verboten.
- **Bewegung:** Scroll-Einblendungen (`[data-reveal]`) + Hover-Verschiebungen neu erlaubt;
  `prefers-reduced-motion` respektiert. Lockert v2 „Bewegung: ruhig“ (bleibt ruhig, aber vorhanden).
- **Startseite:** riesige Wortmarke → Register → Farbbühnen (Projekte walnut, Themen marble) →
  Porträt. Doku: `docs/DESIGN.md` §7 + aktualisierte §2/§3; `CLAUDE.md` §2 angepasst.
- **Offen:** OG-/Social-Vorlagen (`src/lib/og.ts`) nutzen Archivo für „Sans“, Titel noch Serif –
  ein Grotesk-Caps-Redesign der Bildvorlagen steht aus. v2-Moodboard-Tabelle bleibt gültig
  (gleiche Referenzen, schärfer interpretiert).

### 2026-10-05 · Startseite als Verzeichnis, Ton entpathetisiert
**Begründung:** Vorgabe: Die Seite soll zuerst eine vertrauenswürdige Zentrale sein, von der
aus alles auffindbar ist („Visitenkarte“ + Register), mit klarer, institutioneller, nüchterner
Sprache statt poetischem Ton. **Konsequenz:**
- Startseite (`src/pages/index.astro`) = Kopf (Name als Marke + faktische Rolle/Kanäle) →
  **Verzeichnis** aller Bereiche mit echten Zählern → Beleg (Explorationen, Projekte, Porträt).
- `SITE.statement` ist jetzt eine faktische Identitätszeile statt eines Leitsatzes.
- Das Motto *Gradatim Ferociter* verschwindet aus dem Footer (Chrome); in Dennis’ eigenen
  Texten (Exploration „warum-diese-website“, `ueber.mdx`, Thema Unternehmertum) bleibt es –
  das ist bewusste Autoren-Entscheidung, keine UI-Deko.
- Neue Copy-Regel in `docs/DESIGN.md` §6.

### 2026-10-04 · Redesign „Weißraum“ (Designsystem v2)
**Begründung:** Feedback: v1 wirkte wie typisches KI-Webdesign (Orange-Akzent, Papier-Hintergrund,
Eyebrows, Status-Dots). Neues Moodboard (Sebastian Wolf, State of Sage, Saint Laurent):
künstlerischer Minimalismus, Bauhaus, naturalistisch. **Konsequenz:** Nur Hell (echtes Weiß),
kein Dark Mode, EB Garamond + Jost, keine UI-Akzentfarbe. Verbote in docs/DESIGN.md §2.

### 2026-10-04 · „Explorationen“ statt „Artikel“, neue Collections
**Begründung:** Die Seite ist Zentrale des Denkens; Texte wachsen weiter (Digital Garden).
Vor dem Livegang umbenannt, daher kein Redirect nötig. Neu: `topics` (Experten-Hubs),
`media`, `press`, Projekt-`documents`, `distribution`. **Konsequenz:** URLs `/explorationen/…`
sind ab Livegang permanent.

### 2026-10-04 · Projekte aus lokalen Ordnern importiert
**Begründung:** Alle realen Projekte sollen sichtbar sein. 59 Einträge automatisch aus
`SmartOps/Projekte`, `Unternehmen` und dem App-Store-Cache erzeugt; unvollständige als
`draft: true`. **Konsequenz:** Texte vor dem Livegang prüfen (Kommentar im MDX zeigt Quelle).

### 2026-09-30 · Astro als statischer Site-Generator
**Begründung:** Reines HTML ohne Runtime = maximal schnell, sicher, crawlbar (auch für
KI-Crawler ohne JS), billig zu hosten und in Jahrzehnten noch deploybar. Content
Collections mit Schemas erzwingen Qualität. **Konsequenz:** Kein serverseitiger Code;
dynamische Features (Kommentare, Newsletter) später nur als externe, datensparsame Dienste.

### 2026-09-30 · Inhalte als MDX-Dateien im Repo statt CMS
**Begründung:** Versioniert, portabel, kein Vendor-Lock-in, KI-Agenten können direkt
mitschreiben. Bilder liegen neben dem Text. **Konsequenz:** Veröffentlichen = Commit + Push.
Ein Git-basiertes CMS (z. B. Decap/Tina) kann später ohne Umbau ergänzt werden.

### 2026-09-30 · Deutsche URLs ohne Datum, Slash am Ende
**Begründung:** Zielgruppe deutschsprachig; Evergreen-URLs erlauben Updates ohne
URL-Wechsel; Slash-Konvention verhindert Duplikate. **Konsequenz:** Slugs sind permanent.

### 2026-09-30 · Logbuch ohne Einzel-URLs (gilt weiter)
**Begründung:** Kurze Notizen wären Thin Content und würden die Domain-Qualität senken.
**Konsequenz:** Anker-Links `/logbuch/#log-…`; Ausführliches wird eine Exploration.

### 2026-09-30 · Eigener Sitemap-/robots-/llms.txt-Endpunkt statt Plugins
**Begründung:** Eine Quelle (`src/lib/urls.ts`) für Sitemap und llms.txt, `lastmod` aus
echten Daten, noindex-Konsistenz prüfbar. **Konsequenz:** Neue Routen dort eintragen.

### 2026-09-30 · KI-Crawler ausdrücklich erlauben
**Begründung:** Sichtbarkeit in KI-Antworten ist Ziel der Personal Brand.
**Konsequenz:** Inhalte können in Trainingsdaten landen – bewusst akzeptiert.

### 2026-09-30 · ~~Dunkles Standard-Theme + helles „Papier“-Theme~~ (ersetzt 2026-10-04)
**Begründung:** Moodboard ist überwiegend dunkel/kinematografisch; LinkedIn-Carousels
sind hell/creme. Beide Welten gehören zur Marke. **Konsequenz:** Jede Komponente wird
in beiden Themes geprüft; System-Präferenz wird respektiert, Toggle speichert lokal.

### 2026-09-30 · Selbst gehostete Schriften, kein Tracking
**Begründung:** DSGVO ohne Cookie-Banner, Performance, Unabhängigkeit.
**Konsequenz:** Reichweitenmessung höchstens über Server-Logs oder ein cookieloses,
selbst gehostetes Tool (erst nach Eintrag hier).

### 2026-09-30 · Social-Grafiken zur Build-Zeit (satori)
**Begründung:** Jede Exploration bekommt ohne Handarbeit OG-Bild und Carousel im
Markendesign. **Konsequenz:** Palette in `src/lib/og.ts` muss mit `tokens.css` synchron
bleiben.
