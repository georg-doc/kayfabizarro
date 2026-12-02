# Bühnen-Sitzung → WS0 · Ladebühne R1 + R1b + R1c: Laden hinter dem Vorhang, Start auf der Bühne · 02.12.2026

Brief: `replies/BRIEF_WS0_LADEBUEHNE_R1.md` (V-2530). Bilder, Videos und Messwerte: Ordner `replies/LADEBUEHNE_R1/`.

```text
FÜR GEORG
1. Was ist jetzt anders: Das Spiel startet wie eine Theater-Eröffnung: schwarzes Bild, das KayfaBizarro-Logo schlägt ein, ein schimmernder Ladebalken mit wechselnden witzigen Zeilen, dann der rote Vorhang und die Bühne; auf Tastendruck geht der Vorhang auf, FB tanzt zur Musik und schaut dich dabei an, und mit dem ersten Schritt läuft er hinaus in die Welt, mit dem neuen Kiesel-HUD. Bis zum Tastendruck vergeht etwa eine halbe Minute, gut die Hälfte davon vor dem geschlossenen Vorhang: Nach deiner Regel geht er erst auf, wenn alles geladen ist und ruhig läuft, und was sonst nach dem Start nachlädt, passiert jetzt dahinter. Die Zeilen wiederholen sich in der Zeit nicht.
2. Wo: nur intern, hinter einem Schalter, noch nicht veröffentlicht.
3. Veröffentlicht: nein, WS0 prüft und gibt es an die Merge-Sitzung.
4. Wer macht als Nächstes was: WS0 lässt das leichte Ruckeln beim Tanzen auf einem ruhigen Rechner nachmessen; es kommt aus der Figur, nicht aus der Bühne.
5. Was Georg tun muss: nichts.
```

## Für WS0

**Zweig:** `ws0/ladebuehne-r1` @`d378f071` (von `ws0/buehne-arches-r1` @fccd2ce2; darin zuerst `game/integration-r2` @698c1bc4 gemergt, @3cb8a19b, Konflikt nur `flagsEn.js`: `theater` und `umgebung` beide behalten). Gepusht, kein Merge in fremde Zweige, `src/private` nicht im Commit.

**Schalter:** `loadstage=r1` (englisch, in `flags.js`/`flagsEn.js`), wirkt nur zusammen mit `theater=arches`. `test:static` (inkl. `contract-static`), `test:starthub`, `idleDance` sind grün.

