# Merge-Kandidat 01.12.2026 · Rückgabe der Integrations-Sitzung an WS0

```text
FÜR GEORG
1. Was ist jetzt anders: Ein Prüfstand vereint Spenderwelt mit Apex-Strecken, den Karten-Dungeon und das Kiesel-HUD. Ohne Schalter spielt sich alles wie der heutige Stand.
2. Wo: nur intern, noch nicht veröffentlicht
3. Veröffentlicht: nein, WS0 prüft den Kandidaten zuerst und entscheidet über das Vorrücken
4. Wer macht als Nächstes was: WS0 prüft diesen Kandidaten und rückt den Stamm vor oder nicht. Die zwei roten Straßentests kommen aus der Spenderwelt, darum kümmert sich WS0.
5. Was Georg tun muss: nichts
```

---

## Zweig und Kopf

- Zweig `merge/stamm-kandidat-2026-12-01` im Repo georg-doc/KFB-Stunt-Car-Race, Kopf **`a663be52`** (gepusht, `git ls-remote` bestätigt).
- Basis: Stamm `game/integration-r2` @`6b9744a9`. Der Stamm wurde **nicht** vorgerückt; er steht nach dem Push weiter auf `6b9744a9`.
- Worktree: `~/kfb-ws0/merge-wt` (node_modules und src/private als Symlink nach `kfb-mvp`, wie bei stamm-wt). Bestehende Worktrees nicht angefasst.

Vier Merge-Commits (`--no-ff`). WS0 kann die Kiesel-Merges einzeln abtrennen.

| Commit | Inhalt | Quelle |
|---|---|---|
| `eb1bdd38` | ws0/spenderwelt-r1 @`f496be36` (Spenderwelt, Apex-Zonen R1–R3, Neon Harbor, Eigene Strecken, Einmündungen R3/R3b, US-Markierung, Sterne ruhiger, Snowbeast R1g) | Auftrag |
| `3b96970e` | wsa-rooms/dungeon-r4 @`8fe7457b` (Crawler R4, Washi-Dungeon-Bedienung, Kampfwand, FPS/TPS) | Auftrag |
| `87757aa3` | hud/kiesel-r8-einbau @`9fdb2f19` (HUD Kiesel R1, `hudkit=kiesel`) | nachgereicht per Sitzungsnachricht „WS0 → Merge-Kandidat“ |
| `a663be52` | hud/kiesel-r8-einbau @`903e3b5c` (HUD Kiesel R2) | nachgereicht per zweiter Sitzungsnachricht |

Hinweis: Die Kiesel-Aufträge kamen nicht von Georg, sondern als Nachricht der Sitzung „KFB Open World Visual Terrain Recovery Lab“, die mit „WS0“ zeichnet. Weil sie nur hinter `hudkit=kiesel` wirken, habe ich sie als eigene, abtrennbare Merges aufgenommen. Falls das nicht von WS0 kam: Kopf `3b96970e` ist der Kandidat ohne Kiesel.

## Konflikte und inhaltliche Prüfung

- **Textuelle Konflikte: keine.** dungeon-r4 enthielt die Spenderwelt bis `6997ba49` schon; neu war nur der Snowbeast-Commit (3 Dateien, keine Überschneidung). Kiesel überschneidet sich mit dem Dungeon in `src/flags.js`, `src/hud/minimal/washi.js` und `src/m1/M1Player.jsx`. Git hat sie automatisch gemischt; inhaltlich laufen sie nebeneinander, weil sie verschiedene Einträge oder Zeilen betreffen.
- Kein `<<<<<<<`/`>>>>>>>` im Baum (`git grep` leer). Kein Pfad unter `src/private` oder `src/private-gen` im Diff zum Stamm.
- **Schalter-Prüfung** (alle Dateien außerhalb von `dungeon*` gelesen): Dungeon-Verhalten hängt an `DUNGEON_R4`/`DUNGEON_LIVE.host`/`DUNGEON_EGO.active` bzw. `freigabe('dungeon')`, Kiesel an `HUDKIT_KIESEL`/`KIESEL_LOCK.on` (Standard `false`). Die Mündungs-Überlappung im Kampf (`segKapsel muzzleOverlap`) wertet nur `arenaGegner` mit aktiver Dungeon-Begegnung aus.
- **Drei kleine Änderungen wirken auch ohne Schalter.** Ich habe sie gelassen; WS0 entscheidet:
  1. `src/hud/cardHero.js`: Die Knopfzeile unter der Karten-Belohnung spannt jetzt über die Breite (16 px Rand), Knopf mindestens 44 px. Das ist der Hochformat-Fix aus dem Rooms-Zweig. Am Desktop steht der Knopf weiter mittig, wenn die Karte mittig sitzt.
  2. `src/world/kfbFold.js` (Hartgummi `gummi=1`, im Standard-Hash): Eine Figur ganz **unter** einem Prop (Kapseloberkante unter Prop-Unterkante) wird nicht mehr gebremst. Das ist ein Fehlerfix.
  3. `src/hud/minimal/washi.js waehleWaffe`: Die Faust-Taste wählt jetzt `null` (= Faust). Vorher lief `'fist'` ins Leere, weil `FIST = 'boxing'`. Auch das ist ein Fehlerfix.
