# KFB Deckwelt · Additives Konzept-Changelog
2026-12-04 · Slice: Deck-Zonen, Straßennetz, Wiedererkennbarkeit und freie Exploration.
Status: **KONZEPT / GEORG-INPUT ARCHIVIERT · KEINE RUNTIME-IMPLEMENTIERUNG**.
Primärquelle: [GEORG_VERBATIM.md](./GEORG_VERBATIM.md). Die nachfolgenden Abschnitte sind ausdrücklich **ASSISTENTEN-KOMMENTARE / UMSETZUNGSVORSCHLÄGE**, nicht Georg-Zitate und keine neue verbindliche Stilautorität.

## 2026-12-04 · Eingang — Georgs Vorschlag (Verweis, keine Ersatzparaphrase)
Georgs Originaltext ist vollständig und unverändert unter `GEORG_VERBATIM.md` archiviert. Dieser Abschnitt ersetzt oder verkürzt den Wortlaut nicht.

## 2026-12-04 · Architekturkommentar — PROPOSAL, nicht implementiert
1. **Geografie als Graph, nicht als Pflicht-Hexraster.** Eine Welt-/Deckzone besitzt eine lesbare, unregelmäßige Nachbarschaft und eine äußere Verkehrsverbindung. Die „irregulären hexagonalen Felder“ sind ein räumliches Entwurfsmodell mit variablen Formen/Größen, **kein** starres sechseckiges Raster. Das ist relevant wegen des bestehenden KFB-V-194-Hex-Raster-Verbots; die eigentliche WorldBuilder-Geometrie ist erst mit dem aktuellen Owner abzustimmen. Nicht alle Grenzen müssen geometrisch sechs Seiten haben.
2. **Straßen als Explorationsträger.** Separater regionaler Graph für asphaltierte Straßen, Dirt Tracks, Kreuzungen, Zufahrten und kurze Schleifen zu POIs (Diorama, Dungeon, Siedlung, Landmark). Routen müssen in beiden Richtungen nutzbar und aneinander angeschlossen sein; keine unerklärten Sackgassen. Die Welt muss auch ohne ständiges Minimap-Ablesen zur Entdeckung einladen.
3. **Offroad mit Wiederanschluss.** Kein künstlicher Zwangskorridor: freies Fahren und Jetpack möglich, aber die generierte Straßendichte soll eine kurze, testbare „time-to-road“-Schwelle ermöglichen. Test als Szenario statt vorab absoluter Meterzahl, weil Fahrzeugtempo und Biome variieren.
4. **Deck-Grenzen als mehrkanalige Identität.** Canonical `deckId` bindet reales Deck-Cover, Titel, Welt-Rezept, POI-/NPC-Familien und Umweltparameter. Cover an Grenz- bzw. Einfahrtssituation als gut lesbares 3D-Billboard, zur Kamera orientiert, mit Höhen-/Seitversatz und Kollisions-/Sichtprüfung: keine blockierte Straße, keine falsche Perspektive, kein Ersatzbild. Deck-Format (häufig 56 Cards/14 Seiten + Cover) als Georgs Beispiel, **nicht** als Schema-Zwang für alle Decks.
5. **Biome als veränderliche, narrative Zonen.** Gemeinsamkeiten im Weltvibe bleiben erkennbar, Unterbiome variieren Gelände, Farbspektrum, Skydome/Himmelskörper, Licht, Wetter, Klang, Signature Props, Signature NPCs und encounters. Keine starren „ein Deck = ein Planet“-Annahmen: Nachbarland und Portal-/Gutter-Highway-Ziel sind gleichwertige räumliche Modelle.
6. **Spielerautonomie.** Straßen sind die orientierende Standardroute, nicht die einzige; Straßenfahrt, Offroad, Jetpack, Abfahrten und Teleport-Portale koexistieren. Aufenthalt, Sammeln und personalisierbare Home-Zonen bleiben möglich, statt die Welt zum linearen Levelwechsel zu reduzieren.
7. **Phasenfolge aus Georgs Wortlaut:** zuerst Minimap + dynamische POI-/Waypoint-Orientierung, später spielerseitig ausgerichtete Wegweiser (die im Wortlaut „ägytische Hinweisschilder“ heißen), dann Ausbau der Weltidentität. Der Begriff ist als Original erhalten; seine genaue visuelle Referenz ist **offen**, keine eigenmächtige Ausgestaltung.

