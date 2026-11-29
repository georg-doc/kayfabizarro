# RETURN R1 · Start schlank (WS0, 25.11.2026)

Zweig `ws0/start-schlank-r1` (ab `game/integration-r2` @f341b984), Commit `0b395359`. Gepusht, nicht gemergt. Keine Kritik-Runde; Gate sind Messwerte, Negativliste, Geräte-Stills.

## Kurz
- Standard-Start (Welt): **103,5 → 48,8 MB** bis `kfb:ready` (50 Mbit, kalt), Zeit **22,7 → 11,6 s**. Ziel „höchstens ein Drittel“ (34,5 MB) **nicht erreicht**: 47 %.
- Mit `startraum=r1` (Infinite Room): **14,6 MB (14 %)** bis „Raum bereit“, **4,1 s** (50 Mbit kalt), 1,9 s ungedrosselt. Die Welt lädt erst nach dem Portal. Ziel erreicht.
- Negativliste als Test grün (`test/start-schlank.mjs`), Kurzlink-Token grün, Stills durch das Gate.

## 1 · Messung (lokal, `KFB_SPLIT=1 --base=./`, `KFB_CARDPACK=1` wie die Stage, statischer Server mit gzip, Metal, GPU-Sperre)
Werkzeug `scripts/site/start-messung.mjs` (Bytes = `encodedDataLength` aller bis `kfb:ready` abgeschlossenen Anfragen, Zeit = `kfb:ready`; kalt = frisches Profil, warm = dasselbe Profil danach, mit Cache). „vorher“ = Stamm f341b984 mit seinem Release-Hash, „nachher“ = dieser Zweig mit `RELEASE_HASH`.

| Lauf | vorher kalt | nachher kalt | vorher warm | nachher warm |
|---|---|---|---|---|
| ungedrosselt, Bytes | 66,5–69,3 MB | 46,9 MB | 3,8 MB | 3,8 MB |
| ungedrosselt, bereit | 10,6–10,9 s | 9,3–10,0 s | 10,2–11,0 s | 8,8–9,0 s |
| 50 Mbit, Bytes | 103,5 MB | 48,8 MB | 3,8 MB | 3,8 MB |
| 50 Mbit, bereit | 22,7 s | 11,6 s | 10,6 s | 8,5 s |
| 50 Mbit, Anfragen | 476 | 407 | 467 | 397 |
| Startraum 50 Mbit (bis `kfb:raum-bereit`) | – | 14,6 MB · 4,1 s · 69 Anfr. | – | 0,3 MB · 1,8 s |

Warum ungedrosselt „vorher“ nur 67 MB: der Ladeplan (`ladeplan=1`) hielt Hintergrunddateien bis `kfb:ready`, öffnete aber spätestens nach 15 s von selbst. Bei WSAs 24–29 s lief „bereit“ in diese Frist, alles lud davor (120 MB). Bei 50 Mbit zeigt sich dasselbe (103 MB). Die Frist ist jetzt 60 s.

20 größte Dateien bis „bereit“ (50 Mbit, kalt), vorher → nachher:
- vorher: FB_R8_probe 7,67 · Amphitheater r832 lod60k 7,41 · arena_r1 6,94 · slop_atlas.webp 4,52 · plastic_army_soldier 3,38 · Amphitheater meshy lod60k 2,78 · Motion_Library 2,77 · index.js 2,43 · slop_atlas.sdf 2,11 · RobotArm 1,96 · idle.v2 1,91 · FB_TEMPLATE_LOOK 1,79 · BlobCorp-Turm 1,20 · Katana 1,19 · gesture 1,19 · Explosion_Feuer 1,16 · zacken 1,15 · SmokeCircle 1,10 · KFB_Flight 1,08 · kaykit_forest 1,08 (MB)
- nachher: FB_R8_probe 7,67 · Motion_Library 2,77 · idle.v2 1,91 · FB_TEMPLATE_LOOK 1,79 · gesture 1,19 · KFB_Flight 1,08 · kaykit_forest 1,08 · CombatRanged.fb 0,97 (×2) · kfb_stone_kit 0,94 · M2Car.js 0,92 · M1World.js 0,90 · rapier 0,83 · pirat_bruellen.atlas 0,82 · Rig_Medium_General 0,80 · tub_r6d 0,79 · tub_hop 0,76 · MovementAdvanced 0,70 · MovementBasic 0,68 · FrizzleBob_Yellow 0,61
- Startraum: FB_R8_probe 7,67 · FB_TEMPLATE_LOOK 1,79 · rapier 0,83 · FrizzleBob_Yellow 0,61 · KFB_Shirt_FB_Kit 0,58 · cards.js 0,55 · … (alles unter 0,3 MB)

