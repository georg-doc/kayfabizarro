# Merge-Kandidat 02.12.2026 · Rückgabe der Integrations-Sitzung an WS0 (Runde 4)

```text
FÜR GEORG
1. Was ist jetzt anders: Runde 4 liegt bereit.
   - Die Kuppel ist keine Startzone mehr, sie steht jetzt draußen im Gelände.
   - In den Vierteln erscheinen kurze Sprüche an den Hauswänden.
   - Der Kampf im Dungeon lässt sich auf dem Handy mit den Daumen spielen.
   - Im Kiesel-HUD sprechen die Figuren mit Knete-Büsten.
   - Mehrere gleiche Lack-Flaschen liegen im Rucksack auf einem Platz.
   - Das Ziel „Stage“ ist aus der Zielliste verschwunden.
   - Die Agenten-Anzüge haben den sauberen Kragen.
   - Die Waffen im Rucksack sind jetzt Knete-Bilder.
2. Wo: nur intern, noch nicht veröffentlicht
3. Veröffentlicht: nein, WS0 prüft den Kandidaten zuerst und entscheidet über das Vorrücken
4. Wer macht als Nächstes was: WS0 prüft Runde 4 und rückt den Stamm vor oder nicht. Kiesel R4 (Ruf-Menü im Gespräch) kommt in Runde 5.
5. Was Georg tun muss: nichts
```

---

**Abschluss 02.12.:** WS0 hat geprüft. Mit Georgs Zustimmung ist `game/integration-r2` per Fast-Forward auf `698c1bc4` vorgerückt; `git ls-remote` bestätigt das.
- **Startruckeln:** Die HN-Sitzung baut R1c, der Kern lädt dann erst bei Bedarf.
- **„Bühne (J)“:** kommt in Runde 5 als Kleinfix weg.
- **HN-Viertel, 38 fps:** Die Messung auf dem Mac mini steht in der Warteschlange von WSB.
- **Dungeon-Szenario mit `#debug`:** von WS0 so angenommen.
- **Worktree:** `merge-wt-c` bleibt für Runde 5 stehen.

## Zweig und Kopf

- Zweig `merge/stamm-kandidat-2026-12-02` im Repo georg-doc/KFB-Stunt-Car-Race.
  - Kopf **`698c1bc4`**, gepusht; `git ls-remote` bestätigt den Kopf.
- Basis: Stamm `game/integration-r2` @`02fd2bb3`.
  - Der Stamm ist **nicht** vorgerückt; laut `ls-remote` steht er weiter auf `02fd2bb3`.
- Worktree: `~/kfb-ws0/merge-wt-c`.
  - `node_modules` ist ein Symlink nach `kfb-mvp`.
  - `src/private` ist ein eigenes Overlay, siehe unten.
  - Vorhandene Worktrees habe ich nicht angefasst.

| Commit | Inhalt |
|---|---|
| `fb332252` | Merge hud/kiesel-r8-einbau @`c8d341e0`: Lack-Flasche, Zähler-Fix, ICON_KNETE (Knete-Icons, Büsten-Porträts, Knete-Knöpfe) |
| `ee8c9991` | Merge wsa-rooms/dungeon-r4 @`1d54a408`: Handy-Kampf-HUD R10d |
| `74c60fdf` | Merge ws0/fluff-oekonomie-r1 @`1697d6a6`: addItem zählt Plätze |
| `7c4bbe50` | Merge ws0/hypernorm-r1 @`478a6616`: Kern-Atlas, `startdome=0` und `hn=r1` in SLICE1, Neurendern, Ticker-API |
| `a035e089` | Merge ws0/umgebung-r1 @**`7fd6f2a5`**: R1c, nachgereicht statt `15c1550c`; Schalter aus |
| `b3bae15c` | Merge ws0/pack-r2 @`6283dfc5`: Prüflink-Pack R2 |
| `7a99f3fe` | Kiesel `readBag` zählt über `fluffOekonomie.rucksackBelegt`, damit es eine Zählung gibt |
| `698c1bc4` | WS0-Kleinfixes: Ziel „Stage“ entfernt; FB-Kragen R1b (AG1–AG3 → r7d, BLOB-sha256) |

- **Nicht genommen:**
  - Kiesel @`3d344ed3` (R4 = Claude Design R12c) mit Pin `11ad9b66` kam, nachdem die HUD-Linie schon gemergt war. Mit WS0 abgestimmt: kommt in Runde 5.
  - Privat-Pin bleibt `02ee727d`.

## Konflikte und wie ich sie gelöst habe

- **Kiesel → Stamm, `M1World.jsx`:** nur Importe.
  - Die Dungeon-Importe (`dungeonEgo`, `dungeonR4Host`) und `knetShot` bleiben nebeneinander.
