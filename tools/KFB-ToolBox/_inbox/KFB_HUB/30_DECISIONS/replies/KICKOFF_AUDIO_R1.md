# Kickoff-Audio R1 · Rückgabe an WS0 · 01.12.2026

## FÜR GEORG

1. **Was ist jetzt anders:** Das Piepsen ist sehr wahrscheinlich gefunden: Unter dem Motor läuft ein Turbinen-Pfeifton mit, am stärksten bei den Jet- und Schwebewagen. Dazu ein leiserer Pfeifanteil im Rasen-Fahrgeräusch. Ballkontakt und Wagenkontakte haben dieselbe Ursache: Jede Ballberührung spielt zusätzlich einen Banden-Bonk oder Crash, und Wagen gegen Wagen klingt genau wie Wagen gegen Bande. Fast alles Fehlende liegt schon im Bestand. Neu bestellt werden müssen nur Sprechchöre fürs Publikum.
2. **Wo:** Hörprobe zum Durchklicken: `KFB_HUB/40_AUDIO/kickoff_audio_r1/HOERPROBE.html` (in Chrome öffnen, links „jetzt“, rechts „Vorschlag“). Zuerst die Zeile „Motor“: Jet jetzt gegen Jet ohne Turbine.
3. **Veröffentlicht:** Nichts. Kein Spielcode geändert, nichts erzeugt, nichts hochgeladen.
4. **Wer macht als Nächstes was:** WS0 stellt die Sprechchor-Bestellung als Hub-Karte für dein Ja. Nach der Radio-Reparatur übernimmt WSA Kickoff den Umbau-Vorschlag (Ball- und Wagenkontakte, Pfeifton, stumme Sprünge, Menü-Klicks).
5. **Was Georg tun muss:** Optional die Hörprobe anhören und im Hub sagen, ob das Pfeifen über dem Motor dein Piepsen ist. Später die Bestellung im Hub bestätigen oder ablehnen.

---

## Lieferung (alles in `KFB_HUB/40_AUDIO/kickoff_audio_r1/`)

| Datei | Inhalt |
|---|---|
| `EVENT_CUE_BUS.md` | 34 Ereignisse Event → Auslöser → Cue → Bus → Status/Prio/Vorschlag, Busse, Befunde, Nachweisgrenze |
| `kickoff_audio_r1.mapping.json` | Mapping-Vorschlag für WSA Kickoff: `code_changes` (7 Stellen mit Datei/Stelle/Änderung) + `events` + Abnahme |
| `luecken_elevenlabs.json` | Bestellliste im `sfx_gen.py`-Format, **nicht erzeugt**; `--dry` geprüft |
| `HOERPROBE.html` | Hörseite jetzt vs. Vorschlag, alle 73 Klangverweise auf der Platte vorhanden (absolute Pfade, läuft nur auf diesem Mac) |
| `hoerprobe/` | Motor-Mischungen mit/ohne Turbine (Dragster, Jet, Hover), T1 solo, R01 und R05 solo (nur KFB-eigene ElevenLabs-Dateien) |
| `_build/build.py` | eine Quelltabelle → alle drei Dateien neu bauen |

Spielbank-Kopien und die Ball/Wagen-Hörmischungen (enthalten Kickoff-Spielklänge) liegen nur lokal in `~/kfb-ws0/kickoff-audio-probe/` (nicht Dropbox, nicht weitergeben).

## Quelle

`georg-doc/KFB-Stunt-Car-Race` @ `kickoff/arena-rezept-r1` `924bf5a95`, nur lesend über Sparse-Worktree `~/kfb-ws0/kickoff-audio-ro-wt` (detached, kein Commit, kein src/private). Laufzeit-Klangbank `match-audio-b85c40bba51313c7.bin` = 73 Opus-Clips, Byte-gleich mit dem lokalen `KFB_KICKOFF_SFX`-Satz von WSA Kickoff. `AUDIO_WS0.md @3391ac8f` ist im Repo nicht auflösbar; gelesen wurde der Stand auf dem Branch (`docs/kickoff/AUDIO_WS0.md`, `followup-r52/AUDIO_RESPAWN.md`, `SOUND_SMOKE_CAMERA_AUDIT_R45.md`).

