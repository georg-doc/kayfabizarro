# HyperNorm R1 · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: HyperNorm läuft wieder überall animiert, wo es eingebaut ist – auf der Mindscape-Kuppel, auf den Kartenhaus-Fassaden und dem Boden der HN-Viertel, an der Kicker-Bande, und neu in den Infinite Rooms. Auf Kuppel und Fassaden laufen BNWN-Echo-Sätze als Band über dem Bild. Mit dem neuen Schalter startet FB nicht mehr aus der Kuppel, sondern steht gleich vor Kolosseum und Blob-Corp-Turm; die Mindscape steht als Kuppel im Gelände.
2. Wo: nur intern (Zweig ws0/hypernorm-r1). Bilder und zwei kurze Videos: replies/HYPERNORM_R1/belege.
3. Veröffentlicht: nein. Ein neuer Prüflink braucht noch eine Pack-Anpassung (mehr als 512 Dateien), das macht die Prüflink-Sitzung über WS0.
4. Wer macht als Nächstes was: WS0 prüft und nimmt den Zweig in den Stamm, schaltet dann „Start ohne Kuppel“ in den Spielstand und gibt die Ticker-Schnittstelle an WSA Kickoff. WSR braucht einen kleinen Textauftrag für Kickoff-Reaktionen (Tor, Sieg, Fail, Parade).
5. Was Georg tun muss: nichts. Wenn du magst: die beiden Videos in belege ansehen.
```

## Für WS0

**Zweig** `ws0/hypernorm-r1` von `game/integration-r2 @02fd2bb3`, eigener Worktree `~/kfb-ws0/hn-wt`, private Sicht `~/kfb-ws0/hn-private` (nur Links in `kfb-mvp/src/private`, nichts committet, nichts in `src/private` geändert). Gepusht: `ws0/hypernorm-r1` @`2a6905ec`.

- `2a6905ec1` HyperNorm R1: Beleg Infinite Rooms (infiniterooms=r3,hn=r1)
- `36412bc11` HyperNorm R1: Echo als Band über dem laufenden Bild (echoband, lage, kacheln), Kuppel im Gelände animiert bis 200 m mit Frustum-Pause, Neu-Rendern nach Geländestart (hn=r1), Prüfhake
- `c43c599f1` HyperNorm R1: Kern-Material als gebündeltes Bildpaket (Dev/Split/Site/Pack), startdome=0, hn=r1 (Flächenmodul, Echo, Kuppel im Gelände, Infinite-Rooms-Adapter, Ticker-API)


### 1 · Ursache der Ersatzhaut und Fix (ohne Schalter)

- **Ursache:** `hnKern.kernOpts` lud das Bildmaterial des Kerns aus `h15/hypernorm_r3/pd_pool/manifest.json` (506 Einzelbilder, 23 MB). Das gibt es nur im Site-Build (`site-extra` → `dist/h15`). Der Dev-Server liefert dort `index.html` („Unexpected token '<' … not valid JSON“), der Split-Build und damit das Artefakt-Pack hatten es nie (im Prüflink war `/h15/…/manifest.json` einer der „bekannten 404er“). Damit liefen **alle** Kern-Flächen auf Ersatzhaut, nicht nur die Kuppel: Kartenhaus-Fassade (`fassade=r2`), Viertel-Boden (`viertelboden=r2`), Kicker-Bande, Billboards, Dungeon.
- **Fix:** 64 Bilder aus demselben Pool (gleichmäßig je Gruppe) als 4 WebP-Atlanten + Manifest `kfb.hn-atlas/1` in `src/world/hn/pool` (1,05 MB statt 23 MB, Bauskript `scripts/hypernorm/hnpool-bau.mjs`), eingebunden über `new URL(…, import.meta.url)` (`src/world/hn/hnPool.js`): Dev, Einzeldatei, Split, Site und Pack nehmen sie automatisch mit. `engine/hypernorm/material.mjs` schneidet die Zellen im Worker aus (Atlas danach freigegeben) und behandelt `data:`/`blob:` als eigene Herkunft. Handy: halbe Bildmenge (nur Atlas 0–1), höchstens 12 Bilder/s. `hnpool=h15` holt den alten Weg zurück.
- Mitbereinigt: Dungeon-Sonderpfad nur im Dev weg (ein Wirt für alle), `h15Guard` gilt für `hnkern=1` auch ohne `schlank=r1`, `StartRaum` (HN-Kammer) auf dasselbe Bildpaket.
- **Belegt (SLICE1_HASH, headless Chromium mit GPU):**
  - Dev vorher (`hnpool=h15`): Starthub-Kuppel `Ersatzhaut`, Fehler wie oben → `belege/kern_dev_vorher.json`, Bild links in `01_kuppel_vorher_nachher_dev.jpg`.
  - Dev nachher: Kern `läuft`, Worker, Pool 64 → `kern_dev_nachher.json`, Bild rechts.
  - Split-Build (`KFB_SPLIT=1 … --base=./`, wie der Prüflink): Kern läuft im Worker, keine h15-Anfrage → `kern_split_build.json`.
  - Artefakt-Pack: mit `scripts/pruef/pack.py` + `shim.js` neu gepackt (Bedarf frisch gemessen mit `test/_hn-bedarf.mjs`), über lokalen Server geprüft: Starthub-Kuppel, Kuppel im Gelände, Viertel-Fassade liefern Bilder → `rundgang_pack.json`, `06_artefakt_pack_vier_orte.jpg`.
  - Site-Build nicht eigens gebaut: er kopiert weiter `site-extra/h15`, das Bildpaket kommt zusätzlich über den Modulgraphen wie im Split-Build.

### 2 · Kein Start aus der Kuppel (`startdome=0`)

- Neue Schalter nur englisch (N-289), darum `startdome=0` statt `startkuppel=0`. FB steht gleich am Startpunkt (Ende des früheren Austritts), Kamera hinter FB mit Blick zu Turm und Kolosseum; keine Kuppel, kein Austritt, kein Steinring im Hub. Sonst gleich (Kolosseum-Tor, Blob-Corp-Turm, Garage, Lorekeeper) → `02_start_ohne_kuppel.jpg`, `auftritt.phase = fertig`, `kugel = null`.
- Mindscape als Ort: Kuppel im Gelände (`MindSphere.jsx`, DOMES[0]) mit HN animiert, Betreten zu Fuß wie bisher. „Eingang freischießen“ nach V-1917 wartet auf das globale Zerstörungsmodul (b495/b496), nicht Teil von R1.

### 3 · Ein gemeinsames HN-Flächenmodul (`hn=r1`)

- `src/world/hn/hnFlaechen.js`: `createHnFlaeche({ name, art, aspect, palette, seed, echo })` auf dem einen Kern-Wirt (`kernOpts` → derselbe Worker, Material und Schriften einmal), eigene Textur je Fläche, Saat/Palette je Ort, Pause außerhalb des Blicks (kein Tick an den Worker), Budget: höchstens 8 (Handy 4) Flächen gleichzeitig, die nächsten zuerst. Status mit `debug`/`hosttest`: `window.__kfbHn.status()`, `echoJetzt(name)`, `leinwand(name)`.
- **Mindsphere (Kuppel im Gelände):** Saat je Ort, Echo-Kanal `mindsphere`, Pause außerhalb des Frustums, animiert bis 200 m statt Standbild ab 70 m → `03_kuppel_gelaende_echo.jpg`, `video_kuppel_hn_echo.webm`.
- **Gebäude / Viertel / Kartenzonen-Block:** laufen schon über `kernOpts` (Fassade `fassade=r2`, Boden `viertelboden=r2`); mit `hn=r1` Echo-Kanal `fassade` auf der geteilten Fassade (ein Echo je Fläche) → `04_viertel_fassaden.jpg`, `05_viertel_fassaden_echo.jpg`, `video_viertel_fassaden_hn_echo.webm`.
- **Infinite Rooms:** Host-Adapter `src/world/hn/irHypernorm.js` für `setSurfaceMode('hypernorm')` (HOST_CONTRACT „Licht und HyperNorm“, Paket unverändert): eine HN-Fläche auf allen Papierflächen, je Wand ein eigener Ausschnitt (eine Textur, ein Hochladen), Echo-Kanal `kammer`; Rückkehr zu `cards` stellt Material wieder her. Braucht `infiniterooms=r3` (aus). Belegt: Modus `hypernorm`, 12 Papierflächen mit HN-Textur, 133 Bilder in 8 s, Echo-News auf Wand und Boden → `08_infinite_rooms_hn.jpg`, `infinite_rooms.json`. Die R3-Räume sind ein fester Prüfaufbau des Pakets; Lichtprofil der Räume bleibt offen (Vertrag).
- **Aquarium (WS1):** nicht angefasst; Notiz `replies/HYPERNORM_R1/NOTIZ_WS1_AQUARIUM.md` zum Weitergeben.
- **Befund im Stamm (wichtig):** `M1World` rendert die geländeabhängigen Teile (ViertelZone, MindSphere, GeniusLocus, RoadsideBoards), bevor `mods.terrain` da ist, und rendert danach nicht neu. Ergebnis im heutigen Spielstand **ohne** meine Schalter: kein HN-Viertel lädt (Sprung `viertel:naechstes`, 34 m vor dem Ort, `cur false`), keine Kuppel im Gelände (`__kfbMindSphere` fehlt). Mit `hn=r1` rendert `M1World` einmal neu, sobald das Gelände Karten-Orte liefert. WS0 sollte beim Merge entscheiden, ob das Standard wird (betrifft auch Genius Loci und Straßentafeln).

### 4 · Echo-Texte

- Nur per id aus dem BNWN-Bestand `src/data/audio/bnwn-clips.r1.json` (englisch). Zuordnung `src/data/hn/hn-echo.r1.json`: Kanäle `mindsphere` (Pirat + Slogan), `fassade` (Sponsor + Slogan), `kammer` (News + Sponsor), `ticker` (Slogan + Sponsor); Takt, Standzeit, Lage auf der Fläche. Treiber `src/world/hn/hnEcho.js` (Daten erst beim ersten Echo geladen).
- Darstellung über die Sender-Ebene der Fläche. Neu: Stil `echoband` (Bernstein auf einem dunklen Band über dem laufenden Bild; Vollschwarz wie bei den Monitoren fraß auf Kuppel und Fassaden das ganze HN-Bild), Optionen `lage` und `kacheln` (Kuppel: Satz dreimal rundum, im oberen Drittel). Stil `echo` bleibt bitgleich (isoliert geprüft → `07_echo_stile_isoliert.jpg`).

### 5 · Kickoff-Banden-Ticker (nur API)

- `src/modules/hnTicker/hnTicker.js`: `createHnTicker({ name, aspect, seed, palette, auto })` → `inject(text)`, `seedCard({ deckId, num, title })`, `reagiere('goal'|'win'|'fail'|'save'|'demolition'|'card')`, `kontext({ farbe, phase })`, `update(dt, { sichtbar })`, `status()`, `dispose()`. Integrationsnotiz für WSA Kickoff: `src/modules/hnTicker/INTEGRATION.md`. Kickoff-Zweig nicht angefasst; WS0 übergibt nach dem Merge.
- Offen: Für Tor/Sieg/Fail/Parade gibt es keine BNWN-Zeilen; bis WSR liefert, Platzhalter aus dem Bestand (`platzhalter: true`). Abriss und Karte haben echte Zeilen.

### Leistung

Headless Chromium mit GPU (Metal) auf dem MacBook, Dev-Server, je Lauf 240 Bilder nach „bereit“. **Die Maschine war durch andere Sitzungen stark belastet** (gleiche Konfiguration schwankte zwischen 6 und 25 Bildern/s, „bereit“ zwischen 19 und 47 s); die Zahlen zeigen keine Verschlechterung durch R1, eine saubere Messung gehört auf den Mac mini (WSB). Rohdaten: `belege/leistung/*/rundgang.json`.

| Gerät | Stand | Ort | Bild/s | P50 / P95 ms | JS-Heap MB |
|---|---|---|---|---|---|
| Desktop 1280×720 | vorher (Ersatzhaut) | Start | 18,8 | 26,7 / 170,6 | 750 |
| Desktop | Fix (Kern läuft, Kuppel im Hub) | Start | 18,5 | 21,7 / 203,8 | 741 |
| Desktop | `hn=r1,startdome=0` | Start | 25,1 | 19,2 / 124,3 | 741 |
| Desktop | `hn=r1` | Kuppel im Gelände | 16–60 (3 Läufe) | 16,7–51,6 / 18,4–137 | 772–856 |
| Desktop | `hn=r1` | HN-Viertel | 16,5–33 (4 Läufe) | 30–61 / 44–81 | 723–837 |
| Handy-Emulation 390×844 ×2 | vorher | Start | 24,5 | 18,6 / 132,1 | 838 |
| Handy | Fix | Start | 11,6 (Lauf unter Last, „bereit“ 47 s) | 52 / 237 | 759 |
| Handy | `hn=r1,startdome=0` | Start | 34,6 | 17,5 / 79,1 | 798 |
| Handy | `hn=r1` | Kuppel / Viertel | 29 / 23,3 | 20,1 / 112,9 · 45,5 / 63,2 | 737 / 796 |

- Speicher: das Bildpaket hält im Worker 64 (Handy 32) Bilder ≤ 512 px statt 506 Originale; der JS-Heap des Hauptfadens bleibt im Rauschen (741 vs 750 MB am Start).
- Kosten am Start ohne Kuppel (`startdome=0`): keine Kern-Fläche aktiv (Status zeigt nur die vorbereitete Fassade mit 0 Bildern), also kein Worker-Rechnen bis zum ersten HN-Ort.
- Handy-Budget greift: `HN_BUDGET` = 32 Bilder, 12 Bilder/s, höchstens 4 Flächen (Status im JSON).

### Prüfungen

- `node test/unit/hnR1.mjs` PASS (Bildpaket, Echo-Zuordnung, Schalter), `test/unit/flags.mjs` PASS, `test/unit/flagsEn.mjs` PASS.
- Belegläufe: `test/_hn-r1.mjs` (Kern-Zustand, BASE= für Builds), `test/_hn-r1-rundgang.mjs` (Start, Kuppel, Viertel, Bilder, Video, Bildzeiten), `test/_hn-ir.mjs` (Infinite Rooms), `test/_hn-videobilder.mjs` (Einzelbilder aus Videos ohne ffmpeg). Alle Bilder und Videos selbst angesehen.
- Konsolenfehler: nur die bekannten 404er (`card-packs/*/manifest.json`, `/@kfb-audio/…`); im Pack zusätzlich Dateien, die erst nach der Bedarfsmessung laden (Pop-up-Atlas fern, ein BNWN-Ton) – Sache der Pack-Bedarfsliste, nicht HN.

### Offen / Hinweise

- Prüflink: der neue Pack hat 524 Dateien (Kuppel im Gelände und Viertel laden jetzt wirklich). Für eine Artefakt-Version (≤ 512) muss `pack.py` mehr bündeln (z. B. `.m4a`/`.webp` der Pop-ups). Lokal mit Shim geprüft, nicht veröffentlicht.
- Schriften: Der Kern holt das volle Schrift-Manifest von der öffentlichen Medien-Adresse; scheitert das (Artefakt-CSP), nimmt er Systemschriften. Bild läuft trotzdem.
- `test/_hn-dbg.tmp.mjs` ist ein lokales Prüfwerkzeug, nicht committet.
- Eine andere Sitzung hat während der Arbeit `~/kfb-ws0/mergecheck-wt` entfernt; `node_modules` der Worktree zeigt jetzt auf `kfb-mvp/node_modules`.
