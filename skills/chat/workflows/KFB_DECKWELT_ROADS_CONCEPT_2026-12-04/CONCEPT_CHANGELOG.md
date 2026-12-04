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