- **Dungeon → Kiesel: Kiesel-Dateien (add/add).**
  - dungeon-r4 brachte eine eigene Kopie von `HudKiesel.jsx`, `kieselAssets.js` und `kieselStyle.js` mit. Die Kopie stammt nachweislich vom Kiesel-Stand `cf9d09dc` (kleinster Abstand).
  - Maßgeblich ist `c8d341e0`. Das reine R10d-Delta (`cf9d09dc` → dungeon) habe ich per Dreiwege-Merge daraufgelegt. Doppelte Fassungen gibt es nicht.
  - **`kieselAssets`:** `HUDKIT_KIESEL` gilt zusätzlich bei `DUNGEON_MOBILE_INPUT`. Das braucht `dungeon=r4` und ein Touch-Gerät, und `touch=0` schaltet es ab.
  - **`kieselStyle`:** `NUM` und `LBL` nutzen ausgeschriebene Schrift-Eigenschaften (R10d).
  - **`HudKiesel`:** Ein Block war echt im Konflikt.
    - Die Rezeptzeile „Paint“ kommt von Kiesel und zeigt das Lack-Flaschen-Bild.
    - Die Zeile „+20 slots“ kommt von R10d und hat die ausgeschriebene Schrift; sonst sind beide Seiten gleich.
  - `mobileCombat.js` ist neu dazugekommen.
- **Dungeon → Kiesel, `cardHero.js`:** Die `KLEINFIX`-Struktur aus Runde 2 bleibt.
  - Der R10d-Kartenblock (Hochformat-Karte mit „NEW CARD“ und Pille „Fluffy!“) sitzt im `KLEINFIX`-Zweig, denn `dungeon=r4` schaltet KLEINFIX ein.
  - Die Lage der Zeile folgt im KLEINFIX-Zweig den R10d-Abständen. Ohne Schalter läuft der alte Zweig unverändert.
- **Dungeon → Kiesel, `M1Player.jsx`:** Der `KLEINFIX`-Import bleibt; `KIESEL_LOCK` haben beide Seiten.
- **Fluff, Hypernorm, Umgebung, Pack:** ohne Konflikt.
- **Prüfung am Baum:**
  - Keine Konfliktmarker.
  - Kein Pfad unter `src/private` im Diff zum Stamm.
  - `git status` ist sauber.
- **Schalter:** Die übrigen R10d-Änderungen hängen an `DUNGEON_MOBILE_INPUT`, `DUNGEON_LIVE.host` oder `HUDKIT_KIESEL`: Touch-Steuerung, Eingabestart, HudClay-Radiotasten, Minimal-HUD-Wirt, Spieler-Leben im Dungeon.
- **Ohne Schalter ändert sich** (so in den Zweigen gewollt):
  1. Ziel „Stage“ fehlt in der Zielliste (WS0-Kleinfix). Ohne Kartenziel gilt das erste Ziel der Liste.
  2. Waffenbilder im Rucksack sind die Knete-Heros (`knetShot`, Kiesel-Zweig); fehlt ein Bild, bleibt das Modell-Thumbnail.
  3. Hypernorm: Eine Kuppel steht im Gelände, am Start etwa 600 m entfernt und pausiert. Echo-Tafeln in Vierteln und an der Kuppel.
  4. MiB-Agenten AG1–AG3 tragen die r7d-Anzüge mit sauberem Kragen.
  5. Der Kartenflug bekommt Titel und Deck mit (R10d `rewardCard`); sichtbar wird das nur in der Handy-Karte.

## WS0-Kleinfixes und Rucksack-Zählung

- **Ziel „Stage“:**
  - aus `HUD_GOALS` in `M1World.jsx` entfernt;
  - Vorgabe ohne Kartenziel ist jetzt `HUD_GOALS[0].id` statt `'stage'`;
  - der Kommentar zu `goal=0` ist angepasst.
  - Der Knopf **„Bühne (J)“** links (Bühnen-Panel) ist eine eigene Sache und steht weiter da (siehe Offene Punkte).
- **FB-Kragen R1b:** in `src/npc/mibCast.js`
  - Glob und `BODIES` für AG1, AG2 und AG3 auf `r7d`;
  - `BLOB` auf die sha256 aus `WSB_FB_KRAGEN_R1/SHA256SUMS.txt`: AG1 `5fa574d0…`, AG2 `000d3fc3…`, AG3 `344d6fd0…`;
  - Quelle: `wsb/fb-kragen-r1b` @`544249e2`, im Pin `02ee727d` enthalten;
  - die AG2-Datei im Overlay habe ich per sha256 nachgeprüft.
  - `src/data/characters/agent.character.json` nennt noch `r7c` als Quelle. Das ist eine Beschreibungsdatei, nicht im Auftrag, und kein Test stößt sich daran.
