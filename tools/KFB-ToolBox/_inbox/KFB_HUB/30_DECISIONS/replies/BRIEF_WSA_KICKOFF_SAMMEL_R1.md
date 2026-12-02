# WS0 → WSA Kickoff · Sammelauftrag (01.12.2026, Georg)

So arbeitest du ihn ab: Die fünf Teile stehen in der Reihenfolge, in der sie dran sind. A und E sind sofort dran (E klein, parallel möglich). B, C und D haben je eine Startbedingung; prüfe sie selbst (WSB-Kanal `KFB_HUB/30_DECISIONS/replies/WSB_KANAL/`, private Zweige, dein eigener Return) und fang an, sobald sie erfüllt ist. Ist eine nicht erfüllt, mach mit dem nächsten Teil weiter, der geht. Nach jedem Teil ein eigener Rückweg im Kickoff-Return mit Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md. Kiesel-HUD-Stand für alle Teile: `hud/kiesel-r8-einbau` @bc713108 (im nächsten Stamm). Für jeden Teil gilt: Prüfmatrix §5 bestanden plus die Gates seiner Äste aus dem PFAD.

---

## E · Rückweg in die Welt und Arena-Bild (sofort, klein)
PFAD: Stamm › 11b Fahren + 1 HUD (Platz) + 4 Belege
GENRE: Arcade-Car-Ball.
ABSICHT: Wer Kickoff aus der offenen Welt betritt, kommt auch wieder dorthin zurück. Claude Design bekommt ein echtes Arena-Bild als Hintergrund.
OWNER: WSA Kickoff, kickoff/arena-rezept-r1. WS0 integriert und packt das Claude-Design-ZIP.
ZIEL: Befund Modi-Rahmen R1 (replies/MODI_RAHMEN_R1.md, Spalte e: Rückweg fehlt), Vorlage-Paket „KFB HUD CD Vorlage R12“ (dort ersatzweise die Kicker-Bühne).
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 1 und Ast 4.
1. **Rückweg:** über das vorhandene Pausen-/Match-Menü der Kickoff-Arena („Leave match“; am Handy der Pause-Knopf). Gibt es dort keinen passenden Platz, baue keinen neuen, sondern melde es im Return; nicht über Esc (Esc öffnet die Einstellungen, V-1035/V-1038). Ziel ist der Ursprungsort in der offenen Welt. Spielstand und Rucksack bleiben unverändert. Beleg: Video über belegVideo (Start in der Welt → Kickoff → Leave → Ankunft am Ursprung).
2. **Arena-Bild ohne HUD:** Standard-Arena (C Punkt 7), Kamera wie im Spiel von vorn bzw. seitlich, nie von hinten, beleg.mjs-Preset; Desktop 1920 × 1080 und Handy 844 × 390 @2x. Ablage auf einem privaten Zweig plus Ordner (`assets/wsa-kickoff-arena-bg-r1`); WS0 nimmt es in das nächste Claude-Design-ZIP.
GRENZEN: kein neuer HUD-Platz, keine neue Taste. Nichts öffentlich.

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
2. **Pfeifton, erst nach Georgs Hörurteil (Hub q986):** Die Turbinenschicht (engine_r2 T1, Dauerton) und der Rasen-Schwebeloop tragen das Pfeifen. Die Option `fahrtonHalt({ layers: { turbine: 0, skipT1: true } })` in `src/audio/kfbAudio.js` (+ `engineLayers.js`) baust du ein. Das Modul ist geteilt: Die Option ist nur ein Zusatz, ohne sie bleibt alles wie heute; Kickoff setzt sie. WS0 gibt diese Änderung als Audio-Owner frei (V-841) und übernimmt sie beim Merge. Weg kommt nur der Dauerton T1; den Rasen-Schwebeloop (R01) entschärfst du nur, wenn Georgs Hörurteil das Pfeifen dort noch hört; Bass, Grit und Düsen-Ereignisse bleiben (V-900, V-1029). Das Hörurteil vorher/nachher ist das Gate.
3. Abnahme nach `acceptance` aus der Mapping-Datei, als Video über belegVideo mit A/B vorher/nachher (Hörurteil über Kopfhörer oder Boxen, V-1162): je Ereignis eine kurze Aufnahme aus dem echten Spiel (Ballkontakt leicht und hart, Wagen gegen Wagen, Wagen gegen Bande, Sprung, Landung, Menü). Dazu der Motor eines Jet-Wagens vorher und nachher.
4. Sprechchöre (Bingo/Boggle/Blödsinn): Georg hat ja gesagt (Hub q985); die Audio-Sitzung hat sie erzeugt (40_AUDIO/elevenlabs_r1/kickoff_crowd_r1, Mapping-Ereignis E29). Einbinden; das ist die einzige Ausnahme von „keine neuen Klänge“ (V-1162).
GRENZEN:
- Keine neuen Klänge erzeugen, nur Bestand zuordnen: geschichtete, cartoonig-knetige Cues, keine Retro-Arcade-Pings (V-461). Sonniss-Rohaufnahmen bleiben lokal.
- Nichts öffentlich, keine Auto-Merges.
- Andere Nutzer von kfbAudio.js dürfen sich nicht verändern.
DETAIL: Rückweg im Kickoff-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.

