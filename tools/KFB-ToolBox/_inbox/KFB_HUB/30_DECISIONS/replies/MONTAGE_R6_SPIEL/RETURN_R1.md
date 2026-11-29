# RETURN R1 · Montage R6 und Mixamo r5 im Spiel (WS0, 24./25.11.2026)

**Zweig** `ws0/montage-r6-mixamo-r5` (gepusht, nicht gemerged), **Commit** `f341b984` (Funktion in `b48f6438`, danach nur Gate-Aufruf), Basis Stamm `e75112a9`. Schalter `montage=r6` und `mixamo=r5` in `src/flags.js` (owner WS0, status pruefen). Ohne Schalter bleibt alles beim heutigen Stand.

## Was gebaut ist
- **Körper:** Mit `montage=r6` laden die Cube Pets der Spielerliste (`pet_*`, über `figuren=alle`/Vitrine) den R6-Körper `KFB_Pet_<tier>.r1x_mount_r6.glb` samt r1x-Karte (castAdapters `montageR6Datei`, playerCast, nur wenn die Karte da ist).
- **Pendel** (`waffenMount.r1.js`: `createPendel`, `montageR6Aufbau`): Feder um X (vor/zurück, bis `max_grad` 8) und Z (seitlich, zur Körperseite höchstens `innen_max_grad`), Werte aus `extras.kfb` (8°, 1,6 Hz, 0,35). Antrieb ist die Bahn des Drehpunkts, in zwei Stufen geglättet (sonst treibt der Hüpf-Takt des Gangs mit 20 m/s² das Pendel an die Grenze), kleine Beschleunigungen lassen es im Stand ruhen.
- **Slot:** Der eine `handslot.r` des Spielers hängt je Waffenklasse an einem entzerrten Träger unter `KFB_Waffe_<klasse>` (pistol, longgun, funcannon; Zuordnung `KLASSE_VON_WAFFE`). Rückstoß (waffenfeder) und Effekte laufen am Slot, unabhängig vom Pendel. Nahkampf und unbekannte Waffen bleiben am alten schwebenden Slot.
- **Anpassung der Spielwaffe:** Die Montagepunkte sind für die Kit-Waffen gemessen, die Spielwaffen sind größer (Blaster 0,99 statt 0,3 m). `anpassen` skaliert sie gleichmäßig auf waffen_skala · Kit-Länge und gleicht den echten Flächenabstand auf `nah_R` des Punktes ab, für Ruhe und für 8 cm Rückstoß; danach acht Nachprüfungen in den ersten Sekunden (Körperhaut bewegt sich mit dem Ruhe-Clip), nur nach außen.
- **Schießen ohne Arm-Clip:** Armlose Körper hatten bei Pistole und Blaster `CLIP_UNAVAILABLE`. Mit R6 läuft der Abgang über die vorhandene Marker-Uhr (Spielerzeit), wie bei einem angehaltenen Clip (`combatPlayer`, eine Bedingung).
- **Mixamo r5** (`einhand.r1.js`, `combatReferenceConfig.js`, `combatPlayer` Library-Glob): hinter den zwei r4-Hieben der Einhand-Folge stehen sechs r5-Angriffe, Clips unverändert (q760): Überkopf `kfb_sword_sword_and_shield_attack_c`, Hieb `slash_c` und `slash_d`, Stich `kfb_sword_stabbing_b`, Smash `kfb_sword_smash_a` (alle `melee_r5`), Kopfstoß `kfb_headbutt_headbutt_a` (`unarmed_r5`). Zeiten aus dem Katalog (ausholen_t, treffer_t, Clip-Länge). Speer-Idle `kfb_haft2h_2hand_idle_a` aus r4 als Haltung der Stangenwaffe (Ortiz).

## Gate „Waffe nah, nie im Körper“ (`test/montageR6.mjs`, im Spiel auf der Kampfbühne `#vitrine=r1`, SwiftShader, Zeitlimit)
Konstanten `GATE_NAH` in `waffenMount.r1.js` und im Unit-Test: 0 im Körper, Median ≤ 3 % R, Maximum 6 % R, Rückstoß 8 cm in ≤ 0,12 s.

| Wert | Ergebnis |
|---|---|
| Abstand Median (Ruhe, 8 cm Rückstoß, echter Rückstoß; 3 Pets × Blaster/Pumpflinte, 18 Werte) | **2,7 % R** |
| Abstand Maximum | **5,9 % R** (Küken mit Blaster, beim echten Rückstoß) |
| Fälle im Körper (Ruhe, 8 cm, echter Rückstoß, Laufen) | **0** |
| Echter Rückstoß im Spiel | Blaster 2,5–4,5 cm, Pumpflinte 6,8–13 cm; Dauer 0,02–0,05 s (≤ 0,12 s) |
| Pendel beim Laufen | sichtbar (bis 8°, Anfahren), 0,2–3,2 Richtungswechsel je s (Grenze 4), im Stand unter 0,2° |