- **Rucksack:** `readBag` im Kiesel-HUD
  - zählt jetzt über `rucksackBelegt(Waffen, Items)` aus `fluffOekonomie.js`;
  - gruppiert Stapel mit derselben Regel (`bagKey`: key, sonst id; ohne beides ein eigener Platz). Vorher galt `key || lootId || id || n`.
  - Lack-Flaschen und Fundstücke tragen alle einen `key`, die Anzeige bleibt also gleich.

## Private Assets

- Der gemeinsame Checkout `kfb-mvp/src/private` steht auf `b2e3e567`, einem Vorfahren des Pins, und hat fremde, nicht committete Zugänge. Ich habe ihn nicht angefasst.
- Von 6071 Änderungen bis zum Pin fehlten dort 5029 Dateien. **142** davon spricht der Code an: Glob- und Pfadabgleich über `src/`, darunter AG r7d, `powerup.png`, `heal.webp`, Alien-Biom, Montage und Roboarm.
- **Overlay für meine Worktree** (34 MB):
  - alles als Symlink auf den gemeinsamen Checkout;
  - nur diese 142 Dateien echt aus `02ee727d` geschrieben (`git cat-file`).
- Die Knete-Icons und Büsten lagen im gemeinsamen Checkout schon vor.

## Tests

- `npm run test:static`: **grün** (rc 0, kein FAIL), darin `PASS flags` und `PASS flagsEn` (266 Schalter, 276 Einträge).
- Einzeln gelaufen:
  - `test/unit/fluffOekonomie.mjs`: PASS, mit `rucksackNichtVollBei20Items` und `rucksackVollBei20Plaetzen`;
  - `test/unit/kieselStream.mjs`: ok.
- Build `KFB_SPLIT=1 … vite build --base=./`: Kandidat und Stamm-Basis beide rc 0.
- Szenarien, Dev-Server mit GPU, alle **ok**, jeweils 0 Konsolenfehler:
  - `golden-path-r1`: 25 Schritte;
  - `dungeon-integration-fps`: 8 Schritte;
  - `dungeon-integration-tps`: 8 Schritte;
  - Dungeon am Handy: 42 Schritte, siehe unten.
- CI `scripts/ci/run.mjs`: 259 Tests, **254 grün**, 2 bekannt rot, 3 Rückfälle. Die Browser-Tests (28) hat die CI ausgelassen.
  - Rückfälle: `figures`, `bombVariantsR1`, `clownBombReferenceR1`.
  - Es sind dieselben drei wie in Runde 1–3 und im Stamm. Sie kommen von der Umgebung, weil die erzeugten Dateien unter `src/private-gen` in Worktrees fehlen.
  - Die Änderungen der CI unter `test/evidence` habe ich zurückgesetzt.

## Aufnahmen (SLICE1_HASH + `hosttest`, jedes Bild angesehen)

Belege: `MERGE_KANDIDAT_2026-12-02_belege/`

1. **Start ohne Kuppel** (`1_start_stamm.jpg`, `1_start_kandidat.jpg`; gebaute Stände, 1280 × 720, `tod=12`).
   - Beide Bilder sind gleich; der Kandidat zeigt keine Kuppel.
   - In der Zielliste fehlt „Stage 560 m“.
   - `__kfbMindSphere`: im Stamm nicht vorhanden; beim Kandidaten 599 m entfernt, Engine `aus` (Frustum-Pause).
2. **Kuppel im Gelände** (`2_kuppel_fern.jpg`, `2_kuppel_nah.jpg`, Belegskript `test/_hn-r1b.mjs` des Hypernorm-Zweigs).
   - Sprung `kuppel:mindscape-1`, FB läuft darauf zu.
   - Echo auf der zugewandten Seite („Create.“, „Paint for Humanity.“).
   - Engine `läuft`, 60 fps, p95 19,8 ms.
3. **HN-Viertel** (`3_hn_viertel.jpg`, `3_hn_viertel_nah.jpg`): Fassaden-Echo als ein Aufkleber am Haus `vault-1`.
   - Bildzeit im Viertel: p50 26,9 ms, p95 39,7 ms, 38 fps.
   - In der Nahansicht der freien Prüfkamera verdeckt ein Ampelmast zwei Buchstaben.
4. **Dungeon am Handy** (`4_dungeon_handy_*.jpg`, 844 × 390, Touch). Szenario `dungeon-r10-mobile` mit SLICE1 statt `slice,debug`.
   - Der Läufer braucht `#debug`, denn `window.__kfbInput` gibt es nur dort, nicht mit `hosttest`. Deshalb liefen SLICE1, `hosttest` und `debug`; der erste Lauf nur mit `hosttest` brach in Schritt 10 genau daran ab.
   - 42 Schritte ok.
   - Daumen-Feld mit Trefferflächen links und rechts, Kiesel-HUD 4/20.
   - Hochformat-Karte „The Core Question“ mit „NEW CARD“ und „Fluffy!“-Pille.
