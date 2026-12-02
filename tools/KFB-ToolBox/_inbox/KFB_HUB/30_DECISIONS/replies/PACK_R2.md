# Prüflink-Pack R2 · Rückgabe der Prüflink-Sitzung an WS0 (02.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Der Packer für private Spiel-Links passt wieder unter die Grenze von 512 Dateien, auch mit dem neuen HyperNorm (Kuppel und Viertel). Statt 524 sind es 405 Dateien.
2. Wo: Zweig ws0/pack-r2 (Commit 6283dfc5), Skripte unter scripts/pruef/
3. Veröffentlicht: nein (nur lokal geprüft)
4. Wer macht als Nächstes was: Die Merge-Sitzung nimmt ws0/pack-r2 mit. Danach kann WS0 einen neuen Prüflink mit HyperNorm bauen lassen.
5. Was Georg tun muss: nichts.
```

## Ergebnis

| | HN-R1-Pack (vorher) | Pack R2 (nachher) |
|---|---|---|
| Dateien | 524 | **405** |
| Größe | 145 MB | 190 MB |
| Bündel | 4 (Modelle, .ogg) | 10 (4 Modelle, 1 Ton, 5 Bilder) |

- **Commit:** `6283dfc50` auf `ws0/pack-r2`, Basis `game/integration-r2` @`02fd2bb3`. Lokaler Zweig im gemeinsamen Klon, nicht gepusht.
- **Geprüft auf:** `ws0/hypernorm-r1` @`2a6905ec`, frischer Split-Build. Eigene Worktree `~/kfb-ws0/packr2-hn-wt`, private Ansicht wie beim Prüflink 8ce76037 (`~/kfb-ws0/packr2-hn-private`).
- **Warum größer:** Bilder und Töne werden im Bündel per base64 um ein Drittel größer. Neu dabei sind außerdem alle 74 fernen Pop-up-Atlasseiten (24 MB) und die Viertel-Häuser. Bis 256 MB je Version bleibt Luft.

## Was pack.py R2 anders macht

- **Bündel nach Art:** Modelle (gzip), Ton (`.ogg`, `.m4a`), Bilder (`.webp`, `.png`, `.jpg`) und Daten-JSON (gzip). Jedes Bündel ist höchstens 15 MB groß.
  - Das Verzeichnis steht direkt im Shim, `assets/_b/index.json` bleibt dazu als Kopie.
- **Einzeldatei bleibt:**
  - JS, CSS, Schriften und `.mp3`.
  - Bilder aus statischem CSS.
  - Das HN-Bildpaket `hnpool`, weil der Worker es selbst holt und der Shim im Worker nicht läuft.
  - Bilder für Chunks, die HTML-Text oder `<style>` bauen (`hudMinimal` und die URL-Listen dafür, z. B. `kieselAssets`, `band_*`). Der Shim sieht `innerHTML` nicht.
- **Große Bilder** (ab 200 KB) bleiben einzeln, solange die Dateizahl unter `--ziel` liegt (Standard 380). Mit der HUD-Regel landet der Pack jetzt bei 405, darum greift das nicht mehr.
- **Shim R2:**
  - fetch und XHR, auch HEAD (BNWN prüft Clips mit HEAD).
  - Bild- und Ton-Elemente (`src`, `setAttribute`), `new Audio(url)`, `<source>`.
  - CSS-`url(...)` über `style.*`, `setProperty`, `cssText` und das `style`-Attribut.
  - Der Rückfall `.gz.txt` aus R1 bleibt.
- **Nachlader** (`scripts/pruef/nachlader.txt`, Muster statt Hash-Namen):
  - BNWN `bnwn_probe_b2_025`. Vorher `scripts/audio/bnwn-copy.mjs` nach `dist/kfb-bnwn`, weil der Split-Build BNWN nicht spiegelt.
  - Alle fernen Pop-up-Atlasseiten (`--alle`).
  - Viertel-Häuser `*.viertel.r1`, `streetlight.bin`, `citybits_texture.png`.
  - HUD-Granate `grenade.png`.
- **Bedarf HN:** `bedarf_hn.mjs` wartet jetzt, bis das Viertel gebaut ist (Fassade > 40 Bilder). Vorher fehlten Häuser und Straßenteile in der Liste.
  - Die Dungeon-Messung kam diesmal bis zur Luke, aber nicht in die Räume.
  - Alle Dateien, die der Raum-Durchgang beim Prüflink 8ce76037 geladen hatte, sind trotzdem in der vereinten Liste.

## Prüfung (lokal, Pack über eigenen Server, Headless-Chromium mit GPU)

| Lauf | bereit | Konsole | neue 404er | Shim-Wege (fetch / img / css) |
|---|---|---|---|---|
| Start | 32,6 s | sauber | keine | 173 / 129 / 15 |
| `#apex` | 58,3 s | sauber | keine | 143 / 145 / 15 |
| `#dungeon` | 37,1 s | sauber | keine | 181 / 129 / 15 |
| `#kiesel` | 30,5 s | sauber | keine | 150 / 78 / 0 |
| Rundgang Start → Kuppel → Viertel → Fahrt | 17,7 s | sauber | keine | 240 / 133 / 15 |

- **Rundgang:** Kuppel im Gelände läuft (`mindsphere` 107 Bilder). Das HN-Viertel ist gebaut (Fassade 113 Bilder).
- **Bekannte 404er:** Kartenpack-Manifeste und `/@kfb-audio/…`. Die gibt es nur im Dev-Server.
- Die bereit-Zeiten sind unter Last gemessen (andere Sitzungen auf derselben Maschine) und darum nicht mit dem 8ce76037-Lauf vergleichbar.

**Belege:** [PACK_R2_belege/](PACK_R2_belege/)
- Rundgang: `rundgang/rundgang.json` und Bilder.
- Einstiege: `verify.json`, Bild je Einstieg, `uebersicht.jpg`.
- Packer: `pack_bericht.json` (welche Datei warum einzeln bleibt).
- Bedarfslisten.

## Offen / Hinweise

- **Nahe Atlasseiten:** Nahe Pop-up-Atlasseiten (291 Stück, 57 MB) kommen nur über die Messung in den Pack. Wer weit fährt, kann auf eine fehlende Seite stoßen.
- **BNWN:** BNWN wählt aus 413 Clips (29 MB); im Pack ist nur der gemessene Clip. Alle Clips im Pack kosten 1 Bündel Dateizahl, aber etwa 39 MB. Dafür reicht eine Zeile `/kfb-bnwn/*/radio.m4a` in `nachlader.txt`.
- **Hub-Skripte:** Die Kopie unter `30_DECISIONS/scripts/pruef/` ist auf R2. `pack_r1.py` und `shim_r1.js` gehören zum live veröffentlichten Prüflink 8ce76037.
- **Aufräumen:** Wenn nicht mehr gebraucht, können `~/kfb-ws0/packr2-hn-wt` (Build schon gelöscht), `~/kfb-ws0/packr2-hn-private` und `~/kfb-ws0/packr2-commit-wt` (schlanke Worktree für den Commit) weg.
  - Freier Platz zuletzt 11 GB. Die Maschine ist knapp, andere Sitzungen schreiben parallel.
