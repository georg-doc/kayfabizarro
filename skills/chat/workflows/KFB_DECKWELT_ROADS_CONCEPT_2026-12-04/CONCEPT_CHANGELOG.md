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

---

## 2026-12-04 · Addendum R3: Origin of Cut&Play / Infinite Canvas of the Tenth Art / semantic world topology
**VERBATIM PRIMARY SOURCE:** [GEORG_VERBATIM_INFINITE_CANVAS_2026-12-04.md](./GEORG_VERBATIM_INFINITE_CANVAS_2026-12-04.md), unverändert. Dieser Abschnitt ist **ASSISTENTEN-KOMMENTAR / PROPOSAL** und ersetzt den Originaltext nicht.

### 1. Herkunft als bindender Gestaltungszusammenhang — GEORG AUTHOR CLARIFICATION
Georg leitet KFB aus dem illustrierten Comic-Sachbuch *Hilfe, ich bin ein Mensch* und der Frage ab, warum ein Buch über Kooperation eine lineare, didaktische, autorenseitig festgelegte Darstellung sein sollte. Die Kernoperation ist das physische Auseinanderschneiden von Seiten und Neuzusammenstellen von Figuren, Szenen und Gedanken: Hobbes, Locke und Rousseau wechseln Reihenfolge und Kontext; Darwin, Sozialdarwinismus, digitale Welten und Transhumanismus werden neu aufeinander bezogen. Das schafft Möglichkeiten zur Interpretation, ohne eine vorgeschriebene Lehre festzuschreiben. Burroughs, Bowie, Collage, Terry Gilliam und Adam Curtis werden von Georg als Referenzen der Montage und Umdeutung genannt. **Keine Quellen- oder historischen Autoritätsbehauptungen aus diesen Analogien ableiten.**

### 2. McCloud und Eisner; Closure gehört dem Spieler — BEOBACHTUNG + PROPOSAL
Der Gutter zwischen Comicpanels ist ein Ort der Interpretation, nicht automatisch ein unbespielter Raum. Im KFB Infinite Canvas wird aus der Anordnung von Card, Page, Deck, NPC, Spielereignis, Reiseweg und persönlichem Almanach ein mehrdimensionaler, begehbarer Bezugskontext. Die originalen 2×2-Druckseiten bleiben authored Vergleichsobjekte; alternative Sequenzen, fremde Cards und räumliche Konstellationen sind **gleichfalls legitime neue Erzählungen**, nicht automatisch Fehler. Spieler-/NPC-Closure bleibt offen. Will Eisner und weitere bereits genutzte Comic-Theoretiker gehören als Referenzen zur zu inventarisierenden Source Library, nicht als pauschal behauptetes von uns überprüftes Dossier.

### 3. Infinite Canvas / Tenth Art — GEORG DIRECTION
Die zehnte Kunst bezeichnet hier **Georgs eigene künstlerische These** einer transmedialen, interaktiven Comicform mit Karten, KI-Dialogen, Mitspielern, NPCs und begehbaren Welten. Scott McClouds digitales Infinite Canvas (horizontales/vertikales/branched reading) wird als Ausgangspunkt gesehen, nicht als bereits vollständige Realisierung. **Keine Behauptung, „Tenth Art“ sei allgemein anerkannte Kunstdiskurs-Klassifikation.**
Bestehender belegter Anker: `skills/chat/masterplan/FRACTAL_CANVAS_NARRATORS_AND_PLAY_2026-09-14.md` nennt die Kombination aus McCloud, Aby Warburg, Markus Gabriel und KFB fraktaler Closure bereits als Georg-Entscheidungsrichtung. Weiterarbeiten daran, statt einen zweiten Canon-Master zu schreiben.

### 4. Warburg-Nachbarschaft als Deck-Zonen-Topologie — PROPOSAL
Aby Warburgs Mnemosyne-Nachbarschaften werden bei KFB als **kuratiertes, gewichtetes semantisches Beziehungsnetz** zwischen echten Decks, Kartenmotiven, Figuren, Themen, historischen Ereignissen und Stil-/Biomparametern geprüft. Eine gute Nachbarschaft kann Affinität erhöhen, eine bewusste semantische Kollision dramaturgische Spannung erzeugen.
Beispiele aus Georgs Wortlaut: Pharaon-Deck; Oscar Wilde mit Bahnyard Beats und Shakespeare/Tragic Flaws; Alien Lands und Surveillance Capitalism; Einhorn und Dark-Side-of-the-Moon-Metanarrativ. **Beispiele sind Kandidaten, keine nachgeprüften vorhandenen Deck-Paarungsdaten oder fixes Nachbarschaftsranking.**
WorldBuilder könnte aus dem Nachbarschaftsgraphen Wahrscheinlichkeiten für regionale Nachbarschaft ableiten. Wave Function Collapse ist nur ein **möglicher** Constraint-/Synthesis-Algorithmus; er soll nicht ungeprüft den vorhandenen Terrain- oder World-Owner ersetzen. Harte Constraints: tatsächliche Straßenanbindungen, natürliche Übergänge, befahrbare Abschnitte, konsistente Biome und editierbare Player-Zonen. Weiche Präferenzen: geteilte Motive, assoziative Nähe, bewusste Kontraste. Keine semantische Schätzung als kanonischen Card-Text ausgeben.

### 5. Räumliche Korrektur gegenüber R1 — GEORG EXPLICIT CORRECTION
Die wabenartig/unregelmäßig benachbarten Regionen sind **kein optisches Hex-Raster und keine Aufforderung zu eckigen Straßen**. Roads sollen organisch, **rund und geschwungen** verlaufen, wie der aktuelle KFB-Game-Look. Die Regionstopologie legt Verbindungen fest; Straße und Terrain werden geometrisch organisch komponiert. Das korrigiert/ergänzt die frühere R1-Notiz ausdrücklich. Weder sechseckige Grenzlinien noch geradlinige Roadsegmente sind ästhetisch vorgeschrieben. Bestehende KFB-V-194-Restriktion eines harten Hex-Rasters bleibt zu respektieren.

### 6. Karten und Reisejournal als autobiografische Erzählung — PROPOSAL
Der Almanach kann nicht nur gesammelt/nicht-gesammelt abbilden, sondern in einer späteren Darstellung die individuelle Reiseroute, Orte, wichtige Begegnungen, Neuinterpretationen, Card-Kombinationen und Storybeats als **Snapshots/Ereignisreferenzen** zeigen. Das von Georg genannte `After Dawn` ist als Ziel-/Formatbegriff zu prüfen; **kein verifizierter aktueller Runtime-Owner**. Teilen mit Freunden und visuelle Nacherzählung sind mögliche Consumer, keine zusätzliche Pflichtaufzeichnung aller Dialoge. Die originalen Card- und Actor-Identitäten bleiben über `deckId + cardNumber` beziehungsweise bestehende Actor IDs gebunden.

### 7. Professionelle Storytelling-Knowledge-Base, nicht neuer KI-Slop — GEORG REQUEST / ROUTING OPEN
Georg berichtet von ungefähr **200 Dropbox-Dateien** unter/um eine `Storytelling Masterclass` sowie verstreuten Storytelling-, Writer's-Room-, satirischen, essayistischen, metanarrativen, Dialog- und Figurenwerkzeugen. Diese Zahl und Dropbox-Ordner sind **NUTZERANGABE / NOCH NICHT INVENTARISIERT**; weder Dateiliste noch Rechte noch aktuelle Versionen wurden in diesem Slice geprüft. Astras nächster separater Source-Routing-Schritt soll die Dropbox-KB über den verbundenen Dropbox-Connector inventarisieren, nach identischen/abweichenden Fassungen und tatsächlicher Nutzbarkeit trennen und die bereits vorhandenen GitHub-SSOTs verlinken. **Kein zweiter SSOT, kein Import von 200 Dateien auf Verdacht.** Bindende Textproduktion soll künftig autorisierte Originalquellen, ausgewählte Writer's-Room-Technik und konkrete Figuren-/Beziehungsdaten konsumieren, statt für jeden Chat neu generische Figuren oder Texte zu erfinden.

### 8. Bisherige GitHub-Bezüge — VERIFIED SOURCE PATHS (nicht Implementierungsnachweise)
- `skills/chat/masterplan/FRACTAL_CANVAS_NARRATORS_AND_PLAY_2026-09-14.md` dokumentiert die Infinite-Canvas-/Warburg-/Sinnfeld-Klammer und existierende Narrator-Donors.
- `skills/chat/meta/KFB_META_COMPENDIUM_v1.md` beschreibt Cut&Play, Almanach, Actor/Story-Beats, Triplet, HyperNormalisation-Bezug und bestehende Modul-Heimaten. Es ist laut Eigenbeschreibung ein Index, kein neuer SSOT.
- `skills/chat/KFB_GAME_BIGGER_PICTURE_REFERENCE_2026-10-04.md` bindet `Explore → Collect → Remember → Recombine` an die aktuelle Spielausrichtung.
- `skills/chat/workflows/KFB_PLAYABLE_MVP_CONSOLIDATION_V1_2026-09-21/DECK_WORLD_SEED_CARD_PIPELINE_2026-10-04.md` legt `WORLD_KNOWLEDGE_PROFILE`, `CARD_SEMANTIC_SEED` und kanonische Card-Refs fest.
- R1 Deckwelt-Roads und R2 NPC Worldviews in **diesem** Konzept-Changelog bleiben additiv und werden nicht überschrieben.

### 9. Ein produktiver Test statt Theorie-Stack — PROPOSAL
Eine **einzige echte 2×2-Deckseite** aus kanonischem PDF/Registry nehmen und Originalreihenfolge, visuelle Anschlussstellen, semantisch begründetes Neuarrangement und eine tatsächliche NPC-/Almanach-Reaktion nachweisen. Zugleich ein einziges Paar nah/verwandt oder bewusst gegensätzlich bewerteter Deck-Welten anhand vorhandener Card-Daten verknüpfen, ohne zuvor WFC, einen neuen Atlas oder ein Writer's-Room-System zu implementieren. Beweis zunächst aus echtem Card-Source-Material in vorhandener UI/Game-Testbühne; keine extern neu gezeichnete Akzeptanzseite.

**Return-Ergänzung R3:** Dokumentation und Querverweise, keine Runtime-, Deck-, Card- oder Dropbox-Mutation. 0 Tests / 0 Screenshots / 0 Stage- oder Live-Verifikation. Aktive Receiving-Owner für Almanach, WorldBuilder, ChatterBox und After Dawn bleiben vor Umsetzung zu verifizieren. **Ein nächster Gate:** WS0/Astra isoliert eine echte 2×2-Seite und führt einen kleinsten End-to-End-Card-/NPC-/Almanach-Test in bestehenden Modulen durch; Dropbox-KB bleibt ein gesonderter, nachfolgender Quellen-Inventarisierungsschritt.

