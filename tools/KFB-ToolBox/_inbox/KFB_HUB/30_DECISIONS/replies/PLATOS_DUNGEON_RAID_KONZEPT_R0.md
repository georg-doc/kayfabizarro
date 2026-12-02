# Plato's Dungeon Raid · Konzept R0 (Onboarding: Höhle, Bot, Dungeon, Übernahme) · 02.12.2026

Register V-2535 · Brief `replies/BRIEF_WS0_PLATOS_DUNGEON_RAID_KONZEPT_R0.md` (Gate PASS) · Stamm `game/integration-r2` @698c1bc4 · nur gelesen, nichts gebaut.

```text
FÜR GEORG
1. Was ist jetzt anders: Das Konzept für „Plato's Dungeon Raid“ steht: vom Erwachen vor dem Bot über Dungeon, Türen und Schlüssel, den Durchbruch an die Sonne, den Angriff der Insassen bis zur ersten Übernahme von FB und zum ersten Figurenwechsel. Der Bot spricht dabei nur Platons Originaltext.
2. Wo: nur intern, noch nicht veröffentlicht (diese Datei).
3. Veröffentlicht: nein, das ist nur das Konzept, noch nichts gebaut.
4. Wer macht als Nächstes was: WS0 legt dir drei Bildfragen in den Hub und verteilt danach die Bau-Scheiben (Bühnen-/Bot-Sitzung, WSA Rooms, WSB, Writers Room). Jede Scheibe meldet sich mit einem Video.
5. Was Georg tun muss: nichts, bis die drei Bildkarten im Hub liegen; dann je eine Karte antippen.
```

---

## 0 · Teil für WS0 · Quellen und Lesestand

Gelesen: Register bis V-2535; Stamm, Äste 3/8/9/10/11/16, Stationspfade; `META_NARRATIVE_R1.md`, `SLOP_METANARRATIV_R1.md`, `RUECKMELDUNG_FUER_GEORG_R1.md`; `replies/PLATON_HOEHLE_R1/` (Nachtrag der Terrain-Recovery-Sitzung, Georg 02.12.); Repo über `~/kfb-ws0/kfb-mvp` (Stamm @698c1bc4, Zweige `ws0/buehne-arches-r1` @fccd2ce25, `ws0/bloedsinn-bot-r1` @b9f905e65, `ws0/ladebuehne-r1` @3cb8a19bd, `comms/ws0-wsr` @5619537bd, `origin/assets/private`). KayKit-Maße aus lokal vorhandenen glTF-Dateien gelesen (siehe §3). Kein Code, kein Download, kein Merge, nichts im Hub.

**Früheres Onboarding im Bestand (darauf baut R0 auf):**
- V-1473 (Georg 04.11.): Startlevel „Prison Break“, Start im Hof unter dem Panoptikum, Suchkegel erwischt FB, Ziel Tor → offene Welt. Leitsatz dort: „das erste Level ist ein Ausbruch aus dem Blick“. Plato's Dungeon Raid ist dieselbe Figur in neuer Form: Ausbruch aus dem Schattenbild statt aus dem Suchkegel.
- V-554/V-301/V-300: Gefängnis-Labyrinth mit Panoptikum-Auge, Chief Warden baut um (Kafka-Gefängnis).
- V-2257: Starthub, FB läuft aus der Mindscape-Kuppel, fünf Himmelsaugen als Turm-Panoptikon.
- META_NARRATIVE §5 (Georg 15.10.): Der Spieler geht anfangs nicht freiwillig hinein, er wird entführt bzw. verbunden.
- V-2530: Ladebühne, die Bühne ist der Startort; Vorhang geht nach Eingabe auf.
- V-1027: Jede Figur als Spielerfigur wählbar (Grundlage gebaut, `playable.r1.json`, Hash `char=<id>`).

---

## 1 · Mentalmodell (warum es trägt)

Platons Höhle und KFB sprechen dieselbe Sprache. Die Höhle ist das HyperNorm-Panopticon: Wände voller HN-Bilder und Karten, Kameras, die zurückschauen. Die Schatten an der Höhlenwand sind die HN-Flächen und der Kartendruck. Der Blödsinn Bot ist der Schattenspieler: der Träger hinter der Mauer, der Bilder vorbeiträgt und dazu redet (514b–515a). Die Fesseln sind die Ich-Perspektive ohne Körper: Der Spieler sieht nur nach vorn, auf die Bühne. Befreiung heißt umdrehen (515c), der Aufstieg ist der Dungeon (515e, „rauer, steiler Weg“), und die Sonne ist der Bruch der Illusionswand: draußen beginnt die offene Welt (516b). Wer zurückkommt, wird von den Gefesselten angegriffen (517a); genau das tun die Insassen, wenn der Spieler leuchtet. Die Übernahme ist die Befreiung der Seele: Der Spieler bekommt einen Körper, zuerst FB, dann jeden, der sein Freund wird.

