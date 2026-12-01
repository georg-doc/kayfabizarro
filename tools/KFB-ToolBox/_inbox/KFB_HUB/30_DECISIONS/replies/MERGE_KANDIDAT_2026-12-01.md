# Merge-Kandidat 01.12.2026 · Rückgabe der Integrations-Sitzung an WS0 (Runde 2)

```text
FÜR GEORG
1. Was ist jetzt anders: Ein Prüfstand vereint Spenderwelt mit Apex-Strecken, den Karten-Dungeon und das Kiesel-HUD. Ohne Schalter spielt sich alles wie der heutige Stand.
2. Wo: nur intern, noch nicht veröffentlicht
3. Veröffentlicht: nein, WS0 prüft den Kandidaten zuerst und entscheidet über das Vorrücken
4. Wer macht als Nächstes was: WS0 prüft diesen Kandidaten und rückt den Stamm vor. Die HUD-Sitzung räumt in Runde 3 eine Überdeckung im Kiesel-HUD am Handy auf.
5. Was Georg tun muss: nichts
```

---

**Abschluss 01.12.:** WS0 hat geprüft und `game/integration-r2` per Fast-Forward auf `8ce76037` vorgerückt (V-2478; `git ls-remote` bestätigt). Die Worktree `~/kfb-ws0/merge-wt` ist entfernt; der Zweig bleibt im Repo.

## Zweig und Kopf

- Zweig `merge/stamm-kandidat-2026-12-01` im Repo georg-doc/KFB-Stunt-Car-Race, Kopf **`8ce76037`** (gepusht als Fast-Forward von `a663be52`, `git ls-remote` bestätigt).
- Basis: Stamm `game/integration-r2` @`6b9744a9`. Der Stamm wurde **nicht** vorgerückt; er steht nach dem Push weiter auf `6b9744a9`.
- Worktree: `~/kfb-ws0/merge-wt` (node_modules und src/private als Symlink nach `kfb-mvp`, wie bei stamm-wt). Bestehende Worktrees nicht angefasst.

| Commit | Inhalt | Quelle |
|---|---|---|
| `eb1bdd38` | Merge ws0/spenderwelt-r1 @`f496be36` (Spenderwelt, Apex-Zonen R1–R3, Neon Harbor, Eigene Strecken, Einmündungen R3/R3b, US-Markierung, Sterne ruhiger, Snowbeast R1g) | Auftrag |
| `3b96970e` | Merge wsa-rooms/dungeon-r4 @`8fe7457b` (Crawler R4, Washi-Dungeon-Bedienung, Kampfwand, FPS/TPS) | Auftrag |
| `87757aa3` | Merge hud/kiesel-r8-einbau @`9fdb2f19` (HUD Kiesel R1, `hudkit=kiesel`) | WS0 nachgereicht, bestätigt |
| `a663be52` | Merge hud/kiesel-r8-einbau @`903e3b5c` (HUD Kiesel R2) | WS0 nachgereicht, bestätigt |
| `c2c1fa46` | Merge ws0/spenderwelt-r1 @`66d9526f` (CI-Fixes: Apex-Schicht in der Belegungsordnung, R04-Toleranz 1e-5, apex-gates-check) | WS0 Runde 2 |
| `8ce76037` | **Kleinfix R1**: drei ungeschaltete Kleinfixes hinter `kleinfix=r1` | WS0 Runde 2, eigener Commit |

## Konflikte und inhaltliche Prüfung

- **Keine Konflikte im Text.**
  - dungeon-r4 enthielt die Spenderwelt bis `6997ba49` schon.
  - Kiesel und Dungeon ändern beide `src/flags.js`, `src/hud/minimal/washi.js` und `src/m1/M1Player.jsx`. Die Änderungen betreffen verschiedene Einträge, Git hat sie automatisch zusammengeführt, und beide wirken nebeneinander.
  - Der Nachmerge `66d9526f` fasst nur die Belegungsordnung und drei Tests an.
- Kein `<<<<<<<`/`>>>>>>>` im Baum. Kein Pfad unter `src/private` oder `src/private-gen` im Diff zum Stamm.
- **Schalter-Prüfung** (alle Dateien außerhalb von `dungeon*` gelesen):
  - Dungeon-Verhalten hängt an `DUNGEON_R4`, `DUNGEON_LIVE.host`, `DUNGEON_EGO.active` bzw. `freigabe('dungeon')`.
  - Kiesel hängt an `HUDKIT_KIESEL` und `KIESEL_LOCK.on` (Standard `false`).
  - Die Mündungs-Überlappung im Kampf (`segKapsel muzzleOverlap`) wertet nur `arenaGegner` aus, und nur bei laufender Dungeon-Begegnung.