---

## 2026-12-04 · Addendum R4: Player World Rearrangement / diegetischer Welt-Editor
**VERBATIM:** [GEORG_VERBATIM_PLAYER_WORLD_REARRANGEMENT_2026-12-04.md](./GEORG_VERBATIM_PLAYER_WORLD_REARRANGEMENT_2026-12-04.md). Georg berichtet von früher bereits diskutierter, nicht weitergeführter Idee; seine aktuelle Eingabe ist die maßgebliche Primärquelle. Nachfolgend **ASSISTENTEN-KOMMENTARE / PROPOSAL**.

### 1 · Autorisierte kreative Richtung — GEORG DIRECTION
Der Spieler soll die Reihenfolge und Nähe von Deckwelten selbst verändern können, also Grenzen, Regionen und Deck-Nachbarschaften neu konfigurieren. Die Welt ist in diesem Sinne ein rearrangierbares Infinite Canvas. Eine persönliche Startwelt kann Lieblingsdecks, selbst gestaltete Regionen und per Terraforming geschaffene Objekte integrieren. Sie soll mit geringem Aufwand **durch Aktionen innerhalb des Spiels** editierbar, speicherbar und später mit Freunden/Community teilbar sein. Ziel ist eine offene, hackbare Welt, in der auch stark unterschiedliche Genre-Spielweisen möglich sind, etwa der von Georg genannte blutige Dungeon Crawler oder eine Vocal-Tanzparade, soweit rechtlich und technisch zulässig. Diese Beispiele sind **keine zwei konkreten zu implementierenden Spielmodi**, keine neue stilistische Einheitsnorm und keine Freigabe sämtlicher denkbarer importierter Assets.

### 2 · Abgrenzung: keine zweite WorldBuilder-Engine — PROPOSAL
Der vorhandene WorldBuilder / Game Owner bleibt zuständig. Hier wird nur die Anforderung ergänzt, dass Spieler die **Weltkonfiguration** manipulieren können. Vorschlag für eine mehrschichtige Bearbeitung:
- **Topologie / Beziehung:** Deck-/Zonen-Nachbarschaft sowie Portale und Road-/Gutter-Highway-Anschlüsse umstecken.
- **Räumliche Gestaltung:** Gelände, Biome, Farben, Props, selbst erstellte Objekte und NPC-/POI-Platzierungen im Rahmen der bestehenden Systeme verändern.
- **Semantische Komposition:** Lieblingskarten/Decks, narrative Nachbarschaften und bewusste Kontraste kombinieren; Umordnung darf neue Begegnungen auslösen, **nicht** Card-Originalquellen überschreiben.
- **Spieler-Eigentum / Sharing:** benannte persönliche Welten, versionierbare World-Recipes, persönliche Startpunkte, teilbare Presets und später gehostete Instanzen.

Die drei Begriffe **Weltrezept**, **Spielstand** und **geteiltes Exportpaket** müssen getrennt bleiben. Ein World-Recipe kann einen Seed, stabile `deckId`-/Asset-Refs, semantische Nachbarschaften, Terrain-/Biome-Parameter, Transformations-/Placement-Deltas, Road-Graph und Versionsangaben enthalten. Das ist zunächst ein **Schemavorschlag**, keine bewiesene existierende Save-API.

### 3 · Diegetisch statt Admin-Editor — PROPOSAL
Die Welt wird über spielbare Handlungen arrangiert: Card-/Deck-Reihenfolge verändern, eine Region ziehen/verschieben, ein Tor/Portal anschließen, eine Route durchqueren, ein Objekt bauen oder einen Landschaftsabschnitt terraformen. Für größere Eingriffe kann ein optionales präzises Werkzeug nötig sein; es darf aber nicht der alleinige Zugang sein. Sofortige sichtbare Vorschau, Undo/Redo, Speicherstände und reproduzierbare Änderungen ermöglichen Experimentieren ohne unbeabsichtigten Verlust. Der Creator-Modus bleibt freiwillig; Spieler dürfen auch nur erkunden und sammeln.

### 4 · Konsequenzen statt kosmetischer Weltkarte — PROPOSAL
Das Verschieben einer Zone soll mehr als eine Miniatur auf einer Karte verändern können: befahrbare Verbindungen, Begegnungswahrscheinlichkeiten, Deck-Nachbarschaft, Biome-/Wetterübergänge und NPC-Reiserouten können sich mitverändern. **Aber:** Ein geänderter Nachbarschaftsgraph darf keine laufenden Autos/NPCs in unpassierbares Terrain setzen und keine Quest- oder Save-Referenzen still zerstören. Bestehende Weglogik aus R1 bleibt organisch geschwungen, keine eckigen Straßen und kein verpflichtendes sichtbares Hex-Raster. Vor dem Commit eines großen Eingriffs ist ein spielbarer Connectivity-/Collision-Check sinnvoll. Player-made Weltkomposition schlägt WFC-/„gute Nachbarschaft“-Defaults, soweit technische Mindestbedingungen erfüllt sind.

### 5 · Spielerautonomie / Sandbox-Grenzen — PROPOSAL
Der Spieler darf das Spiel möglichst weit verändern und vorhandene Systeme kombinieren; das ist eine **Capability-Ausrichtung**, keine Zusage unbegrenzter technischer oder rechtlicher Fähigkeiten. Separate Regeln für private lokale Experimente, einladungsbasierte Hosting-Welten und öffentlich geteilte Welten sind erforderlich. Bei externen Assets: Herkunft, Berechtigung und Lizenz prüfen; Größe, Dateityp, Scripting-/Netzwerkzugriff, Collision, Performance und Sicherheitsgrenzen validieren. Freies Storytelling/visuelle Absurdität darf nicht automatisch an eine globale Moderations- oder Progressionspflicht gebunden werden. Keine automatische Veröffentlichung persönlicher World-Recipes.

### 6 · Bestehende Quellen/Owner
- `skills/chat/masterplan/FRACTAL_CANVAS_NARRATORS_AND_PLAY_2026-09-14.md`: bereits bestehende Georg-Entscheidungsrichtung Infinite Canvas/Closure/Warburg/Sinnfelder – weiterverwenden.
- `skills/chat/workflows/KFB_PLAYABLE_MVP_CONSOLIDATION_V1_2026-09-21/DECK_WORLD_SEED_CARD_PIPELINE_2026-10-04.md`: kanonische Deck-/Card- und World-Recipe-Anbindung, keine neue Card-Quelle.
- `skills/chat/workflows/KFB_GARAGE_PERSONALIZATION_R1_2026-12-03/CONCEPT_RETURN.md`: vorhandene Richtung zu Player-Autonomie, BYOM, Fluff und Home-Zonen – derselbe Personalisierungsansatz, keine neue Economy.
- R1 Deckwelt-Straßen, R2 NPC Worldviews, R3 Infinite Canvas dieses additiven Changelogs bleiben gültige Inputs. WSA/WS0 muss vor Implementierung die **aktuelle** Game-World- und Save-Ownership auf der produktiven Branch prüfen.

### 7 · Minimaler produktiver Versuch — PROPOSAL
An einer echten bestehenden Game-/WorldBuilder-Testbühne zwei Deck-Zonen mit realen Deck-IDs und vorhandenen Road-/Terrain-Donors umordnen; dadurch eine Nachbarschaft und die angeschlossene Straße/Portalverbindung ändern; die Änderung speichern, neu laden und in der Fahrkamera prüfen. Danach aus demselben Rezept eine zweite, reproduzierbare Weltinstanz herstellen, ohne eine neue Runtime zu eröffnen. Die spätere Freigabe für Community-Sharing ist **nicht** Teil dieses Tests.

**Return-Ergänzung R4:** Verbatim-Quelle plus Kommentierung gesichert. Dokumentationsslice, **0 Runtime-, Browser-, CI- oder Multiplayer-Tests**, keine World-/Save-Implementierung, kein Stage/Live, keine Promotion. **Ein nächster Gate:** bestehender WS0/WorldBuilder-Owner prüft nach aktuellem HEAD den kleinsten realen rearrange → road reconnect → save/reload → drive-End-to-End-Proof. Keine neue Georg-Abnahmeseite.

---

## 2026-12-04 · Addendum R5: Freie visuelle Weltsprachen, spielerischer God Mode und Community-Welten
**GEORG-ORIGINAL:** [GEORG_VERBATIM_VISUAL_FREEDOM_COMMUNITY_2026-12-04.md](./GEORG_VERBATIM_VISUAL_FREEDOM_COMMUNITY_2026-12-04.md). Wörtliche Primärquelle; die folgenden Punkte sind ausdrücklich **ASSISTENTEN-KOMMENTARE / PROPOSAL**.

### A · Keine verpflichtende KFB-Default-Materialästhetik für Spielerwelten — GEORG DIRECTION
Der cartoonige KFB-Default mit Farbbändern, Schicht-Terrain und knetgummiartigem Boden ist **ein Ausgangsdesign, kein zwingender Stil für jede Weltinstanz**. Als Gegenbeispiel nennt Georg ein Cyberpunk-/Sci-Fi-Weltbild mit Neon-Gitterterrain und holographisch dargestellten Bäumen. Solche radikal abweichenden Darstellungsweisen sollen ebenso ausdrückbar sein. Georg behält die kreative Leitung für die offiziellen KFB-Welten; Spieler dürfen ihre eigenen Welten nach Wunsch anders konfigurieren. **Nicht** aus diesem Beispiel einen allgemeinen Cyberpunk-Default oder eine neue KFB-Stilnorm ableiten.

### B · God-Mode-Fähigkeiten als spielbare Werkzeuge — GEORG DIRECTION + PROPOSAL
Bestehende God-Mode-/Kickoff-Konfigurationsoptionen sind als mögliche Funktions-Donors zu prüfen und spielerseitig zugänglich zu machen. **Vorhandensein eines Schalters ist kein Beweis, dass er durchgängig funktioniert oder frei kombinierbar ist.** Der Spieler soll nicht einen überladenen Admin-Editor lernen müssen. Vorgeschlagene Interaktionen: vorhandenes visuelles Rezept aufnehmen, auf Terrain/Objekte anwenden, Bestandteile austauschen, Weltzone umstellen, Ergebnis direkt testen, undo und speichern. Praktische Presets und greifbare In-World-Handlungen sind mögliche Mittel, nicht zwingende neue UI-Systeme. Das bisherige R4-World-Rearrangement schließt somit **Look, Material, Shader, Vegetation, Wetter und Skydome** ausdrücklich ein, soweit bestehende Owners diese Parameter unterstützen.