Das passt zur Slop-Logik (SLOP_METANARRATIV §1–2): Zensur verdeckt, Licht und Treffer legen frei; im Crawler legt der Kartenfund die geschwärzte Wand heute schon frei (dungeon-dissolve). Und es passt zur Kayfabe: Gegner spielen ihre Rolle. Sie sind freundlich, solange der Spieler mitspielt, und werden feindlich, wenn er die Illusion bricht.

**Spielregeln, die daraus folgen** (WS0-Ableitung aus Georgs Worten, nichts Neues am Kanon):
1. **Kein Körper vor der Befreiung.** Bis zur ersten Übernahme ist der Spieler reine Ich-Perspektive, ohne Porträt im HUD. Das Porträt-Menü erscheint erst mit FB.
2. **Licht ist Wahrheit, Leuchten ist Aggro.** Nach der Sonne trägt der Spieler das Schock-Leuchten. Insassen im Dunkeln reagieren darauf, nicht auf Nähe allein. Übernommene Figuren leuchten nicht, darum kommt die Mumie unentdeckt zum Demon Lord.
3. **Schlüssel sind Erlaubnis.** Jede verschlossene Tür ist ein Angebot: Abkürzung, Fluchtweg oder Korridor. Der Schlüssel kommt als Fundstück, als Beute oder vom NPC (oft gegen Fluff). Jede Tür hat eine Geschichte (Ast 3).
4. **Erst freundlich, dann Rolle.** Vor der Sonne bieten Insassen und Kern-Gegner Props, Rezepte und Perks an (Kayfabe). Erst das Leuchten macht sie zu Gegnern.
5. **Übernahme setzt Freundschaft voraus.** Wer Freund ist, freut sich über die Übernahme und steht danach im Porträt-Menü (Georg: „freuen sich, wenn der Spieler ihr Freund wird bzw. sie übernimmt“).
6. **Der Bot zitiert, er erklärt nicht.** Platon kommt wörtlich (gemeinfrei, V-2533), Kommentare nur aus dem Writers Room. Bühne, Licht und Ton zeigen den Rest (Ast 8: inszenieren statt beschriften).
7. **Rückweg bleibt offen.** Wie im Crawler heute: Die Rückroute ist auch bei voller Hülle begehbar; Scheitern führt über die Ende-Kaskade und die Fluff-Ökonomie zurück zur letzten Tür, nicht an den Anfang.

### Intern gegen „als Artefakt zeigbar“

| Inhalt | intern (nie als Spieltext) | als Artefakt zeigbar |
|---|---|---|
| Gequälte Spielerseele | Lesart „Übernahme = Befreiung der Seele“ | Wechsel von Ich-Perspektive zu Körper; Porträt erscheint; FB freut sich |
| MK-Ultra-Logik | Herkunft der Schatten, Programmierung der Insassen | CCTV-Augen (`cctv=r1`), HN-Flimmern auf Wänden und Bot-Display, Bot im Broadcast-Modus |
| HyperNorm-Logik | Theorie hinter den Bildern | HN-Flächen (`hn=r1`), Illusionswand, die bricht |
| Fluff Incident, Academy, Hunky & Dory als Urheber | gesamte Genesis (META_NARRATIVE §1–4: „not permission to make every Resident exposition-aware“) | nichts im Onboarding; H&D bleiben unsichtbar (PREP: dürfen unsichtbar bleiben) |
| Slops als Zensurwesen | Schwarz-Weiß-Denken, Einhegen | geschwärzte Karte, Tinte läuft ab, Wand wird frei |
| Ontologischer Schock | das Wort und die Begründung | Leuchten am Spieler, Reaktion der Insassen |
| Platons Gleichnis | Deutung im Konzept | Originaltext als Zitat des Bots und als Lektüre des Lorekeepers |
| Kayfabe der Gegner | warum sie freundlich sind | Angebote, Handel, Rollenwechsel bei Leuchten |

---

## 2 · Bestandsliste

Stamm = `game/integration-r2` @698c1bc4. „Zweig“ = noch nicht im Stamm.

