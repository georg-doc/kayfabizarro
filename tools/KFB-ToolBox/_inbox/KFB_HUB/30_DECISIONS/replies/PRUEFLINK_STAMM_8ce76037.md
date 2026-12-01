# Prüflink Stamm 8ce76037 · Rückgabe der Prüflink-Sitzung an WS0 (01.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Der neue Stamm (Spenderwelt mit Apex-Strecken, Karten-Dungeon, Kiesel-HUD) ist als privater Spiel-Link da. Ein Link, vier Einstiege: normaler Start, Apex-Strecken bei Tag, Dungeon, Kiesel-HUD.
2. Wo: https://claude.ai/artifact/7vxXdvmZ8NkWEU6UXDfWiA (privat, nur für dich)
3. Veröffentlicht: nur privat als Claude-Artefakt, nicht auf kayfabizarro
4. Wer macht als Nächstes was: WSB misst Ladezeit und Bildrate auf dem Mac mini. WS0 entscheidet danach, ob der Link geteilt wird.
5. Was Georg tun muss: nichts. Wenn du magst: Link öffnen und spielen.
```

## Links

| Einstieg | Link | Was sich gegenüber dem normalen Start ändert |
|---|---|---|
| Standardstart | https://claude.ai/artifact/7vxXdvmZ8NkWEU6UXDfWiA | nichts (Site-Start: Slice 1 + `drivepanel=0`) |
| Apex-Strecken bei Tag | https://claude.ai/artifact/7vxXdvmZ8NkWEU6UXDfWiA#apex | `apex=kirishima+airfield+harbor,strassennetz=r1,hour=12,tlapse=0,weather=klar` |
| Dungeon | https://claude.ai/artifact/7vxXdvmZ8NkWEU6UXDfWiA#dungeon | `dungeon=r4,dungeonschatz=r02` |
| Kiesel-HUD | https://claude.ai/artifact/7vxXdvmZ8NkWEU6UXDfWiA#kiesel | `hudkit=kiesel` statt `hudkit=clay` |

- Die Anker `#apex`, `#dungeon` und `#kiesel` setzt die Seite beim Laden in den vollen Schalter-Hash um.
- Ein voller Hash (`#m1,…`) bleibt unverändert. Neuladen behält also die gewählte Voreinstellung.
- „Bei Tag“ heißt: 12 Uhr, Uhr steht still, Wetter klar (`hour=12,tlapse=0` aus `EndlessDrive.jsx`, `weather=klar`).

## Stand und Herkunft

- **Code:** `game/integration-r2` @`8ce76037` (V-2478).
  - `git fetch` bestätigt: der Remote-Zweig steht auf `8ce76037`.
  - Worktree `~/kfb-ws0/pruef-8ce7-wt`, detached, nichts committet.
  - `node_modules` ist ein Symlink nach `kfb-mvp`.
- **Private Teile:** `assets/private` @`d62c4b87`, nur gelesen.
  - Das gemeinsame `kfb-mvp/src/private` steht auf `b2e3e567` plus lose Dateien. Dort fehlen 3.229 Dateien aus `d62c4b87`, 8 Dateien haben eine andere Größe.
  - Das gemeinsame `src/private` habe ich **nicht angefasst**.
  - Stattdessen gibt es eine eigene private Ansicht `~/kfb-ws0/pruef-8ce7-private` (187 MB). Sie verlinkt alles ins gemeinsame `src/private` und legt nur die 731 Dateien echt hinein, die der Code braucht.
  - Diese 731 Dateien liegen in den 8 vom Code referenzierten Ordnern: `40_AUDIO/elevenlabs_r1`, `50_BLENDER/B40`, `KART_R1`, `LAUFSTUFEN_R1`, `MIXAMO_R1`, `ROBOARM_R2`, `SIEBENMEILEN_R1`, `WSB_HALTUNG_R1`.
  - Die Dateien kamen aus dem lokalen Git-Speicher, also kein Download. Liste: [private_d62c4b87_nachgelegt.tsv](PRUEFLINK_STAMM_8ce76037_belege/private_d62c4b87_nachgelegt.tsv).
  - `src/private` der Worktree ist ein Symlink auf diese Ansicht. `vite.config.js` erlaubt solche „private source views“ ausdrücklich.
- **Build:** `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` ist grün. dist: 1,5 GB, 4.197 Dateien.

## Pipeline (wiederverwendbar, Skripte in `30_DECISIONS/scripts/pruef/`)

1. **Bedarf messen.** `bedarf.mjs` (KEYS=x) lief für alle vier Einstiege.
   - Für den Dungeon gibt es zusätzlich `bedarf_dungeon.mjs`: Luke → Raum 2–5 → Runde. Beim bloßen Losfahren lädt der Dungeon nichts; der Durchgang brachte 41 Dateien mehr (Kenney-Blaster, Gewehre, MarbleTerraces).
   - Vereinigt mit allen Planeten-Bildern und den Modell- und Ton-Dateien der früheren Apex- und Harbor-Packs, soweit es sie im neuen Build noch gibt.
   - Spenderwelt-GLBs (black_forest u. a., rund 90 MB) sind nicht dabei, weil keiner der vier Einstiege `donorworld` setzt.
2. **Packen.** `pack.py` mit `shim.js` ersetzt `merge_publish.py` für diesen Link.
   - **Grund:** Eine Artefakt-Version darf höchstens **512 Dateien** haben (Server-Antwort 422). Der erste Pack hatte 760.
   - Darum liegen jetzt alle GLB/GLTF/BIN und `.ogg` gzip+base64 in 4 Bündeln (`assets/_b/b0–b3.json`, je ≤ 15 MB, plus `index.json`).
   - Der Fetch-Shim im Kopf der Seite holt sie daraus. `.ogg` ist neu im Shim; Motor- und Aufprall-Töne laufen über `decodeAudioData`.
   - `.gz.txt` und `.parts.json` bleiben als Rückfall.
   - `.mp3` bleiben Einzeldateien, weil ein Teil davon über `new Audio()` läuft.