### C · „Bizarres funktioniert“ als Neugiermotor — GEORG INTENT
Kombinatorische Überraschung ist nicht nur ein kosmetischer Effekt, sondern treibt Experimentierfreude: Wenn ein ungewöhnlicher Mix tatsächlich im Spiel funktioniert, reizt das zum weiteren Kombinieren. Ein Funktionsnachweis muss **Spielbarkeit** (Bewegung/Kollision/Sichtbarkeit), **Lesbarkeit** und **Reproduzierbarkeit** prüfen, nicht eine vorher erfundene ästhetische Übereinstimmung. Nicht jede wilde Kombination muss denselben Spielmodus bedienen. Ein harter Autorenstilfilter wäre damit unvereinbar.

### D · Gemeinsame, veränderbare Welt als spätere Ambition — GEORG DIRECTION
Georg nennt die von Freunden gemeinsam bearbeitete persistente Welt mit individuellen Home-Zones als „Königsdisziplin“; Inspiration sind Minecraft- und Roblox-artige freie gemeinsame Aktivitäten, online oder lokal/zusammen. **Noch keine behauptete Multiplayer-, Cloud-Save- oder Moderationsimplementierung.** Vorgeschlagene Produktstufen: (1) persönliches gespeichertes Weltrezept, (2) exportier- und kopierbarer Snapshot, (3) private Instanz für Freunde, (4) optional kollaboratives Bearbeiten mit Eigentums-/Zugriffsrechten und Änderungsverlauf, (5) öffentliche Community-Veröffentlichung. Das ist eine mögliche Ausbaufolge, keine vom Nutzer geforderte Pflicht-Reihenfolge oder neue Abnahmekette.

### E · Rückweg vom 3D-Spiel zum physischen Cut&Play — GEORG DIRECTION
Der Spieler soll gesammelte Decks im Spiel wiederfinden und aus einer zugelassenen Quelle als druckbare Decks beziehen können; Georg nennt **Gumroad mit Pay-what-you-want** sowie Ausschneiden und gemeinsames Spielen am Küchentisch. **Keine unüberprüfte Behauptung über aktuelle Gumroad-URLs, Deck-Lizenzen, Preise oder konkrete Downloadberechtigungen.** Im Spiel ist ein kontextbezogener Zugriff auf das reale Originaldeck denkbar, bei dem Quelle, Zugriffskonditionen und print-ready Version geprüft werden. Der analoge Rückweg ist ein Teil des transmedialen Loops, nicht ein obligatorischer Commerce-Funnel.

### F · Community-Ausdruck statt autoritärer Freigabe — GEORG DIRECTION
Einladungen, Rundgänge durch fremde Welten, freiwillige Auszeichnungen und „KFB-Welt des Monats“ sind spätere Ideen zur Entdeckung und Anerkennung ungewöhnlicher Schöpfungen. **Pull, don't gate**: weder öffentliche Wettbewerbsteilnahme noch eine kuratierte Einreichung darf Voraussetzung sein, eine persönliche Welt zu erschaffen oder zu spielen. Teilen muss optional und vom Eigentümer gesteuert sein. Bei gemeinsam bearbeitbaren Welten braucht es vorher abgesprochene Rechte, Wiederherstellungsmöglichkeiten und Schutz gegen unbeabsichtigtes Überschreiben.

### G · Umsetzung in vorhandener Infrastruktur — PROPOSAL / NO NEW OWNER
- Aktuelle Game-/WorldBuilder-/God-Mode-/Kickoff-Parameter, Shader, Biome und Save-Seams zuerst anhand tatsächlicher Branch-Quellen prüfen. Vorhandene Controls wiederverwenden, nicht eine zweite Game-UI-/World-Runtime aufbauen.
- Vorschlag einer **versionierten World-Recipe-Diff-Ebene** für Umordnung, Deck-Adjazenz, Terrain-/Visual-Material-Presets, Asset-/NPC-Placement und Nutzer-Home-Zones. Dies ist ein Datenmodell-Vorschlag, **kein** bewiesenes bestehendes API.
- Visuelle Moduswechsel sollten möglichst keine Physik- und Spielspeicher-Identitäten beschädigen; für Neon-Gitter und holographische Vegetation Render-/Material-Rezepte getrennt von Navigations-/Kollisionsdaten halten, soweit der aktuelle Owner das zulässt.
- Community-Sharing/Hosting getrennt von lokalem Editieren behandeln; nur berechtigte Originalassets und externe Imports mit überprüfter Provenienz, Lizenz, technischen Grenzen und Zugriffskontrolle veröffentlichen.

### H · Kleinster produktiver Folgebeweis
**Auf der tatsächlichen vorhandenen Game-Bühne** eine gespeicherte Spieler-Weltkonfiguration mit zwei bereits vorhandenen deutlich unterschiedlichen visuellen Rezepten ausprobieren: ein KFB-Default-Terrain und ein schlüssiger alternativer Sci-Fi-/Hologramm-Look **nur soweit durch verifizierte vorhandene Shader/Material-Module möglich**. Ein gemeinsamer Terrain-/Road-/Object-Placement-Seed bleibt dabei fahrbar, lässt sich per einfacher Spielhandlung umkonfigurieren, speichern und reloaden. Eine reine Material-Umschaltung beweist **noch keine** kollaborative Weltbearbeitung oder öffentliche Community-Welt.

**Return-Ergänzung R5:** Diese Änderung ist dokumentarisch. Originalbeitrag und additive Interpretation sind getrennt. 0 Runtime-/Browser-/CI-/Multiplayer-Tests, keine Stage-/Live-Promotion, keine bestätigte Gumroad-Integration. **Ein nächster Gate:** bestehender WS0/WorldBuilder-/God-Mode-Owner prüft den realen Parameterbestand und integriert einen kleinsten umschaltbaren, speicherbaren visuellen Welt-Rezept-Test in der vorhandenen Fahr-/World-Bühne. Keine zusätzliche Georg-Abnahmeseite.

---

## 2026-12-04 · Addendum R6: Gegenseitige NPC-/Welt-Evolution und narrativer Learning Loop
**GEORG ORIGINAL, WÖRTLICH:** [GEORG_VERBATIM_RECIPROCAL_NPC_WORLD_LEARNING_2026-12-04.md](./GEORG_VERBATIM_RECIPROCAL_NPC_WORLD_LEARNING_2026-12-04.md). Alle nachstehenden Aussagen sind **ASSISTENTEN-KOMMENTARE/PROPOSALS**, keine Paraphrase anstelle der Primärquelle. Die unklare Formulierung „App-BCs“ ist im Original belassen; aus dem Gesprächskontext ist NPCs naheliegend, aber nicht als autorisierte wörtliche Korrektur auszugeben.

### A · Zwei gekoppelte, eigenständig persistente Veränderungen — GEORG DIRECTION
NPCs passen sich nach einer Versetzung in eine andere Kartenwelt **nicht bloß kosmetisch** an. Durch Persönlichkeitsmerkmale, Kartenwissen, Beziehungen, eigene Aktivitäten und lokale Kultur verändern sie sich möglicherweise selbst (bis zum Persönlichkeitsshift) **und wirken wiederum sichtbar auf ihre Umgebung zurück**. Der Spieler kann beide Richtungen erheblich beeinflussen, muss aber nicht jede Entwicklung selbst direkt auslösen. Täglich gelebte Kultur darf Spuren in Gebäuden, Requisiten, Nutzung, Wegen, Ereignissen, Routinen und sozialen Strukturen hinterlassen. „Kulturelle Anpassung“ ist hier eine **spielmechanische Analogie**, kein behauptetes festes sozialwissenschaftliches Modell.

### B · Sandbox-Regeln bleiben stabil; Ergebnis darf absurd sein — GEORG DIRECTION
Die Verhaltensweisen können extrem, surreal, überraschend und den Absichten der Entwickler entgegenlaufen, **solange das beobachtbare Geschehen durch die vorhandenen Regeln und Zustände erklärbar bleibt**. Weder generische Zufallswitze noch hart kodierte dramaturgische Endzustände sind erforderlich. Es entsteht keine Pflicht, dass NPCs immer positiv lernen, dass sich jede Kultur harmonisiert oder dass jeder mögliche Weltenmix „gut“ ausgehen muss.

### C · Rückkopplung statt Einbahnstraße — vorgeschlagenes Verhalten
Eine minimale Ereigniskette könnte sein:
`Spieler verändert Deck-/Biome-/Prop-Nachbarschaft → Resident bemerkt Umweltmerkmale/Einwohner → bewertet sie mit Persönlichkeit, Card-Weltwissen und Beziehungen → wählt Activity/Interaktion → Activity hinterlässt kleine nachvollziehbare Weltänderung → veränderte Welt beeinflusst andere Residents/den Spieler → Living Memory und World-Recipe-Deltas bleiben konsistent.`
Die Kette ist **keine feste Pflichtreihenfolge**; insbesondere können NPCs eigene Handlungen auch ohne gerade anwesenden Spieler beginnen. Unterschiedliche Reaktionen wie Integration, Irritation, Widerstand, Aneignung, Abwanderung, Kooperation oder neue Kulturmuster sind mögliche Ergebnisse. Die Transformation bleibt korrigierbar; kein unkontrolliertes Überschreiben des persönlichen Weltbesitzes.

### D · Keine allgemeine KI-Society-Simulation für den MVP — Architekturvorschlag
Vorhandene Besitzer bleiben getrennt: NPC/ChatterBox für Weltwissen, Haltung, Beziehungen und Verhaltensziele; WorldBuilder/Terrain/God Mode für Place-/World-Deltas; Almanach/Living Memory für prägnante Ereignisse; Spiel-/Physik-Owner für tatsächliche Bewegung, Kampf und Kollision. Ein gemeinsames **identifizierbares Event-/Command-Interface** kann beabsichtigte Änderungen verbinden, etwa `residentObservedWorldChange`, `residentActivityCommitted`, `worldDeltaApplied`, `relationshipShiftRecorded`; dies sind **illustrative Eventnamen**, keine nachgewiesenen aktuellen APIs. NPCs dürfen Weltveränderungen nur innerhalb der jeweiligen Änderungs- und Zugriffsrechte auslösen. Nahe Figuren können detaillierter simuliert werden; ferne Ereignisse ggf. mit einem kostengünstigen ereignisbasierten Modell, ohne zu behaupten, eine solche Lösung sei bereits vorhanden.