## Abgleich mit bestehenden Verträgen — BEOBACHTUNG
- `DECK_WORLD_SEED_CARD_PIPELINE_2026-10-04.md` bindet `deckId`, Card JSON/PDF, `WORLD_RECIPE`, `BIOME_PROFILE`, Residents und mediale Billboard-Card-Refs. Wiederverwenden, **keinen zweiten Card-/World-Owner** erzeugen.
- `KFB_FOUR_ISLAND_STORY_RECOVERY_2026-10-08.md` beschreibt KFB Town als geografisch sinnvollen Hub, der über Straßen/Gates mit Dystopia, Utopia und Protopia verbunden ist. Neue deckübergreifende Zonengenerierung erweitert das Konzept, ersetzt den aktuellen Vier-Welten-MVP nicht stillschweigend.
- `KFB_GARAGE_PERSONALIZATION_R1_2026-12-03/CONCEPT_RETURN.md` dokumentiert persönliche Autos, Offroad/Freeroam, Fluff und Home-Zonen. Überschneidungen sind Konzept-Synergien, kein neues Garage-Owner-Mandat.
- Aktueller spielbarer Game-Owner laut Projektanweisungen: `georg-doc/KFB-Stunt-Car-Race`, `game/integration-r2`. Straßengeometrie, Vehicle-Physik, Terrain-Pipeline, Skydome- und Kamerabesitz erst am tatsächlichen Owner-HEAD prüfen; diese Konzeptnotiz führt **keine** Code-/Runtime-Änderung aus.
- Realer Cover-/Card-Renderer und die bestehenden Track-Kits als Donors prüfen; bloße URLs/Manifest-Strings beweisen keine korrekte Darstellung.

## Kleinste nachfolgende produktive Probe — PROPOSAL
Ein **echter In-Game-Route-Seed** auf dem aktiven World-/Game-Owner mit zwei unterschiedlich identifizierbaren Deck-Zonen, einem durchgehenden Straßenring samt Dirt-Track-Abzweig, zwei verifizierten POIs, offroad zurück zum Weg, dynamischen Map-Markern und einer originalen lesbaren Deck-Cover-Einfahrt aus der Fahrerperspektive. Benutze vorhandenes Track-/Terrain-/Card-Rendering. Prüfe mindestens Hin- und Rückfahrt, Fahrkamera-Lesbarkeit, fehlende Straßen-Kollision, reproduzierbaren World-Seed und die bestehende Steuerung. Falls das momentan nicht der priorisierte Owner-Slice ist, bleibt dies ein Vorschlag.

## Status und Return
- **Owner für diesen Intake:** `georg-doc/kayfabizarro` · Branch `concept/deckwelt-road-network-2026-12-04`.
- **Geschützt:** keine Änderung an Game-Runtime, GitHub main, Card-Art, bestehender WorldBuilder-/Track-Ownership, Stage oder Live.
- **Tatsächlich überprüft:** GitHub-Lesung der drei Chat-Protokolle, des Deck-World-Seed-Vertrags, der Four-Island-Recovery und der Garage-Konzept-Übergabe; Verbatim-Datei nach Commit zurückgelesen. **0 automatisierte Tests, 0 Browser-/Playtests, 0 neue Screenshots.**
- **UNRESOLVED:** aktueller WorldBuilder-Receiving-Branch/Return, Terrain-Road-Graph-Nahtstelle, tatsächliche Deck-Cover-Placement-Geometrie, POI-Population, Stage-Route. Keine Stage erforderlich für Dokumentations-Ingest.
- **Ein nächster Gate:** WS0/WorldBuilder prüft diesen dokumentierten Input gegen den **aktuellen** Owner-HEAD und startet einen kleinsten vorhandene-Module-wiederverwendenden In-Game-Route-Seed; keine separate Georg-Abnahmeseite.

---

## 2026-12-04 · Addendum R2: NPC World Knowledge, Card Reactions, Almanac, Living Memory
**ORIGINALWORTLAUT:** [GEORG_VERBATIM_NPC_WORLDVIEW_2026-12-04.md](./GEORG_VERBATIM_NPC_WORLDVIEW_2026-12-04.md). Vollständiger Georg-Input, nicht durch diese Kommentare ersetzt.

**ASSISTENTEN-KOMMENTARE / PROPOSAL — keine automatische Kanonisierung von Beispielen oder Schwellen.**

