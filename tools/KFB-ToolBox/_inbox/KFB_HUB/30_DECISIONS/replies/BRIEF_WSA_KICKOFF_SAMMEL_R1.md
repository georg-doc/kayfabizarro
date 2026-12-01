# WS0 → WSA Kickoff · Sammelauftrag (01.12.2026, Georg)

So arbeitest du ihn ab: Die vier Teile stehen in der Reihenfolge, in der sie dran sind. Teil A ist sofort dran. B, C und D haben je eine Startbedingung; prüfe sie selbst (WSB-Kanal `KFB_HUB/30_DECISIONS/replies/WSB_KANAL/`, private Zweige, dein eigener Return) und fang an, sobald sie erfüllt ist. Ist eine nicht erfüllt, mach mit dem nächsten Teil weiter, der geht. Nach jedem Teil ein eigener Rückweg im Kickoff-Return mit Block FÜR GEORG.

Dazu E (sofort, klein, parallel möglich):
- **Rückweg in die Welt:** Aus Kickoff führt ein Leave/Esc-Weg zurück zum Ursprung in der offenen Welt (Befund Modi-Rahmen R1: fehlt heute).
- **Arena-Bild ohne HUD:** Desktop 1920 × 1080 und Handy 844 × 390 @2x, für die Claude-Design-Vorlage (heute steht dort ersatzweise die Kicker-Bühne).

---

## A · Kickoff-Audio R1, Rest nach V50 (sofort)
PFAD: Stamm › 7 Ton und Musik + 11b Fahren + 1 HUD (UI-Klänge) + 4 Belege
ABSICHT: Kickoff klingt sauber und unterscheidbar. Ein Ballkontakt klingt nicht mehr nach Bande, Wagen gegen Wagen nicht mehr wie Wagen gegen Bande. Das Pfeifen unter dem Motor ist weg. Sprünge, Ausweichen und Landung sind hörbar, Menüs klicken.
GENRE: Arcade-Car-Ball, Cartoon-Dieselpunk.
OWNER: WSA Kickoff, Zweig kickoff/arena-rezept-r1. WS0 ist Audio-Owner und hat die Analyse geliefert (Issue 168, V-2464).
ZIEL: `KFB_HUB/40_AUDIO/kickoff_audio_r1/` mit EVENT_CUE_BUS.md (Ereignis → Cue → Bus), kickoff_audio_r1.mapping.json (`code_changes`, `events`, `acceptance`) und HOERPROBE.html; Rückgabe replies/KICKOFF_AUDIO_R1.md.
STAND: V50 (kickoff/arena-rezept-r1 @206eb376, Issue 168) hat die Kontakttrennung schon erledigt: Ball, Bande und Wagen nativ und räumlich, doppelte railImpact-Route entfernt, K06 als Warble-Quelle isoliert. Diese Punkte entfallen. Offen ist nur noch der Rest unten.
FERTIG: Prüfmatrix §5 bestanden; Gate Ast 7 (Ton) und Ast 4 (Belege).
1. Die `code_changes` aus der Mapping-Datei umsetzen:
   - (erledigt in V50: Ball/Bande/Wagen.) Offen: harte Landung des Fokuswagens über den vorhandenen H01-Bums (Knet-Bums, V-807), kein neuer Klang, nicht doppelt.
   - `mix.ts`: Sprung und Ausweichen auf die vorhandenen Namen der Bank.
   - Wagen mit Rädern: Preset aus drive_georg_r2 (Grit/Skid). Schwebewagen behalten ihr Preset.
   - Menüs rufen ui(hover/click/select/back), Ready den Bestätigungsklang.