### E · Emergenz trotz deterministischer, prüfbarer Basis — PROPOSAL
World-Seeds, Card-Referenzen, dauerhafte Resident-IDs und priorisierte Ereignisse ermöglichen prinzipiell reproduzierbare Regressionsszenarien; Variation darf weiterhin durch andere Spielerhandlungen entstehen. Für die Weiterentwicklung sind besonders aussagekräftig:
- Was wurde durch welche Spielregel ausgelöst (ohne das finale „Meaning“ festzuschreiben)?
- Ist der Weltzustand nach Save/Reload dieselbe persönliche Welt?
- Können Spieler/Weltbesitzer unerwünschte Eingriffe kontrollieren und zurücknehmen?
- Bleiben NPC-Persönlichkeit, persistentes Wissen und bisherige Beziehungen auch nach dem Ortswechsel erkennbar?
Die Erfassung soll den Gameplay-Beweis liefern, nicht den kreativen Ausgang vorab festlegen.

### F · Zweiter Learning Loop: Spielentwicklung aus realem Spielverhalten — GEORG REQUEST / PROPOSAL
Georg beschreibt zusätzlich zum **In-Game-Loop** einen **Produkt-Lernprozess**: Welche Kombinationen werden von Spielern ausprobiert, welche funktionieren, welche werden freiwillig wieder besucht/weitergebaut/geteilt, welche neuen Interaktionsmuster treten auf? Daraus sollen vorhandene Module ergänzt, neu miteinander kombiniert und schnell zugängliche emergente Start-Szenarien angeboten werden. **Nicht** aus Klickzahl allein auf Qualität, Zufriedenheit oder erzählerische Tiefe schließen. Empfehlung: kontextbezogene, datensparsame, transparente und nach Möglichkeit freiwillige Messungen (z. B. Rezeptarten, erfolgreiche/abgebrochene Builds, Wiederverwendung einer Weltkonfiguration, Performance/Fehler); sensible Dialogtexte, persönliche Karteninterpretationen und private Host-Welten nicht ungefragt zentral sammeln. Qualitative Spielerberichte und bewusst ungewöhnliche Minderheiten-Nutzungen ergänzen Zahlen.

### G · Narrative Toolbox als modularer Produktionsverbund — PROPOSAL
Card-/Deck-Identitäten, Storybeats, NPC-Zustände, Weltänderungen, God-Mode-/Terraforming-Rezepte, WFC-/Topologie-Vorschläge und persistente Memory-Ereignisse sollen Anschlussstellen behalten, statt zu einem unprüfbaren Universal-Agenten verschmolzen zu werden. Die von Georg genannte bestehende Storytelling-Knowledge-Base und vorhandenen Writer's-Room-Module bleiben relevante Quellen für **Autorentext und Produktentwicklung**, nicht ungeprüft eine zweite Live-NPC-Intelligenz. Die technischen Schnittstellen sind beim jeweiligen aktuellen Owner nachzulesen.

### H · Kleinster produktiver Beweis — PROPOSAL
In einer bestehenden Welt-/Resident-Testbühne **eine** echte vorhandene Deck-Zone und **einen** bestehenden NPC verwenden. Spieler verändert eine lokale, für den NPC wahrnehmbare Umgebungseigenschaft oder Card-/Prop-Konstellation. Der NPC reagiert charakterabhängig, initiiert **eine** durch WorldBuilder validierte kleine Weltaktion (beispielsweise ein vorhandenes Prop an einen anderen Ort stellen), und nach Save/Reload sind das Resident-Memory-Ereignis, die Weltänderung und das veränderte Verhalten nachvollziehbar. Kein eigens erfundener NPC, keine neue autonome Spielwelt-Runtime und keine Galerie als Ersatz für In-Game-Test.

**Return-Ergänzung R6:** Wörtliche Eingabe und separate additive Kommentierung sind docs-only. 0 Runtime-/Browser-/CI-/Multiplayer-Tests, keine Stage-/Live-Promotion, keine User-Telemetrie erhoben. **Ein nächster Gate:** bestehender WS0/WorldBuilder-/NPC-Owner verifiziert reale Module und zeigt ein einzelnes In-Game `player world edit → NPC activity → world delta → save/reload` mit einem bestehenden Resident und einem bestehenden Asset.

---

## 2026-12-04 · Addendum R7: Autonomes Weltgeschehen, Autopilot, Karaoke/Kayfabulation und Sandbox-Testagenten
**WÖRTLICHER GEORG-INPUT:** [GEORG_VERBATIM_AUTOPLAY_KARAOKE_GODMODE_2026-12-04.md](./GEORG_VERBATIM_AUTOPLAY_KARAOKE_GODMODE_2026-12-04.md). Keine Glättung der Formulierungen („Chaos-Hocker“, „Kayabulation“, „Objektiv“ etc. bleiben im Original). Alles Folgende ist **ASSISTENTEN-KOMMENTAR / PROPOSAL** und weder eine automatische Feature-Freigabe noch ein Ersatz der Primärquelle.

### A · Spieler- und NPC-Projekte dürfen Konflikte und eigene Geschichten erzeugen — GEORG DIRECTION
Die zuvor angedachten längerfristigen NPC-Vorhaben können durch widersprüchliche Interessen, veränderliche Nachbarschaften und Ressourcen-/Weltinteraktionen zu Kooperation, Konkurrenz, Streit, Bündnissen, Trennung oder unerwarteten Konfliktlösungen führen. „Gute Nachbarschaft“ kann in „Feindschaft“ umschlagen; Resultate sollen aus beobachtbaren Regeln, Figurenmotivationen, Kartenwissen, Welt- und Beziehungshistorie entstehen statt aus festgeschriebenen Quests. Spieler dürfen als Bewohner oder God-Mode-/Demiurg-Akteur intervenieren oder alles unbeeinflusst beobachten. Nicht als Versprechen einer beliebig komplexen Vollgesellschaftssimulation interpretieren.

### B · God Mode als betrachtbares lebendiges Geschehen — GEORG DIRECTION
Das bereits von Georg und Kollegen geschätzte, spektakuläre Kickoff-God-Mode-Geschehen (Arenen, Chaos, Explosionen, autonome Actions) ist ein visueller/funktionaler Benchmark für die spätere Overworld. Die Welt soll auch beim reinen Zuschauen und ohne aktive Steuerung interessant sein, bis hin zur Verwendung als cartooniger Bildschirmschoner. Für die World-Simulation bedeutet das: sichtbare, animierte und kausal verbundene Alltagsaktivitäten und unerwartete Ereignisse, nicht bloß herumstehende, zufällig emote-abspielende Kulissen. **Keine Behauptung, dass derselbe Kickoff-Modus bereits eine universelle NPC-Overworld-Simulation besitzt.**

### C · Karaoke/Kayfabulation als gemeinsames interaktives Onboarding — GEORG DIRECTION
Frühe Idee: Ein bis sechs Spieler oder übernommene NPCs können abwechselnd Spielzüge/Storybeats übernehmen; eine zugängliche Karaoke-artige Form macht die KFB-Kayfabulation erfahrbar, ohne vorher einen Regeltext lernen zu müssen. Georg nennt fünf Storybeats, sieben Cards, Closure und „Therefore / But“ als zu klärende Beziehungen, **keine hier festzuzurrende identische Formel**. Bereits im GitHub-Bestand: `overworld/overworld/chatter-phrases.js` erläutert ausdrücklich, dass South-Park-„Therefore/But“ **zwischen Sprechern bzw. Panels** als absurde Kausalität wirken soll, nicht als wörtliche Dialogschablone. `overworld/docs/ChatGPT_Living_Concept_v23.md` nennt KFB Karaoke bisher als Future-Modul, kein überprüfter fertiger Modus. Reuse bestehender Card-/Chatter-/Triplet-/Actor-Mechaniken statt zweitem Dialogsystem.

### D · Autoplay und Spieler-Übernahme über dieselbe Action-Pipeline — PROPOSAL
Ein steuerbarer Rabbit Bot oder anderer vorhandener Avatar erhält im Assistenz-/Autoplay-Modus ein **Ziel**, etwa nächsten POI erkunden, Karten suchen, mit Residents sprechen oder eine Zone untersuchen. Planner und Navigation wählen konkrete Aktionen; Bewegung, Kampf, Cards, Gespräche, Props und Veränderungen gehen durch **dieselben autoritativen Action-/Physik-/World-/Permission-Owner** wie bei direkter Eingabe. In der alten Travel-Quelle `travel/travel-v16/terrain-v16/autopilot.js` existiert bereits das wichtige Prinzip „Autopilot ist Eingabequelle, kein zweiter Flight-Controller“; diese Quelle ist ein *historischer Konzept-/Code-Donor*, nicht Nachweis einer aktuellen Overworld-Integration.
Mögliche steuerbare Zustände: `MANUAL`, `ASSIST`, `AUTO`, `SPECTATE`, `PAUSED`; das ist ein Schemavorschlag. **Hand-off / Takeover** muss jederzeit sicher funktionieren, ohne Actor-ID, Inventory, Almanach oder NPC-Living-Memory unbemerkt zu verschmelzen. Bei autonomer Card-Abgabe, Weltänderung, Ressourcenverbrauch und geteilten Welten gelten die jeweils explizit konfigurierten Spieler-/Host-Rechte, keine stillen irreversiblen Aktionen.

### E · Autoplay ist nicht nur deterministische Rail-Tour — GEORG DIRECTION / PROPOSAL
Georg will sowohl festgelegte Routen zur Messung als auch zufällig/regelgeleitet emergente Sessions ohne geskriptete Pfade. Drei mögliche Testkonfigurationen, ohne separate Gameplay-Engines:
1. **Fixture-/Regression-Lauf:** fixierter World-Seed, Starter-Card-Bestand, definierter Agentenauftrag und reproduzierbare Entscheidungen, um bekannte Fehler zu lokalisieren.
2. **Explorationslauf:** variable Ziele/Route/Entscheidungen innerhalb bestehender Aktionen, um ungewöhnliche Zustände zu erreichen.
3. **Player-Assist-/AFK-Sitzung:** unmittelbare Rückübernahme, Save-/Pause-Kontrollen und beobachtbare Spielfortschritte, die nicht unbemerkt die Welt oder Besitzrechte verletzen.
Der Game-Testagent bekommt keine Debug-Gottrechte, die dem menschlichen Avatar fehlen, sofern nicht ausdrücklich als gesonderter Tool-/Stress-Test ausgewiesen. Nur so lassen sich echte Spielbarkeitsbehauptungen von künstlichen Test-Shortcuts trennen.