### A. Vier voneinander unabhängige Zustände
- **Exposure / Kenntnis:** Der NPC weiß von der Existenz einer bestimmten Card (`deckId + cardNumber`). Eine Karte kennenzulernen ist **nicht** Zustimmung, Besitz, Zustimmung zum Tausch oder Integration in die eigene Weltsicht.
- **Stance / Haltung:** persönliche Bewertung, Vertrauen, Skepsis, Widerspruch, Neugier, Ablehnung, ambivalente Verhältnisse, jeweils kontextabhängig und veränderbar.
- **Affinity / Interesse:** Interesse an Decks, Themen und Orten kann durch wiederholte Begegnungen auch bei anfänglicher Ablehnung steigen; Interesse und Überzeugung sind keine Synonyme.
- **Relation / Beziehung:** Vertrauen, Freundschaft, Respekt, Fanbeziehung, Rivalität oder Entfremdung gegenüber Spieler und anderen Residents. Mehr Karten garantieren keinen Freundschaftsgrad.

### B. Startkarten, Reisehorizont und individuelle Persönlichkeit
Georg nennt ca. drei Starterkarten für viele Residents und einen Lorekeeper mit beispielsweise zehn Karten aus verschiedenen Decks. **Weder drei noch zehn sind als starre Grenzwerte festgelegt.** Grundhaltung/Deck-Bias entstehen aus bestehender Persönlichkeit, tatsächlicher Kartenkombination und Erlebnissen. Repertoirebreite kann die Sichtweise und das Auftreten verändern, aber kein automatischer „Weisheits-Stat“ und keine erzwungene moralische Überlegenheit. Auch ein Abenteurer/Spieler erhält erkennbaren Ruf aus Begegnungen, Reisen und Almanach, statt pauschal durch eine Sammelzahl.

### C. Reaktion als spielbare Konversation, nicht als Zustimmungsautomat
Georg schlägt analog zum Spieler eine drei- bzw. viergliedrige Antwortfamilie vor:
- **Bingo:** annehmen / bejahen;
- **Bobbel:** nachfragen / untersuchen;
- **Bongo:** ablehnen / widersprechen;
- **Blödsinn:** ärgerlicher Bruch / Gespräch verlassen.
Dies ist **Vorschlag für digitale Gesprächsreaktionen**, nicht als verifizierte Implementierung oder unveränderliche Brettspielregel dokumentiert. NPC-Formulierung darf Kartentext durch Persönlichkeit, Sprache, aktuelle Szene und vorhandene Beziehungen filtern. Das Ablehnen einer Card löscht die Begegnung nicht aus dem Gedächtnis.

### D. Living Memory = Konsequenzgedächtnis statt Transkript
Kompaktes Ereignis-/Zustandsmodell als **Proposed schema**, kein zweiter Memory-Owner:
`npcId, encounterId, cardRef, sourceActorId, responseMode, valence, novelty, context, seenAt, repeatCount, memoryImpact`.
Gespeichert werden vor allem relevante Begegnungen und ihr Einfluss auf Kenntnis, Haltung, Beziehungen, Interessen und Handlungsziele, nicht zwangsläufig jedes Dialogtoken oder der komplette Verlauf. Zeit, Wiederholung, Reihenfolge und sozialer Kontext können Reaktionen verstärken, dämpfen oder umkehren; kein lineares, zwingendes „Schock → Akzeptanz“-Skript.

### E. Wandel und Emergenz
Eine Dystopia-Card bei einem Utopia-Bot kann Befremden, Dissonanz, Ablehnung, Untersuchung oder Begeisterung auslösen; Kartenreaktionen sind nicht deck-deterministisch. Wiederholte, unterschiedliche Kontakte können Interesse an anderen Decks, eigenständige Card-Suche, Ortswechsel, neue Beziehungen oder Entfremdung vom alten Umfeld erzeugen. Das Kübler-Ross-Bild ist eine **lose Denkmetapher**, keine psychologische Universalfolge und kein hart kodierter FSM-Fahrplan. Gute Veränderung muss sich über Zeit und Ereignisse plausibel zeigen und darf auch ausbleiben, zurückschwingen oder widersprüchlich sein. NPCs können ihrerseits dem Spieler neue Kartenverbindungen, Fragen oder Sichtweisen anbieten.