| Teil aus ABSICHT | Bestand (Pfad · Zweig/Commit · Schalter) | Stand |
|---|---|---|
| HyperNorm-Panopticon, Infinite Room mit Karten-/HN-Wänden | `src/world/InfiniteRooms.jsx`, `src/world/infiniteRoomsHost.js`, `src/modules/infiniteRooms/*` · Stamm · `infiniterooms=r3` (aus, V-1859); HN-Adapter `src/world/hn/irHypernorm.js` + `hnFlaechen.js` · Stamm · `hn=r1` (SLICE1, V-2511/V-2523) | Raum: Luke → zwei Räume + Gang, Voxel 0,5 m; HN je Längswand. **Fehlt:** Bühne im Raum, Raumgröße für Bühne + Publikum |
| Panopticon-Augen | `cctv=r1` (WS1-Theater, CCTV-Kameras mit KFB-Auge folgen dem Betrachter, V-1966) · Stamm; Himmelsaugen Starthub (V-2257) | vorhanden, prüfen |
| Bühne | `src/world/buehne/archesBuehne.js`, `ArchesWirt.jsx` · Zweig `ws0/buehne-arches-r1` @fccd2ce25 · `theater=arches`; Ereignisse `buehne:tuer`, `buehne:treppe` (detail.nr) | R1b PASS (V-2529), Merge Runde 5 offen; hinter Tür/Treppe passiert noch nichts |
| Ladebühne / Erwachen | Zweig `ws0/ladebuehne-r1` @3cb8a19bd · `loadstage=r1` (V-2530); Puppentheater `intro=r1` (aus) | im Bau; „Press any key“ öffnet Vorhang |
| Blödsinn Bot | Display-Kern `src/modules/displayFace` + Regiepult · Zweig `ws0/bloedsinn-bot-r1` @b9f905e65 (R1b); Körper Wally `wsb/wally-r1-r3` @32ceb985; Zeitleiste `kfb.performance/1`; Stimme Kokoro WASM q8 (V-2531) | R1 FAIL 6,0 → R1b nachgebessert; R2 (Klassiker rezitieren) beauftragt (V-2533) |
| Platon-Text | `replies/PLATON_HOEHLE_R1/` (Burnet grc, Jowett en, Wiegand de, QUELLE.md mit Gliederung) | vorhanden, gemeinfrei; Kokoro spricht kein Altgriechisch (Untertitel) |
| Bot-Kommentare | WSR Z-012 (`comms/ws0-wsr` @5619537bd: Begrüßung, Kartenkommentare, Abschied) | beauftragt, **Zeilen fehlen** |
| Dungeon-Crawler FPS/TPS | `src/world/DungeonR4.jsx`, `dungeonR4Host.js`, `dungeonEgo.js`, `src/modules/infiniteRooms/dungeon-*.mjs` · Stamm (dungeon-r4 @1d54a408 gemergt, V-2529) · `dungeon=r4,dungeonego=r1,dungeonschatz=r02,dungeondeck=…,dungeonseed=…`; Doku `docs/dungeon-r4/DUNGEON_CRAWLER_CORE.md` | spielbar, 4–12 Räume, Zelle 1,6 m, Raumhöhe 3,6 m |
| Eingang Bühne → Dungeon | `src/world/tuerPortal.js`, Luke-Logik `level.mjs` (Portal `hatch.enter.v1`) · Stamm | Portal-Mechanik vorhanden; **fehlt:** Verbindung `buehne:tuer` → Crawler |
| KayKit-Holztür, Gittertür, Schlüssel | KayKit Dungeon Pack 1.1 FREE + Legacy Dungeon Pack 1.0 (Dropbox `3D ASSETS/`, hydriert im Codex-Prop-Pool und `~/Developer/kfb-dungeon-poc/public/dungeon/gltf/`) | **nicht** im privaten Repo-Bestand: `assets/private/kaykit/` enthält nur Mixed Bag 2 und Mystery S4. Im Stamm nur `src/assets/env/dungeon-r02/` (Truhe, Münzen, zwei Wandteile). Maße §3 |
| Farbige Schlüssel | — | **fehlt** (KayKit-Schlüssel nur in Kit-Farbe, ein Atlas `dungeon_texture.png`) |
| Tür öffnen (Animation) | Muster vorhanden: Truhendeckel über Knotennamen `chest_gold_lid` in `dungeon-treasure.mjs`; Lukendeckel mit Ease in `level.mjs` | Tür-Modul **fehlt**; Kit-Türen haben keine Clips |
| Rucksack für Schlüssel | Kiesel-HUD, Rucksack 20 Plätze (V-2472/V-2485) · Stamm | vorhanden |
| HN-Illusionswand zerstören | Pappbruch/Kampfwand `dungeonkampfwand` (Crawler), Voxel-Zerstörung Infinite Rooms (`core/volume.mjs`, Schuss/Bombe/Bohrer), Zerstörungsmodul `src/modules/destruction/*` · `destruction=global-r0` (V-1917/V-1929/V-1956) | vorhanden, je Modus getrennt |
| Escher-Gang | nur Ideen: V-726 (Droste-Shader, Impossible Box, Teleport-Treppe; Escher nur als Prinzip) | **fehlt** |
| Sonne / offene Welt | Außenstimmung übernimmt beim Verlassen (Crawler), Gelände-Luke | vorhanden |
| Insassen: Skelette | `src/world/dungeonSkeleton.js` (KayKit Skeleton_Minion, Kopfhöhe 1,18 m, Clips Idle/Walk/Punch/Hit/Death); Skelett-Figuren `skeleton_warrior/mage/rogue/minion`, `skeleton_hero` | vorhanden; **Hinweis:** im Spiel sind es KayKit-Skelette, keine patch.gg-Skelette. Georgs „patch.gg-Skelette“ im Register nicht gefunden → als Klärung |
| Insassen: Spielzeugsoldaten, MiB | `toy_soldier`, `toy_soldier_cop`, `man_in_black` (playable); Eskalation Slops → Soldaten → MiB (SLOP §2.5, V-1416) | vorhanden |
| Schock-Leuchten (Aggro) | Gegnerglut im Crawler (`dungeonqualitaet`), Licht-Pool | Effekt und Regel **fehlen** |
| Ende / Tod | Ende-Kaskade (V-1875), Knet-Schmelze für Soldaten (V-1892), `replies/ENDE_KASKADE_R1/` | vorhanden |
| Spielerleben / Fluff-Ökonomie | `src/world/fluffOekonomie.js`, `src/data/economy/kfb-fluff-economy.r1.json` · Stamm (V-2485) | vorhanden; Handel mit NPC **fehlt** |
| Lorekeeper | `src/data/characters/lorekeeper.character.json` (Rolle: Guide, Mentor, Questgeber), Scenelet `src/data/npc/scenelets/ra_lorekeeper_desk_01.json`, Lese-Clip Holding_C (V-591), Stimme tiefe Klarinette (V-642) | vorhanden; **Zeilen fehlen** |
| FB als Avatar, Figurenwahl | `src/m1/playerCast.js` (Hash `char=<id>`, HUD-Leiste, Settings), `src/data/characters/playable.r1.json` (u. a. lorekeeper, skeleton_*, toy_soldier, man_in_black, mummy_a/b, demon_lord), `src/characters/registry.js` | vorhanden; Wechsel heute über Neuladen/Leiste. **Fehlt:** Übernahme in der Welt, Freundschafts-Status |
| Porträt-Menü | Kiesel-Porträts `src/data/hud/portraet_kiesel_r1.json`, 13 Büsten in `assets/private` @66633bf7 (V-2519/V-2523) | Bilder vorhanden; Menü zum Wechseln **fehlt** |
| Wagen mit I-Chat | Fahrzeug-Seele KnuckleBob `src/audio/vehicleSoul.js` (Plakette, V-810); Dieselpunk-Wagen (V-311) | Kommentar vorhanden; Freundschaft/Übernahme **fehlt**, Begriff „I-Chat“ im Register nicht gefunden |
| Mumie beim Demon Lord, KFB-Kartenmissionen | `mummy_a`, `mummy_b`, `demon_lord` playable; Kartenalbum `kfb.card-album/1` | Figuren vorhanden; Mission **fehlt** (spätere Scheibe) |