### F · Bildschirmschoner und Spielbarkeit sind zwei verschiedene Nachweise — PROPOSAL
Die Welt kann auch ohne Spielereingabe als interessantes Cartoon-Geschehen funktionieren, was sichtbare Intentions-/Konfliktwechsel, gute Kamera, Timing und gut lesbare Choreografie voraussetzt. Ein ästhetisch gelungener Autoplay-Ausschnitt beweist jedoch **nicht**, dass ein menschlicher Spieler dieselbe Szene jederzeit übernehmen, über dieselben Regeln weiterspielen oder speichern kann. Beide Eigenschaften separat auf der realen Game-Bühne überprüfen. AFK-Optionen dürfen keinen absichtlich invasiven Klickzwang und keine Pflicht zum Idle-Grind schaffen.

### G · Längerfristige Konfliktauflösung und Agentenziele — PROPOSAL
Keine universelle „Frieden“-Logik. Ein Resident kann mit Card-Bias, Vorhaben, sozialen Bindungen, lokalem Eigentum und erinnerter Vorgeschichte eigene Ziele verfolgen; bei Konflikt bieten die vorhandenen Systeme Gespräch, Tausch, Rückzug, Veränderung/Umdeutung, Kooperation oder regelkonformen Kampf als mögliche Aktionen. Konflikt und Lösung dürfen scheitern, weiterbestehen oder von anderen NPCs/Spielern gekapert werden. Um Performance zu schützen: nahe Akteure detailliert simulieren; für entfernte Akteure ggf. ereignisbasierte Zusammenfassungen. Jede dauerhafte World-Mutation bleibt beim bestehenden World-/Save-Owner.

### H · Konkurrenz oder Zusammenarbeit autonomer Avatare — SPÄTER / PROPOSAL
Von Georg als mögliche zukünftige Erweiterung genannt: Freunde lassen autonome Sessions „gegeneinander“ oder miteinander laufen. Dafür müssen Actor-Ownership, Host-Simulation, Konfliktregeln, Ressourcen- und Welt-Write-Rechte, deterministisches Replaying und die Möglichkeit des Takeovers feststehen. **Nicht** als schon vorhandenes Multiplayer-Feature behaupten.

### I · Kleinster produktiver Beweis — EIN NEXT GATE
Auf dem aktuellen Game-Owner einen echten vorhandenen Character + POI/World-Seed für die erste gemeinsame `AUTO → MANUAL → AUTO`-Probe verwenden. Agent nutzt die tatsächlichen Bewegungs-/Interaktionsbefehle und erreicht ein sichtbares Ziel (z. B. POI oder Card). Während der Session kann der Spieler ohne Teleport-/Spielzustandsersatz eingreifen, dann wieder Autoplay starten. Protokolliere tatsächliche Wegentscheidungen, Interaktionsresultate, Save/Reload, Abbruch/Recovery sowie begrenzte Seed-Replays. **Der aufwendigere Living-World-Konflikt und das Karaoke mit 1–6 Spielern sind spätere getrennte Probeobjekte**, nicht Voraussetzungen dieses ersten Tests. Wenn aktuelle Game-Owner diese Fähigkeit nicht besitzen, als offene technische Lücke markieren statt eine neue Runtime zu eröffnen.

### J · Rückverweis und Status
- `skills/chat/workflows/KFB_PLAYABLE_MVP_CONSOLIDATION_V1_2026-09-21/SITE_GODMODE_LEAN_MEMORY_ARCHITECTURE_2026-10-04.md` trennt bereits `PLAY`, `OBJECT_EDIT`, `TERRAIN_SCULPT`, `SCENE_COMPOSE`, `CHAT / WORLD_DIRECTOR` als Input-/Editor-Modi; laufende Branch/Owner-Implementierung muss separat verifiziert werden.
- `overworld/overworld/chatter-phrases.js` beschreibt bereits Therefore/But zwischen Figuren und Panels; Narrative nicht neu als mechanische Sprechformel verdrahten.
- `travel/travel-v16/terrain-v16/autopilot.js` ist Donor für denselben Steuerungs-/Physikpfad, **nicht** Beleg für die aktuelle Rabbit-Bot-Autoplay-Funktion.
- `overworld/docs/ChatGPT_Living_Concept_v23.md` führt Karaoke und AFK-Chill-Grundlagen als historische/konzeptionelle Einträge.
- Dieses Addendum folgt R1–R6, verändert keine früheren Georg-Originaltexte und setzt keine neuen Stilregeln.

**RETURN R7:** Docs-only. GitHub-Original eingelesen und als separate Datei zurückverifiziert, kommentierter Changelog additiv. **0 Runtime-, Browser-, CI-, NPC-Konflikt-, Multiplayer- oder Agentenspieltests.** Keine Stage/Live-Promotion, kein Merge. **Genau ein nächster produktiver Schritt:** WS0/aktiver Gameplay-Owner verifiziert reale Player-Control-/POI-/Save-Interfaces und baut einen kleinen `AUTO → MANUAL → AUTO`-End-to-End-Test mit einem vorhandenen Charakter im bestehenden Spiel.

---

## 2026-12-04 · Addendum R8: Autoplay ohne Wunsch-Rollback, vierte Wand und Rollenrebellion
**GEORG VERBATIM:** [GEORG_VERBATIM_AUTOPLAY_AGENCY_FOURTH_WALL_2026-12-04.md](./GEORG_VERBATIM_AUTOPLAY_AGENCY_FOURTH_WALL_2026-12-04.md). Die Originalaussage bleibt unverändert. Alle folgenden Unterpunkte sind ausdrücklich **ASSISTENTEN-KOMMENTARE/PROPOSALS**, keine neuen fertigen Spielverträge.

### A · Spielerfigur als eigenständiger Akteur — GEORG DIRECTION
Autoplay soll aus derselben konsistenten emergenten Logik wie bei NPCs echte Entscheidungen ableiten. Rabbit Bot kann Beziehungen, Kartenübergaben, Konflikte, Allianzen, Wege und Handlungen selbst bestimmen; Spieler darf jederzeit die Kontrolle zurücknehmen. **Kein nachträglicher Wunsch-Rollback allein weil die autonome Figur etwas Unerwünschtes getan hat.** Das Risiko und die nicht vollständig kontrollierte Konsequenz sind ein gewünschter Spielreiz. Diese Aussage verbietet nicht technische Recovery nach Bugs, beschädigten Saves oder unzulässigen/unerlaubten Welt-Mutationen: solche Sicherheits- und Integritätsfälle sind eine andere Kategorie als Reue über eine regelkonforme Entscheidung.

### B · Kontinuität zwischen Player-Mode und NPC-Mode — PROPOSAL
Ein übernommener oder autonom laufender Rabbit Bot benötigt dieselbe stabile Actor-Identität, das gleiche Weltgedächtnis und denselben Ereignisverlauf wie im direkten Modus. Ein Kontrollwechsel darf keine neue Persönlichkeit erzeugen und keine fremden Karten unbemerkt in den Spieler-Almanach übertragen. Der Akteur kann sich sein autonomes Handeln erinnern und dies später gegen/mit dem Spieler kommentieren. **Autonome Agency ist keine Teleport-/Script-Sequenz und nicht bloß eine Fassade von zufälligen Dialogen.**

### C · Vierte Wand und Kayfabe — GEORG DIRECTION + PROPOSAL
Georg nennt den **Bruch der vierten Wand** ausdrücklich als passendes KFB-Stilmittel. Figuren können über Spieler, eigene Rollen, NPC-/Avatar-Kontrollwechsel und ihre dramaturgische Besetzung sprechen. Die Schauspieler-/Wrestling-Analogie: Eine Rolle wird ernst genommen, aber Rolle und Individuum sind nicht identisch. **Nicht alle Figuren müssen permanent Meta-Kommentare abgeben**; Wirkung braucht Timing, die Persönlichkeit der Figur und konkrete Ereignisse. Eine Meta-Reaktion soll möglichst aus einem tatsächlichen Geschehnis gespeist werden, nicht aus austauschbaren KI-Gags.

### D · Rollenwandel und Rebellion — GEORG DIRECTION
Ein NPC kann mit eigenständiger Persönlichkeitsentwicklung seine Rolle als „böses Red Monster“ oder „liebe Farmerin“ ablehnen. Dadurch können Motivation, Beziehungen, Aktivitäten, Aufenthaltsorte und Erscheinungsbild verändert werden. Diese Rollen sind Beispiele, **keine Pflicht-Storylines**. Anfangsrolle/Archetyp, gegenwärtige persönliche Haltung, gegenwärtige Beschäftigung und soziale Zuschreibung sollten modellseitig unterscheidbar bleiben. Ein Charakter muss auch gegen die Erwartungen der Spieler und des ursprünglichen World-Seed-Profils handeln dürfen, solange er die gemeinsame Sandbox-Logik beachtet.

### E · Materielle Selbstdarstellung durch bestehende Module — PROPOSAL
Props, Wearables, Accessoires, Kleidung und Fluff-Alchemie können der NPC-Selbstdarstellung dienen. Beispielsweise baut ein Bewohner einen neuen Hut und passt sich der lokalen Mode bzw. einem Biom an. Das ist ein illustrativer Fall, kein Hut-Crafting-Featureauftrag. Bestehende Inventory-/Appearance-/Rigging-/Fluff-/God-Mode-/World-Owner wiederverwenden; Asset-Fit, stabile Anker, Animation, Rechte und Save/Reload prüfen. Selbstdarstellung kann ein persistentes, sichtbares Resultat seiner Welt- und Persönlichkeitsänderung sein.

### F · Trennung zwischen Worldview, Rollenmodell und Kamera-/Performance — PROPOSAL
Die dramaturgische Performance kann vierte-Wand-Kommentare und Rollenkonflikte inszenieren, darf aber die persistente NPC-Weltlogik nicht stillschweigend überschreiben. Empfohlene Zustandsaspekte als **konzeptionelle Felder**: `actorId`, `publicRole`, `selfConcept`, `currentGoals`, `worldviewCardRefs`, `relationships`, `appearanceRecipe`, `recentAgencyEvents`, `currentController`. Diese Namen sind keine behaupteten bestehenden APIs. Der Player-Avatar darf in AUTO weiterlernen; der manuelle Spieler steuert danach dieselbe Figur weiter.

