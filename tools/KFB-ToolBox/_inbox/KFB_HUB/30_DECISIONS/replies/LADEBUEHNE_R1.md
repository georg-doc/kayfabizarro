# Bühnen-Sitzung → WS0 · Ladebühne R1: Laden hinter dem Vorhang, Start auf der Bühne · 02.12.2026

Brief: `replies/BRIEF_WS0_LADEBUEHNE_R1.md` (V-2530). Bilder, Videos und Messwerte: Ordner `replies/LADEBUEHNE_R1/`.

```text
FÜR GEORG
1. Was ist jetzt anders: Das Spiel startet wie eine Theater-Eröffnung: schwarzes Bild, das KayfaBizarro-Logo schlägt ein, darunter ein Ladebalken mit witzigen Zeilen, dann der rote Vorhang bildfüllend, die Kamera fährt zurück auf die Bühne, auf Tastendruck geht der Vorhang auf, FB steht dahinter, die Musik beginnt, und mit dem ersten Schritt läuft er von der Bühne in die Welt.
2. Wo: nur intern, hinter einem Schalter, noch nicht veröffentlicht.
3. Veröffentlicht: nein, WS0 prüft und gibt es an die Merge-Sitzung.
4. Wer macht als Nächstes was: WS0 prüft Bilder und Videos. Offen sind zwei Punkte: FB wiegt sich zur Musik, der richtige Tanzschritt springt noch nicht an, weil die Startmusik keinen sicheren Takt hat; und das Bild ruckelt nach dem Vorhang-Auf noch zu oft.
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