### F. Avatar-Übernahme: Trennung von Körper, NPC-Persönlichkeit und Spielerwissen
Georg beschreibt als **mögliche** soziale Belohnung, dass ein befreundeter/fanartiger Resident die Übernahme seines Körpers als spielbaren Avatar anbietet. Eine Schwelle „ab zehn Karten“ ist ausdrücklich **noch offen**, kein Freischaltcontract. Vorschlag: Bei Kontrolle verwendet der Spieler weiterhin **seinen eigenen Almanach**; der NPC besitzt sein eigenständiges Weltwissen, seine Beziehungen und Erinnerungen, die durch den Besitz des Avatars weder automatisch in den Spieler-Almanach kopiert noch gelöscht werden. Nach Rückgabe bleibt der Resident ein individueller Akteur. Ungeklärt: welche Fähigkeiten/Sozialsignale des Avatars übernommen werden, Verfügbarkeit bei Hosting, Consent-/Kontrollwechsel-Mechanik und NPC-Autonomie während der Steuerung.

### G. Rechercheatlas als freiwillige Tiefenschicht
Im Kontext einer verwirrenden oder provokanten Card kann `Do you want to know more?` den bestehenden Recherche-/Quellenatlas öffnen: Card- und Autor-Referenzen, Primär-/Sekundärquellen, Publikationen, Interviews und Verweise. Bei realen, kontroversen Behauptungen sauber unterscheiden zwischen **belegten Fakten, behaupteten Zusammenhängen und Interpretationen**; die Darstellung einer Quelle allein macht ihren Inhalt nicht wahr. Kein verpflichtender Faktenquiz, keine Unterbrechung der spielbaren Szene durch lange Exposition. Original-Cards bleiben die plakativen Spielobjekte; die Vertiefung ist freiwillig.

### H. Keine Wahrheitsschiedsrichter-Engine
Der NPC kann mit konkurrierenden, widersprüchlichen und teils absurden Weltbildern umgehen, ohne eine einzelne Card als letztgültige Wahrheit zu propagieren. Der Spieler kann mit Kartenkombinationen provozieren, Beziehungen verändern und emergente Bedeutungen aushandeln. Das Spiel hat stabile Gameplay-/Physikregeln, aber **keinen festgeschriebenen semantischen Gesprächsausgang**.

### I. Anschluss an GitHub-SSOT
- `DECK_WORLD_SEED_CARD_PIPELINE_2026-10-04.md` hat bereits `WORLD_KNOWLEDGE_PROFILE`, `CARD_SEMANTIC_SEED`, Resident-/Triplet-Projektion, kanonische `deckId + cardNumber` und die bestehenden Card-/World-Owner. Diese erweitern, **nicht** eine neue Weltwissen-Datenbank errichten.
- `KFB_GAME_BIGGER_PICTURE_REFERENCE_2026-10-04.md` beschreibt bereits die semantische Fraktalkette Deck → Welt → Card → Resident → Triplet → Almanac; `overworld/docs/LIVING_CONCEPT_overworld.md` den Card→Almanac-Spielkreislauf. Exakte aktive ChatterBox-/Living-Memory- und Actor-Switch-Interfaces müssen am derzeitigen Receiving-Owner verifiziert werden.
- **Keine** konkreten Titanic-/Astor-/Warburg-Verbindungen werden hier als faktisch bestätigt; das ist Georgs illustratives Szenario für eine kontextuelle Quellenansicht.
- **Keine** Implementierung von Sozialpunkten, NPC-Avatar-Transfer oder neuem Dialog-Runtime-Owner durch diesen Docs-Commit.

### J. Kleinstes prüfbares Verhalten — PROPOSAL
Ein vorhandener Resident mit drei echten Card-Refs begegnet nacheinander (1) einer bekannten Card, (2) einer fremden, dissonanten Card, (3) derselben Card nach einiger Zeit. Prüfen: eindeutiger `knownCard`-Eintrag ohne automatische Zustimmung; eine der vier Gesprächsreaktionen; veränderte, aber nicht deterministisch festgelegte Neugier-/Haltungs-/Beziehungssignale; nach Save/Reload nur kompakte Konsequenzen persistiert; ein optionaler realer Research-Atlas-Link ohne fingierte Quellen. Die bestehende Almanach- und NPC-Schicht bleibt der Owner.

**Return-Ergänzung:** Nutzerwortlaut neu und getrennt gesichert. Nur Docs, 0 Runtime-Tests, 0 Browser-Tests, 0 CI-Tests, 0 Stage-/Live-Beweise. Receiving-Welt/NPC-Owner und aktive Memory-Implementierung vor tatsächlichem Pilot lesen. **Ein nächster Gate:** WS0 routet einen minimalen tatsächlichen Resident-Card-Encounter im bestehenden Spielsystem und misst dessen Save/Reload-Folgen, statt eine separate Abnahme-Seite zu erstellen.
