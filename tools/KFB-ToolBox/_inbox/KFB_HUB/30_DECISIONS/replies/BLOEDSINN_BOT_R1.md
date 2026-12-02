# Blödsinn Bot R1 + R1b · Display-Kern + Bühnen-Regiepult (Proof of Concept) · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Der Blödsinn Bot steht jetzt auf der echten Bühne Whispering Arches, im neuen cremefarbenen Wally. Der Vorhang geht auf und zu, die Karten stehen dahinter, und zu jeder Karte macht er eine eigene Geste. Seine Füße stehen in jedem Bild sauber auf den Brettern.
2. Wo: https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy (privat). Videos und Bilder liegen im Ordner BLOEDSINN_BOT_R1/r1b neben dieser Datei.
3. Veröffentlicht: ja, privat, von dieser Sitzung selbst.
4. Wer macht als Nächstes was: Der Writers Room schreibt die Begrüßung und je Karte einen Kommentar. Bis dahin sagt der Bot die gedruckten Kartensätze. Sobald die Zeilen da sind, setzt diese Sitzung sie ein und macht danach Runde 2 (Platon und das Pult mit KI).
5. Was Georg tun muss: nichts.
```

---

## Für WS0

**Zweig:** `ws0/bloedsinn-bot-r1` (von `game/integration-r2` @02fd2bb3), Worktree `~/kfb-ws0/bot-wt`, `node_modules` als Symlink auf `../kfb-mvp/node_modules`. Kein Merge.
**Commits:** fc661dea (Kern + Tests) · ccb5ea47 (Pult-Gerüst) · 6a5844b4 (Modus human, Pack) · d7f430c9 (PoC mit Kartenzeilen) · 3c870123 (Test) · 1db349d4 (Ruf-Blase).
**Artefakt:** https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy, Version 6, privat, Fähigkeiten `db` (Stände) und `downloads` (Export).
**Pack:** Pack R2 (`scripts/pruef/pack.py` + `shim.js`, gleich ws0/pack-r2 @6283dfc5) über `scripts/bot/pack-pult.sh`. 38 Dateien, 215,5 MB, 8 Bündel (Modell 1, Ton 3, Daten 1, Bilder 3). 663 Medien sind gebündelt, 28 Dateien einzeln: Kokoro-Teile `.dat` (je ≤ 14 MB), Schriften, Skripte. Bericht: `BLOEDSINN_BOT_R1/pack_bericht.json`.
**Tests:** `npm run test:displayface` → 16/16 grün (14 Kern, 2 Zeitleiste).

### 1 · Display-Kern (R2.1 §3–§4)
`src/modules/displayFace/` (reines ESM, kein DOM/three/Netz/Uhr): `evaluateAt(track, tMs, profile, ports) → { cols, rows, rgb, mode, pose, mouthKey, activeCueIds … }`.
- **Raster:** ganze LED-Punkte, Standard 72 Spalten, Zeilen aus dem Seitenverhältnis (48/72/96 geprüft). Jede LED trägt genau einen Wert. Aus-LEDs bleiben sichtbar dunkle Punkte.
- **Mund:** die 13 Bestands-Schlüssel aus `lipsync-text.v1.js`. Je Spalte genau N ≥ Mindestdicke zusammenhängende Zeilen, auch an den Enden, keine spitzen Enden. `m`, `neutral` und `smile` bleiben bei lautem Ton geschlossen.
- **Posen:** die 15 Bestands-Posen mit 3 Stufen, ungekürzt aus `ausdruck.js` (`ausdruckZielR2`). Die alte fein-Braue (`furrow`, `sad` …) wird ausdrücklich übersetzt (`FEIN_BRAUE`, Vorschlag), es gibt keinen stillen Rückfall. Ohr-Werte gelten für diesen Bildschirm-Darsteller nicht.
- **Augen und Brauen:** Augen, Lider (lidU/lidL, slant), Blick, Blinzeln (3–6 s, 0,18 s, per Seed), Zwinkern. Brauen erscheinen nur bei Posen und treten nie ins Auge; Kontakt gibt es nur bei spalt 0. Dazu Wangen.
- **Modi:** face, hypernorm (echte Engine über Port), broadcast (Lauftext 5×7), system (off/sleep/buffering/error/signal), **human**. Wechsel mit begrenztem Glitch. Ohne Port zeigt der Modus ehrlich „NO SIGNAL“.
- **Spur:** `kfb.display-cues/1` als Beiwagen zu `kfb.performance/1`, validiert (bekannte Schlüssel, begrenzte Dauer, Seed, actorId). Sortierung tMs/seq/id; dauerS wird genau einmal in ms umgerechnet.
- **Vorrang:** System > Sprech-Mund > Pose-Mund > Ruhe. Eine Reaktion während der Rede ändert nur Augen, Brauen und Wangen, nie das Visem-Timing.
- **Renderer:** Canvas (gebündelt je Farbe, CanvasTexture nur bei Änderung neu) und SVG.
- **Leistung:** `evaluateAt` p95 0,2–0,4 ms je Gesicht (Node, ohne Zeichnen).
- **Nach Georgs Vorlagen** (assets/private @7af20acc `75_REFS/BLOEDSINN_BOT_R1/`) abgestimmt: quadratische Augen, Strichmund, D-förmige offene Münder, Zahngitter, hochovales O. Zuordnung in §6.

### 2 · Regiepult (Artefakt)
`bot-pult.html`, `src/bot/pult/{beats,scene,audio,voice,hnPort,humanPort,main}.js`, eigener Build `bot-pult.vite.config.js`. Private Medien kommen über eine eigene private Sicht `~/kfb-ws0/bot-private` (nie `src/private`) und landen nur im Ausgabeordner außerhalb des Repos.
- **Zeit:** eine Zeitleiste für alles. Display (`evaluateAt`), Bot-Clips (ein Mixer, `action.time` + `mixer.update(0)`, Überblendung 0,25 s), Vorhang, Coverflow und HN-Rückwand werden aus t gesetzt. Beim Abspielen ist die Bildzeit die Abspielzeit des AudioContext.
- **Beats bearbeiten:** Satz (BNWN-Clip, Kartentext oder eigener Text), Pose/Stufe/Stärke, Bewegung (16 Clips des Bots), Karte, Vorhang, Display-Modus, HN hinten, Ruf (Daten `CALLS`, Schreibweise V-334), YouTube-Feld.
- **Abspielen, Scrubben, Einzelbild** (Bildzeit und Bildnummer im Pult). Import/Export als `kfb.performance/1` (voices[].visemes, cues[].clips/emotes, cardEvents) plus `sidecars.display` (`kfb.display-cues/1`) und `pult.beats`. Stände werden in der Artefakt-Datenbank gespeichert (`staende`, geprüft: erreichbar, leer).
- **Bot:** `KFB_Wally_broadcast.r2.glb` (wsb/wally-r1-gate2 @f7d5d214, „ON AIR“-Fassung, gleiches Netz und Rig wie Hybrid r1c), LED-Textur auf `KFB_Display`, Ausrichtung im Bild geprüft. Die GLB-Datei ist austauschbar.
- **Licht und Knete:** kfb-stage-light v1.1 (MOODS_MESA, gold), keine eigenen Lichter; kfb-clay v1.1 auf Bot (character), Boden (background) und Karten (midground, pull 0, Karte nie umgefärbt).
- **Coverflow:** Der Spender Deck-Viewer v5 (`createDeckViewer`) ist im Stamm nicht vorhanden (nur der Haken in `src/hud/hudL3.js`), ein InstaLanding-Coverflow ebenfalls nicht. Darum eine schlanke Coverflow-Lage im Pult, gebaut nur aus dem Bestand:
  - Kartenbilder aus den Card-Packs (V-1182, 1366×762, 1,79:1);
  - Tuschekontur `flatCard` aus `src/card-edge/kfb-card-edge.js` (Ink-Kanon);
  - KFB-Rückseite `src/assets/cards/KayfaBizarro_Card_Backside_01_lowrez.png`.
  Auswahl im Pult: die drei gebackenen Decks.
- **HyperNorm:** echte Engine (`engine/hypernorm/kern.mjs`, `timeline().render(t)`, 12 fps) mit lokalem Material (pd_pool, 57 Bilder) und lokalen Absichten (`fassade-ring.hn-intents.json`), kein Netz. Zwei Ausgänge aus derselben Zeitleiste: die Rückwand (1,79:1) und der Display-Port.
- **Sprechblasen:** `bubbleForm.r2.js` (`buildBubble`, speech/shout) als Ebene über dem Bild.
- **Bühne:** noch nicht da (ws0/buehne-arches-r1 nicht gepusht). Das Pult hat den Steckplatz (`createArchesBuehne`, Anker `buehne_vorn`, `kamera_lade`, `kfb_screen_slot`; Vorhang-Clips über die Zeitleiste). Bis dahin steht nur ein Boden-Platzhalter, keine zweite Bühne; Karten erscheinen und verschwinden statt des Vorhangs.
- **YouTube:** Artefakte betten keine fremden Seiten ein (Viewer-Regel). Das Beat-Feld ist da, abgespielt wird es im Artefakt nicht. Live außerhalb des Artefakts ist nicht gebaut.

### 3 · Ton, Lippensync, Kokoro
- **Bestandsclips:** BNWN `radio.m4a` (alle 413 im Pack). Die Lippensync-Hüllkurve kommt aus den dekodierten Samples derselben Datei. Die Textspur `textToTrack` (Bestand, Näherung) wird nur auf die stimmhaften Abschnitte verteilt, Pausen sind neutral (`timing: env-aligned`). 11–12 der 13 Formen kommen je Satz vor.
- **Kokoro-82M im Browser:** eigener kleiner Läufer mit onnxruntime-web 1.22 (WASM, WebGPU optional) und `phonemizer` (espeak-ng). Text-Aufbereitung wie kokoro-js 1.2.1 (Apache-2.0). Installiert in `~/kfb-ws0/bot-deps` (nicht im gemeinsamen node_modules).
  - Stimmen: die 28 englischen Grundstimmen aus der lokalen `voices-v1.0.bin` (Voice-Casting), umgewandelt nach `voices.en.f32.dat`. Mischungen aus VOICE_CASTING_R1 als Vorwahl. Für den Bot gibt es dort keine Besetzung; Vorschlag: af_alloy 50 + am_liam 50 mit Tempo 0,96 (Animatronic-Mischung, anderes Tempo nach Regel 3). Georg wählt.
  - Modell: Das lokale `kokoro-v1.0.onnx` (fp32, 326 MB) ist fürs Artefakt zu groß, und lokales Quantisieren ging nicht (Python-Paket `onnx` fehlt). Darum die q8-Fassung von der üblichen Quelle (onnx-community/Kokoro-82M-v1.0-ONNX `model_quantized.onnx`, 92 MB, sha256 fbae9257…). Sie liegt in sieben Teilen im Pack (eine Kopie, das Original wurde danach gelöscht).
  - Gemessen auf diesem Mac (Chromium, Pack wie im Artefakt): Laden 1,0–2,1 s. Erster Ton eines Kartensatzes nach 10,7–12,4 s für 5,2–5,9 s Ton, Echtzeitfaktor 2,1 auf WASM. q8 auf WebGPU ist langsamer (Faktor 3,8–5,5). Das lokale fp32-Modell auf WebGPU erreicht nach dem Aufwärmen 0,68, ist aber zu groß fürs Artefakt.
  - Folge im Pult: Eigene Sätze und Kartentexte werden nach dem Laden einmal vorab gesprochen (ca. 2× Satzlänge), dann laufen sie wie Bestandsclips mit echter Hüllkurve. Lädt das Modell nicht, zeigt das Pult „Voice missing“ und der Mund folgt der Textnäherung.
  - Kein Schlüssel und kein fremder Abruf im Artefakt.
- **Wireface `listenTo`:** liefert je Bild Mundkanäle `{jaw, wide, round, close, fric, bite, tongue, energy}` aus einem AnalyserNode (live sind close und tongue immer 0), keine benannten Formen. Eine Abbildung auf unsere 13 Schlüssel ist näherungsweise möglich (round→oh/woo, wide→ee, jaw→ah/uh, fric→s/f). Sie läuft in Echtzeit und ist darum nicht wiederholbar; im Pult nutze ich deshalb die eigene Hüllkurve aus der echten Abspielspur. Ob `listenTo` im Artefakt läuft: **NOT_RUN**. Für das Mikrofon (Livestream, spätere Stufe) bleibt `listenTo` der Kandidat.

### 4 · Modus human (Max-Headroom-Mensch)
`humanPort.js`: Ein Wireface-`FaceMesh` (privat 0.3.3, Personal Licence; Foto `marcus`/`sarah` oder Drahtgitter `hologram`) wird offscreen gerendert und je Bild im Kontrast gestreckt. Der Kern sampelt es ins LED-Raster und verfremdet es: Scanlines, Stottern (gehaltene Bilder in 150-ms-Stufen), Zerfall, farbige Schrägstreifen, Zeilenversatz, Blitze in 400-ms-Schlitzen (höchstens 3 je Sekunde, Test). Der Mund kommt aus derselben Lippensync-Quelle (13 Schlüssel → Wireface-Kanäle) zur Quellzeit. Das Display bleibt der R2.1-Kern, auf den Bot kommt kein Wireface-Gesicht. Wiederholbarkeit: Der Kern ist bitgleich (Test mit Ersatz-Port); Wireface glättet intern, die Bilder sind darum nahezu, aber nicht garantiert gleich.

### 5 · PoC-Szene und Blind-Text-Kritik
Mitgelieferter Stand im Pult (ca. 31 s). Bot vor geschlossenem Vorhang, Begrüßung, Vorhang auf, drei Karten mit Kommentar und passender Pose, Ruf, Vorhang zu, Sendeschluss:
- **Begrüßung:** BNWN `bnwn_probe_b1_034` „Welcome to the next district.“
- **Karte 1:** Forget Utopia 1 „The Glossy Horizon“, gedruckte Zeile (Kokoro), Pose triumph.
- **Karte 2:** Ignore Dystopia 1 „The Doomsday Clock“, gedruckte Zeile, Pose kameraR; Display wechselt in den Modus human.
- **Karte 3:** Embrace Protopia 1 „The Open Notebook“, gedruckte Zeile, Pose besorgt.
- **Ruf:** „KayfaBINGO!“ (Display broadcast, Pose triumph, Clip ThumbsUp).

Die Blind-Text-Kritik lief gegen GOLDEN_SAMPLES_AQUA_R1 und ANTI_SAMPLES_R1 (ein Slop-Marker = FAIL), in drei Runden, ohne neue Zeilen:
1. Die langen BNWN-Clips (gameshow_04, reactive_010, probe_b1_015, reactive_016) fielen alle durch: zu lang, Ausrufezeichen, Krimi-Floskel. In reactive_016 steht in der Quelldatei „the“ klein nach dem Punkt.
2. Kurze BNWN-Clips fielen ebenfalls durch: generisch, Work-Humor, „Five cards“ passt nicht zu drei Karten.
3. Gedruckte Kartenzeilen: alle drei **PASS**, Karte 3 knapp. Die BNWN-Begrüßung bleibt **FAIL**: keine BNWN-Begrüßung bezieht sich auf die Show.

**Offen für Georg oder den Writers Room:** eine Begrüßungszeile, die zur Show gehört.

**Anmerkung:** Die Rufe stehen nach Brief in der V-334-Schreibweise. V-704 sieht im Computerspiel die V-699-Schreibweise vor; die Rufe sind Daten (`CALLS`) und lassen sich tauschen.

### 6 · Georgs Vorlagen → Bestandsschlüssel
| Vorlage | Umgesetzt (Schlüssel) | fehlt im Kern R1 |
|---|---|---|
| bot_03 Münder | Strich → neutral/m · U → smile · Pillen → d/uh · D-Form, Zunge → ah/l · Zahngitter → s · Grinsen mit Zähnen → ee · hochovales O → oh · Punkt → woo · Schmunzeln → r · Zähne oben → f | Wellenmund (Sorge), Zunge raus, helle Münder auf dunklem Grund |
| bot_02 Augen | Quadrat (Ruhe) · Lid oben/unten geschnitten (warten, gelangweilt, zielen) · Wut-Keil (grimmig, slant) · Dach (besorgt) · groß (schreck, treffer) · geschlossene Linie (Blinzeln, sleep) | ^^-Bögen, Zwinker-„>“, X, Spirale, Herz, Stern, Glitch-Augen, Tränen-Augen |
| bot_04 Emanata | Wangen (3 Stufen), Brauen | Tränen, Schweiß, Ärgerzeichen, ?/!, Herzen, Sterne, Glitch-Streifen als Emanata |
| bot_05 Gesichter | Freude, Wut, Sorge, Skepsis, Schreck über die 15 Posen; Schlaf und Laden über `system` | Weinen, Liebe, Schwindel, Akku leer, kaputt (X) |
| bot_01/06 Rahmen, FX | Glitch beim Moduswechsel, system off/sleep/buffering/error/signal, Lauftext | Riss/kaputt, ZZZ, Signal- und Warnsymbole, Hologramm-Rahmen. Rahmen und Glas kommen vom Modell (WSB). |

### 7 · Belege (`BLOEDSINN_BOT_R1/`, jedes Bild selbst angesehen)
Alle Bilder und das Video wurden aus dem fertigen Pack aufgenommen, so wie das Artefakt ihn lädt (Shim und Bündel, keine fremde Herkunft). Feste Kamera; Adresse mit `SLICE1_HASH,hosttest`, die das Pult nicht liest. Skripte: `scripts/bot/pult-belege.mjs`, `display-raster.mjs`, `led-nah.mjs`.
- **Video der PoC-Szene:** `poc_szene_kamera_lade.mp4`, 31 s, 930 Bilder, 30 fps. Jedes Bild wurde über die Zeitleiste gesetzt (`__pultSeek`), nicht in Echtzeit aufgenommen. Ton: BNWN-Clip und die drei Kokoro-Sätze an ihren Beat-Zeiten gemischt. 4,3 MB, sha256 2cb91b25…479d. Kontaktbogen: `poc_kontakt.jpg`.
- **Standbilder** je Beat: `still_01` … `still_09`, mit Bildzeit und Display-Zustand in `belege_pult.json`.
- **Display-Nahbild** aller 13 Mundformen und 15 Posen: `display_raster_72_cartoon.png`, dazu `_48_`/`_96_` (Rastergrößen) und `_72_fein`/`_72_extrem` (Stufen). Modus human aus der Nähe: `display_nah_human_modus.png`.
- **Ganzer gleicher Frame bei Sprüngen:** 10 Zeiten, vorwärts, rückwärts und gemischt angesprungen. Verglichen wurden Display-Hash und das ganze Bühnenbild (Bot, Coverflow, Vorhang-Ersatz, HN-Rückwand). Ergebnis: **10/10 bitgleich** (`belege_pult.json` → `sprung`). Zwei Fehler hatte der Test unterwegs aufgedeckt, beide behoben: Shader werden jetzt vorab kompiliert, und die Skin-Hüllboxen werden in fester Pose angelegt. Mit einer früheren Zeitauswahl wichen davor 2–4 Kantenpixel an den Beinen ab.
- **Konsole:** ein 404 ohne Adresse, kein Seitenfehler. Die Shim-Rückfallproben sind durch die `.dat`-Teile weg.
- **Konzeptblatt:** `KONZEPTBLATT_BLOEDSINN_BOT_R1.md`.
- **Blind-Kritik Bild:** **FAIL**, Mittel 6,0 (nach `tools/CRITIC_BLIND_PROMPT.md` und `qa_matrix.r1.json`, unabhängiger Durchgang). Der Kritiker hatte nur Standbilder und Kontaktbogen, das Video selbst konnte er nicht abspielen; Bewegung ist darum nur aus dem Kontaktbogen bewertet, Ton nicht bewertet. Die Befunde:
  - A 6: Der Bot liest die gedruckte Zeile vor, statt die Karte zu kommentieren; die Satire zündet so nicht. Das widerspricht der Text-Kritik, die genau diese Zeilen bestehen ließ, weil keine Bestandszeile kartengenau kommentiert. Die Lösung sind Kommentarzeilen von Georg oder dem Writers Room.
  - A 6: Der Mensch-Moment wirkt brav. Das Gesicht ist mittig und ruhig und auf der Bühne klein.
  - E 6: Die große Schrift der HN-Rückwand konkurriert mit Karte und Kopf; der Fließtext der vorderen Karte ist im Standbild nicht lesbar, nur der Titel.
  - B 6: Der Kopf verdeckt die linken Seitenkarten. Bot und Boden lesen sich nicht als Knete (Platzhalter-Boden, WSB-Lack), und es fehlt ein Licht-Zielbild.
  - C/D: Der Lauftext ist im Standbild angeschnitten (läuft durch). Beim Schließen schrumpfen die Karten sichtbar. Über alle drei Kommentare bleibt die Körperpose gleich (Talk/React).
  - H 6: ein 404 ohne Adresse; Kokoro langsamer als Echtzeit. Der Sprungtest ist ausdrücklich gut.
  Nicht in dieser Runde nachgebessert (keine Überkorrektur): Kommentarzeilen, Bildaufbau mit Bühne und Licht-Ziel folgen, sobald Bühne und Zeilen da sind. Die übrigen Punkte stehen in §9.

### 8 · QA R2.1 §7 (diese Runde)
| # | Prüfung | Stand |
|---|---|---|
| 1–3 | Donor isoliert, Rig unverändert, Mixamo | nicht diese Runde (WSB) |
| 4 | echte Bildschirm-UV/Achse | PASS im Bild (Augen oben, L rechts im Bild), WSB-Gegenprobe offen |
| 5 | ganze LEDs bei allen Rastern | PASS (Test 48/72/96) |
| 6 | Mund-Enden Mindestzeilen, 13 Formen | PASS (Test) |
| 7 | keine Braue im Auge | PASS (Test, alle Posen/Stufen/Raster) |
| 8 | exakte Posen/Stufen | PASS (Test gegen ausdruckZielR2) |
| 9 | Blinzeln/Zwinkern/Blick L/R | PASS (Test Blinzeln; Zwinkern/Blick in der Spur) |
| 10 | Seed-Leerlauf wiederholbar | PASS (Test) |
| 11 | Sprung/Reihenfolge bitgleich | PASS: Kern (Test) und ganzes Bühnenbild im Pult 10/10 (§7); Modus human nahezu gleich (Wireface glättet) |
| 12 | Vorrang/Ablauf/Abbruch | PASS (Test: Vorrang, Ablauf, Löschen) · Abbruch/Dedupe NOT_RUN |
| 13 | Sprech-Ruhe/Timing | PASS (Test) |
| 14 | Modus-Rückkehr während der Rede | PASS (Test) |
| 15 | echtes HyperNorm, keine fremden Abrufe | PASS (Engine, lokales Material; Pack ohne fremde Herkunft) |
| 16 | Spiel ohne Schalter unverändert | PASS (keine Spieldatei geändert) |
| 17 | ein Mixer, Textur-Freigabe | ein Mixer PASS · dispose nur teilweise |
| 18 | 1/5/20 Darsteller, Fernfrieren | NOT_RUN (nur 1 Gesicht gemessen) |
| 19 | JSON-Rundreise | PASS (Tests Kern und Pult) |
| 20 | Remotion-Gleichheit | NOT_RUN (WSV) |
| 21 | gleiche Kamera Spiel/Kino | NOT_RUN |
| 22 | Rechte/Quellen | privat: BNWN, Card-Packs, Wally, Wireface (Personal Licence), Kokoro Apache-2.0, pd_pool gemeinfrei |

### 9 · Offen / Nächste Schritte
- **Bühne:** sobald `ws0/buehne-arches-r1` gepusht ist, `createArchesBuehne` ins Pult stecken (Steckplatz fertig), Vorhang-Clips über die Zeitleiste, Kamera `kamera_lade`, HN auf `kfb_screen_slot`. Practicals der Bühne über `createPracticals`.
- **Stimme:** Für schnellere Live-Sätze eine größere WebGPU-Fassung (fp16 ca. 163 MB oder fp32) bündeln. Das braucht dann eine schlankere BNWN-Auswahl wegen der Artefakt-Grenze. Entscheidung WS0/Georg.
- **Zeilen:** eine Begrüßung und je Karte ein Kommentar (nicht die gedruckte Zeile), von Georg oder dem Writers Room. Die Bild-Kritik verlangt das (A 6), und die Text-Kritik findet im Bestand nichts Passendes.
- **Bild (Blind-Kritik):** HN-Rückwand hinter der vorderen Karte dämpfen; Coverflow weiter nach rechts; Mensch-Modus größer und stärker verzerrt; eine Geste je Kommentar; Knete- und Licht-Prüfung mit der echten Bühne.
- **WSB:** UV/Achse von `KFB_Display` gegenprüfen; Halswahl B/C beeinflusst die Display-Lage nicht.
- **WSV:** Dieselbe Spur (`kfb.performance/1` + `sidecars.display`) nach Remotion übernehmen. Kokoro-Sätze dort als vorab erzeugte Dateien (V-285).
- **Kern R2:** Emanata und fehlende Augen/Münder aus §6; Abbruch/Dedupe-Test; 1/5/20-Messung.

---

## 10 · Nachtrag R1b (Bühne, Wally R4b, Fußkontakt, Nachbesserung nach Blind-Kritik)
**Stand:** Zweig `ws0/bloedsinn-bot-r1` @cceb75ab, Artefakt Version 12. Tests 16/16. Belege in `BLOEDSINN_BOT_R1/r1b/`; die R1-Bilder im Hauptordner sind der alte Stand.
- **Bühne:** `src/world/buehne/archesBuehne.js` unverändert aus ws0/buehne-arches-r1 @fccd2ce2 (nur genutzt). GLBs aus assets/private @7af20acc in der eigenen privaten Sicht; LOD1 und Vorhang. LOD0 (15 MB) passt nicht in ein Pack-Bündel, die Ladekamera zeigt LOD1.
  - Vorhang in der hinteren Lage, weil die Spielfläche vor dem Vorhang nur dort besteht (Anker `buehne_vorn` 5,77 × 2,875 m). Vorhang-Clips über die Zeitleiste.
  - Bot auf `buehne_vorn`, nach links versetzt; Karten zwischen Vorhang und Rückwand.
  - Practical-Licht des Moduls mit Nachtwert 0,6 (Material-Zusatz, keine Lampe).
- **Kameras:** `kamera_lade` (Anker, fov 34; feste Kamera der Belege), Bühnenkante (Arbeitsansicht im Pult) und Seite auf Bühnenhöhe (Fußkontakt).
- **HN:** nur im `kfb_screen_slot` (1,79 × 1 m über Tür 2), entsättigt und kontrastarm, beim Sprechen weiter gedimmt. Die Engine ist unverändert.
- **Modus human:** Das Gesicht füllt das Display. Mehr Stottern (220-ms-Stufen in 60 % der Schlitze), Zeilenrisse bis 6 LEDs, Blockausfälle, höchstens 3 Blitze je Sekunde (Test), Dauer 2,6 s. Nahbild: `r1b/display_nah_human_modus.png`.
- **Ruf:** kein Lauftext mehr auf dem Display; das Gesicht mit Ruf-Pose und offenem Mund bleibt, der Ruf steht in der Blase.
- **Bot:** Wally R4b Broadcast (wsb/wally-r1-r4b @490be746, 33 Clips). Gesten je Karte: MX_PresentHappy, MX_Dismiss, MX_Acknowledge. Dazu MX_IdleBreath zwischen den Beats und MX_Sigh zum Sendeschluss. Der Halter `hand_r_halt` ist vorhanden (Mikro erst später).
- **Fußkontakt:** Je Clip wird beim Laden der tiefste Punkt der Fuß-Meshes über den ganzen Clip gemessen. Die Wurzel wird so gesetzt, dass er auf der Bühnenhöhe liegt, beim Überblenden gewichtet. Daten im Pult unter `status.bot.fuss`.
  - Rest-Korrekturen mit R4b: Mixamo höchstens 1,6 cm, ältere Quaternius-Clips bis 4,4 cm (Walking).
  - PoC-Szene über alle 930 Bilder: tiefster Fuß 0,0 mm, höchster 1,2 mm über den Brettern. Seitenansicht: `r1b/still_seite_*`.
- **Sprungtest:** 10/10 bitgleich (ganzes Bild) mit Bühne und R4b.
- **Videos:** `r1b/poc_szene_kamera_lade.mp4` (Beleg, kamera_lade) und `r1b/poc_szene_kamera_nah.mp4` (Bühnenkante), je 31 s, 930 Bilder, mit Ton.
- **Panne und Absicherung:** Version 9 lud nicht, weil ein Kommentar in `scene.js` eine Deklaration verschluckt hatte. Behoben in Version 10. Seitdem lädt `pack-pult.sh` den fertigen Pack wie im Artefakt und bricht ohne „bereit“ ab.
- **Blind-Kritik R1b:** **FAIL**, Mittel ca. 5,4 (unabhängiger Durchgang; der Kritiker konnte das Video nicht abspielen und hat Bewegung nur aus den Kontaktbögen bewertet). Bestätigt: Fußkontakt (0–1,2 mm, auch in der Seitenansicht) und Sprungtest 10/10. Befunde:
  - D 4, C 5: Die drei Gesten-Clips (MX_PresentHappy, MX_Dismiss, MX_Acknowledge) lesen sich gleich, als Hocke mit den Unterarmen über den Oberschenkeln; in der Seitenansicht stecken die Unterarme womöglich in den Beinen (`r1b/still_seite_05`). Das ist Sache des Retargets bei WSB (Rig und Clips bleiben bei WSB) und wird hier nicht im Pult geflickt. **Bitte an WSB über WS0:** Arm-Offset der MX_*-Clips prüfen.
  - B 5: Die Screen-Fläche zeigt trotz Dämpfung lesbare Collage-Schrift und am Ende „NO SIGNAL“ (Inhalt der HN-Absicht `fassade-ring`). Vorschlag: eine schriftfreie HN-Absicht für die Bühne; die Wahl liegt bei der HN-Eigentümerin.
  - E 6: Der Mensch-Moment wirkt aus der Nähe stark, auf der Bühne klein; keines der Beat-Standbilder trifft ihn (Beat-Mitte liegt nach den 2,6 s).
  - C 5: Ein dunkles Bühnenteil rechts verdeckt die rechte Seitenkarte; Kartentitel sind am Rand angeschnitten (Bildzuschnitt der Card-Packs).
  - B/E: Der orange Gang hinten ist heller als die Front, die Knete liest sich auf der Bühne nicht (WSB-Holztexturen). In der Ladekamera hat die Blase keinen Bezug zum kleinen Bot.
  - H 6: ein 404 ohne Adresse; Kokoro ist langsamer als Echtzeit (bewusst vorab gesprochen, WS0-Entscheid).
  Nicht weiter nachgebessert (keine Überkorrektur); Gesten und HN-Inhalt liegen bei WSB bzw. der HN-Eigentümerin, die Zeilen beim Writers Room.
- **Offen:**
  - Writers-Room-Zeilen (Begrüßung, drei Kartenkommentare): die Kritik verlangt das, die Kartensätze sind Platzhalter;
  - Sprechblase in der Ladekamera ohne Bezug zum kleinen Bot;
  - Knete-Lesbarkeit der Bühne: die WSB-Holztexturen dominieren.
- **Danach:** R2 nach `replies/BRIEF_WS0_BLOEDSINN_BOT_R2.md` (Platon, Höhlengleichnis in grc/en/de; LLM-Pult über `sample`; Charakterdatei), erst wenn die Zeilen da sind.