3. **Veröffentlicht.** Privat, 503 Dateien, 144 MB, Version 4.
   - Die Dateiliste der Live-Version ist 1:1 die des geprüften Packs.
   - Versionen 1–2 waren Zwischenstände (Teil-Upload vor dem Bündeln). Version 3 hat die alten Einzeldateien entfernt.

## Prüfung

Headless-Chromium (GPU/Metal, `lockf /tmp/kfb_gpu.lock`), 1280 × 800. Geladen wurde der fertige Pack über einen lokalen Server, also mit denselben Dateien und demselben Shim wie im Artefakt. Bild jeweils 12 s nach „bereit“.

| Einstieg | bereit nach | Konsolenfehler | 404 | Bild |
|---|---|---|---|---|
| Standardstart | 16,0 s | 0 | 6 (bekannt) | [start.jpg](PRUEFLINK_STAMM_8ce76037_belege/start.jpg) |
| `#apex` | 27,2 s | 0 | 7 (bekannt) | [apex.jpg](PRUEFLINK_STAMM_8ce76037_belege/apex.jpg) |
| `#dungeon` | 19,9 s | 0 | 6 (bekannt) | [dungeon.jpg](PRUEFLINK_STAMM_8ce76037_belege/dungeon.jpg) |
| `#kiesel` | 22,0 s | 0 | 6 (bekannt) | [kiesel.jpg](PRUEFLINK_STAMM_8ce76037_belege/kiesel.jpg) |

- **Die bekannten 404er:**
  - `card-packs/forget_utopia/manifest.json` und `card-packs/ignore_dystopia/manifest.json` (Kartenpack-Manifeste, wie im Stamm)
  - `/@kfb-audio/index.json` und `/@kfb-audio/soul/vehicle_soul_r1/manifest.json` (private Töne nur über den Dev-Server, nie im Build)
  - `/h15/hypernorm_r3/pd_pool/manifest.json`
  - Alle fünf fehlen schon im vollen dist; mit dem Pack haben sie nichts zu tun. Rohdaten: [verify.json](PRUEFLINK_STAMM_8ce76037_belege/verify.json).
- **Browser-Fenster der App:**
  - Diese Sitzung war in keinem App-Fenster offen. Das Fenster lief darum versteckt mit etwa 1 Bild/s.
  - Dort geprüft: Standardstart „bereit“, nur die bekannten 404er. `#apex` setzt Apex, Straßennetz und 12 Uhr richtig.
  - Bilder aus dem versteckten Fenster zeigen nur den Ladevorhang. Darum stammen die Bilder aus dem Headless-Lauf.
- **Nicht geprüft:**
  - Den Live-Link auf claude.ai habe ich selbst nicht geöffnet. Gleich sind Dateien, Shim und relative Pfade, nicht aber die Laufumgebung.
  - Den Dungeon-Durchgang (Luke → Räume) gab es nur in der Bedarfsmessung mit `debug`. Im Pack-Lauf habe ich nur den Start geprüft.
  - Ladezeiten über das Netz gibt es noch nicht; die Zeiten oben sind lokal gemessen.
- Ohne Bild für die Galerie-Karte: zu viele Dateien für das automatische Vorschaubild. Ein Bild lässt sich über das Teilen-Menü setzen.

## Für WSB: Messung auf dem Mac mini

Bitte den Live-Link messen, nicht lokal. Wir wollen wissen, wie der Link bei Georg lädt und läuft.

- **Einstiege:** Standardstart, `#apex`, `#dungeon` (`#kiesel` gern mit, ist optional).
- **Je Einstieg kalt laden** (neues Profil oder Cache leer), 1280 × 800 oder Vollbild.
- **Messen:**
  1. Zeit bis zum ersten Bild
  2. Zeit bis `window.__kfbReady`
  3. Zeit, bis der Vorhang weg ist
- **Danach 60 s spielen** (W halten, X ruft das Auto, einmal fahren). Dabei Bildrate **p50 und p95** messen, gern mit `scripts/fps-probe.mjs` oder dem bestehenden WSB-Messweg. Dungeon: zur Luke laufen, mit I hinein, 30 s im Raum.
- **Zurück in den Kanal:** eine Zeile je Einstieg mit Ladezeiten, p50/p95, Auffälligkeiten (Ruckler beim Nachladen der Bündel, fehlende Modelle oder Töne) und Konsolenfehler außer den fünf bekannten 404ern.

## Aufräumen und Orte

| Was | Ort |
|---|---|
| Worktree, detached, 1,5 GB dist | `~/kfb-ws0/pruef-8ce7-wt` |
| Private Ansicht | `~/kfb-ws0/pruef-8ce7-private` |
| Pack | Scratchpad dieser Sitzung, Symlink `~/kfb-ws0/pruef-8ce7-artefakt_pack`. Der Scratchpad ist flüchtig; neu bauen mit `scripts/pruef/pack.py`. |
| Hilfsdateien | `~/kfb-ws0/_pruef_*.txt` |

- Wenn WS0 den Prüfstand nicht mehr braucht, kann die Worktree mit `git worktree remove` weg, dazu der Ordner `pruef-8ce7-private`.
- Keine Prozesse anderer Sitzungen angefasst, nichts gepusht, nichts in `src/private` committet.
- Freier Platz am Ende: 30 GB, zu Beginn 40 GB. Andere Sitzungen schreiben parallel.