---

## B · Aufkleber-System R1 (Start, sobald WSB die Aufkleber- und Anbauplätze geliefert hat: WSB-Kanal 2026-12-01e, Schema kfb.vehicle-decal-slots/1)
Stand 02.12. (WS0): Startbedingung erfüllt. WSB hat geliefert: Zweig `wsb/b645b` @6d73b140 (auf b645 @4df5a6e4), Plätze aller 48 Wagen als `slots/<id>_decal_slots.v2.json` (mit `right`, `mirror:false`, `read_from`: Türen von außen, Haube von vorn, Dach für die Verfolgerkamera, Heck von hinten) und `_mount_slots.v1.json`, 14 Markenwagen neutral (`*_browser.v4n.glb`, sky_beetle `v4nb`, `*_lack.v2/v3.json`). Bericht: 50_BLENDER/WSB_B645_PLAETZE_R1/RETURN_b645b_ausrichtung_skybeetle.md. Die Teamfarbe (Hub q999) entscheidet Georg noch; bis dahin Lackmaske wie heute.
PFAD: Stamm › 11b Fahren und Cockpit + 1 HUD (Auswahl) + 2 Material + 4 Belege
ABSICHT: Jeder Dieselpunk-Wagen trägt eigene Aufkleber: Startnummer im Kreis an Türen, Haube und Dach, wählbare Glyphen, später Parodie-Logos und Slogans. Die 14 Marken-Wagen kommen neutral von WSB zurück in die Auswahl.
GENRE: Arcade-Car-Ball, Dieselpunk, satirisches Ad-Busting.
OWNER: WSA Kickoff, kickoff/arena-rezept-r1. WS0 integriert.
ZIEL: WSB-Lieferung b645: Aufkleberplätze im Schema kfb.vehicle-decal-slots/1 (pos, normal, up, size, curv je Platz, an die GLB-sha256 gebunden) und die 14 neutralen Wagen.
FERTIG:
1. Projektion der Aufkleber auf die Plätze, ein Zeichenaufruf je Wagen, folgt der Karosserie. Transparente PNGs; die Farbe der Startnummer folgt der Teamfarbe.
2. Je Spieler wählbar: Nummer 0–99, eine Glyphe aus einem kleinen Startsatz (Stern, Blitz, Totenkopf, FrizzleBob-Ohr) und eine frei wählbare Hauptfarbe über die Lackmaske; im Teamspiel gilt die Teamfarbe. Gespeichert über den bestehenden Spielstand. Später nutzt die Fahndungsstufe dieselbe Maske zum Umlackieren (Hub b647).
2b. Lack-Flasche aus dem Rucksack: Das Kiesel-HUD (hud/kiesel-r8-einbau @bc713108) ruft bei „Paint vehicle“ `host.paintVehicle({ color, name, consume })`. Bitte diesen Haken bereitstellen: Farbe über dieselbe Lackmaske auf den aktuellen Wagen, danach `consume()` aufrufen, damit die Flasche verbraucht ist. Fehlt der Haken, bleibt die Flasche liegen (heute so). Achtung (Fluff-Ökonomie R1, ws0/fluff-oekonomie-r1 @209159f6): `consume()` läuft heute über C.drop → onThrow und wirft die Flasche in die Welt; beim Lackieren muss sie aus dem Rucksack verschwinden, ohne fallengelassen zu werden. Der Rucksack wird jetzt im Spielstand gespeichert (Wirt-Teil „rucksack“).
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
2. Zerstörung beim Entlangfahren über das bestehende System, mit den Regeln aus Ast 6a (Nah-Aktivierung, Schutt-Budget, Wiederaufbau, Zerstörungs-Gates). Erst ein Haus, dann messen.
3. Battle Cars (Georg 01.12., V-2470, ersetzt für Battle Cars „keine Bordwaffen am Fahrzeug“ aus V-1038): Türme auf den Anbauplätzen (WSB b645, kfb.vehicle-mount-slots/1). Turm-Modell ist WSBs vorhandener Geschützturm R1b (assets/private 50_BLENDER/GESCHUETZTURM_R1: KFB_Geschuetzturm.r1b.glb mit Gier/Höhe, Blaster-Varianten kenney_diesel_r1b a–f, Vergleich mit Quaternius); Waffenarten aus src/data/combat/k10 (mount, muzzle, projectileDirection) mit vorhandenen Effekten und Sounds; Freischalten als Perks. Gefeuert wird über die Kampfplätze aus Kickoff Combat (Angriff, Waffenwahl; R10, V-2476).
4. Umbauten als kleine Werte-Tabelle: robuster, aber träger; Grip; Boost. Satirische Namen, kein Balancing-System.
5. Spielgefühl nach Benchmark: zehn Spielsituationen vergleichen, Ereignis-Inszenierung (Tabelle Abschnitt 7), Free Play und Training, Mutatoren als KFB-Regelkarten, Rumble mit vorhandenen Fähigkeiten.
6. Kicker-Bausteine von WS1 übernehmen: docs/kicker/KICKOFF_BAUSTEINE_R1.md auf ws1/kicker-erlebnis-r1 @648a29c6a. Kleber-Splash, Gotteshand und Gottesurteil (Hand auf einen Wagen), Bildschirmschoner (Ersatzwagen aus der Box), Anwerben; figurGroesse nur für Fußfiguren; das entsorgen()-Muster für Ersatz-Wechsel. Kickoff importiert schon aus src/modules/kicker/.
6b. Kiesel-HUD anschließen (hud/kiesel-r8-einbau @bc713108, hinter hudkit=kiesel): Das HUD kennt die Modi Kickoff Start/Match/Combat. Es erwartet die Daten über `__kfbKiesel.kickoff({ boost, boostActive, score, clock, phase })` und `kickoffState()`: Teamnamen, Matchlänge, Torschütze und Tempo, Replay, Demolished/Respawn. Befehle aus dem HUD sind Ready (startet den Countdown), Ballkamera an/aus und Fahrzeugwahl. Bitte diese Daten liefern und die Befehle annehmen; das Aussehen kommt aus Claude Design R10.
7. Regeln:
   - FrizzleBob sitzt nur auf offenen Fahrzeugen sichtbar (Badewanne, Cabrio, Speed Racer); Dieselpunk-Wagen sind geschlossen.
   - Soccer behält die Standard-Arena; Kulissen wechseln, die Spielfeldgeometrie nicht.