### Ablauf (Zustände, ein gemeinsamer Zustand `LADEBUEHNE` in `src/start/ladebuehneFlag.js`)
| Zustand | Datei | Was passiert |
|---|---|---|
| S0 | `index.html` (sofort Schwarz) + `src/start/ladebuehneEinstieg.js` (eigener kleiner Einstieg vor `main.jsx`) → `src/hud/ladebuehne.js` | Logo-Slam als 2D-Karte: das **Poster-Profil** von `kfb-logo-slam.v1` (V-820), nur das Band mit der Wortmarke, schlägt ein (Ausholen, Fall, Quetschen 1,22 × 0,70, zwei Nachfederer, Ruhe; 1,5 s). |
| S1 | `ladebuehne.js` | Sauberer Balken (keine Ebene darüber) aus echtem Laden: Dateien des `DefaultLoadingManager` wie im Puppentheater R7, dazu echte Zwischenstände (Gelände angelegt, Figur steht, Welt bereit, Vorhang da, LOD0 da, alles da). Zeilen aus `ladetexte.r1.json` je Lade-Abschnitt, jede dritte per id aus BNWN (`ladebuehne.r1.json` → `bnwn_stinger_01–03`). Englisch, als Daten. |
| S2 | `src/world/buehne/ladebuehneRegie.js` | Sobald Vorhang und Haus da sind, steht die Spielkamera (camera-controls über `yieldCamera` ausgesetzt) vor dem geschlossenen Vorhang, nur Stoff im Bild. Der Overlay-Grund wird durchsichtig, Balken und Zeilen bleiben darüber. |
| S3 | Regie | Sobald LOD0 da ist und FB auf der Bühne steht: weiche Rückfahrt (2,6 s, ease-in-out), bis Bühnenrahmen und Flügeltüren die Ränder füllen. Kein Gelände, kein Himmel, auch am Handy quer. Der Vorhang bleibt zu. |
| S4 | Regie | Harte Bedingung: `__kfbReady`, Haus + Vorhang + LOD0, `renderer.compileAsync(scene, camera)`, danach 90 Bilder in Folge unter 20 ms (Notlauf nach 20 s, Wert im Status). Dann zeigt das Overlay „Press any key“ (Desktop) bzw. „Tap to start“ (Touch, `pointer: coarse`), aus `ladebuehne.r1.json`. |
| S5 | Overlay + Regie | Die erste Eingabe (Taste über den einen Router `hostKeys`, Vorrang 60; Zeiger und Tippen) öffnet den Vorhang (`aufziehen`). `kfbAudio.unlock()` + Cue `intro.curtain` (Bestand: Ladevorhang-Aufziehen) + Startmusik per `musicPlay` (Daten: Liste `cozy`, „Gentle Breeze“, der Wander-Titel mit dem sichersten Takt laut `idle_dance.r1.json`). FB steht auf `buehne_vorn` (hinter dem Vorhang, wird beim Aufziehen frei), schaut zur Kamera (`setzeBlick`, Vorrang 5) und wird in die Tanz-Stufe der Leerlauf-Leiter gesetzt (`idleDance.vorspulen` auf 40 s = Stufe „simple“). |
| S6 | Regie | Nächste Bewegungseingabe: FB läuft von der Bühnenkante zur Kamera auf den Platz (Eingabe „rückwärts“ wie beim Starthub-Austritt R1e), die Kamera weicht zurück und hebt sich. Dann schwenkt sie im Bogen um FB hinter ihn, in die Verfolgerkamera mit Blick zum Hub (1,8 s). Danach Eingabe frei, HUD blendet ein (`CAM_INTRO.veil`). |

- **Startort:** Mit `loadstage=r1` setzt der Starthub FB nicht mehr. Die Regie stellt FB zuerst auf den Platz vor der Bühne (sobald die Platzhöhe da ist), mit der Bühnen-Kollision dann auf `buehne_vorn`, Blick zum Hub.
- **Zwei Ladevorhänge gibt es nie:** In `main.jsx` schließt `loadstage` Puppentheater (`intro=r1`) und Knet-Vorhang (`hudkit=clay`) aus. Der Kampfbühnen-Knopf „Bühne (J)“ ist bis zur Übergabe ausgeblendet.
- **Notausgang:** Kommt die Bühne nicht (keine privaten Dateien, Fehler), gibt das Overlay nach 90 s das Spiel frei.

### Kamera-Werte (Bühnen-Raum, fov senkrecht 34° wie `kamera_lade`)
- **S2 Vorhang:** Rahmen 5,4 × 2,9 m in der Stangen-Ebene z 3,112, Mitte (0,036 | 1,95); bei 16:9 steht die Kamera 4,74 m davor.
- **S3 Bühne (Endlage):** Rahmen 7,6 × 4,3 m in der Ebene der Bühnenkante z 3,638, Mitte (0,036 | 2,30); bei 16:9 steht die Kamera 6,99 m davor (z 10,63, Höhe 2,30 m), sichtbare Höhe 4,28 m.
- **Breitere Bilder:** Bei breiterem Bild (Handy quer 2,16:1) rückt die Kamera so weit heran, dass der Rahmen in der Breite deckt.
- **Herleitung:** Abgeleitet aus `kamera_lade` (gleiche Achse, gleicher Bildwinkel), nur näher, damit Gelände und Himmel nicht ins Bild kommen.
- **S6 Austritt:** FB läuft bis z 11,5 (höchstens 6 s); die Kamera weicht dabei um +9 m zurück und hebt sich um +2,2 m. Die Verfolgerkamera danach hat Polar 1,42 und steht hinter FB.