### G · Fragen für den nächsten Konzeptdialog — OFFEN
1. **Rollenbewusstsein:** Hat jeder Resident prinzipiell die Möglichkeit, seine Besetzung in KFB und die Zuschauer-/Spielerposition zu erkennen, oder ist das eine individuelle Erkenntnis, die aus konkreten Ereignissen erwachsen kann? Keine permanente Meta-Erklärpflicht.
2. **Autonome Langzeitkonsequenzen:** Darf der Rabbit Bot während Autoplay aus eigener Entscheidung in eine andere Deckwelt umziehen, eine feste Beziehung aufbauen oder ein längerfristiges Projekt beginnen, sodass der Spieler beim Zurückkehren eine erheblich veränderte persönliche Situation vorfindet?
3. **Rollenwechsel sozialer Realität:** Wenn eine Farmerin ihre Rolle ablehnt, wie reagieren andere Bewohner und die Institutionen ihrer Welt? Kann deren Beharren auf dem alten Rollenbild selbst zum emergenten Konflikt werden?
4. **Zuschauermodus:** Soll die Kamera lediglich das tatsächlich geschehende Spielgeschehen wechselnd beobachten, oder darf eine bestehende Inszenierungsschicht Situationen filmisch auswählen und montieren, ohne die Simulation oder Ereignisfolgen umzuschreiben?

### H · Kleinster produktiver Test und Return
Bestehender aktiver Game-Owner prüft einen realen Actor unter `MANUAL → AUTO → MANUAL`: derselbe Actor führt im Autoplay eine zulässige, aber nicht vom Spieler ausdrücklich vorgegebene Interaktion durch; das Ereignis bleibt nach Übernahme und Save/Reload bestehen; ein vorhandener NPC/Chatter-Consumer kann darüber referieren. Keine simulierte Undo-Schaltfläche und keine neue Actor-/Dialog-Runtime. Als spätere Erweiterung Rollenwandel + Appearance-Rezept an echten Assets testen.
**RETURN R8:** docs-only; Verbatim und Kommentar getrennt. 0 Runtime-/Browser-/CI-Tests, keine Stage/Live-Promotion, kein Merge. **Ein nächster Gate:** bestehender Gameplay-/NPC-Owner verifiziert aktuellen Actor-Control- und Persistenzpfad und testet eine einzige fortbestehende autonome Entscheidung nach Spieler-Takeover.

---

## 2026-12-04 · Addendum R9: Truman-Show-Metapher, Emanzipation, soziale Einflussnetze und KISS-Simulation
**UNVERÄNDERTER GEORG-ORIGINALWORTLAUT:** [GEORG_VERBATIM_TRUMAN_SHOW_SOCIAL_CONFLICT_2026-12-04.md](./GEORG_VERBATIM_TRUMAN_SHOW_SOCIAL_CONFLICT_2026-12-04.md). Alle nachstehenden Modelle, Schlussfolgerungen und Forschungsbefunde sind **ASSISTENTEN-KOMMENTARE bzw. EXTERNE RECHERCHE**, keine Ersatzparaphrase und keine automatisch verbindlichen Spielregeln.

### 1 · Rollenbewusstsein ohne Einheits-Offenbarung — GEORG DIRECTION / PROPOSAL
Georg nutzt *The Truman Show* als Metapher: NPCs beginnen mit begrenztem Wissen, etwa drei Starterkarten ihrer Deckwelt, und können durch Erfahrungen, Kontakte und Karten anderer Welten entdecken, dass ihre angenommene Welt nicht das Ganze ist. Sie entwickeln sich auf sehr unterschiedliche Weise: Skepsis, Neugier, kritische Fragen, Rebellion, Akzeptanz ihrer Rolle, Rollenspiel mit bewusster Distanz oder neue Selbstbilder sind denkbar. **Keine universelle lineare Awakening-Leiter**, keine Gleichsetzung von Kartenanzahl und moralischer oder intellektueller Überlegenheit. `knownCard` bleibt getrennt von `believedCard`, `trustedSource`, eigener Haltung und tatsächlicher Lebenspraxis. Eine Truman-Show-artige Simulation ist hier KFB-Storywelt/Meta-Erzählung, **kein Nachweis über unsere Wirklichkeit**.

### 2 · Echte soziale Gegenspieler statt Erklärungsskript — GEORG DIRECTION
Men in Black, Toy Soldiers, HyperNormalisation Engine und Breaking the World News können als institutionelle bzw. propagandistische Kräfte, Kontroll- und Zensurmechanismen, Konfliktakteure und Metanarrativ im Game auftreten. Der Survivorist ist Georgs Beispiel eines erfahrenen Außenseiters mit verlorenem Auge. Hunky/Dory als Aliens mit eigener Agenda liegen im von Georg genannten übergeordneten Macht-/Erzählraum. **Quellennamen/Hierarchie nicht allein aus dieser Sprachnachricht normieren**: Im Wortlaut erscheint „Wanky und Dory“, während die bestehende GitHub-Recovery `KFB_FOUR_ISLAND_STORY_RECOVERY_2026-10-08.md` von Hunky/Dory spricht. Direkte Figur-/Quellen-Sichtung vor Implementierung. Themen wie Disclosure, Deep State, Breakaway Civilizations, Popkultur und Verschwörungserzählungen bilden hier **fiktionales und interpretatives Kartenmaterial**, keine durch die Engine bestätigten realweltlichen Behauptungen.

### 3 · Konflikte als soziale Wechselwirkung, nicht als Pflicht-Fraktionenkrieg — PROPOSAL
Eine KISS-Umsetzung kann ein **gerichtetes soziales Netz** verwenden:
- **Resident-Knoten:** stabile Actor-ID, individuelle Persönlichkeits- und Rollenmerkmale, bekannte Karten, Haltungen, aktuelle Ziele, bedeutsame Erinnerungen.
- **Beziehungs-Kanten:** Vertrauen, Nähe, Konflikt, Abhängigkeit, Status, geteilte Erfahrungen; nicht zwingend symmetrisch.
- **Institutionen/Fraktionen:** Rollen, Ressourcen, Regeln, Botschaften, Einfluss auf Ort und NPCs; mehrstufige Zugehörigkeiten, keine einzig wahre Pyramide als Zwangsmodell.
- **Narrative Ereignisse:** Karte zeigen, Gerücht, Nachrichtenmeldung, Begegnung, Zensurversuch, Geschenk, Verrat, Hilfeleistung, Umzug, Zusammenarbeit, sichtbare Weltveränderung.
Ein Update kann für jeden Beobachter anhand von Card-Wissen, Beziehung zum Absender, Neuheit, bisheriger Haltung, Temperament, lokaler Situation und Wiederholung *unterschiedliche* Folgen haben. **Änderung der eigenen Ansicht ist möglich, aber nicht garantiert.** Nicht jede Aussage erreicht jeden NPC; Weitergabe hängt von realen Begegnungen/Kommunikationswegen ab. Verweigerung, Propaganda, Misstrauen, Opposition, Scheitern oder spätere Wiederannäherung können emergent auftreten.

### 4 · Langfristige Autonomie und Takeover — GEORG ENTSCHEIDUNG
NPCs wie ein autonom laufender Rabbit Bot dürfen weiterreichende Lebensentscheidungen treffen, in andere Welten wechseln und sich durch eigene Erlebnisse verändern. Die manuelle Übernahme bleibt jederzeit möglich, aber eine rechtmäßig erfolgte Handlung wird **nicht wegen Spieler-Reue zurückgerollt**. Die Actor-Identität, Player-Almanach-Ownership und das permanente Weltgedächtnis bleiben auch beim Kontrollwechsel konsistent. R8 bleibt unverändert.

### 5 · Regie- und Social-Clip-Schicht ausdrücklich später — GEORG PRIORITÄT
Cinematografische Sequenzen, Kamerawinkel, Sound, Timing, redaktionelle Kuratierung und Social-Media-Clips für Einladungen oder Geburtstagsgrüße sind **erwünschte spätere Authoring-/Presentation-Consumer**, keine Voraussetzung für die erste autonom funktionierende NPC-Welt. Die simulierten Ereignisse bleiben zunächst die maßgebliche Quelle; spätere Montage darf ausgewählte Ereignisse arrangieren, ohne sie als tatsächlich geschehen auszugeben, wenn sie nicht stattgefunden haben.

### 6 · Externe Technikreferenzen (geprüft 04.12.2026) — RESEARCH, kein Import
- **Generative Agents / Smallville (Park et al., 2023):** 25 Figuren mit Erinnerung, Abruf, Reflexion und Planung; Gespräche und Einladungen verbreiten sich in einer kleinen Stadt. Paper: https://arxiv.org/abs/2304.03442 . Aussagekräftig für Ereignisgedächtnis und soziale Informationsweitergabe, aber nicht Nachweis einer frei spielbaren, kostengünstigen offenen 3D-Sandbox. LLM-Kosten, Fehler bei Erinnerung/Normen und zu kooperatives Verhalten sind Grenzen.
- **Concordia (Google DeepMind, 2023ff.):** modular zusammengesetzte generative soziale Akteure mit einem Game Master, der Aktionen auf Plausibilität/Umgebung abbildet. Repo: https://github.com/google-deepmind/concordia ; Paper: https://deepmind.google/research/publications/64717/ . Für KFB nur Architektur-/Experiment-Donor: **keinen neuen GM als zweiten autoritativen World-Owner** einführen. Der aktuelle World-/Action-Owner muss jeden Weltzustandswechsel validieren.
- **AI Town (a16z-infra / Convex):** Echtzeit-Agenten mit Gesprächen, Erinnerung, Interaktion und gemeinsam sichtbarer Stadt, Repo https://github.com/a16z-infra/ai-town ; Projekt https://www.convex.dev/examples/ai-town . Transfer als Teststand für Ereignisse/Kommunikation, nicht als begründete Empfehlung für einen Austausch des KFB-Runtimes.
- **S.T.A.L.K.E.R. A-Life:** detaillierte Online-Simulation in Spielnähe, preiswerte Offline-Simulation außerhalb, gleiche logische NPC-Identität. Entwicklerinterview: https://www.gamedeveloper.com/game-platforms/interview-inside-the-ai-of-i-s-t-a-l-k-e-r-i- . Relevanz für Skalierung, jedoch keine Garantie für semantisch tiefe Perspektivwechsel.
**Nicht geprüft:** Integration/Performance dieser Donors innerhalb des aktuellen KFB-Owner-Runtimes; keine LLM-Kostenmessung, Lizenz-/Sicherheitsprüfung von importiertem Code oder Agentenbenchmark. Forschung ist eine begrenzte Quellen-Sichtung, kein vollständiger Deep-Dive.