- **Kleinfix R1 (Auftrag WS0, Punkt 2):** Die drei Änderungen, die ohne Schalter gewirkt hätten, liegen jetzt hinter **`kleinfix=r1`** (englisch `smallfix=r1`).
  - Der Schalter steht in `src/kleinfix.js`: `KLEINFIX = freigabe('kleinfix') || freigabe('dungeon')`. Der Dungeon bekommt die Fixes also weiter automatisch, so wie er geprüft wurde.
  - Ohne beide Schalter ist der Code-Pfad wieder der des Stamms.
  - Eintrag in `src/flags.js` (owner WS0, status aus) und `src/flagsEn.js`.
  - Die drei Fixes:
    1. `src/hud/cardHero.js`: Knopfzeile der Karten-Belohnung über die Breite, Knopf mindestens 44 px (Hochformat).
    2. `src/world/kfbFold.js` mit `src/m1/M1Player.jsx` (Hartgummi): Eine Figur ganz unter einem Prop wird nicht gebremst. `fig()` prüft das nur noch, wenn eine halbe Höhe übergeben wird; M1Player übergibt sie nur mit dem Schalter.
    3. `src/hud/minimal/washi.js`: Die Faust-Taste wählt den Faust-Modus (`null`) statt `'fist'`; im Stamm passiert dabei nichts, weil `FIST = 'boxing'` ist.
- `createPracticals` baut neu, wenn sich die IDs ändern (vorher nur bei anderer Anzahl). Bei den Laternen bleibt das Ergebnis gleich, darum ohne Schalter.

## Testergebnisse (Runde 2, Kopf `8ce76037`)

| Prüfung | Ergebnis |
|---|---|
| `npm run test:static` | grün |
| `racerEnvironmentR05`, `roadResourcesR05`, `test/apex-gates-check.mjs` | **grün** nach `66d9526f` |
| `dungeonR4`, `dungeonCrawlerCore`, `gummiPlatzWechsel`, `kieselStream`, `flagsEn`, `apex-zone-check` | grün |
| `node scripts/ci/run.mjs` | 257 Tests, 252 grün, 2 bekannt rot, **3 Rückfälle, alle Umgebung**, siehe unten. [ci_lauf_r2.log](MERGE_KANDIDAT_2026-12-01_belege/ci_lauf_r2.log) |
| Build `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` | grün, Warnungen identisch zum Stamm |
| Golden Path R1 (Slice-Hash) | **ok**, 25 Schritte, 0 Konsolenfehler, 0 Programme ohne Link. [Kicker](MERGE_KANDIDAT_2026-12-01_belege/golden_path_kicker.jpg) |

Die drei verbleibenden CI-Rückfälle sind auch auf dem Stamm @`6b9744a9` in derselben Worktree rot:

- `test/unit/figures.mjs`
- `test/unit/bombVariantsR1.mjs` (ENOENT `src/private-gen/clown-reference/…`)
- `test/unit/clownBombReferenceR1.mjs` (ENOENT `src/private-gen/clown-reference/…`)

Der Grund ist die Umgebung: `src/private-gen/clown-reference` fehlt in dieser Worktree, im gemeinsamen `kfb-mvp/src/private-gen` liegen nur `fb-motion` und `hud`, und stamm-wt hat gar kein `private-gen`. Auf GitHub laufen diese Tests unter `nurLokal`/`lokalAbweichend`, oder man prüft sie in einer Worktree mit den erzeugten Dateien.

## Browser-Stichproben (Playwright, GPU, `lockf /tmp/kfb_gpu.lock`)

Dungeon-Szenarien liefen auf dem Vite-Dev-Server (`test/scenario/run.mjs`), alle anderen auf dem gebauten Stand (`vite preview`, voller SLICE1-Hash + `debug`, 1280 × 800). Runde 2 auf `8ce76037`:

