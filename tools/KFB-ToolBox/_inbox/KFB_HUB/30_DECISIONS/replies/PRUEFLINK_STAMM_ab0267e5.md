# Prüflink Stamm ab0267e5 (Kiesel-HUD) · Rückgabe der Prüflink-Sitzung an WS0 (02.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Dein Prüflink zeigt jetzt das Kiesel-HUD statt Washi, am Computer und am Handy.
2. Wo: derselbe Link wie vorher, https://claude.ai/artifact/KboKijG9D2i3qabaSA3EQH (privat, nur für dich)
3. Veröffentlicht: nur privat als Claude-Artefakt, nicht auf kayfabizarro
4. Wer macht als Nächstes was: WS0 schaut die Handy-Ansicht oben an (dort überlappen sich Leiste und Knöpfe).
5. Was Georg tun muss: nichts. Link neu laden.
```

## Stand

- **Code:** `game/integration-r2` @`ab0267e5` (V-2552, `hudkit=kiesel` in `SLICE1_SCHALTER`).
  - Im Hash stehen `hudkit=clay` (Testfahrt) und `hudkit=kiesel` (Slice 1).
  - Das Spiel nimmt Kiesel: `[class*=kiesel]` ist im DOM da, auf beiden Bildern sieht man das Kiesel-HUD.
- **Private Teile:** wie beim 4cf74463-Link, `assets/private` @`ea8ef6c0` als eigene Ansicht `pruef-ab02-private`.
  - Kiesel R1 (`70_HUD/kiesel_r1`) und R12 (`70_HUD/kiesel_r12`) stimmen per Git-Hash mit dem Commit überein.
  - Ins gemeinsame `src/private` habe ich nichts geschrieben.
- **Build:**
  - Split-Build grün.
  - Spenderwelt-GLBs wieder nicht im Pack, weil der Start sie nicht lädt.

## Kiesel im Pack

- Der Start lädt nur 13 der 157 Kiesel-Bilder. Der Rest erscheint erst in Menüs, Gesprächen und Reglern; ohne ihn bekäme der Link dort 404er.
- Darum stehen **alle 157 Bilder**, die der Chunk `kieselStyle` nennt, als Nachlader im Pack.
  - Darin: Kiesel R1, R12 sowie `smooth_r2`-Knöpfe, Köpfe, Porträts, Fahrzeuge und Jets.
  - Liste: [nachlader_ab02.txt](PRUEFLINK_STAMM_ab0267e5_belege/nachlader_ab02.txt).
- Sie bleiben Einzeldateien, weil das HUD sie über HTML-Text setzt. Das sieht der Shim nicht.
- **Pack:** **471 Dateien** (Grenze 512), 188 MB, 10 Bündel.
- **Bedarf gemessen:**

  | Lauf | Dateien |
  |---|---|
  | Desktop-Start | 492 |
  | Handy-Start (390 × 844, Touch) | 490 |
  | HN (Kuppel und Viertel) | 541 |

## Prüfung (lokal, derselbe Pack und Shim wie live)

| Lauf | bereit | Konsole | 404 | Kiesel-HUD | Bild |
|---|---|---|---|---|---|
| Desktop 1280 × 800 | 15,0 s | sauber | nur bekannte | ja | [desktop_kiesel.jpg](PRUEFLINK_STAMM_ab0267e5_belege/desktop_kiesel.jpg) |
| Handy 390 × 844, Touch | 15,9 s | sauber | nur bekannte | ja | [handy_kiesel.jpg](PRUEFLINK_STAMM_ab0267e5_belege/handy_kiesel.jpg) |
| Rundgang Start → Kuppel → Viertel | 14,5 s | sauber | nur bekannte | – | `rundgang.json` |

- **Bekannte 404er:** Kartenpack-Manifeste und `/@kfb-audio/…`. Die gibt es nur im Dev-Server.
- **Handy:** Oben überlappen sich Lebensleiste, Karte, Münzreihe und die Knöpfe Play/Vorspulen/Menü/Ton/Zahnrad.
  - Das kommt aus dem Layout, nicht vom Pack.
  - Ob das im Stamm auf echten Handys genauso aussieht, habe ich nicht geprüft; hier ist es Chromium mit Handy-Größe.
- **Nicht geprüft:**
  - Den Live-Link auf claude.ai selbst habe ich nicht geöffnet.
  - Menüs und Gespräche habe ich nicht durchgeklickt. Die Kiesel-Bilder dafür liegen im Pack.

## Veröffentlicht

- Dasselbe Artefakt, Versionen 5–7. Ein Aufruf darf höchstens 64 MB tragen, darum waren es drei.
  - Zuerst gingen 108 alte Dateien raus und 140 neue rein, danach kamen die restlichen neuen Dateien und Bündel.
  - In den Minuten dazwischen war der Link kurz uneinheitlich.
- Die Live-Liste ist 1:1 der Pack: 471 Dateien, Hashes der Bündel gleich.
- `index.html` packt der Dienst wie beim letzten Mal in seine eigene HTML-Hülle.

## Aufräumen

- **Gelöscht:**
  - `dist`
  - Pack-Kopien im Scratchpad
  - die Prüfserver, die sich selbst beendet haben
- **Port 4799:** gehört einer anderen Sitzung (`pult-belege.mjs`), nicht angefasst.
- **Noch da, kann weg:**
  - `~/kfb-ws0/pruef-ab02-wt` (729 MB), mit zwei unversionierten Hilfsskripten für die Handy-Prüfung (`scripts/pruef/_bedarf_m.mjs`, `_verify_m.mjs`)
  - `~/kfb-ws0/pruef-ab02-private` (911 MB)
- **Frei:** 36 GB.