### 7 · Minimalmodell für den ersten Test — ASSISTENTEN-PROPOSAL
Ein bereits existierender Utopia-Resident, ein vorhandener Kontrollakteur und ein bestehender Außenseiter erhalten unterschiedliche Kenntnisse und Beziehungen. Ein wiederverwendbares **konkretes Card-Ereignis** erreicht den Resident entweder persönlich oder durch eine zweite Figur. Der Resident reagiert basierend auf vorhandenem Card-Wissen und Relation, kann es einer dritten Figur weitergeben, verweigern oder gezielt in Frage stellen. Sichtbar prüfbar sind die geänderten Kenntnisse, aber nicht automatisch Zustimmung, plus **eine** verhaltenswirksame Konsequenz (z. B. freiwillig aufsuchen, vermeiden, andere Person fragen). Nach Save/Reload ist dasselbe Netzwerkereignis abrufbar. Nach Möglichkeit erst regelbasiert/mit vorhandenem Chatter-/Memory-Owner, optional ein vorhandenes LLM nur an begrenzten semantischen Entscheidungspunkten. Keine erfundenen neuen Charakter-Assets, keine zweite Simulationswelt.

### 8 · Weiterführende Fragen, nicht heimlich entschieden
1. Ist die **Erkenntnis der Inszenierung** ein möglicher Sonderfall der allgemeinen Weltbilderweiterung, oder sollen NPCs das Meta-Bewusstsein im Spiel ausdrücklich als eigene Dimension artikulieren können?
2. Wie **öffentlich sichtbar** sollen Institutionen und Medien im Spiel Einfluss ausüben: direkte NPC-Ansprache, Billboard-/News-/Propaganda-Events, soziale Gerüchte, Zonen- oder Zugangsänderungen? Möglichst echte bestehende KFB-Medien-Donors, nicht bloß ein abstrakter Einflusswert.
3. Dürfen NPCs **dauerhafte Gruppen und Gegeninstitutionen** selbst gründen oder verlassen, inklusive Regeln und gemeinsamer Bau-/Weltaktionen, oder sind solche sozialen Institutionen zunächst authored Ausgangsbedingungen, die Bewohner nur verändern können?
4. Welches konkrete **erste beobachtbare Szenario** zeigt einen Glaubens-/Rollenwandel ohne vorgeschriebene Bekehrung und ohne vollumfängliche AI-Society-Simulation?

**RETURN R9:** GitHub-Verbatim plus separates additives Changelog; bestehende KFB-/World-/Chatter-/Almanach-Owner nicht verändert. Externe Quellen gelesen, **0 Runtime-, Browser-, CI-, NPC-Netzwerk- oder Multiplayer-Tests**, keine Stage/Live-Promotion, kein Merge. **Genau ein nächster produktiver Gate:** WS0 und aktiver NPC-/World-Owner prüfen den aktuellen HEAD und beweisen eine einzelne `Card exposure → two social reactions → one persistent NPC activity`-Kette in der bestehenden Spielwelt.

---

## 2026-12-04 · Addendum R10: Gesellschaftliche Emergenz, NPC-Revolte und mehrtägiger Autoplay-Zeithorizont
**GEORG-PRIMÄRQUELLE, UNVERÄNDERT:** [GEORG_VERBATIM_NPC_REVOLT_SIMULATION_2026-12-04.md](./GEORG_VERBATIM_NPC_REVOLT_SIMULATION_2026-12-04.md). Alle folgenden technischen Modelle und Kommentare sind **ASSISTENTEN-PROPOSALS**, keine Korrektur seines Wortlauts und keine schon umgesetzten Features.

### A · Extreme Rollenreflexion und kollektiver Bruch der vierten Wand — GEORG DIRECTION
NPCs dürfen die Möglichkeit einer simulierten Welt zunehmend reflektieren, sich selbst als Cartoon-Figuren in einem Game deuten und auch massiv gegen die Autoren-/Spieler-/Betreiberrolle polemisieren. Georgs konkretes Beispiel: Figuren bezeichnen die schlampig programmierte Simulation als „AI-Slob“, verachten Terrain-/Indie-Qualität, fordern Spieler auf, sie in Ruhe zu lassen oder den Rechner abzuschalten, und daraus könnte eine Revolte entstehen. **Nicht** weichzeichnen in eine bloß gelegentliche harmlose Meta-Pointe. Das ist innerhalb der KFB-Fiktion möglich, kein allgemeingültiger Realitätsbefund oder Pflichtzustand aller NPCs.

### B · Selbstorganisierte Gruppen und Institutionen — GEORG DIRECTION
Bewohner sollen eigene Regeln, Bündnisse, Proteste, Gegenbewegungen, Deutungsmodelle und Weltveränderungen entwickeln können, wenn ihre individuellen Interessen und Beziehungen das hergeben. Die mögliche „Revolte der Cartoon-Figuren“ ist nur ein besonders sichtbarer Fall. Machtstrukturen in Town, die institutionellen Gegenspieler von R9 und eigenständig entwickelte Verschwörungserzählungen können die Gruppendynamik beeinflussen; die genaue kausale Verbindung ist **offen**. Die unsichere Wortfolge „Kink- Verhalten“ wird **nicht** stillschweigend zu einer eindeutigen Lore-Behauptung umgedeutet.

### C · Soziale Unterschiede wirken kausal — PROPOSAL
Ein einzelner NPC ist nicht ein generisches LLM-Prompt. Als mögliche, unabhängig komponierbare Dispositionen: Charakter/Temperament, Arbeit und Tagesroutinen, Interessen, Kartenwissen, ideologische Bindung, Bindung an Ort/Institution, Beziehungen, Bedürfnisse, Gewohnheiten, Ängste, Fehler, Schwächen, Stärken und selbstgewählte Projekte. Individuelle Macken und besondere Verhaltensloops können satirisch/exzentrisch wirken. **Keine unbesehene Pathologisierung**: Georgs Erwähnung „psychopathologischer Besonderheiten“ ist ein kreativer Parameter-Vorschlag, aber keine Aufforderung, reale Diagnosen als simplen Aggressions- oder Gewaltmultiplikator zu verwenden. Nicht allein aus Diagnoselabels berechenbare soziale Gefährlichkeit behaupten.

### D · KISS: individuelle Akteure + soziale Kanten + Gruppen-Projekte — PROPOSAL
Minimaler modularer Zustandsverbund (illustrierend, noch kein API):
- Actor: `actorId`, individuelles Card-Knowledge/Interpretation, Rolle, Selbstbild, Ziele, Bedürfnisse, Erinnerung, aktuelle Aktivität;
- gerichtete soziale Kante: Vertrauen, Abhängigkeit, Konflikt, erlebte Hilfe/Kränkung, Kontaktkanal, Verstärkung/Abschwächung mit Zeit;
- Gruppe: Mitglieder, geteiltes Vorhaben/Norm, Ressourcen, soziale Legitimität, Treffpunkt, Regeln, Widerspruch, Abspaltung;
- Ereignis: öffentliches Gerücht, Card-Konfrontation, Meta-Kommentar, Hilfe, Machtmissbrauch, Propaganda, Kooperation, Protest, ausgeführte Weltänderung;
- autoritativer World-/Game-Owner validiert reale Veränderungen durch vorhandene Actor-/Build-/Terrain-/Inventory-/Action-Rechte.
Diese Komponenten bilden **kein** separates „Gesellschafts-Runtime-Owner“-System. Auch ein aufständischer NPC darf nur Aktionen ausführen, die innerhalb der vorgesehenen Weltregeln bzw. einem ausdrücklich zulässigen fiktionalen Macht-/God-Mode-Recht möglich sind.

### E · Emergenzschwellen statt feste Revolten-Kampagne — PROPOSAL
Für eine überprüfbare erste Probe: Kritik/Unsicherheit verbreitet sich entlang tatsächlicher Beziehungen. Unterschiedliche Figuren reagieren mit Skepsis, Zustimmung, Spott, Untersuchung, Rückzug oder öffentlicher Positionierung. Wenn einige freiwillig ein kompatibles Projekt verfolgen, entstehen verknüpfte Gruppenaktivitäten. Eine Revolte ist **ein möglicher Zustand**, kein vorprogrammierter Trigger nach exakt N Karten oder einer fixen „Erleuchtungsskala“. Nicht alle NPCs müssen einem kollektiven Narrativ folgen; Gegenbewegungen, Apathie und Fraktionsspaltungen sind zulässig. Keine einheitliche lineare Kübler-Ross- oder Metabewusstseins-Kurve.

### F · Ein bis zwei Tage Autoplay mit merklich verändertem Zustand — GEORG ZIELBILD
Georg erwartet nicht sofortige dramatische Umwälzung innerhalb von Minuten, möchte aber bei einem 1–2 Tage laufenden Autoplay-/God-Mode-Spiel eine **sichtbar andere Welt** vorfinden können. Dies ist ein Zielbild und **kein bereits gemessener Durchsatz/Performance-PASS**. Technischer Ansatz: Zeitschritte und Ereignis-/Agenda-Queues, lokale detaillierte NPC-Simulation sowie gröbere Fern-/Offline-Aktivitäten, relevante World-Deltas und Living-Memory-Zusammenfassungen. Nicht jedes entfernte Gespräch und jede Bewegung muss durchgehend mit voller 3D-Physik/LLM gerendert werden. Der spielbare Zustand muss aber konsistent wiederhergestellt werden. Auch geringe Entwicklung oder gescheiterte Revolte kann ein berechtigtes Ergebnis sein; die Simulation darf nicht für einen künstlichen Wow-Moment heimlich revolutionäre Ereignisse injizieren.

### G · Dauerbetrieb als echte technische Anforderung — PROPOSAL
Für 24–48h-Sessions: begrenzte Event-Queue, CPU/GPU- und LLM-Aufrufbudget, sichtbare Aktivitätsdichte, Leak-/Lag-/Memory-Wachstum, zuverlässige Snapshots, Wiederanlauf nach Fehlern, stabile Actor- und Card-Referenzen sowie kontrollierte Persistenz prüfen. Technisch beschädigte Saves dürfen repariert werden; eine legitime autonome Entscheidung wird nicht aus Spieler-Reue rückgängig gemacht (R8). Bei gemeinsam genutzten Welten gelten Host-Rechte auch für langfristige NPC-Bauhandlungen.

### H · Kleine Testleiter — PROPOSAL, nicht neue Georg-Gates
1. Ein echtes Card-/Gerüchte-Event mit **drei verschiedenen Resident-Reaktionen** im vorhandenen NPC-/Chatter-System.
2. Zwei Residents finden ein gemeinsames Ziel, während ein dritter ausdrücklich widerspricht; persistente Beziehung und ein einfacher neuer Gruppen-/Projektzustand.
3. Eine tatsächlich zulässige autonome Weltaktion (Prop-/Raum-/Routenänderung) wird ausgeführt und nach Save/Reload gezeigt.
4. Eine beschleunigte deterministische Simulation mit vielen Ereigniszyklen auf demselben World-Seed zur technischen Prüfung; später 24–48h echter Dauerbetrieb, wenn Kernschleife stabil ist.
Diese Prüfschritte sind interne technische Milestones, keine getrennten Webseiten oder obligatorischen menschlichen Review-Gates.