Zusatz: beim Laufen schwingt das Pendel nach außen, der Abstand steigt dann bis 11 % R (Küken mit Blaster); das zählt nicht zum Gate, 0 im Körper gilt dort trotzdem.

## Funktion (alle ohne Seiten- und Konsolenfehler)
- Kuh, Küken, Schwein: je Blaster (Klasse pistol) und Pumpflinte (Klasse longgun): stehen, laufen, schießen (fire-Ereignis), keine Durchdringung.
- The Boss mit Schwert und Schild: alle sechs r5-Angriffe laufen als Folge (windup, active, recover), 5 Combos, 0 abgebrochen.
- Ortiz mit Speer: Haltung `polearm-mixamo-r5-idle`, Clip `kfb_haft2h_2hand_idle_a`, Pose OK.
- Unit `test/unit/montageR6.mjs` (CI nimmt ihn automatisch): Pendel (Eigenfrequenz, Dämpfung, max_grad, innen_max_grad, Gang ruhig, Stand ruhig, Teleport), Träger gleichmäßig, Klassenwechsel mit Rückfall, r5-Daten.
- CI `node scripts/ci/run.mjs`: 238 Tests, 233 grün, 2 bekannt rot, 3 Rückfall: `contract-static`, `bombVariantsR1`, `clownBombReferenceR1` fehlen wegen `src/private-gen` in dieser Arbeitskopie (identisch vor meinen Änderungen, siehe Lauf am Anfang).
- Rauchtest `_smoke-hashes.mjs montage=r6,mixamo=r5`: Testfahrt, Slice und beide mit den Schaltern grün (43/36/48/60 s, 0 Fehler).
- `KFB_SPLIT=1 vite build --base=./`: grün (5607 Module, 12,8 s), Ausgabe gelöscht.

## Belege (`/Users/georgv.westphalen/kfb-ws0/montage-r6-belege/`, nicht im Hub, nicht im Repo)
Nur feste `belegVideo`-Presets, selbst angesehen (Bildfolgen und Stills):
- `pendel_rueckstoss_pet_cow_seite.mp4` (7 s, Preset seite): Kuh mit Blaster stehen, laufen, anhalten, zwei Schüsse. Still `…_still.jpg`.
- `nahkampf_the_boss_dreiviertel.mp4` (7,8 s, Preset dreiviertel): Überkopf, Hieb c, Hieb d, Stich, Smash, Kopfstoß. Still `…_still.jpg`.
- Stills 1600×900 und 390×844: `kuh_blaster_*`, `kueken_pumpflinte_*`, `the_boss_schwert_*`, `ortiz_speer_*`.
- `gate_ergebnis.json` (alle Messwerte), `beleg.json`, `beleg_clips.json`.

## Offen und Befunde
1. **WSB-Daten R6 gesamt:** Von 180 Punkten liegen 17 über 6 % R (meist Fische: `pet_elephant_pistol` 8,7 %, `fisch_tetra_pistol` 8,3 % …), Median 2,0 %, 0 im Körper. Die Bodys im Spiel (Kuh, Küken, Schwein) halten 6 %.
2. **Fische und Hai:** Im Spiel gibt es als Spielerfiguren nur die Cube Pets mit R6-Körper. `montageR6Aufbau` ist körperunabhängig, Fische und Hai laufen erst mit, wenn sie als Figur oder Gegner über den cardActor geladen werden.
3. **Pumpflinte:** Echter Rückstoß bis 13 cm (Kuh, Schwein), über den 8 cm des Gates; Abstand und 0 im Körper sind dabei gemessen (echter Rückstoß, jedes zweite Bild).
4. **Pistole `pistol` (K10-Prototyp) und `spreadshot`:** brauchen Arm-Quellen (`HOLD`/`SPREAD_SOURCE_MISSING`) und gehen mit armlosen Körpern nicht; Gate nutzt Blaster und Pumpflinte.
5. **Site-Build:** `copyCastBodies` nimmt die R6-Körper nicht mit; `montage=r6` ist heute nur dev/Vitrine. Vor einem Release die 24 Pet-Dateien (13 MB) in die Kopierliste.
6. **Kopfstoß** hängt an der Schwert-Folge, der Treffer läuft über die Klingenkapsel (Contact der Kopfstoß-Clip-Zeit 0,8 s); eine eigene Kopf-Kontaktkapsel gibt es nicht.
7. **Gate-Lauf:** Dev-Server und Seite brauchen im SwiftShader mit Zeichnen 8 s je Bild; das Gate läuft deshalb mit `nodraw` und kleinem Fenster (gemessen wird an den Objekten, nicht am Bild), eigener Server mit `srv.stop()`, Zeitlimit `LIMIT_S`; kalter Start rund 5 bis 9 Minuten. Alleinlauf geprüft (`NUR=figuren FIGUREN=pet_cow`: grün, Median 2,5 % R, Maximum 4,1 % R). `ATTACH=cdp` mit `test/_montage-r6-daemon.mjs` ist nur ein lokaler Abkürzungsweg. Belege mit Metal über `lockf`, hartes Zeitlimit.