## Befunde V-2464

**1 · ballHit doppelt.** `tools/kickoff/site/game-drive.js` → `onWorldEvent`: `['carImpact','bump','ballHit']` → `contact(…,'wall')` → `kfbAudio.vehicleEvent({type:'railImpact'})` ohne Position, für jeden Wagen, gedrosselt auf einen pro 0,6 s → `vehicle.railImpact.soft` = `debris_crash_r1 K06_cartoon_bonk` (Stärke < 0,5) bzw. `.hard` = `K01_car_crunch`; dazu Schotter-Debris. Gleichzeitig spielt nativ `ball_kick_1–4`. **Fix:** `ballHit` aus der Liste (Ton und Debris).

**2 · Wagenkontakte doppelt.** `audio.ts` unterdrückt bei `externalPropulsion` native `carImpact`/`bump`; übrig bleibt derselbe railImpact-Cue wie beim Ball. Bande = Wagen/Wagen = Ballkontakt. **Fix:** native `carImpact` (car_wall/Boden) und `bump` (car_bump) wieder zulassen, railImpact-Ton weg, Debris-Bild bleibt.

**3 · Piepsquelle (gemessen, Ohr-Urteil offen).** `engine_r2 T1_turbine_low` ist ein reiner Dauerton um 3,4 kHz (Prompt: „clear high-pitched whistling whine“), läuft „clean“ ohne Filterkette. Kickoff gibt `speed01 = speed/46` weiter, Kickoff-Höchsttempo ≈ 23 m/s → speed01 bleibt unter 0,5, T1 trägt dadurch fast immer die Turbinenschicht. Jet/Hover-Presets (6 von 14 Wagen) haben Turbine 0,9–1,15. Render nach `engineLayers.layerTargets` (ohne Verzerrerkette): mit Turbine erscheint ein 3,25-kHz-Ton, ohne verschwindet er. Zweite Quelle: Standard-Fahrschleife `R01_hover_over_grass_loop` mit kurzen Tonspitzen um 6 kHz, läuft immer beim Fahren. **Nicht** die Ursache: Sprünge (Dateien fehlen, stumm), Countdown-/Schlusssekunden-Pieps (kurz, gewollt). **Fix:** Kickoff-eigener Turbinen-Faktor (0 für Rad-Presets, gering und ohne T1 für Jet/Hover) über kleine Option in `fahrtonHalt`; Rad-Presets rollen mit `drive_georg_r2 grit_candidate_01` statt R01.

**Nebenbefunde:** Sprung/Doppelsprung/Ausweichen stumm (mix.ts verlangt `jump_air_*`/`dodge_air_*`, Bank hat `jump_1–3`/`flip_whoosh_1–3`); `ballcam_click` fehlt; Menüs rufen `AudioSystem.ui` nie auf (nur Radio-Knöpfe) → V-1519 Hover/Klick/Aktiv fehlt; Landung = Watte-Puff `D05_fluff_land` für jeden Wagen; Motoren und Boost der anderen Wagen stumm; Rückkehr nach Zerlegen stumm; zwei Limiter hintereinander (kfbAudio-Master → Kickoff-Master, nur prüfen).

## Atlas (Bestand zuerst)

Aus dem Bestand gedeckt: Hochschalten `engine_r2 G1_shift_up_heavy`, Runterschalten `G2_shift_down_heavy`, Drift `drive_georg_r2 skid_candidate_01`, Rollen `grit_candidate_01`, Landung nativ + `vehicle_feel_r1 H01_land_thump`, Schrammen `debris_crash_r1 K02_wing_scrape`, Zerlegen-Ausklang `combat_destruct_r4 G3_clatter_a`, Rückkehr `beam_ufo_r2 B14_teleport_in` (Cue `vehicle.respawn` existiert), Menü-Klick `interactions_r1 I04_button_press`, Aktiv/Bereit `card_reward_r3 T5_ok_blip` / `card_reward_r1 R5_fluffy_ok`, Ballkamera `buchmaschine_r1 BM08_klick`. Alle Kandidaten auf Pfeifanteile gemessen: keiner mit Dauerton.