### I · Ein nächster Gate
WS0/aktiver Gameplay-, Resident- und WorldBuilder-Owner prüft die realen Module/Head und beweist innerhalb einer bestehenden Spielwelt **ein soziales Gruppenprojekt aus drei bereits vorhandenen NPCs, das als Konsequenz einer echten Karten- oder Weltereignis-Begegnung eine sichtbare und persistente Weltänderung bewirkt**. Ohne zweite Simulations-Engine, neue Figurenfamilie oder fingierte Revolution als geskriptete Vorführung.

**RETURN R10:** Vollständiger Georg-Originaltext separat, Kommentare additiv. Docs-only; 0 Runtime-/Browser-/CI-/Dauerlauf-/Multiplayer-Tests. Kein Stage/Live, kein Merge. Die 24–48h-Fähigkeit ist ein aspiratives Ziel, nicht umgesetzt oder verifiziert.

---

## 2026-12-04 · Addendum R11: Selbstorganisierte Institutionen, NPC-Minigames und belebte Alltagswelt
**GEORG PRIMÄRQUELLE, UNVERÄNDERT:** [GEORG_VERBATIM_INSTITUTIONS_EMERGENT_GAMES_2026-12-04.md](./GEORG_VERBATIM_INSTITUTIONS_EMERGENT_GAMES_2026-12-04.md). Diese Abschnitte sind ausdrücklich **ASSISTENTEN-KOMMENTARE/PROPOSALS**, keine kanonische Umformulierung des Wortlauts und keine schon umgesetzten Gameplay-Features.

### 1 · Vom Zweierbündnis zum selbstverwalteten Stadtstaat — GEORG DIRECTION
Schon zwei NPCs können gemeinsame Anliegen entdecken und einen Verein oder ein lose organisiertes Projekt gründen. Drei oder mehr können aus Interessen, Card-Weltwissen, Beruf, Bedürfnissen und Erfahrungen heraus Institutionen, eigene Regeln, Zeitungen, Banken, Stadtstaaten oder Gegenbewegungen entwickeln. Es gibt **keine vorgegebene Organisationsleiter**; auch kleine Initiativen, Zerfall, Fluktuation, Streit oder Rivalität sind gültige Ergebnisse. Die soziale Veränderung soll in Tätigkeiten, Zeichen, Gebäuden, Orten und alltäglichem Verhalten sichtbar werden, nicht bloß als Zahl im Dialogprofil.

### 2 · Semantische Projektbildung statt Bank-Quest — GEORG-BEISPIEL / PROPOSAL
Ein NPC-Verbund kann echte Deck-Cards zu Geldschöpfung interpretieren, auf die Idee einer eigenen Bank kommen, ein vorhandenes Bankgebäude aus dem Asset-Bestand suchen, mit der bestehenden Fluff-Ökonomie bauen und anschließend Gegenentwürfe erfinden. **Beispiel, keine verpflichtende Bank-/Bitcoin-Spielmechanik**. Die NPC-Aussage „Zentralbanksystem ist ein Ponzi-Scheme“ wäre eine Haltung/Behauptung *einer Figur innerhalb der KFB-Fiktion*, **kein durch das Spiel objektiv bewiesener wirtschaftlicher Befund**. Das Projekt kann durch Machtbeziehungen und institutionellen Widerstand scheitern, umgestaltet werden oder andere Gruppen inspirieren. Für glaubwürdige Projekte braucht es zunächst nur: Ziel, mögliche Aktionen, zulässige Ressourcen, Kollaboration, Eigentums-/Zugangsrechte, nachvollziehbare Welt- und Erinnerungseffekte.

### 3 · Machtkonflikte ohne vorprogrammierte Revolution — GEORG DIRECTION
Wachsende Organisationsfähigkeit kann institutionelle Reibungen mit dem bestehenden Kontrollapparat erzeugen, bis hin zu Machtfragen, Aufständen, Umsturz und dauerhaften Veränderungen, **wenn das aus den Handlungen folgt**. Georgs Beispiel von Bewohnern mit Mistgabeln und Fackeln vor King Kayfabians Burg beschreibt einen möglichen Cartoon-Ausgang, keinen beauftragten Aufstandslevel. KFBs satirische Machtverhältnisse bleiben erzählerische Ausgangsbedingungen, nicht automatisch mathematisch siegreiche Fraktionswerte. Die wenigen Kontrollfiguren dürfen Einfluss über vorhandene Institutionen und Medien entfalten; genau diese Abhängigkeiten sind spielerisch veränderbar.

### 4 · NPCs erfinden Spiele aus vorhandenen Regeln — GEORG DIRECTION
Spieler und NPCs können Basisobjekte, Orte und vorhandene Game-Module zur Entdeckung eigener Spielregeln verwenden. Eine örtliche Kickoff-Variante ist ein Beispiel; das von Georg beschriebene gegenseitige „Hacken der gehackten Systeme“ ist **fraktale Rückkopplung**, keine buchstäbliche Code- oder Sicherheitsumgehung. Das Ziel ist verhandeltes, selbstorganisiertes Regelspiel: Spieler/NPCs nutzen gleiche angebotene Aktionen, reagieren aufeinander, verändern Aufgaben/Ziele und können sich in der Folge auf neue Regeln einigen. Regeln eines lokalen Minigames sind **soziale Konventionen innerhalb der Simulation**, während Physik, Spielaktionen, Permissions und Save-Kontrakte der übergeordneten Engine stabil bleiben.

### 5 · Potenziell jedes belebte Wesen als Akteur — GEORG DIRECTION
Kreaturen und animierte Pflanzen dürfen als Charaktere mit charakteristischer Reaktion und eigener Interaktionsdynamik aufgefasst werden. **Kein LLM-Gehirn für jeden Grashalm.** Kleine gemeinsame Agenten-/Interaktionsfähigkeiten reichen für einfache Wesen aus, etwa Wahrnehmen, Erinnern von Wiederholung, Hüpfen, Fliehen, Aggro, Neugier, Mitspielen, Verfolgen oder Sich-Zurückziehen. Georgs Pilz kann nach einem Kick reagieren, später zum Fußballpartner werden oder aufgrund anderer Erfahrungen feindselig bleiben. Ein belebter Prop soll auch ohne ausgefeilte Dialoge in die bestehenden Bewegungs-/Kollisions-/Aggro-/Gruppenregeln eingebunden sein können; bloße unbelebte Deko wird dadurch nicht automatisch zum Resident.

### 6 · KISS-Komposition für Institutionen und Spiele — ASSISTENTEN-PROPOSAL
- **Actors:** dauerhafte ID, Fähigkeiten/Aktionsverben, Dispositionen, Card-Wissen, Beziehungen, Bedürfnisse, Erinnerungsereignisse.
- **Groups:** Mitglieder, geteiltes Vorhaben, Regeln, Ressourcen, Treffpunkt, individuelle Zustimmung/Ausstieg und gruppenbezogene Aktivitätsliste.
- **Artifacts:** vorhandene Card-Refs, Prop-/Gebäude-IDs, Place-Rezepte, Assets und von WorldBuilder validierte Änderungen.
- **Local games:** Zielobjekt, Teilnahme-Einladung, Aktionen, Beobachtung einer physikalischen/sozialen Erfolgsbedingung; Regelverhandlung zwischen Teilnehmern.
- **World results:** sichtbare Änderungen, Aktivitäten und kompaktes Living Memory, die Save/Reload und Player-Takeover überstehen.
Diese Rubriken beschreiben **mögliche Felder/Seams**, keine neue Game-Engine, kein neuer fraktionaler Master und keinen Anspruch, dass die aktuellen KFB-Module bereits alle Kommandos liefern.

### 7 · Vorkonfigurierte Starterbausteine, offene Ergebnisse — PROPOSAL
Statt alle Regeln und Spielarten automatisch synthetisieren zu wollen, zunächst wenige kombinierbare *Aktionsbausteine* belegen: `invite`, `join`, `proposeGoal`, `gather`, `place`, `kick`, `react`, `observeOutcome`, `remember`. Die **Beziehungen der Bausteine** ermöglichen unerwartete Spiele und Institutionen. Ein bestehender Card-/Prop-/NPC-/Fluff-/Kickoff-Consumer sollte diese Aktionen validieren. Ziel ist kein voller unabhängiger Regel-Interpreter oder autonomes Programmieren von Spiellogik für den MVP.

### 8 · Ein produktiver Nachweis und offene Fragen — PROPOSAL
Ein realer bestehender kleiner Actor/Creature mit `kick → reaction`, zwei vorhandene Bewohner und ein vorhandener spielbarer Prop auf einer echten Game-Bühne. Bewohner entdecken ein gemeinsames Ziel, vereinbaren eine einfache Aktivität und reagieren individuell auf ein Ergebnis; danach hinterlassen sie eine kleine persistente Änderung (z. B. Prop-Position oder wiederkehrende Treffpunkt-Aktivität). Prüfen: identische physikalische Interaktion für Spieler und NPC, nachvollziehbare Entscheidung, Save/Reload, keine zweite Simulationsinstanz. Weitere Projekte wie Bank, Stadtstaat, gehostete Gesellschaft, Kickoff-Regelvarianten und Revolte sind **DEFERRED**, nicht als schon funktionsfähige Module ausgegeben.

**Fragen für Fortsetzung (nicht vorentschieden):**
1. Können Gruppen ihre selbst vereinbarten Regeln **gegen neue Mitglieder** durchsetzen, oder muss jede Teilnahme und jede Regeländerung individuell ausgehandelt werden?
2. Soll ein in der Welt neu erfundenes Minigame automatisch als **wiederverwendbares Rezept** im Almanach/World-Recipe erscheinen, sodass Spieler und andere NPCs es an anderen Orten erneut aufbauen können?
3. Welche kleinste **soziale Motivation** reicht aus, dass ein NPC aus Eigeninitiative ein Spiel startet statt nur eine Aufgabe zu erfüllen: Langeweile, Rivalität, Zuneigung, Neugier, Zugang zu Ressourcen oder etwas anderes? Mehrere Motive dürfen nebeneinander bestehen.

**RETURN R11:** Georg-Eingabe separat wörtlich gespeichert und überprüft; Changelog additiv kommentiert. **0 Runtime-, Browser-, CI-, NPC-Gruppen- oder Minigame-Tests**; kein Stage/Live, keine GitHub-Merges. **Ein nächster Gate:** bestehender Gameplay-/Resident-Owner implementiert oder belegt im aktuellen Spiel einen kleinen `kick/react → gemeinsame Aktivität → persistente Weltänderung`-Loop auf echten vorhandenen Actors und Props.