---

## 3 · Messung KayKit-Türen gegen das Voxel-Raster

**Raster im Spiel (Stamm @698c1bc4):**
- Crawler (`dungeon-plan.mjs`, `dungeon-architecture.mjs`): Zelle **1,6 m**, Raumhöhe **3,6 m**, Papierwand 0,18 m. Gänge sind 1, 2 oder 3 Zellen breit (Generator: Nebenweg zur Schatzkammer manchmal 1, sonst 2, kritischer Pfad 3) = 1,6 / 3,2 / 4,8 m. Raum-Gang-Öffnungen sind ganze Zellenläufe.
- Infinite Rooms (`core/volume.mjs`): Voxel **0,5 m**, Volumen 18 × 6 × 12 m; Gang zwischen den Räumen 3,5 m breit, unter 3,4 m hoch; Luke 3,2 × 3,2 m.

**Maße der Kit-Teile** (Rohmaß in Kit-Einheiten aus den glTF-Hüllen; „bei 0,8“ = gleichmäßig auf 0,8 verkleinert, Seitenverhältnis bleibt, Stufe B):

| Teil | Paket | Rohmaß B × H × T | bei 0,8 (m) | Öffnung / Blatt | Öffnungsart | Animation | Passt aufs Raster? |
|---|---|---|---|---|---|---|---|
| `wall_doorway` (Holztür in Wand) | Dungeon 1.1 | 4,0 × 4,0 × 1,0 | 3,2 × 3,2 × 0,8 | eigener Knoten `wall_doorway_door` 2,0 × 2,75 × 0,77 → 1,6 × 2,2 m | Drehtür um senkrechte Achse; Drehpunkt des Blatts 0,18 vom linken Rand (Knoten bei x −0,82) | keine Clips; Blatt als eigener Knoten drehbar (Muster wie Truhendeckel) | **ja:** Blatt = 1 Zelle, Modul = 2 Zellen; Höhe unter Raumhöhe |
| `wall_gated` (Gitterwand) | Dungeon 1.1 | 4,0 × 4,0 × 1,0 | 3,2 × 3,2 × 0,8 | Gitter fest im Wandnetz, ein Knoten | keine (statisch) | keine | Maß ja, **öffnen nein** (kein eigenes Blatt; schneiden verboten) → nur als „zu“ oder als Sichtfenster |
| `wall_archedwindow_gated` | Dungeon 1.1 | 4,0 × 4,0 × 1,0 | 3,2 × 3,2 × 0,8 | Gitterfenster, statisch | keine | keine | Maß ja. **Befund:** im Stamm (`dungeon-treasure.mjs`) mit Breite 1,6 / Höhe 3,6 / Tiefe 0,22 eingesetzt, also verzerrt (Stufe B ≤ 1 %) |
| `wall_half` (Füllstück) | Dungeon 1.1 | 2,0 × 4,0 × 1,0 | 1,6 × 3,2 × 0,8 | — | — | — | ja, 1 Zelle; schließt den 3-Zellen-Gang neben einem Türmodul |
| `door` (Holztürblatt) | Legacy 1.0 | 2,0 × 2,5 × 0,47 | 1,6 × 2,0 × 0,38 | Blatt allein, Ursprung an der Kante (x 0 … 2) | Drehtür, Drehpunkt = Ursprung | keine | ja, 1 Zelle |
| `door_gate` (Gittertür) | Legacy 1.0 | 2,0 × 2,54 × 0,27 | 1,6 × 2,03 × 0,22 | Gitterblatt, Ursprung an der Kante, 1,08 über Unterkante | Drehtür (Drehpunkt Kante); Höhe beim Einsetzen um den Versatz korrigieren | keine | ja, 1 Zelle |
| `wall_gateDoor` / `wall_gate` | Legacy 1.0 | 4,0 × 4,0 × 1,5 | 3,2 × 3,2 × 1,2 | Wand mit Gitterteil, ein Knoten | statisch | keine | Maß ja, Wand 1,2 m dick (dicker als 1.1) |
| `wall_door` | Legacy 1.0 | 6,0 × 4,0 × 1,5 | 4,8 × 3,2 × 1,2 | breites Tor, ein Knoten | statisch | keine | ja, 3 Zellen (kritischer Pfad), aber nicht zu öffnen |
| `trapdoor` | Legacy 1.0 | 1,94 × 0,29 × 1,94 | 1,55 × 0,23 × 1,55 | Klappe | Klapptür | keine | fast 1 Zelle |
| `key` | Dungeon 1.1 | 0,90 × 0,40 × 0,14 | 0,72 × 0,32 × 0,11 | — | — | keine | eigener Maßstab für Requisiten (im Stamm z. B. Fackel 0,51, Truhe 0,73) |
| `keyring`, `keyring_hanging` | Dungeon 1.1 | 1,03 × 0,26 × 1,21 / 0,68 × 1,22 × 0,38 | — | — | — | keine | Requisit (Wandhaken beim NPC/Wärter) |
| `banner_<farbe>` (sechs Farben) | Dungeon 1.1 | 1,5 × 3,2 × 0,31 | 1,2 × 2,56 × 0,25 | — | — | keine | Farbcode neben der Tür möglich (Bestand) |