### Ladezeiten je Zustand (Desktop 1280×720, ms ab Seitenaufruf, Lauf auf dem Endstand)
| S1 Balken | S2 Vorhang | S3 Fahrt | S4 Aufforderung | S5 (Eingabe +2 s) | S6 (W +9 s) | Übergabe fertig |
|---|---|---|---|---|---|---|
| 2 977 | 11 749 | 14 135 | 20 115 | 22 596 | 31 936 | 39 357 |

- **Vergleichslauf:** Handy quer 844×390 lief gleich (S2 11 925, S4 19 786 ms).
- **S4:** Die ruhige Folge (90 Bilder unter 20 ms) war in allen Läufen nach 1,4 bis 1,5 s erreicht, `compileAsync` dauerte 42 bis 85 ms.

### Bildzeit-Spur ab Vorhang auf bis 10 s nach der Übergabe (`12_bildzeit_spur.json`, ohne Bildschirmfotos)
- **Werte:** 517 Bilder, Median 33,4 ms, p95 150 ms, max 667 ms. **Hänger über 33 ms: 430 – das Ziel null ist nicht erreicht.**
  - S5: Median 83 ms (rund 10 Bilder/s).
  - Nach der Übergabe: Median 33 ms, p95 50 ms.
- **Ursachen (CPU-Profil 3,5 s in S5, `_ladebuehne-s5diag.mjs`):** Die Kosten sind spielweit, nicht die Bühne:
  - `readPixels` des Kompass-Pfeils (`hudV6.js`);
  - Armraum-Abstände der Figur (`armraum.js`);
  - Shader-Übersetzung (`getProgramParameter`) trotz `compileAsync`;
  - Karten-Relief (`cardRelief.js`), Kaskaden- und Gelände-Abtastung (`kfb-place-cascade`, `probeHeight`, `biomeField`), `getImageData`, DOM-Layout (`scrollWidth`).
  - Nach S5 lädt keine Datei mehr.
- **Messlage:** Während der Messung liefen Test-Browser anderer Sitzungen (Last rund 14, ein fremder Chrome bei 126 % CPU). Fremde Prozesse habe ich nicht beendet. Der Median von 33,3 ms entspricht dem 30-Hz-Takt dieses Prüf-Browsers, die Schwelle 33 ms zählt dort fast jedes Bild. Für eine saubere Zahl braucht es eine ruhige Maschine.
- **Vorschlag:** Die S4-Bedingung um „Welt-Streaming ruht“ erweitern und Shader der S5-Szene (Tanz-Clips, offener Bühnenraum) vor S4 übersetzen. Das sollte eine eigene Runde mit ruhiger Maschine sein.

### Tanz und Ton (Gates Ast 5 und 7)
- **Blick:** FB schaut die ganze S5 über zur Kamera. Die Spielkamera dreht ihn sonst weg, deshalb hält die Regie seine Blickrichtung je Bild.
- **Tanz:** FB steht in der Tanz-Stufe 2 der Leiter, die Tanz-Clips sind geladen. Er **wiegt sich** aber nur, ein **Tanz-Clip spielt noch nicht**.
  - Der Tänzer startet einen Clip nur bei sicherem Takt (`idleDance`: Vertrauen ≥ 0,35 für 1,5 s). Gemessen (`_ladebuehne-tanz.mjs`): Bei „Gentle Breeze“ springt das Vertrauen 0,5 → 0,17–0,21.
  - Nach rund 7 s wählt die Musik-Logik des Audio-Besitzers den nächsten Titel („Wildflowers By The River“, Vertrauen ≤ 0,33).
  - In einem früheren Lauf mit „Sheep“ rastete der Takt kurz ein.
  - Ich habe die Takt-Regel nicht gelockert und keinen festen Prüf-Puls in den Spielbetrieb gezogen (`setPulseOverride` ist ausdrücklich Prüfhilfe). **Entscheidung für WS0 oder Georg:** ein Starttitel mit sicherem Takt (WSA Audio) oder für die Eröffnung ein fester Takt aus der Katalog-BPM.
