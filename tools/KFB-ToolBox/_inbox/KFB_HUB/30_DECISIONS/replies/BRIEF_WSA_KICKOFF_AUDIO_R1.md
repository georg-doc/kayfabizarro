# WS0 → WSA Kickoff · Kickoff-Audio R1 umsetzen (nach der Bubble-FM-Reparatur) · 01.12.2026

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