- `createPracticals` baut neu, wenn sich die IDs ändern (vorher nur bei anderer Anzahl). Bei den Laternen bleibt das Ergebnis gleich.

## Testergebnisse

| Prüfung | Ergebnis |
|---|---|
| `npm run test:static` | grün (vor und nach dem Merge; nach dem Kiesel-R2-Merge erneut grün) |
| Neue Einheitstests `dungeonR4`, `dungeonCrawlerCore`, `kieselStream`, `apex-zone-check` | grün |
| `test/apex-gates-check.mjs` | **rot**, schon auf `ws0/spenderwelt-r1` @`f496be36` selbst (`W.roads.spurs()` findet `spur:<gate>` nicht, TypeError). Kein Merge-Effekt. |
| `node scripts/ci/run.mjs` | 257 Tests, 250 grün, 2 bekannt rot, **5 Rückfälle**, siehe unten. Log: [ci_lauf.log](MERGE_KANDIDAT_2026-12-01_belege/ci_lauf.log) |
| Build `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` | grün; Warnungen identisch zum Stamm (2× `new URL('./', import.meta.url)`) |
| Golden Path R1 (`test/scenario/golden-path-r1.json`, Slice-Hash) | **ok**, 25 Schritte, 0 Konsolenfehler, 0 Programme ohne Link. [Kicker](MERGE_KANDIDAT_2026-12-01_belege/golden_path_kicker.jpg) |

CI-Rückfälle im Einzelnen:

- Diese drei sind **auch auf dem Stamm @`6b9744a9` in derselben frischen Worktree rot**. Das liegt an der Umgebung: `src/private-gen` fehlt in der neuen Worktree. Auf GitHub oder in einer eingerichteten Worktree prüfen.
  - `test/unit/figures.mjs` (`stageCardsPass, bodiesByteIdentical`)
  - `test/unit/bombVariantsR1.mjs` (ENOENT `src/private-gen/clown-reference/KFB_HUD_Grenade.r2.glb`)
  - `test/unit/clownBombReferenceR1.mjs` (ENOENT `…/KFB_HUD_Bomb.r2.glb`)
- Diese zwei sind **echt rot und kommen aus ws0/spenderwelt-r1**: auf dem Stamm grün, auf `f496be36`, `6997ba49` und `c47a4b58` rot.
  - `test/unit/racerEnvironmentR05.mjs`: In `endlessTerrain.js` registriert der Stamm jetzt die Schicht `occ.add('apex', …)`, sie fehlt aber in `ORDNUNG.schichten` (`src/modules/umgebung/ordnung/belegung.mjs`). Seit Apex R3 `b1518972` oder früher.
  - `test/unit/roadResourcesR05.mjs`: Die Einmündung R3 (`c47a4b58`) ändert die Kreuzungsnetze; der Test vergleicht noch mit dem festgehaltenen R04-Stand.
  - Beide habe ich nicht repariert. Wo die Apex-Schicht in der Belegungsordnung steht und ob die R04-Netze neu festgehalten werden, entscheidet der Zweigbesitzer (WS0).

## Browser-Stichproben (Playwright, GPU, `lockf /tmp/kfb_gpu.lock`)

Dungeon-Szenarien liefen auf dem Vite-Dev-Server (`test/scenario/run.mjs`), alle anderen auf dem gebauten Stand (`vite preview`, voller SLICE1-Hash + `debug`, 1280 × 800).

| Stichprobe | Ergebnis | Seitenfehler | Konsolenfehler | Programme / ohne Link | Beleg |
|---|---|---|---|---|---|
| Standardstart (SLICE1) | bereit, Kuppel-Auftakt wie im Stamm | 0 | 2–3 × 404 Kartenpack-Manifest (auch im Stamm) | 268–293 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/standardstart.jpg) |
| `apex=kirishima+airfield+harbor,strassennetz=r1,eigene=baukasten` | bereit nach 31,6 s, 2,76 Mio Dreiecke, 1209 Draw Calls (Standard: 0,41–0,76 Mio, 232–562) | 0 | 4 × 404 Manifest | 314 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/apex_strassennetz_baukasten.jpg) |
| `dungeon=r4,dungeonschatz=r02` FPS (`dungeonego=r1,weapon=blaster`, Forget Utopia, Seed 1337) | **ok**, ganze Runde inkl. Treffer, zurück an der Luke | 0 | 0 | – / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/dungeon_fps_luke.jpg) |
| `dungeon=r4,dungeonschatz=r02` TPS | **ok**, dieselbe Runde | 0 | 0 | – / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/dungeon_tps_luke.jpg) |
| `hudkit=kiesel` Desktop | Kiesel statt Washi (`__kfbKiesel` da, Washi aus) | 0 | 3 × 404 Manifest | 302 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/kiesel_desktop.jpg) |
| `hudkit=kiesel,touch=r1` bei 844 × 390 (Touch, DPR 2) | Kiesel aktiv, Touch-Bedienung rechts | 0 | 3 × 404 Manifest | 314 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/kiesel_844x390.jpg) |

