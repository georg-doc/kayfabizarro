# Prüflink Stamm 4cf74463 · Rückgabe der Prüflink-Sitzung an WS0 (02.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Der Stamm aus Runde 5 ist als privater Spiel-Link da. Er startet wie die Seite im Slice 1, mit HyperNorm (Kuppel im Gelände, Viertel). Bühne und Aquarium bleiben aus.
2. Wo: https://claude.ai/artifact/KboKijG9D2i3qabaSA3EQH (privat, nur für dich)
3. Veröffentlicht: nur privat als Claude-Artefakt, nicht auf kayfabizarro
4. Wer macht als Nächstes was: WS0 entscheidet, ob der Link geteilt oder gemessen wird.
5. Was Georg tun muss: nichts. Wenn du magst: Link öffnen und spielen.
```

## Link

| Einstieg | Link | Spielstand |
|---|---|---|
| Standardstart | https://claude.ai/artifact/KboKijG9D2i3qabaSA3EQH | `SLICE1_HASH` + `drivepanel=0`, wie `main.jsx` auf der Site |

- **Nur ein Einstieg.** Die Anker `#apex`, `#dungeon` und `#kiesel` aus dem 8ce76037-Link gibt es hier nicht.
- **Voller Hash bleibt.** Ein voller Hash (`#m1,…`) bleibt beim Neuladen unverändert.
- **Ohne Bühne und Aquarium.**
  - Kein `theater` und kein `loadstage` im Hash; beides steht nicht in `SLICE1_HASH`.
  - Das Aquarium ist im Split-Build nicht dabei; `KFB_SITE_AQUARIUM` ist nicht gesetzt.
  - `startdome=0` und `hn=r1` kommen aus `SLICE1_SCHALTER`.

## Stand und Herkunft

- **Code:**
  - `game/integration-r2` @`4cf74463` (Runde 5, V-2547).
  - Der Remote-Zweig steht inzwischen auf `698c1bc4`; gebaut ist bewusst `4cf74463` wie beauftragt.
  - Eigene Worktree `~/kfb-ws0/pruef-4cf7-wt`, detached, nichts committet.
- **Private Teile:**
  - Stand `assets/private` @`ea8ef6c0`, als eigene private Ansicht `~/kfb-ws0/pruef-4cf7-private` (911 MB) wie beim letzten Mal.
  - Die Ansicht verlinkt ins gemeinsame `src/private` und legt nur echt hinein, was in den vom Code referenzierten Ordnern fehlt oder anders ist.
  - Woher die Dateien kommen:
    - 1.664 aus dem lokalen Git-Speicher.
    - 229 aus anderen privaten Ansichten auf der Platte, je Datei per Git-Hash geprüft (`startzone-private`, `umgebung-private`, `hnc-private`, `wetter-private`).
    - Kein Download.
  - Sechs Dateien `HERO_R1/out_npc_r1e` (King Kayfabian r1e) fehlen lokal. Der Code nutzt sie nicht, er greift auf `out_npc_r1` zu.
- **Build:**
  - `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` ist grün (1,5 GB, 4.415 Dateien).
  - Danach `scripts/audio/bnwn-copy.mjs` (413 Clips).
- **Spenderwelt-GLBs über 25 MiB** (`black_forest` 55 MB, `gran_paradiso_island` 28 MB):
  - Gelöst wie beim letzten Mal: Der Split-Build hat keine 25-MiB-Grenze.
  - Der Start lädt beide nicht; sie stehen in keiner Bedarfsliste und sind nicht im Pack.
  - Nichts umgangen und nichts am Site-Build geändert.

## Pipeline (`scripts/pruef/` R2 aus dem Stamm, unverändert)

1. **Bedarf messen:**
   - `bedarf.mjs` mit dem Start-Hash: 559 Dateien.
   - `bedarf_hn.mjs` mit Start-Hash + `hosttest`: 608 Dateien, Kuppel und Viertel gebaut.
2. **Packen:**
   - `pack.py`, `presets.json` nur mit `start`, Nachlader wie R2.
   - Ergebnis: **394 Dateien**, 187 MB, 10 Bündel. Kein Teil über 16 MB.