- **Ton:**
  - Vorhang: `intro.curtain` (Bank `curtain_r1_lufs`, `V03_curtain_open_mix`).
  - Musik: `musicPlay('cozy', 'Gentle Breeze.ogg')` über den einen Audio-Besitzer kfbAudio (V-841).

### Bestand und Abweichungen
- **Logo-Slam (V-820):** Das 3D-Modul braucht three, opentype vom CDN (fremder Abruf), die Irish-Grover-Schrift und Glyphen-Geometrie auf der CPU. Es passt nicht vor S0 und kostet Laden. Deshalb nehme ich das 2D-Poster-Profil, die leichteste Form, ohne neues Logo.
  - **Für den Merge:** Das Poster liegt bisher nur auf `design/kfb-logo-slam-r1` (privat). Es muss nach `assets/private` unter `design/KFB_LOGO_SLAM_R1/kfb_logo_slam_r1/modul/poster/poster_ohne_definition.png` (705 KB). Ohne Datei bleibt S0 schwarz mit Balken.
  - Eine kleinere WebP-Fassung würde S0 beschleunigen.
- **Puppentheater R7:** Wiederverwendet sind der Fortschritt über den Lade-Manager, die Ladetexte und die Schluss-Zeile („Three knocks … curtain up!“).
- **HyperNorm-Schleife:** Der Platz im Overlay ist da (`ladebuehne.r1.json` → `hnSchleife.datei`, Glob `hn_lade_schleife*.mp4`). Bis WSV das Video liefert, ist der Grund schwarz. Live-HN auf `kfb_screen_slot` ist nicht in R1.
- **Balken in S1:** Rund 8 s lang steht der Balken fast still, weil der Spiel-Aufbau den Hauptthread blockiert (in der Zeit kommt auch kein neues Bild der Zeile). Das ist der echte Zustand, keine Attrappe. Abhilfe wäre spielseitig (Lade-Arbeit stückeln).
- **Ohne Schalter:** `index.html` lädt zusätzlich den kleinen Einstieg (nur Schalter-Prüfung, sonst nichts). Alles andere hängt hinter `loadstage=r1` + `theater=arches`; `vorspulen` greift nur auf Aufruf.
- **Handy:** Geprüft als Querformat 844×390 im Desktop-Browser. Ein echtes Touch-Gerät ist nicht geprüft, deshalb zeigte die Aufforderung dort „Press any key“.

### Belege (`SLICE1_HASH` + `hosttest` + `theater=arches` + `loadstage=r1`, echtes Laden ab Seitenaufruf, jedes Bild angesehen)
| Datei | Inhalt |
|---|---|
| `01_s0_logo_slam.jpg` | Logo nach dem Einschlag auf Schwarz |
| `02_s1_balken_zeile.jpg` | Balken mit Ladezeile |
| `03_s2_vorhang_vollflaechig.jpg` | Vorhang füllt das Bild, Balken darüber |
| `04_s3_buehnenrahmen.jpg` | Endlage: Rahmen und Flügeltüren füllen die Ränder, kein Gelände |
| `05_s4_aufforderung.jpg` | „Three knocks … curtain up!“ + „Press any key“ |
| `06_s5_vorhang_auf_fb.jpg` | Vorhang offen, FB auf der Bühne, Blick zur Kamera |
| `07_s6_austritt.jpg` | FB verlässt die Bühne zur Kamera |
| `08_uebergabe_fertig.jpg` | Verfolgerkamera hinter FB, Blick zum Hub, HUD da |
| `09_handy_quer_s3.jpg` | Handy quer 844×390, Endlage S3 |
| `10_ladebuehne_desktop_1280x720.mp4`, `11_ladebuehne_handy_quer_844x390.mp4` | Videos ab Seitenaufruf bis nach der Übergabe (41 s, echte Zeitachse aus rund 7 Fotos/s, daher ruckelig; das Ruckeln liegt am Bildschirmfoto, nicht am Spiel) |
| `12_bildzeit_spur.json` | Spur ab Vorhang auf bis 10 s nach der Übergabe, Zeiten je Zustand, S4-Werte |