5. **Kiesel-Rucksack** (`5_kiesel_rucksack_desktop.jpg`, `…_quer.jpg`; gebauter Stand, `hudkit=kiesel`).
   - Fluff gutgeschrieben, zweimal Paint per Klick.
   - Zu sehen: „5 / 20 slots · page 1 of 2“; Heroic paint als **ein Stapel ×2**.
   - Seite 2 ist die gesperrte Vorschau („20 more slots“).
6. **Gespräch mit Büsten-Porträt** (`6_gespraech_agent_*.jpg`, `6_gespraech_king_*.jpg`), geöffnet über `__kfbKiesel.talk(figur)` mit dem Prüfgespräch.
   - Porträts `por_agent` (r1c-Büste) und `por_king_kayfabian` aus Knete.
   - Desktop und 844 × 390.

**Fehler:** In allen Läufen 0 Seitenfehler. 3 Konsolenfehler je Seite, alle `404 /card-packs/{forget_utopia,ignore_dystopia}/manifest.json`; der Stamm hat sie genauso.

## Bildzeit am Start: Stamm gegen Kandidat

Gebaute Stände, je eigener SLICE1, `tod=12,drivepanel=0,mute,hosttest`, 1280 × 720, drei Runden abwechselnd. Nach dem Start 10 s Ruhe, dann zwei Fenster mit je 300 Frames.

| | bereit (s) | Fenster 1: Median / p95 / Bilder > 33 ms | Fenster 2: Median / p95 / > 33 ms | Programme |
|---|---|---|---|---|
| Stamm | 13,8 · 13,0 · 13,0 | 16,5–16,9 / 22,6–27,2 / 2–3 | 16,6–16,7 / 18,9–19,5 / 0 | 304–320 |
| Kandidat | 14,1 · 15,6 · 14,5 | 16,6–16,9 / 28,7–38,7 / 13–17 | 16,6–16,7 / 19,3–19,7 / 0 | 311–314 |

- Im Dauerlauf sind beide gleich (Median 16,7 ms = 60 fps, keine Hänger).
- Im ersten Fenster nach dem Start hat der Kandidat 13–17 Hänger statt 2–3, und er ist rund 1 s später bereit. Das passt zum Nachladen von HN-Kern und Pool (`hn=r1`), ist aber nicht einzeln gemessen.

## Größe

| | Stamm `02fd2bb3` | Kandidat `698c1bc4` |
|---|---|---|
| dist gesamt | 1 568 584 KB, 4259 Dateien | 1 579 460 KB, 4376 Dateien (+10,6 MB, vor allem HN-Pool-Atlas) |
| JS | 28 661 KB in 382 Dateien, gzip 8484 KB | 28 734 KB in 390 Dateien, gzip 8505 KB (+73 KB, gzip +21 KB) |
| Einstieg | 707 KB, gzip 129 KB | 707 KB, gzip 130 KB |
| modulepreload | 39 | 41 |

## Offene Punkte

- **Stamm vorrücken:** WS0 entscheidet über `698c1bc4`.
- **„Bühne (J)“:** Das Ziel „Stage“ ist weg, der Knopf „Bühne (J)“ des Bühnen-Panels steht im Washi- und Kiesel-HUD weiter da. Soll er auch weg, braucht es einen eigenen Auftrag.
- **Hänger nach dem Start:** Im ersten Fenster nach dem Start hat der Kandidat 13–17 Hänger über 33 ms (Stamm 2–3). Ein Kandidat für den Hypernorm-Zweig.
- **HN-Viertel:** 38 fps, p95 39,7 ms. Fassaden-Echo in der Nahansicht teils hinter einem Ampelmast; das ist die freie Prüfkamera, nicht die Spielerkamera.
- **`agent.character.json`:** nennt weiter `r7c`, könnte mitgezogen werden.
- **Prüfzugang Dungeon-Szenario:** Der Läufer braucht `#debug` für `__kfbInput`. Mit nur `hosttest` bricht `dungeon-r10-mobile` ab. Abhilfe wäre, `__kfbInput` auch bei `hosttest` zu setzen (`src/input/start.js`).
- **Runde 5:** Kiesel R4 @`3d344ed3` mit Pin `11ad9b66`.
- **Abräumen:** Die Build-Ausgaben (beide `dist`) und die Basis-Worktree `merge-wt-c-base` sind abgeräumt. `merge-wt-c` bleibt bis zur Entscheidung von WS0.