2. **Pfeifton, erst nach Georgs Hörurteil (Hub q986):** Die Turbinenschicht (engine_r2 T1, Dauerton) und der Rasen-Schwebeloop tragen das Pfeifen. Die Option `fahrtonHalt({ layers: { turbine: 0, skipT1: true } })` in `src/audio/kfbAudio.js` (+ `engineLayers.js`) baust du ein. Das Modul ist geteilt: Die Option ist nur ein Zusatz, ohne sie bleibt alles wie heute; Kickoff setzt sie. WS0 gibt diese Änderung als Audio-Owner frei (V-841) und übernimmt sie beim Merge. Weg kommt nur der Dauerton T1; Bass, Grit und Düsen-Ereignisse bleiben (V-900, V-1029). Das Hörurteil vorher/nachher ist das Gate.
3. Abnahme nach `acceptance` aus der Mapping-Datei, als Video über belegVideo mit A/B vorher/nachher (Hörurteil über Kopfhörer oder Boxen, V-1162): je Ereignis eine kurze Aufnahme aus dem echten Spiel (Ballkontakt leicht und hart, Wagen gegen Wagen, Wagen gegen Bande, Sprung, Landung, Menü). Dazu der Motor eines Jet-Wagens vorher und nachher.
4. Sprechchöre (Bingo/Boggle/Blödsinn): Georg hat ja gesagt (Hub q985). Die Audio-Sitzung erzeugt sie und trägt sie in die Mapping-Datei ein (Ereignis E29); danach einbinden.
GRENZEN:
- Keine neuen Klänge erzeugen, nur Bestand zuordnen: geschichtete, cartoonig-knetige Cues, keine Retro-Arcade-Pings (V-461). Sonniss-Rohaufnahmen bleiben lokal.
- Nichts öffentlich, keine Auto-Merges.
- Andere Nutzer von kfbAudio.js dürfen sich nicht verändern.
DETAIL: Rückweg im Kickoff-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.

---

## B · Aufkleber-System R1 (Start, sobald WSB die Aufkleber- und Anbauplätze geliefert hat: WSB-Kanal 2026-12-01e, Schema kfb.vehicle-decal-slots/1)
PFAD: Stamm › 11b Fahren und Cockpit + 1 HUD (Auswahl) + 2 Material + 4 Belege
ABSICHT: Jeder Dieselpunk-Wagen trägt eigene Aufkleber: Startnummer im Kreis an Türen, Haube und Dach, wählbare Glyphen, später Parodie-Logos und Slogans. Die 14 Marken-Wagen kommen neutral von WSB zurück in die Auswahl.
GENRE: Arcade-Car-Ball, Dieselpunk, satirisches Ad-Busting.
OWNER: WSA Kickoff, kickoff/arena-rezept-r1. WS0 integriert.
ZIEL: WSB-Lieferung b645: Aufkleberplätze im Schema kfb.vehicle-decal-slots/1 (pos, normal, up, size, curv je Platz, an die GLB-sha256 gebunden) und die 14 neutralen Wagen.
FERTIG:
1. Projektion der Aufkleber auf die Plätze, ein Zeichenaufruf je Wagen, folgt der Karosserie. Transparente PNGs; die Farbe der Startnummer folgt der Teamfarbe.
2. Je Spieler wählbar: Nummer 0–99, eine Glyphe aus einem kleinen Startsatz (Stern, Blitz, Totenkopf, FrizzleBob-Ohr) und eine frei wählbare Hauptfarbe über die Lackmaske; im Teamspiel gilt die Teamfarbe. Gespeichert über den bestehenden Spielstand. Später nutzt die Fahndungsstufe dieselbe Maske zum Umlackieren (Hub b647).
2b. Lack-Flasche aus dem Rucksack: Das Kiesel-HUD (hud/kiesel-r8-einbau @903e3b5c) ruft bei „Paint vehicle“ `host.paintVehicle({ color, name, consume })`. Bitte diesen Haken bereitstellen: Farbe über dieselbe Lackmaske auf den aktuellen Wagen, danach `consume()` aufrufen, damit die Flasche verbraucht ist. Fehlt der Haken, bleibt die Flasche liegen (heute so). Achtung (Fluff-Ökonomie R1, ws0/fluff-oekonomie-r1 @209159f6): `consume()` läuft heute über C.drop → onThrow und wirft die Flasche in die Welt; beim Lackieren muss sie aus dem Rucksack verschwinden, ohne fallengelassen zu werden. Der Rucksack wird jetzt im Spielstand gespeichert (Wirt-Teil „rucksack“).
3. Die 14 neutralen Wagen in der Auswahl.
4. Bild aller Wagen mit Startnummern aus derselben Kamera, Handy-Leistungsprüfung.
GRENZEN: Keine Originalmarken, auch nicht verfremdet; Parodie-Logos liefert später ein Design-Chat. Keine eigene Lackierlogik neben den Lackmasken. Nichts öffentlich, keine Auto-Merges.
DETAIL: Rückweg im Kickoff-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.

---