## R1b (WS0-Entscheide 02.12.)

**Zweig:** `ws0/ladebuehne-r1` @`c450aa80` (davor `a65517dd`, `b8ff7c43`).
- Gemergt sind `ws0/hypernorm-r1c` @52cf45f1 (@11541cc2) und der Stamm `game/integration-r2` @4cf74463 (Runde 5, @4d824b25; Konflikt nur `flagsEn.js`, `loadstage` behalten).
- Der Saum-Fix V-2541 ist enthalten (siehe `BUEHNE_ARCHES_EINBAU_R1.md` R1c).
- `test:static` ist grün. Belege mit Präfix `R1b_` im Ordner.

| Punkt | Umsetzung | Ergebnis |
|---|---|---|
| 1 Tanz | Starttitel „Bouncing Busker Groove“ (Liste `suno`, Katalog `40_AUDIO/music_catalog_r1.json`: bpm 112,35, offset_s 0) als Daten in `ladebuehne.r1.json`. Neu `kfbAudio.musicHalten(liste, datei)`: Bis zur Übergabe gibt es keinen Stimmungs-, Biom- oder Titelwechsel, der Titel läuft in Schleife; danach wählt `musicTick` wieder. Fester Takt für den Tänzer über `setPulseOverride` aus der Katalog-BPM, die Phase folgt der Abspielzeit (alle 0,5 s); kein Live-Beat-Tracking. FB springt über `vorspulen` in die Stufe „simple“ der Leerlauf-Leiter. | In allen Läufen hält der Titel bis S6, der Takt ist fest bei 112,35, FB spielt Tanz-Clips (`R1b_03/04`). Der Blick geht im Clip zeitweise zur Seite, weil der Clip den Kopf führt. |
| 2 S4 | `nachStartfenster()` (HN R1c), ruhendes Streaming (Gelände `pending` 0, Bewuchs `queued`/`showQ` 0, 1 s am Stück) und eine Leerlauf-Probe (3 s ohne lange Aufgabe > 50 ms und ohne neue Shader-Programme). Danach `compileAsync` auch über Verborgenes (Aufprall-, Staub-, Flug-Effekte, wie `M1World` beim Bereit-Signal), dann 90 Bilder unter 20 ms. Notlauf nach 60 s, im Status vermerkt. | In allen sechs Läufen war S4 ohne Notlauf erfüllt. S4 kommt jetzt nach 31–40 s statt nach 20 s, weil die zurückgestellten Orte und Figuren erst nach dem Startfenster laden. Diese Arbeit fällt jetzt vor den Vorhang statt danach. |
| 2 HUD-Pfeil | Die Drosselung nach WS1c C-006 (höchstens jedes 3. Bild, erst ab etwa 2°) steckt schon im Stamm. Während der Eröffnung zeichnet der Pfeil wegen `CAM_INTRO.veil` gar nicht. | Keine Änderung nötig. Das `readPixels` in S5 stammt aus dem Kugel-Kern (Karten-Relief, Lesung alle 0,5 s), nicht aus dem Pfeil. |
| 2 Bühnen-Kosten | Gemessen (`_ladebuehne-s5kosten.mjs`, gleiche Sitzung): Die LOD0-Geometrie (350 k Dreiecke mit Knete) halbierte die Bildrate in der Bühnenansicht (Median 33,4 statt 16,7 ms). Schatten und halbe Auflösung änderten nichts. **Neu:** In der Nähe zeigt LOD1 die 2048-Textur aus LOD0 (gleiche Meshy-UVs), die LOD0-Geometrie wird freigegeben. Keine neue Geometrie, Material und Licht unverändert. | Bild: LOD1 + LOD0-Textur ≈ LOD0, die Balken minimal weicher. S5 läuft im Median wieder mit 16,7 ms. |
| 4 Balken | CSS-Schimmer im Balken (nur `transform`, läuft auf dem Compositor auch bei blockiertem Hauptfaden); die Länge bleibt der echte Fortschritt. | Im Video läuft der Schimmer auch in den rund 8 s, in denen der Spiel-Aufbau den Hauptfaden blockiert (`R1b_01`). |
| 3 Logo | Poster wie gehabt (`assets/private` @be5a9f22 hat jetzt dieselbe Datei). | — |
| — Notausgang | Das Overlay gibt nur noch frei, wenn die Bühne gar nicht kommt (nach 90 s noch S0/S1), sonst erst nach 180 s. Grund: Unter Last griff der alte 90-s-Ausgang vor dem S4-Notlauf der Regie. | — |