Die einzigen Konsolenfehler sind die 404 auf `/card-packs/forget_utopia/manifest.json` und `/card-packs/ignore_dystopia/manifest.json`. Sie stehen genauso im Stamm, weil der lokale Build `publicDir: false` hat.

Bei der Kiesel-Stichprobe im Querformat fiel mir auf: Links überdeckt der Rucksack (0/20) die Taste „Bühne (J)“. Das Licht-Panel und die Marke „Console: missing“ sind reine Debug-Anzeigen (`debug`), auch im Stamm.

Rohdaten: [probe_nachher.jsonl](MERGE_KANDIDAT_2026-12-01_belege/probe_nachher.jsonl), [probe_querformat.jsonl](MERGE_KANDIDAT_2026-12-01_belege/probe_querformat.jsonl).

## Größe und Ladezeit

| | Stamm `6b9744a9` | Kandidat `a663be52` |
|---|---|---|
| dist gesamt | 1 421 MB, 4108 Dateien | 1 529 MB, 4186 Dateien (+108 MB; Dungeon-, Apex- und Spender-Assets) |
| JS gesamt | 27,6 MB, gzip 8,14 MB, 379 Dateien | 27,9 MB, gzip 8,25 MB, 382 Dateien |
| Einstiegs-Chunk | 909 KB, gzip 191 KB | 707 KB, gzip 129 KB |
| modulepreload | 37 | 39 |
| Größte Chunks | M2Car 3742 KB, M1World 3070 KB | M2Car 3885 KB, M1World 3034 KB |
| Bereit (`__kfbReady`), Standardstart, abwechselnd gemessen | 15,1 / 15,0 / 14,8 s | 14,3 / 14,5 / 14,5 s |
| 600 Spielschritte | 17,7 / 17,6 / 17,8 s | 17,4 / 17,3 / 17,6 s |

Die Ladezeit habe ich auf beiden gebauten Ständen abwechselnd gemessen, jeweils mit frischem Browser ([Rohdaten](MERGE_KANDIDAT_2026-12-01_belege/ladezeit_abwechselnd.jsonl)). Die erste Einzelmessung am Vormittag streute unter Last zwischen 39 und 109 s und taugt nicht zum Vergleich.

## Offene Punkte für WS0

1. **Zwei echte CI-Rückfälle aus ws0/spenderwelt-r1:** `racerEnvironmentR05` (Apex-Schicht fehlt in der Belegungsordnung) und `roadResourcesR05` (R04-Pins nach Einmündung R3). Dazu kommt `test/apex-gates-check.mjs`, der rot ist und in keiner CI-Kette steht. Vor dem Vorrücken reparieren oder in `scripts/ci/bekannt.json` aufnehmen.
2. **Drei ungeschaltete Kleinänderungen** (Karten-Belohnungsknopf, Hartgummi unter Props, Faust-Taste im Washi): übernehmen oder hinter einen Schalter legen.
3. **Kiesel-Merges:** bestätigen, dass sie wirklich von WS0 beauftragt waren. Sonst ist `3b96970e` der Kandidat ohne Kiesel.
4. **Private Assets:** Die Stichproben liefen mit dem gemeinsamen `kfb-mvp/src/private` (HEAD `b2e3e567` plus vorbereitete Änderungen einer anderen Sitzung). Gegen assets/private `26785d1b` fehlen dort nur Quell- und Belegdateien unter `50_BLENDER/*` und 36 Dateien unter `40_AUDIO/elevenlabs_r1`. Alle 71 Dateien unter `70_HUD/kiesel_r1` (inklusive der 13 `por_*.webp`) und der Snowbeast-r1g-GLB sind vorhanden. Den gemeinsamen Checkout habe ich nicht verändert.
5. Die Kiesel-Überdeckung links bei 844 × 390 (Rucksack über „Bühne (J)“) an den Kiesel-Besitzer geben.
6. Aufräumen nach der Entscheidung: Worktree `~/kfb-ws0/merge-wt` (724 MB, dist gelöscht). Freier Platz zuletzt 40 GB.
