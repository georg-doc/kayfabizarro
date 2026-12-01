# Merge-Kandidat 01.12.2026 · Rückgabe der Integrations-Sitzung an WS0 (Runde 2)

```text
FÜR GEORG
1. Was ist jetzt anders: Runde 3 liegt bereit. Was du in der Kayfabrication herstellst, also Lack-Flaschen und Rucksack-Seiten, und dein Fluff bleiben nach dem Neuladen erhalten. Das Kiesel-HUD hat seine dritte Fassung. Ohne Schalter spielt sich alles wie bisher. (Runde 1 und 2 mit Strecken und Dungeon sind schon im Hauptstand.)
2. Wo: nur intern, noch nicht veröffentlicht
3. Veröffentlicht: nein, WS0 prüft den Kandidaten zuerst und entscheidet über das Vorrücken
4. Wer macht als Nächstes was: WS0 prüft Runde 3 und rückt den Stamm vor oder nicht.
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

---

# Runde 3 · Kandidat `merge/stamm-kandidat-2026-12-01b` (Auftrag WS0, 01.12. abends)

## Zweig und Kopf

- Zweig `merge/stamm-kandidat-2026-12-01b`, Kopf **`02fd2bb3`** (neu gepusht, `git ls-remote` bestätigt).
- Basis: Stamm `game/integration-r2` @`8ce76037`. Der Stamm wurde **nicht** angefasst; er steht nach dem Push weiter auf `8ce76037`.
- Worktree: `~/kfb-ws0/merge-wt-b` (node_modules und src/private als Symlink nach `kfb-mvp`).

| Commit | Inhalt |
|---|---|
| `74eec6c2` | Merge ws0/fluff-oekonomie-r1 @`209159f6` (Fluff-Ökonomie R1: Daten `kfb.fluff-economy/1`, Verbrauch und Gutschrift im Ernte-Stand, Rucksack als Spielstand-Teil) |
| `02fd2bb3` | Merge hud/kiesel-r8-einbau @`cf9d09dc` (Kiesel R3 hinter `hudkit=kiesel`, Bühnen-Panel am Handy, Rucksack-Seiten aus der Ökonomie) |

## Konflikte und inhaltliche Prüfung

- **Keine Konflikte im Text.** Kiesel R3 baut auf R2 @`903e3b5c` auf (schon im Stamm) und bringt nur 3 Commits mit. Fluff und Kiesel ändern keine gemeinsame Datei. Kein `<<<<<<<`/`>>>>>>>` im Baum, kein `src/private` im Diff zum Stamm.
- **Fluff-Ökonomie wirkt ohne Schalter, wie bestellt.** Sie greift nur in die Speicherung ein, nicht ins Spielverhalten:
  - Fluff-Verbrauch über `land(i, −n)` und Gutschriften aus Ruinen und Truhen landen in `kfb.save/1`.
  - Der Rucksack wird als Wirt-Teil `rucksack` im Spielstand gemerkt.
  - `HudR5f` bekommt `onSpend` und `bagCap`. Der Holz-HUD-Rucksack stapelt dadurch gleiche Gegenstände; das betrifft nur `hud=wood`.
- **Kiesel R3** hängt an `HUDKIT_KIESEL`. Ausnahme ist `src/world/buehne/buehnePanel.js`, von WS0 freigegeben: Unter 900 px Breite sitzt „Bühne (J)“ bei left 55 px, top 214 px. Am Desktop bleibt es bei left 12 px, top 50 %, wie im Stamm; der Vergleich unten bestätigt das.
- **Private Assets:** Der gemeinsame Ordner `kfb-mvp/src/private` hat alle 1280 Dateien unter `70_HUD` aus assets/private @`cfaebc1b` (washi_r2, kiesel_r1 R3). Nur ein Eintrag mit Anführungszeichen im Pfad fehlt. Den gemeinsamen Ordner habe ich nicht verändert.

## Testergebnisse

| Prüfung | Ergebnis |
|---|---|
| `npm run test:static` (jetzt mit `fluffOekonomie`) | grün |
| `fluffOekonomie`, `harvest`, `save`, `worldSave`, `kieselStream` | grün |
| `node scripts/ci/run.mjs` | 258 Tests, 253 grün, 2 bekannt rot. 3 Rückfälle wie im Stamm (`figures`, `bombVariantsR1`, `clownBombReferenceR1`, alle wegen fehlendem `src/private-gen/clown-reference`). [ci_lauf.log](MERGE_KANDIDAT_2026-12-01_belege/runde3/ci_lauf.log) |
| Build `KFB_SPLIT=1 … vite build --base=./` | grün, Warnungen identisch zum Stamm |
| Golden Path R1 | **ok**, 25 Schritte, 0 Konsolenfehler, 0 Programme ohne Link. [Kicker](MERGE_KANDIDAT_2026-12-01_belege/runde3/golden_path_kicker.jpg) |
| Dungeon FPS (`dungeon=r4,dungeonschatz=r02,dungeonego=r1`) | **ok**, ganze Runde, 0 Konsolenfehler, 0 ohne Link |
| Dungeon TPS | **ok**, ganze Runde, 0 Konsolenfehler, 0 ohne Link |

## Start ohne Schalter: Stamm gegen Kandidat

Beide Stände sind gebaut, jeweils mit voller SLICE1 + `debug`, frischem Speicher und 70 s Spielzeit nach „bereit“. Danach habe ich alle `kfb*`-Einträge im localStorage Pfad für Pfad verglichen.

| | Stamm `8ce76037` | Kandidat `02fd2bb3` |
|---|---|---|
| Programme / ohne Link | 303 / 0 | 303 / 0 |
| Seitenfehler / Konsolenfehler | 0 / 3 (404 Kartenpack-Manifeste) | 0 / 3 (dieselben 404) |
| localStorage-Schlüssel | kfb.spielstand, kfb.rec.last, kfb.cam.r1, kfb.slop-album, kfb-ws1-pool-cache | **gleich** |
| Spielstand-Teile (`kfb.spielstand` › profile.frisch.teile) | position, settings, slopAlbum | position, **rucksack**, settings, slopAlbum |
| Neue Pfade | – | nur `teile.rucksack = { v: 1, seiten: 1, items: [] }` (+41 Byte) |
| Bühnen-Panel Desktop | left 12px, top 50 %, translateY(−50 %) | **gleich** |

Alle anderen Einträge sind strukturgleich. `kfb.rec.last` ist eine Aufnahme, ihre Länge schwankt von Lauf zu Lauf. Rohdaten: [Stamm](MERGE_KANDIDAT_2026-12-01_belege/runde3/standard_stamm.json), [Kandidat](MERGE_KANDIDAT_2026-12-01_belege/runde3/standard_kandidat.json), [Bild](MERGE_KANDIDAT_2026-12-01_belege/runde3/standard_kandidat.jpg).

## Spielstand-Rundreise im echten Spiel

Aufbau: gebauter Stand, volle SLICE1 + `hudkit=kiesel,debug`, frischer Speicher.

- **Gutschrift:** über das Spielereignis `kfb:fluff-gutschrift`, denselben Weg wie bei Ruinen und Truhen: heroic 15, tragic, comic, mystical und forbidden je 3.
- **Bedienung:** alles per Klick im Kiesel-HUD. Fluff-Panel → Kayfabrication → Rezept „Paint“ → „Fill from recipe“ → „Kayfabricate“, zweimal. Danach Rezept „+20 slots“ → „Fill from recipe“ → „Kayfabricate“. Dann Neuladen.

| Schritt | Fluff (HUD) | `kfb.save` fluff / Score | Rucksack im Spielstand |
|---|---|---|---|
| Nach Gutschrift | 3,3,0,15,3,3 | heroic 15 … / 27 | – (noch nicht gesichert) |
| Nach 2× Paint | 3,3,0,3,3,3 | heroic 3 / 27 | Seiten 1, `paint:heroic` ×2 |
| Nach „+20 slots“ | 0,0,0,0,0,0 | alle 0 / 27 | **Seiten 2**, `paint:heroic` ×2 |
| **Nach Neuladen** | **0,0,0,0,0,0** | **alle 0 / 27** | **Seiten 2, `paint:heroic` ×2**; im Spiel ebenso, Rucksack zeigt „1 / 40 slots“ mit Stapel 2 |

**Ergebnis: erhalten**, sowohl am Desktop (1280 × 800) als auch bei 844 × 390 (Touch, `touch=r1`), jeweils 0 Seitenfehler und 0 Konsolenfehler außer den bekannten 404. Der Score bleibt bei 27 und sinkt nicht durch Verbrauch. Belege: [Log Desktop](MERGE_KANDIDAT_2026-12-01_belege/runde3/rundreise_desktop_log.txt), [Rucksack nach Neuladen](MERGE_KANDIDAT_2026-12-01_belege/runde3/rundreise_desktop_rucksack_nach_neuladen.jpg), [Log 844 × 390](MERGE_KANDIDAT_2026-12-01_belege/runde3/rundreise_844x390_log.txt), [Rucksack 844 × 390](MERGE_KANDIDAT_2026-12-01_belege/runde3/rundreise_844x390_rucksack.jpg).

## Kiesel-Stichproben

| Stichprobe | Ergebnis | Seitenfehler | Konsolenfehler | Programme / ohne Link | Beleg |
|---|---|---|---|---|---|
| `hudkit=kiesel` Desktop | Kiesel aktiv | 0 | 2 × 404 Manifest | 304 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/runde3/kiesel_desktop.jpg) |
| `hudkit=kiesel,touch=r1` 844 × 390 | Kiesel aktiv; „Bühne (J)“ sitzt jetzt **unter** dem Rucksack, die Überdeckung aus Runde 2 ist weg | 0 | 3 × 404 Manifest | 304 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/runde3/kiesel_844x390.jpg) |
| `touch=r1` 844 × 390 ohne Kiesel (Washi) | „Bühne (J)“ neben der linken Washi-Leiste statt mittig links | 0 | 2 × 404 Manifest | 308 / 0 | [Bild](MERGE_KANDIDAT_2026-12-01_belege/runde3/washi_844x390_buehne.jpg) |

## Größe und Ladezeit

| | Stamm `8ce76037` | Kandidat `02fd2bb3` |
|---|---|---|
| dist gesamt | 1 529 MB, 4186 Dateien | 1 529 MB, 4192 Dateien (+180 KB) |
| JS gesamt | 27,9 MB, gzip 8,25 MB, 382 Dateien | 27,96 MB, gzip 8,27 MB, 382 Dateien (+38 KB) |
| Einstiegs-Chunk | 707 KB, gzip 129 KB | 707 KB, gzip 129 KB |
| M1World | 3034 KB | 3043 KB |
| Bereit (`__kfbReady`), abwechselnd gemessen | 15,0 / 14,1 / 14,3 s | 14,5 / 14,4 / 14,3 s |
| 600 Spielschritte | 17,9 / 17,2 / 17,2 s | 17,6 / 17,3 / 17,2 s |

[Rohdaten Ladezeit](MERGE_KANDIDAT_2026-12-01_belege/runde3/ladezeit_abwechselnd.jsonl)

## Offene Punkte Runde 3

1. **CI lokal:** Drei Umgebungs-Rückfälle wie in Runde 2. Sie sind schon auf dem Stamm rot, also kein Hindernis.
2. **Ungeschaltet, von WS0 so gewollt:**
   - der Spielstand-Teil `rucksack` samt Speichern von Verbrauch und Gutschrift;
   - „Bühne (J)“ unter 900 px Breite auch im Washi-HUD an neuer Stelle. Im Washi-Querformat liegt die Taste damit neben statt auf der linken Leiste.
3. **Aus der Fluff-Rückgabe, unverändert offen** (siehe FLUFF_OEKONOMIE_R1.md):
   - Aufgehobene Fundstücke liegen nach dem Neuladen wieder in der Welt (Doppeln möglich).
   - Lackieren am Fahrzeug fehlt noch (WSA Kickoff b646).
   - Der Seltenheits-Bias ist noch nicht an die Welt angeschlossen.
4. Die Lack-Flasche zeigt im Rucksack noch das Platzhalterbild „paint“ (Kiesel-Entwurf).
5. **Aufräumen nach der Entscheidung:** Worktree `~/kfb-ws0/merge-wt-b` (dist gelöscht).