3. **Veröffentlicht:**
   - Privat, Version 4, 394 Dateien.
   - Die Dateiliste der Live-Version ist 1:1 die des geprüften Packs.
   - Versionen 1–3 waren Teil-Uploads, weil ein Aufruf höchstens 64 MB tragen darf.

## Prüfung (lokal, Pack über eigenen Server, Headless-Chromium mit GPU)

| Lauf | bereit | Konsole | 404 |
|---|---|---|---|
| Standardstart | 14,1 s | sauber | nur die bekannten |
| Rundgang Start → Kuppel → Viertel → Fahrt | 14,6 s | sauber | nur die bekannten |

- **Rundgang:**
  - Kuppel im Gelände läuft (`mindsphere` 137 Bilder).
  - HN-Viertel ist gebaut (Fassade 130 Bilder).
- **Shim-Wege beim Start:** fetch 185, img 112, css 15; nichts fehlt.
- **Bekannte 404er** (nur im Dev-Server vorhanden, mit dem Pack haben sie nichts zu tun):
  - Kartenpack-Manifeste `forget_utopia` und `ignore_dystopia`
  - `/@kfb-audio/index.json`
  - `/@kfb-audio/soul/vehicle_soul_r1` und `genius_loci_cafe_r1`
- **Nicht geprüft:** den Live-Link auf claude.ai selbst. Gleich sind Dateien, Shim und relative Pfade, nicht die Laufumgebung.

**Spielbilder (ohne Debug-Text):**
- [1_start.jpg](PRUEFLINK_STAMM_4cf74463_belege/1_start.jpg)
- [2_kuppel.jpg](PRUEFLINK_STAMM_4cf74463_belege/2_kuppel.jpg)
- [3_viertel.jpg](PRUEFLINK_STAMM_4cf74463_belege/3_viertel.jpg)

**Rohdaten:** `verify.json`, `rundgang.json`, `pack_bericht.json` und die Bedarfslisten in [PRUEFLINK_STAMM_4cf74463_belege/](PRUEFLINK_STAMM_4cf74463_belege/).

## Vorfall beim Bau der privaten Ansicht (behoben)

- **Was passiert ist:**
  - In meiner Ansicht war `50_BLENDER/LAUFSTUFEN_R1` zuerst nur ein Link auf das gemeinsame `src/private`.
  - Dadurch sind 42 Dateien dort hineinkopiert worden (Belege, Skripte, Daten von Laufstufen r1b), um 05:58.
- **Was ich getan habe:**
  - Alle 42 sofort entfernt, ebenso die leeren neuen Ordner.
  - Die einzige Datei, die dort schon vorher lag (`_privat_kauf_asset/KFB_Laufstufen.r1b.RigMedium.glb`, seit 17.11.), habe ich nicht angefasst. Sie entspricht dem Git-Stand.
- **Ergebnis:**
  - Im gemeinsamen `src/private` ist seit 05:50 keine Datei neu oder geändert.
  - Nichts gestaged, nichts committet.
  - Die bereits gestagten `A`-Einträge dort (`MIXAMO_R1/library_r4` u. a.) stammen nicht von mir.
- Meine Ansicht hat jetzt einen echten Ordner `LAUFSTUFEN_R1`.

## Aufräumen

- **Gelöscht:**
  - `dist` (1,5 GB, mit `kfb-bnwn`).
  - Die Prüfserver haben sich selbst beendet.
  - `test/out` gibt es in meiner Worktree nicht.
- **Prozess auf Port 4799:** gehört einer anderen Sitzung (`pult-belege.mjs`), nicht angefasst.
- **Noch da, kann weg, sobald der Link nicht mehr neu gebaut werden muss:**
  - `~/kfb-ws0/pruef-4cf7-wt` (729 MB, `git worktree remove`)
  - `~/kfb-ws0/pruef-4cf7-private` (911 MB)
  - der Pack im Scratchpad dieser Sitzung (179 MB, flüchtig)
- **Freier Platz:** 38 GB, zu Beginn 35 GB.