**Ergebnis:**
- Ein gleichmäßiger Maßstab **0,8** setzt die Dungeon-1.1-Module genau auf zwei Crawler-Zellen und das Türblatt auf eine Zelle. Die Höhe (3,2 m) bleibt unter der Raumhöhe (3,6 m), oben bleibt ein Sturz. Lichte Türhöhe 2,2 m; mittlere Figuren passen (Skelett-Kopfhöhe 1,18 m). Große Figuren (Rig_Large, Demon Lord) in Scheibe 3 gegen die Türhöhe prüfen.
- Gänge mit 1 Zelle: Türmodul an der Raumwand (2 Zellen breit), nicht im Gang. 2 Zellen: Modul füllt den Gang. 3 Zellen: Modul + `wall_half`.
- Infinite Rooms: 3,2 m sind 6,4 Voxel, also kein ganzes Voxelmaß. Lösung ohne Verzerren: Voxel-Ausschnitt 6 × 6 (3,0 × 3,0 m), Rahmen des Moduls überdeckt je Seite 0,1 m. Gang 3,5 × 3,4 m nimmt das Modul auf.
- **Holztür:** öffnen ja (Dungeon 1.1 `wall_doorway` oder Legacy `door`). **Gittertür:** öffnen nur mit Legacy `door_gate`; die Dungeon-1.1-Gitter sind fest. Die Legacy-Teile sind ohne Bildtextur (Farben im Material), die 1.1-Teile nutzen den Atlas: Look-Abgleich beider Pakete unter KFB-Licht und Clay ist Teil der WSB-Scheibe.
- **Keine Kit-Tür hat Animationsclips.** Öffnen = Knotenrotation mit Ease und Hold (wie Truhendeckel und Lukendeckel im Stamm).
- **Farbige Schlüssel fehlen** in allen gesichteten KayKit-Paketen (Dungeon 1.1/Legacy, Bits Bundle, Platformer, BlockBits, Mystery). Bildfrage 3.
- **Bestand fehlt im privaten Repo:** Die Tür- und Schlüssel-glTFs liegen nur in der Dropbox (dort teils als Platzhalter ohne Inhalt) und im Codex-Prop-Pool. Für den Bau übernimmt WSB sie unverändert nach `assets/private/kaykit/` (Dungeon 1.1 + Legacy 1.0, mit Quelle).