Ehrlicher Rest bei der Welt (48,8 MB): FB 9,5 MB (zwei Körperdateien, beide gebraucht), Bewegungspakete ~11 MB (Library, idle, gesture, Flug, Ranged, Basic/Advanced/General, Wanne, Dachfahrer), Welt-Code 3,3 MB (gz ~1,9), Gelände/Vegetation ~5 MB. Pakete, auf die die Figur beim Start wartet, lassen sich nicht über den Ladeplan halten (siehe unten); sie bräuchten Umbau in `m1-locoActor`/`locoStates` (fremde Module, nicht angefasst).

## 2 · Was geändert ist
1. **Release-Satz** (`src/flags.js`, `src/siteHash.js`): `arena`, `arenagegner`, `arenasicht`, `arenaton`, `soldatgruen`, `soldatpose`, `soldatpuppe`, `soldataugen`, `soldataugen2`, `soldatfarbe`, `kraterlod` aus Release und aus `TESTFAHRT_HASH`; `billboards=r1` aus `SLICE1_SCHALTER`. Neuer Schalter `schlank=r1` (Release + Slice 1, `src/start/schlank.js`, ausdrückliche Hash-Abfrage, damit nackte `#m1`-Testaufrufe der alte Stand bleiben): kein Amphitheater (Modul, r832-Diorama im WFC-Pool: Platz bleibt, nichts wird geladen), kein altes Billboard, keine Partnerin Goth Girl; Goth Girl auch aus der Figurenliste (`playerCast`), Szenen-Orten `ra_goth_girl`, `ra_spielzeugsoldat`, `spielzeugsoldat_streife` (`szenen/index.js`). Module bleiben im Repo.
2. **Echtes Nachladen:** `M1World` ist ein eigener Chunk (`React.lazy`); ohne `startraum=r1` fordert `start/weltVorab.js` ihn sofort an, mit `startraum=r1` erst nach dem Portal. `ArenaViertel`, `Kampfbuehne`, `CraterMesh`, `ImpactDebris` laden per `import()` erst mit ihrem Schalter. Ladeplan (`src/start/ladeplan.js`, nur mit `schlank=r1`): zusätzlich gehalten bis nach `kfb:ready` werden Effekt-Bögen (Explosion, Rauch, Treffer, Zacken, Impact, Liquid, Risse), Slop-Atlas samt Tuschfeld und Goo, Katana, Gatling, Kartenbilder/PARIS-Fotos der HyperNorm-Flächen, Pflanzentöpfe; `<img>`-Bilder laufen jetzt über dieselbe Liste (src-Zuweisung), Frist 15 → 60 s. **Nicht haltbar** (die Figur wartet darauf, „bereit“ kam 5 s später bzw. erst zur Frist, jeweils gemessen): Badewannen-/Dachfahrer-Clips, Jetpack, Ranged-Paket, KFB_Flight, gesture, FB-Kampfblöcke. Bewegungsbibliotheken je Figur: `locoStates.need()` lädt Pakete schon bei Bedarf; was beim Start gewartet wird, ist der Rest oben. Roboterarm, Blob-Turm, Lorekeeper, Rakete lagen schon im Ladeplan.
3. **Mindscape:** `mindsphere` ist die einzige Form (Kugel im Boden, Kuppel = Fläche des HyperNorm-Kerns, `hnkern=1`). Belegt über die Anfrageliste: keine `crater_a2`-, `Krater`- oder H15-Rahmen-Datei; `crater=a2` gibt es nur noch ausdrücklich (`CRATER_ON`). Der Probe-Abruf der alten Seite `h15/index.html` entfällt mit `schlank=r1` + `hnkern=1` (`h15Guard.js`). Rest: der Konstanten-Chunk `craterR1-<hash>.js` (0,5 MB, wird vom Gelände statisch gebraucht, enthält CRATER_ON/domeFoot) lädt weiter mit; die Kraterdaten dahinter bleiben ohne Schalter ungenutzt. Auszulagern wäre das nur mit Umbau von `endlessTerrain`/`occupancy`.
4. **Startraum** (`startraum=r1`, hinter Schalter, Status prüfen; nicht im Release): `src/start/StartRaum.jsx` – die Startzone ist die HyperNorm-Kammer (`scenelets/hnKammer.js`) mit FrizzleBob (`actors/stageCast.FB` über `createActor`), dem Licht-Rig der Kammer (nur umgestellt: Kantenlichter vor die Bühne, etwas heller, sonst Gegenlicht) und einem Portal (Plasmakugel `vfx/plasmaKugel.js`, die Form von `portal=r3`). Enter/Leertaste/W/↑ oder Tippen: FB hüpft zur Kugel, dann lädt die Welt (kein Ladevorhang im Raum; Hinweistext bis Welt bereit). „Bereit“ des Raums = Ereignis `kfb:raum-bereit` (`kfb:ready` bleibt der Welt vorbehalten, sonst öffnet der Ladeplan zu früh). Tasten laufen über den einen Router (`hostKeys`).
5. **Kurzlink:** `#k=<token>` (`src/start/linkToken.js`, `linkEinstieg.js` als erster Import in `main.jsx`): base64url([Version | deflate(JSON) | CRC32+Salz]); Schalter als Unterschied zum Release-Satz, dazu `erlebnis`, `spieler`, Figur. Standardlink 19 Zeichen. Ungültiges Token → Standard (Release-Satz). Das Auflösen macht ein Neuladen mit dem langen Hash (Module in gemeinsamen Chunks lesen ihre Schalter schon beim Laden). Alter langer Hash unverändert lesbar. Werkzeug `scripts/site/link-token.mjs encode|decode`. Grenze: nach dem Start steht der lange Hash in der Adressleiste (50+ Module lesen `location.hash` direkt); verdeckt ist der Link, den man verschickt, nicht die laufende Adresse.