**Messung (Brief: nur bei Ruhe, Last unter 4).** Die Maschine wurde nicht ruhig: Ich habe 45 und dann 60 Minuten gewartet. Die Last fiel kurz auf 3,4, lag beim Messen aber bei 5–8, dazu liefen 31 fremde Test-Browser-Prozesse. Werte daher **unter Last**, `R1b_12_bildzeit_drei_laeufe.json`:

| Lauf (Last) | 10 s ab Vorhang auf: Median / p95 / max, Bilder > 33 ms (> 50 ms) | 10 s nach der Übergabe |
|---|---|---|
| 1 (7,6) | 16,7 / 33,4 / 83 ms · 154 von 422 (7) | 33,3 / 66,6 / 100 ms · 207 von 292 (33) |
| 2 (7,4) | 16,7 / 49,9 / 67 ms · 165 von 411 (4) | 33,3 / 50,1 / 133 ms · 198 von 318 (24) |
| 3 (8,0) | 16,7 / 33,4 / 67 ms · 187 von 398 (5) | 16,7 / 33,4 / 83 ms · 176 von 406 (7) |
| vor der LOD-Änderung (Last 5–6) | 33,4 / 50 / 67 ms · 248–257 von 270 (7–24) | 16,7 / 33–50 ms · 155–178 von 360–405 |

- **Ziel null über 33 ms: nicht erreicht.**
- **Art der Hänger:** Seit der LOD-Änderung sind es fast nur einzelne verpasste Bildtakte (16,7 → 33,4 ms). Über 50 ms liegen 4–7 Bilder je 10 s.
- **Restquellen in S5 (CPU-Profil):**
  - Armraum der Figur beim Tanzen (`armraum.js` `abstand` + CPU-Skinning `getVertexPosition`/`fromBufferAttribute`, rund 15 % der Zeit);
  - DOM-Layout `scrollWidth` (HUD im Hintergrund);
  - Kugel-Kern `readPixels`;
  - der Rest ist native Arbeit des Browsers.
  - Die Bühne selbst kostet nach der LOD-Änderung nichts Messbares mehr. Den Armraum habe ich nicht angefasst (Figur, eigener Besitzer).
- **Nachmessung:** Für eine gültige Zahl bitte bei ruhiger Maschine nachmessen: `LAEUFE=3 lockf -t 900 /tmp/kfb_gpu.lock env PW_GPU=1 node test/_ladebuehne-beleg.mjs spur`.

**Hinweise:**
- Der Ladebühnen-Zweig ändert die Nah-Stufe für die Bühne allgemein, also auch im freien Spiel nahe der Bühne. Der Bühnen-Zweig `ws0/buehne-arches-r1` hat noch LOD0 in der Nähe.
- `musicHalten` und `vorspulen` wirken nur auf Aufruf.
- Die HN-Fläche `BUEHNE_SCREEN` für den `kfb_screen_slot` baue ich ein, sobald Runde 6 im Stamm ist (nach S4).

