# An WSA Kickoff · Antrieb, Effekte und alle Dieselpunk-Fahrzeuge aus dem Spiel übernehmen (WS0, 29.11.2026, Georg)

Georg: „Für Kickoff die kompletten Antriebs-VFX und -SFX sowie Partikel-Impact, Rauchfahne, Deformer usw. übernehmen und alle Dieselpunk-Vehikel aus dem Spiel möglichst 1:1.“

ABSICHT  Kickoff fährt sich und klingt wie die Racer im Spiel: gleicher Antrieb (Düsen, Lüfter, Funken, Backfire, Schaltstoß), gleicher Motorklang, gleiche Rauchfahne, gleicher Staub und gleiche Aufprall-Effekte, gleicher Stauch- und Streck-Deformer. Dazu stehen alle 14 Dieselpunk-Fahrzeuge zur Wahl.
OWNER    WSA Kickoff, Zweig `kickoff/arena-rezept-r1` (aktuellen Stamm `game/integration-r2` vorher einmischen).
GRENZEN
- Importieren, nicht kopieren. Ein Owner je System: Physik bleibt Kickoff, Audio über den vorhandenen Audio-Owner des Spiels.
- Kein zweites Licht, kein Bloom.
- Ohne Schalter bleibt Kickoff bildgleich.
- Meshy-Fahrzeuge nur privat.

## Bestand im Stamm (zuerst lesen, dann anschließen)
- **Antrieb:**
  - `src/modules/vehicleRig.js`: ein Modul für alle Racer. Düsen (thrust), Lüfter (fan), Funken-Pool, Motormodell mit Drehzahl und Gängen, Backfire, Schaltstoß; Deformer-Gruppe `stretch` (Stauchen, Strecken, Nachschwingen); Bodenstaub an den Schwebe-Ankern.
  - Dazu `src/data/vehicles/kfb-vehicle-rig.r1.json` mit den Ankern aller 14 Fahrzeuge.
  - Einhängen wie `src/m2/racerRig.js` (`mountRacerRig`: Modell in `rig.stretch`, Scheinwerfer über `src/look/headlights.js`).
- **Klang:** `src/audio/engineAudio.js`, `engineLayers.js`, `engineVoice.js` über `src/audio/kfbAudio.js`. Gleiche Motorwerte wie der Antrieb.
- **Rauchfahne und Staub:** `src/vfx/smoke-plume.r1.js` und der Weg in `src/m2/M2Car.jsx` (Rauchfahne, Staubstoß bei Landung).
- **Aufprall:** prüft, was davon für Wagen gegen Wagen, Wand und Ball passt: `src/vendor/vfx/kfb-flight-vfx.js`, Kaskaden-Rezepte (`core/rezept.js`, `data/choreo`, Kaskade Treffer und Kollision), `src/modules/destruction/`. Nichts neu erfinden; Cartoon-VFX-Regeln nach `replies/SPEC_CARTOON_VFX_SHAPES_R1.md`.
- **Fahrzeuge:**
  - `src/modules/vehicleLineup.js` (`VEHICLE_IDS`, 14 Stück, Quelle `kayfabizarro` @9bd8e037 `media/3D_Assets/MeshyModels/vehicles/<id>/<id>_browser.v3.glb`);
  - Profile `src/data/vehicles/profiles/CAR_TYPE_DIESELPUNK.json`;
  - Maßstab über `FB_RIG_HEIGHT`.

## Schritte
1. **Inventar:** eine Tabelle, was davon Kickoff heute schon hat, was fehlt und was doppelt wäre. Doppeltes ersetzt ihr durch den Spiel-Bestand.
2. **Antrieb, Klang und Deformer** an allen Kickoff-Wagen über `vehicleRig` und Rig-Daten, hinter dem Schalter `antrieb=spiel`.
3. **Rauchfahne, Staub und Aufprall** aus dem Bestand anschließen.
4. **Alle 14 Dieselpunk-Fahrzeuge** in die Fahrzeugwahl aufnehmen, 1:1 wie im Spiel (Modell, Anker, Maßstab, Knete-Material). Teamfarben-Zone, wo vorhanden.
5. **Messen:** Bildzeit mit 4 und 8 Wagen auf dem Feld, Desktop und Handy (quer).

## Abgabe
- Video je ein Tor mit Antrieb, Rauch und Aufprall aus der Spielkamera und belegVideo `seite`.
- Fahrzeugwahl-Bild mit allen 14 Wagen.
- Bildzeit-Tabelle.
- Inventar-Tabelle.
- 0 Konsolenfehler.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0:
- Zweig und Commit
- Videos
- Tabellen
- offene Punkte