---

## 4 · Ablauf vom Erwachen bis zum ersten Figurenwechsel

Gliederung nach `PLATON_HOEHLE_R1/QUELLE.md`; Stephanus-Stellen beziehen sich auf alle drei Fassungen (Burnet mit Marken, Jowett und Wiegand gleiche Stellen). Der Bot spricht wörtlich in der Pult-Sprache (EN Jowett vor DE Wiegand, Griechisch als Connaisseur-Modus mit Untertitel). Alle übrigen Spieltexte sind Englisch, aus der Stringtabelle, Quelle Writers Room; wo sie fehlen, steht „WSR (fehlt)“.

| Beat | Ort | Auslöser | Figur | Text-Quelle | Bestandsteil |
|---|---|---|---|---|---|
| **I · Bild der Höhle (514a–515c)** | | | | | |
| 1 Erwachen | Höhlen-Halle: Bühne im HN-Panopticon (Ort nach Bildfrage 1) | Laden fertig → „Press any key/Tap to start“ → Vorhang auf | Spieler (Ich-Perspektive, kein Körper, Eingabe gesperrt); Bot auf der Bühne | Bot: 514a–514b (Höhle, Fesseln, Feuer, Mauer) | Ladebühne `ws0/ladebuehne-r1`; Bühne `ws0/buehne-arches-r1`; Bot `ws0/bloedsinn-bot-r1` + Wally R3; `hn=r1`; `cctv=r1` |
| 2 Schattenspiel | dieselbe Halle, Wände und Display | Zeitleiste des Bots | Bot, Karten-Coverflow, HN auf Wand und Display | Bot: 514b–515a (Träger an der Mauer, Schatten); Kartenkommentare WSR Z-012 (fehlt) | `kfb.performance/1`, Coverflow aus Bot R1, `irHypernorm.js` |
| 3 Die Fessel löst sich | Halle; hinter dem Spieler Licht aus der Bühnentür | Ende des Zitats 515a–515c → Blick frei | Spieler | Bot: 515c–515d (aufstehen, umdrehen, Schmerz des Lichts) | Practical `tuerglow` (ArchesWirt), `docs/tuer-glow-r3/MENTALMODELL.md` |
| **II · Befreiung und Aufstieg (515c–516e)** | | | | | |
| 4 Durch die Bühnentür | Bühnentür oder Treppe → Gang | **I** an Tür/Treppe (`buehne:tuer`, `buehne:treppe`) → Portal | Spieler (Ich-Perspektive) | Bot ruft nach: 515e (steiler Aufstieg) | `ArchesWirt.jsx`, `tuerPortal.js`, `dungeonR4Host.js` (`dungeon=r4,dungeonego=r1`) |
| 5 Erste verschlossene Tür | erster Crawler-Raum, Holztür zum Korridor | **I** an Tür ohne Schlüssel → zu; Schlüssel als Fundstück in der Truhe | Spieler | Hinweise WSR (fehlt) | Truhe `dungeon-treasure.mjs`, Rucksack Kiesel-HUD; neu: Tür-Modul, Schlüssel |
| 6 Handel im Dunkeln | Raum mit Insassen (Skelette, noch freundlich) | **I** bei NPC → Angebot: Schlüssel zur Gittertür (Abkürzung) gegen Fluff | Skelett (Kayfabe, freundlich) | Angebotszeilen WSR (fehlt) | `dungeonSkeleton.js` (Idle/Walk), `fluffOekonomie.js`; neu: Handel |
| 7 Spiegelbilder | Leseraum mit Kartenwand | Fackel/Leselicht oder Kartenfund legt die Wand frei | Spieler | Bot (aus der Ferne, Display-Ton): 516a (erst Schatten, dann Spiegelbilder, dann die Dinge) | `dungeon-card-print.mjs`, `dungeon-dissolve.mjs` |
| 8 An die Sonne | HN-Illusionswand am Abkürzungsgang | Schuss/Bombe/Bohrer bricht die Wand → Escher-Gang → Tageslicht | Spieler | Bot: 516b (die Sonne selbst sehen) | Pappbruch/`dungeonkampfwand`, Voxel-Zerstörung, `destruction=global-r0`; neu: Escher-Gang |
| **III · Rückkehr in die Höhle (516e–517a)** | | | | | |
| 9 Schock-Leuchten | zurück im Dungeon bzw. am Ausgang | Spieler leuchtet nach Sonnenkontakt → Insassen werden Gegner | Skelette zuerst (später Spielzeugsoldaten, MiB) | Bot: 516e–517a (zurück ins Dunkel, sie würden ihn töten); Rufe der Insassen aus Triplet-/Chatter-Bestand bzw. WSR (fehlt) | Arena-Gegner, Skelett-Kampfclips, Gegnerglut, Ende-Kaskade; neu: Leuchten + Aggro-Regel |
| **IV · Deutung (517a–518b)** | | | | | |
| 10 Der Lorekeeper | Lesepult (Bibliothek/Kontrollpult) in einer Nische | Spieler erreicht das Pult im Kampf oder auf der Flucht | Lorekeeper (liest aus dem Buch) | Lorekeeper liest: 517b–517c (Höhle = sichtbare Welt, Aufstieg der Seele); Rat „take FrizzleBob“ WSR (fehlt) | `lorekeeper.character.json`, Scenelet `ra_lorekeeper_desk_01`, Clip Holding_C |
| 11 Erste Übernahme | dort, wo FB wartet (Bildfrage 2) | **I** bei FB (befreundet) → Übernahme, Kamera Ich → Dritte Person, Porträt erscheint | FB | FB-Freude aus FB-Bestand bzw. WSR (fehlt) | `playerCast.js` (`char=frizzlebob`), Dungeon TPS, Kiesel-Porträts; neu: Übernahme in der Welt |
| 12 Erster Figurenwechsel | Dungeon, nächster Abschnitt | Porträt-Menü → zweite befreundete Figur (Beispiel: Mumie, leuchtet nicht, unentdeckt) | FB → befreundete Figur | Zeilen WSR (fehlt) | `playable.r1.json` (`mummy_a/b`, `skeleton_*`, `demon_lord`), Porträts; neu: Porträt-Menü, Freundschafts-Status |