GRENZEN: Kein zweiter Fahrkern, keine neue Waffen- oder Effekt-Engine, kein eigenes Zerstörungssystem. Nichts öffentlich, keine Auto-Merges.
DETAIL: Rückweg im Kickoff-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.

---

## D · Kiesel-HUD-Daten (Teil von C, Punkt 6b; darf vorgezogen werden, sobald A fertig ist)
Siehe C Punkt 6b.

## F · HyperNorm-Banden-Ticker und neuer Regen (Nachtrag WS0 02.12.; F1 jetzt möglich, F2 erst nach WS0-Freigabe)
PFAD: 11b Fahren (Kickoff) + 3 Szene + 6 VFX + 8 Text + 4 Belege
Startbedingung F1 erfüllt: Der Stamm `game/integration-r2` steht auf **4cf74463** (Runde 5, V-2547), darin `src/modules/hnTicker/` mit `INTEGRATION.md` und die Kiesel-Stände aus Runde 5.
1. **F1 Banden-Ticker** (Georg 01.12.: „Kickoff-Banden-Ticker inkl. Text-Inject, Card-Seed, kontextuell, BNWN-Reactions“): Stamm in deinen Zweig mergen und den Ticker nach `src/modules/hnTicker/INTEGRATION.md` an der Arena-Bande einbauen. Teamnamen und Spielstand über `inject()` mit i18n-Schlüsseln, Ereignisse `goal`/`win`/`fail`/`save`/`demolition`/`card` über `reagiere()`. Zeilen nur aus dem BNWN-Bestand; fehlende Zeilen bleiben Platzhalter, bis WSR sie liefert (nichts erfinden). Schalter: der Ticker lädt nur unter `kickoff=r1` (zusätzlich unter `hn=r1`, wenn du willst), aus; ohne Schalter bitgleich. `T.update(dt, { sichtbar, abstand })` einmal je Bild (Sichtbarkeit aus dem Frustum der Bande), Handy-Budget `HN_BUDGET`; der Ticker gibt den HN-Kern im Startfenster selbst frei (R1c). Beleg: kurzes Video Tor + Ticker-Reaktion aus der Spielkamera, ohne Debug-Text (V-2532).
2. **F2 Regen R2** (V-2545): Der alte Regen in Kickoff wird ersetzt. WS0 baut ihn auf `ws0/wetter-r1` mit derselben Schnittstelle `createDriveWeather`, die `tools/kickoff/site/arena-environment.js` heute importiert, hinter `rainfx=r2`. Erst wenn WS0 ihn freigibt (eigener Hinweis mit `INTEGRATION.md`), schaltest du ihn in Kickoff ein. Bis dahin nichts am Regen ändern.