q875-Abgleich: Pfiff kurz/lang, Jubel, Ooh, Netz und Kick hat **Kickoff** schon in der eigenen Spielbank. Die q875-Lücken gelten für den **Kicker** (WS1, stumm) und die KFB-Bibliothek.

## Lücken → ElevenLabs (nicht erzeugt, Georgs Ja nötig)

- **Gruppe A · Kickoff (echte Lücke):** Sprechchöre G01 „BIN-GO!“, G02 „BOG-GLE!“, G03 „BLOED-SINN!“, je 2 Varianten à 4 s, Crowd-Bus → **960 Credits**. Wortwahl vor der Bestellung kurz mit dem Writers Room abgleichen (Kicker-Liste nennt diese Ruf-Skala).
- **Gruppe B · optional, Kicker/Bibliothek:** Schiri-Pfiff kurz/lang, Jubel, Ooh, Trommelwirbel, Ball ins Netz, Kick (15 Dateien; die frühere Angabe „16“ war ein Zählfehler, die Credits stimmen) → **1.280 Credits**. Für Kickoff nicht nötig.
- Lauf nach Ja: `python3 ../elevenlabs_r1/sfx_gen.py luecken_elevenlabs.json` (erzeugt nur Gruppe A; Gruppe B steht unter `optional_items`), danach `lufs_set.py`. Schlüssel nur aus dem Schlüsselbund.

## Für WSA Kickoff (nach dem Bubble-FM-Fix)

`kickoff_audio_r1.mapping.json` → `code_changes`, P0 zuerst: E14 Ball, E16/E17 Wagenkontakte, E01/E07 Pfeifton. Dann P1: Sprünge (Umbenennung), Landung, Schalten, Drift, Rückkehr, Menü-Klicks. `src/audio/kfbAudio.js` ist ein geteiltes Modul: WS0 entscheidet, wer die `fahrtonHalt`-Option einbaut. Radio-Pfad nicht angefasst.

## Nachweisgrenze

Codeprüfung plus Messung der Cue-Dateien und offline gerenderte Motor-Mischungen. Keine Aufnahme der laufenden privaten Site, kein subjektiver Hör-PASS. HOERPROBE-Verweise auf der Platte geprüft, nicht im Browser durchgeklickt (Vorschau-Fenster zeigt lokale Seiten nur als Kopie). Abnahme bleibt die pegelangeglichene A/B-Szene aus `followup-r52/AUDIO_RESPAWN.md`.

## Nachtrag 01.12.2026 · Bestellung q985 (Georg: B) · BLOCKIERT, nichts erzeugt

- Georgs Antwort im Hub geprüft: q985 „B · Sprechchöre und Bibliothek“.
- Vorbereitet: `elevenlabs_r1/kickoff_crowd_r1.json` (G01–G03, 6 Dateien, 24 s, 960 Credits) und `elevenlabs_r1/kicker_lib_r1.json` (K01–K07, **15** Dateien, 32 s, 1.280 Credits). Prompts genau wie in `luecken_elevenlabs.json`. `sfx_gen.py --dry` für beide geprüft. Hinweis: WS0 nannte 19 Bibliotheksdateien; die bestätigte Liste hat 15.
- **Blockiert:** Der ElevenLabs-Schlüssel steht nicht im macOS-Schlüsselbund (Eintrag `kfb-elevenlabs`, Konto `georg`: nicht gefunden). `sfx_gen.py` würde dann auf eine Schlüsseldatei außerhalb des Schlüsselbunds ausweichen, laut Auftrag nicht erlaubt. Eine weitere Suche wurde von der Rechteprüfung dieser Sitzung abgelehnt. Deshalb **nicht gestartet: verbrauchte Credits 0**, keine Dateien, keine _norm/_lufs-Ordner.
- Erledigt ohne Schlüssel: `kickoff_audio_r1.mapping.json` E29 trägt jetzt die Chöre (Tor → BINGO, Parade/knapp vorbei → BOGGLE, Eigentor/dummes Zerlegen → BLÖDSINN) mit Dateinamen und Set.
- Weiter geht es, sobald der Eintrag `kfb-elevenlabs` (Konto `georg`) wieder im Anmelde-Schlüsselbund steht (App „Schlüsselbundverwaltung“), oder sobald Georg die Schlüsseldatei als Quelle ausdrücklich erlaubt. Dann: Erzeugen, Prüfen, _norm/_lufs, Manifeste, HOERPROBE, Credits hier eintragen.
- Nachtrag 2: Georg hat laut WS0 die Schlüsseldatei für genau diese Bestellung freigegeben. Der Start von `sfx_gen.py` wurde trotzdem von der Rechteprüfung der Audio-Sitzung abgelehnt (Schlüsselzugriff). Weiterhin **0 Credits, keine Dateien**. Für den Start muss Georg den Lauf in dieser Sitzung selbst freigeben (Rechte-Einstellung), nicht über eine andere Sitzung.