Danach (nicht im Onboarding): Mumie spioniert beim Demon Lord, KFB-Kartenmissionen, Wagen-Freundschaft mit Plakette (Fahrzeug-Seele), Kern-Gegner mit Angeboten.

---

## 5 · Scheiben-Plan

Jede Scheibe ist für sich spielbar und endet mit einem Video für die Abnahme.

| Scheibe | Owner | Bestand | Neu | Abnahmebild |
|---|---|---|---|---|
| 1 Die Höhle | Bühnen-/Bot-Sitzung (WS0) | Ladebühne, Bühne Arches, Bot R1b/R2, Platon-Texte, `hn=r1`, `cctv=r1` | Bot rezitiert Teil I aus `PLATON_HOEHLE_R1`; Eingabe gesperrt bis 515c; Bühne im Infinite Room nur bei Bildfrage 1 = Halle (dann WSA Rooms dazu) | Video: Vorhang auf, Bot spricht 514a–515d, Spieler dreht sich zur leuchtenden Tür |
| 2 Tür und Schlüssel | WSB (Teile) → WSA Rooms (Einbau) | Crawler R4, Truhe, Rucksack, Kit-Teile aus §3 | KayKit Dungeon 1.1 + Legacy nach `assets/private/kaykit/`; Look-Abgleich unter KFB-Licht; Tür-Modul (Holz/Gitter, auf, zu, verschlossen) bei 0,8; Schlüssel als Fund, Beute, Handel | Video Ich-Perspektive: verschlossene Holztür, Schlüssel aus der Truhe, Tür schwingt auf; Gittertür als Abkürzung |
| 3 Der Weg nach unten | WS0 (Stamm-Verbindung) + WSA Rooms | `buehne:tuer`/`buehne:treppe`, `tuerPortal.js`, Crawler | Bühnentür führt in den Crawler und zurück; Türhöhe gegen große Figuren | Video: von der Bühne durch die Tür in den ersten Dungeon-Raum ohne Ladebruch |
| 4 An die Sonne | WSA Rooms (+ WSA Patch für Voxel) | Pappbruch, Kampfwand, Voxel-Zerstörung, Außenstimmung | HN-Illusionswand als zerstörbare Wand; Escher-Gang aus V-726-Prinzipien (Impossible Box/Teleport-Treppe) | Video: Wand bricht, Gang, Tageslicht |
| 5 Leuchten und Angriff | WS0 (Regel) + WSA Rooms (Gegner) + WS0 VFX | Arena-Gegner, Skelett, Gegnerglut, Ende-Kaskade, Fluff-Ökonomie | Schock-Leuchten am Spieler, Aggro nur bei Leuchten; Insassen vorher freundlich mit Angebot | Video: Skelett bietet Schlüssel an; nach der Sonne greift es an |
| 6 Lorekeeper und Übernahme | WS0 (Übernahme-Modul) | Lorekeeper-Scenelet, `playerCast.js`, Kiesel-Porträts, Dungeon TPS | Übernahme in der Welt ohne Neuladen; Freundschafts-Status; Porträt-Menü im HUD | Video: Lorekeeper liest 517b–c, Spieler übernimmt FB, Porträt erscheint, Kamera wechselt |
| 7 Wechsel | WS0 (Übernahme-Modul) + HUD-Sitzung | `playable.r1.json`, Porträts | zweite befreundete Figur; Mumie ohne Leuchten bleibt unentdeckt | Video: Wechsel über das Porträt-Menü, Mumie geht an Gegnern vorbei |
| Texte (parallel) | WSR | Z-012, Triplets, Chatter, Golden/Anti | Lorekeeper-Rat, Angebote der Insassen, Hinweise an Türen, FB-Freude, Insassen-Rufe | Zeilen als rows.json, Blind-Text-Kritik ohne Slop-Marker |