| Neue Belege | Inhalt |
|---|---|
| `R1b_01_balken_schimmer.jpg` | S1: Balken mit Schimmer |
| `R1b_02_s4_aufforderung.jpg` | S4 |
| `R1b_03_s5_tanz.jpg`, `R1b_04_s5_tanz2.jpg` | FB tanzt auf der Bühne (fester Takt, Starttitel gehalten) |
| `R1b_05_uebergabe.jpg` | Übergabe, HUD da |
| `R1b_10_…desktop_1280x720.mp4`, `R1b_11_…handy_quer_844x390.mp4` | Videos ab Seitenaufruf bis nach der Übergabe (≈ 54–57 s) |
| `R1b_12_bildzeit_drei_laeufe.json` | drei Läufe mit Last, Zeiten je Zustand, S4-Bedingungen |

## R1c (WS0 02.12.)

**Zweig:** `ws0/ladebuehne-r1` @`2e06b1f2`. Gemergt ist Stamm @ab0267e5 (Kiesel-HUD Standard, V-2552, @dc502357, ohne Konflikt). `test:static` ist grün. Der Teil `schalter` in `test/unit/blickZiel.mjs` schlägt schon im Stamm fehl (der Test erwartet `gesicht=r1`, der Stamm hat `r2`) und hängt nicht an dieser Runde.

| Punkt | Umsetzung | Ergebnis |
|---|---|---|
| 1 Blick beim Tanz | Bestandsweg `blickZiel.r1.js`: `setzeBlick(…, { ueberClip: true })` – nur ein so gesetztes Ziel gilt auch über einem Tanz-Clip. In `m1-locoActor.js` folgen dann die Augen voll und der Kopf mit Gewicht 0,6 (`BLICK_CLIP_KOPF`). Liegt das Ziel außerhalb von Kopf- plus Augenwinkel (50° + 32°), entfällt der Blick, nie hinter die Schulter. Die Regie setzt das Ziel „Kamera“ mit `ueberClip`. Ohne die Option bleibt alles wie bisher. | FB schaut beim Tanzen in die Kamera, in Tanzschritten mit gesenktem Kopf führt der Clip (`R1c_01/02`). |
| 2 Stamm ab0267e5 | gemergt | Übergabe mit Kiesel-HUD am Desktop und am Handy quer (`R1c_03/04`); das HUD wartet über `CAM_INTRO.veil` bis zur Übergabe. |
| 3 Wartezeit und Zeilen | `ladebuehne.r1.json` → `bnwn.ids` um sieben auf zehn Sponsor-Zeilen aus dem BNWN-Bestand erweitert (01–04, 09, 25, 26, 28–30). Zusammen mit den 19 Ladetexten sind das 29 Zeilen, rund 75 s bei 2,6 s je Zeile. Die Auswahl ist ohne Wiederholung (Abschnitt der ladenden Datei zuerst, dann der Reihe nach; erst nach allen beginnt der Vorrat neu). | Desktop: 14 verschiedene Zeilen bis S4 (38 s), keine doppelt. Handy: 12, keine doppelt (`R1c_12_zeilen_zeiten_desktop.json`). Wartezeit steht im FÜR-GEORG-Block. |

**Zeiten (Endstand, ms ab Seitenaufruf, unter Last 8–11):**

| Gerät | S2 Vorhang | S4 Aufforderung | Übergabe fertig |
|---|---|---|---|
| Desktop 1280×720 | 12 648 | 41 193 | 59 201 |
| Handy quer 844×390 | 12 509 | 33 563 | 52 090 |

Vor dem geschlossenen Vorhang wartet man also rund 21–29 s.

| Neue Belege | Inhalt |
|---|---|
| `R1c_01_tanz_blick_kamera.jpg`, `R1c_02_tanz_blick_kamera2.jpg` | FB tanzt und schaut in die Kamera |
| `R1c_03_uebergabe_kiesel.jpg`, `R1c_04_handy_uebergabe_kiesel.jpg` | Übergabe mit Kiesel-HUD, Desktop und Handy quer |
| `R1c_10_…desktop_1280x720.mp4`, `R1c_11_…handy_quer_844x390.mp4` | ganzer Ablauf ab Seitenaufruf |
| `R1c_12_zeilen_zeiten_desktop.json` | gezeigte Zeilen mit Zeitpunkt, Zeiten je Zustand |