## Nachtrag 3 · 01.12.2026 · Bestellung q985 erzeugt

Georg hat den Lauf in der Audio-Sitzung selbst freigegeben („Ja, hier freigeben“). Erzeugt mit `sfx_gen.py`, Prompts unverändert aus `luecken_elevenlabs.json`.

**Credits tatsächlich verbraucht (Kosten-Header von ElevenLabs): 570** · Sprechchöre 240 · Bibliothek 330 (darin 10 für eine Nachbestellung). Die Schätzung 2.240 aus `sfx_gen.py` (40 je Sekunde) lag deutlich zu hoch, ElevenLabs berechnete hier 10 je Sekunde.

| Set | Dateien | Ordner |
|---|---|---|
| `elevenlabs_r1/kickoff_crowd_r1/` | G01_crowd_chant_bingo_a/b · G02_crowd_chant_boggle_a/b · G03_crowd_chant_bloedsinn_a/b | `_norm/` (wav, Spitze −1 dBFS), `_lufs/` (m4a, −16 LUFS), `manifest.json` (id, prompt, duration, sha256, Messwerte) |
| `elevenlabs_r1/kicker_lib_r1/` | K01_ref_whistle_short_a/b · K02_ref_whistle_long_a/b · K03_crowd_cheer_a/b · K04_crowd_ooh_a/b · K05_drum_roll_a/b · K06_ball_net_a/b · K07_ball_kick_b/c | dito |

**Prüfung je Datei (Spitze, Lautheit, Länge, Stille, Spektrum, Tonanteil):** 20 von 21 brauchbar.
- **K07_ball_kick_a unbrauchbar:** Beide Takes (erster und eine Nachbestellung) sind fast stumm, nur tiefes Grummeln (Spitze um −30 dBFS, fast alles unter 120 Hz). Nach der erlaubten einen Nachbestellung verworfen, beide liegen in `kicker_lib_r1/_verworfen/`. Kick hat damit zwei Varianten (b, c).
- K07_ball_kick_b: brauchbar, aber dumpf (fast nur Tiefe); auf Laptop-Lautsprechern mit Obertonschicht einsetzen.
- K02_ref_whistle_long_b, K06_ball_net_b, G01_b, G03_b, K05_a/b: wenige übersteuerte Einzel-Samples im Rohklang, durch die Normalisierung entfernt.
- Sprechchöre: rhythmisch, Energie im Stimmbereich, kein Dauerton. Ob die Wörter verständlich BIN-GO / BOG-GLE / BLOED-SINN sind, ist **nicht per Ohr geprüft**, das bitte in der Hörprobe entscheiden.

**Eingetragen:** `kickoff_audio_r1.mapping.json` E29 (Tor → BINGO, Parade/knapp vorbei → BOGGLE, Eigentor/dummes Zerlegen → BLÖDSINN, mit Dateinamen und Set) · `HOERPROBE.html` Zeile „Sprechchöre“ plus neuer Abschnitt „Kicker-Bibliothek“ (alle Verweise auf der Platte vorhanden) · `luecken_elevenlabs.json` Status „erzeugt“ mit Kosten. Nichts veröffentlicht, kein Commit.