---

## 6 · Offene Fragen an Georg (Bildkarten)

1. **Wo wacht der Spieler auf?** Bild A: vor der Bühne Whispering Arches im Freien (Ladebühne, wie beschlossen). Bild B: in einer Höhlen-Halle aus HN- und Kartenwänden, darin dieselbe Bühne.
2. **Wo wartet FB, bis der Spieler ihn übernimmt?** Bild A: FB tanzt auf der Bühne als Teil des Schattenspiels. Bild B: FB sitzt hinter einer Gittertür im Dungeon. Bild C: FB steht draußen an der Sonne.
3. **Wie zeigt sich, welcher Schlüssel in welche Tür passt?** Bild A: farbige Schlüssel (müssen beschafft werden). Bild B: Kit-Schlüssel, die Farbe trägt ein KayKit-Banner neben der Tür.

---

## 7 · Prüfung (Konzeptdokument)

- **A Absicht:** Star ist der Spieler, der aus der Höhle zum Körper findet; jede Szene dient dem Aufstieg (Beats nach Platons vier Teilen). Selbstwert 8.
- **F Spielschleife/Ablauf:** Ziel je Beat klar (Tür, Schlüssel, Wand, Überleben, Übernahme), Scheitern über Ende-Kaskade zur letzten Tür, Rückweg offen; Menü (Porträt) erst nach der Übernahme. Selbstwert 8.
- **B–E, G, H:** n/a, weil es noch keine Erfassung (Stills, Video, Ton, Laufzeit) gibt; Prüfung je Scheibe.
- **Gates:** Ast 9 (intern gegen zeigbar, keine Lore als Erklärung, Platon nur wörtlich gemeinfrei) · Ast 11 (I als einzige Interaktionstaste, Begegnungs-Taktung freundlich → feindlich) · Ast 16 (FÜR-GEORG-Block, Bildfragen ohne Zahlen, Owner je Scheibe).

## 8 · Klärungen für WS0

- **Skelette:** Georg nennt „patch.gg-Skelette“; im Spiel und Register sind es KayKit-Skelette (`dungeonSkeleton.js`, Skeleton_Minion). Vor Scheibe 5 klären, ob ein patch.gg-Skelett gemeint ist.
- **„I-Chat“ der Wagen:** im Register nicht gefunden. Lesart WS0: Ansprechen mit **I** + Plakette der Fahrzeug-Seele (V-810).
- **Startort:** V-2530 legt die Bühne als Startort fest; V-2535 will die Bühne „auch im Infinite Room“. Bildfrage 1 entscheidet.
- **Stufe-B-Befund im Stamm:** `wall_archedwindow_gated` wird in `dungeon-treasure.mjs` verzerrt eingesetzt (Breite 1,6, Höhe 3,6 aus 4 × 4). Kleinfix an WSA Rooms mit Scheibe 2.
- **Umwendung der Seele** (Politeia 518c–d) liegt außerhalb der gelieferten Texte (bis vor 518c); nicht zitieren, bis die Stelle ergänzt ist.
- **Kit-Bestand:** Dungeon-Türen und Schlüssel liegen nicht im privaten Repo; die Dropbox-Kopien sind teils Platzhalter ohne Inhalt. Vollständige Kopien: `~/Dropbox/Mac/Documents/Codex/2026-10-28/…/prop-pool/media/3D_Assets/KayKit_Dungeon_Pack_1.1_FREE 2` (211 glTF) und `…/KayKit Legacy/KayKit Dungeon Pack 1.0 2` (185 Modelle).