## 3 · Tests und Gates
- `test/start-schlank.mjs` (Negativliste über die Anfrageliste, 612 Anfragen bis 12 s nach `kfb:ready`): **PASS** – keine Datei von Amphitheater, Arena, Soldaten, Krater, Billboard, Goth Girl; Gegenprobe ohne `schlank=r1` findet Amphitheater und Goth Girl; Standard-Token und ungültiges Token starten dasselbe ohne Treffer. Code-Chunks gemeinsamer Konstanten (`arena-<hash>.js` 90 KB, `craterR1-<hash>.js`, `billboard-clay-<hash>.js` = Knet-Material, kein Aufsteller) stehen getrennt als `info.codeChunks`.
- `test/start-raum.mjs`: **PASS** – vor dem Portal keine Welt-Datei (M1World, Vegetation, Slop-Atlas, Amphitheater, Library), FB lädt, nach Enter kommt `kfb:ready`, keine Seiten- und Konsolenfehler.
- `test/unit/linkToken.mjs`: PASS (Hin und zurück, Manipulation, Müll, Komma im Wert).
- CI (`node scripts/ci/run.mjs`): 239 Tests · grün 235 · bekannt rot 2 · **Rückfall 2**: `test/unit/bombVariantsR1.mjs` und `clownBombReferenceR1.mjs` (ENOENT `src/private-gen/clown-reference/…`, in diesem Worktree fehlt der Ordner; mit dem Stamm-Stand f341b984 identisch rot, nicht von diesem Zweig). `contract-static` (ein Tasten-Listener) war mit meinem ersten StartRaum rot und ist auf den Router umgestellt: grün. 28 Browser-Tests ausgelassen (wie Stamm).
- Rauchtest (`test/_smoke-hashes.mjs`, Testfahrt- und Slice-Hash): **PASS** – testfahrt ok (24 s), slice ok (20 s), keine Seitenfehler.
- `KFB_SPLIT=1`-Build: grün (`KFB_CARDPACK=1 KFB_SPLIT=1 vite build --base=./`).
- Stills 1600×900, 1280×800, 820×1180, 390×844, 844×390, `hour=12`, FB im Raum 55–62 % der Bildhöhe, alle durch `scripts/proof/hub_bild_gate.py`: **alle 10 Bilder OK** (Raum: Figur-Median 0,48–0,55, Welt 0,52–0,53; Dunkelanteil höchstens 6 %) (in `test/out/start/`, nicht im Commit). Welt-Stills (Verfolgerkamera): FB ~30 % Bildhöhe, Gate OK; die Kamera der Welt ist nicht angefasst.

## 4 · Offen / Entscheidungen
- Ziel ⅓ nur im Startraum erreicht, in der Welt 47 %. Nächster Hebel (nicht gemacht, fremde Module): Figur wartet beim Start auf Flug, Gesten, Ranged, Wanne, Dachfahrer, Jetpack (zusammen ~7 MB) – im `m1-locoActor` auf Bedarf umstellen; FB lädt zwei Körperdateien (9,5 MB).
- „Portal“ im Startraum benutzt die Plasmakugel-Form, nicht `tuerPortal` selbst (das hängt an Pop-up-Aufstellern und der Live-Welt). Die Wände der Kammer zeigen HyperNorm nur, wenn `h15/hypernorm_r3/pd_pool/` im Bundle liegt (im lokalen Split-Build fehlt der Ordner: dunkle Wände; die Stage hat ihn).
- Zeit „kalt/warm“ ist lokal gemessen (Metal, Mac unter Last anderer Sitzungen): Schwankung ±1 s. WSAs 24–29 s sind die Stage über echte Leitung.
- `erlebnis=` und `spieler=` sind noch keine Spiel-Schalter (WS1/N-286); das Token transportiert sie nur.
- Aufräumen: Build-Ordner `~/kfb-ws0/start-dist` (überschrieben), Vergleichs-Kopie des Stamms gelöscht. Keine Server laufen.