## C · Fahrkern R2: offene Welt, Battle Cars, Spielgefühl (Start, sobald dein Fahrkern-Test P1 aus dem Fahrzeug-Plan zurückgemeldet und von WS0 quittiert ist)
PFAD: Stamm › 11b Fahren + 11 Kampf/Waffen + 6 VFX/Zerstörung + 3 Szene und Welt + 4 Belege
ABSICHT: Das Kickoff-Fahrgefühl gilt auch in der offenen Welt. Man bleibt nirgends hängen und fährt an Banden und Hauswänden hoch. Hinter dem Wagen bricht die Zerstörung Voxel weg (Parcours). Battle Cars tragen Türme mit den vorhandenen Waffen. Alles bleibt Chill & Fun.
GENRE: Arcade-Fahren, Car-Ball, satirische Battle Cars.
OWNER: WSA Kickoff (Fahrkern, Waffen am Wagen); Zerstörung WSA Patch (destruction=global-r0); WS0 integriert in die Welt.
ZIEL: Plan replies/FAHRKERN_BATTLECARS_R1.md (Stufen C, D, F), dein Benchmark docs/kickoff/RACER_TRACKS_AND_ROCKET_LEAGUE_BENCHMARK_R1.md, dein Plan arena-r54.
FERTIG:
1. Welt: Kontaktfeld-Adapter des Fahrkerns auf Weltgeometrie (Banden der Apex-Strecken, Fassaden, Leitplanken) mit gerundeten Hüllen. Wandfahr-Hilfe ab einem Tempo, die den Wagen an der Wand ausrichtet. Beleg: eine Fahrt eine Hauswand entlang und hoch, ohne Hängen.
2. Zerstörung beim Entlangfahren über das bestehende System. Erst ein Haus, dann messen.
3. Battle Cars: Türme auf den Anbauplätzen (WSB b645, kfb.vehicle-mount-slots/1). Turm-Modell ist WSBs vorhandener Geschützturm R1b (assets/private 50_BLENDER/GESCHUETZTURM_R1: KFB_Geschuetzturm.r1b.glb mit Gier/Höhe, Blaster-Varianten kenney_diesel_r1b a–f, Vergleich mit Quaternius); Waffenarten aus src/data/combat/k10 (mount, muzzle, projectileDirection) mit vorhandenen Effekten und Sounds; Freischalten als Perks.
4. Umbauten als kleine Werte-Tabelle: robuster, aber träger; Grip; Boost. Satirische Namen, kein Balancing-System.
5. Spielgefühl nach Benchmark: zehn Spielsituationen vergleichen, Ereignis-Inszenierung (Tabelle Abschnitt 7), Free Play und Training, Mutatoren als KFB-Regelkarten, Rumble mit vorhandenen Fähigkeiten.
6. Kicker-Bausteine von WS1 übernehmen: docs/kicker/KICKOFF_BAUSTEINE_R1.md auf ws1/kicker-erlebnis-r1 @648a29c6a. Kleber-Splash, Gotteshand und Gottesurteil (Hand auf einen Wagen), Bildschirmschoner (Ersatzwagen aus der Box), Anwerben; figurGroesse nur für Fußfiguren; das entsorgen()-Muster für Ersatz-Wechsel. Kickoff importiert schon aus src/modules/kicker/.
6b. Kiesel-HUD anschließen (hud/kiesel-r8-einbau @0b897b1f, hinter hudkit=kiesel): Das HUD kennt die Modi Kickoff Start/Match/Combat. Es erwartet die Daten über `__kfbKiesel.kickoff({ boost, boostActive, score, clock, phase })` und `kickoffState()`: Teamnamen, Matchlänge, Torschütze und Tempo, Replay, Demolished/Respawn. Befehle aus dem HUD sind Ready (startet den Countdown), Ballkamera an/aus und Fahrzeugwahl. Bitte diese Daten liefern und die Befehle annehmen; das Aussehen kommt aus Claude Design R10.
7. Regeln:
   - FrizzleBob sitzt nur auf offenen Fahrzeugen sichtbar (Badewanne, Cabrio, Speed Racer); Dieselpunk-Wagen sind geschlossen.
   - Soccer behält die Standard-Arena; Kulissen wechseln, die Spielfeldgeometrie nicht.
GRENZEN: Kein zweiter Fahrkern, keine neue Waffen- oder Effekt-Engine, kein eigenes Zerstörungssystem. Nichts öffentlich, keine Auto-Merges.
DETAIL: Rückweg im Kickoff-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.

---

## D · Kiesel-HUD-Daten (Teil von C, Punkt 6b; darf vorgezogen werden, sobald A fertig ist)
Siehe C Punkt 6b.