| Stichprobe | Ergebnis | Seitenfehler | Konsolenfehler | Programme / ohne Link | Beleg |
|---|---|---|---|---|---|
| Standardstart (SLICE1) | bereit nach 14,3 s, Kuppel-Auftakt wie im Stamm | 0 | 2 × 404 Kartenpack-Manifest (auch im Stamm) | 306 / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/standardstart.jpg) |
| `apex=kirishima+airfield+harbor,strassennetz=r1,eigene=baukasten` | bereit nach 26,3 s | 0 | 3 × 404 Manifest | 314 / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/apex_strassennetz_baukasten.jpg) |
| `dungeon=r4,dungeonschatz=r02` FPS (`dungeonego=r1,weapon=blaster`, Forget Utopia, Seed 1337) | **ok**, ganze Runde inkl. Treffer, zurück an der Luke | 0 | 0 | – / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/dungeon_fps_luke.jpg) |
| `dungeon=r4,dungeonschatz=r02` TPS | **ok**, dieselbe Runde | 0 | 0 | – / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/dungeon_tps_luke.jpg) |
| `hudkit=kiesel` Desktop | Kiesel statt Washi | 0 | 3 × 404 Manifest | 316 / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/kiesel_desktop.jpg) |
| `hudkit=kiesel,touch=r1` bei 844 × 390 (Touch, DPR 2) | Kiesel aktiv | 0 | 3 × 404 Manifest | 319 / 0 | [Bild R1](MERGE_KANDIDAT_2026-12-01_belege/kiesel_844x390.jpg) |
| `kleinfix=r1` allein | bereit nach 13,5 s | 0 | 3 × 404 Manifest | 297 / 0 | – |

Die einzigen Konsolenfehler sind die 404 auf `/card-packs/forget_utopia/manifest.json` und `/card-packs/ignore_dystopia/manifest.json`. Sie stehen genauso im Stamm, weil der lokale Build `publicDir: false` hat.

Bilder aus Runde 1 (`a663be52`). Runde 2 ändert am Bild ohne Schalter nichts. Rohdaten: [probe_r2.jsonl](MERGE_KANDIDAT_2026-12-01_belege/probe_r2.jsonl), Runde 1: [probe_nachher.jsonl](MERGE_KANDIDAT_2026-12-01_belege/probe_nachher.jsonl), [probe_querformat.jsonl](MERGE_KANDIDAT_2026-12-01_belege/probe_querformat.jsonl).

## Größe und Ladezeit

| | Stamm `6b9744a9` | Kandidat `8ce76037` |
|---|---|---|
| dist gesamt | 1 421 MB, 4108 Dateien | 1 529 MB, 4186 Dateien (+108 MB; Dungeon-, Apex- und Spender-Assets) |
| JS gesamt | 27,6 MB, gzip 8,14 MB, 379 Dateien | 27,9 MB, gzip 8,25 MB, 382 Dateien |
| Einstiegs-Chunk | 909 KB, gzip 191 KB | 707 KB, gzip 129 KB |
| modulepreload | 37 | 39 |
| Bereit (`__kfbReady`), Standardstart, abwechselnd gemessen (Runde 1) | 15,1 / 15,0 / 14,8 s | 14,3 / 14,5 / 14,5 s |
| 600 Spielschritte (Runde 1) | 17,7 / 17,6 / 17,8 s | 17,4 / 17,3 / 17,6 s |
| Bereit, Runde 2 (Einzelmessung) | – | 14,3 s |

Die Ladezeit habe ich auf beiden gebauten Ständen abwechselnd gemessen, jeweils mit frischem Browser ([Rohdaten](MERGE_KANDIDAT_2026-12-01_belege/ladezeit_abwechselnd.jsonl)). Runde 2 ändert die Größe nicht messbar (JS +1 KB).

## Offene Punkte

1. **CI lokal:** Drei Umgebungs-Rückfälle (`figures`, `bombVariantsR1`, `clownBombReferenceR1`) wegen fehlendem `src/private-gen/clown-reference`. Sie sind schon auf dem Stamm rot, also kein Hindernis für den Kandidaten.
2. **Kiesel-Überdeckung bei 844 × 390** (Rucksack über „Bühne (J)“) → HUD-Sitzung Runde 3 (Safe Area), laut WS0.
3. **Private Assets:** Die Stichproben liefen mit dem gemeinsamen `kfb-mvp/src/private`, unverändert.
   - Dort sind alle 71 Dateien unter `70_HUD/kiesel_r1` vorhanden (inklusive der 13 `por_*.webp`), dazu die Snowbeast-r1g-GLB.
   - Gegen assets/private `26785d1b` fehlen nur Quell- und Belegdateien unter `50_BLENDER/*` und 36 Dateien unter `40_AUDIO/elevenlabs_r1`.
4. **Aufräumen nach der Entscheidung:** Worktree `~/kfb-ws0/merge-wt` (724 MB, dist gelöscht). Freier Platz zuletzt 40 GB.
