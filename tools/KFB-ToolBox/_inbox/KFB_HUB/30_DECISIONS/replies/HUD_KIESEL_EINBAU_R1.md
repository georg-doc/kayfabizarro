# HUD Kiesel Einbau R1 · Rückweg an WS0 · 01.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Das HUD aus Claude Design R8 („Kiesel“) läuft im echten Spiel – mit echtem Rucksack, Fluff, Bubble FM (alle Songs), Fahrzeugen, Jetpacks und dem Gesprächskasten mit Porträt und einlaufendem Text. Es ist nur mit dem Schalter hudkit=kiesel an; ohne Schalter sieht das Spiel aus wie vorher.
2. Wo: nur intern, noch nicht veröffentlicht. Bilder vom echten Spiel liegen im Ordner HUD_KIESEL_EINBAU_R1 neben dieser Datei (d_… = Desktop, p_… = Handy quer).
3. Veröffentlicht: nein – diese Bau-Sitzung veröffentlicht nicht; WS0 baut es ein und veröffentlicht.
4. Wer macht als Nächstes was: WS0 übernimmt den Zweig in die Integration und baut die Vorschau-Seite mit hudkit=kiesel. Claude Design liefert R9 (Rucksack mit mehr als 20 Plätzen). Gesprächstexte und Rollen je Figur fehlen noch (R8 OFFEN 9) – bis dahin zeigt der Kasten den Café-Text aus dem Entwurf.
5. Was Georg tun muss: nichts. Wenn du magst: die Bilder d_03_talk_king_kayfabian_answers.png und p_03_talk_king_kayfabian_answers.png ansehen und sagen, ob das HUD Standard werden darf.
```

## Für WS0

**Zweig:** `hud/kiesel-r8-einbau` (Worktree `~/kfb-ws0/kiesel-wt`, abgezweigt von `ws0/spenderwelt-r1` @ 6997ba497). **Commit:** `9fdb2f197`. Nicht gepusht, kein Merge, `src/private` nicht committet.

**Schalter:** `hudkit=kiesel` statt `hudkit=clay` in der Testfahrt-Adresse (neuer Eintrag in `src/flags.js`, Status pruefen). `hudkit=kiesel` schaltet die Minimal-Schicht als Wirt selbst ein (kein `hudmin=r1` nötig). Ladevorhang und Radio-Tasten (M, Punkt) gelten wie bei clay.

**Private Teile (nicht im Repo, bitte in den privaten Bestand übernehmen):** `src/private/70_HUD/kiesel_r1/` (71 Dateien, 2,4 MB, Herkunft in `QUELLE.md` dort): k2w-Knöpfe, Washi-Pfeil, HUD-Teile aus `hud-r6/a`, 13 Porträt-Ausschnitte `por_<id>.webp` (aus den 18 MB Ganzkörperbildern auf 280 KB), 14 Fahrzeug- und 3 Jetpack-Bilder. Fehlen sie, installiert sich Kiesel nicht und das bisherige HUD bleibt.

### Bestandsvergleich mit Issue #130 (Minimal Clay HUD R14)
| Teil | R8 ersetzt? | Wie gelöst |
|---|---|---|
| Sichtbare Schicht (createHudMinimal/R14-Markup) | ja | Kiesel installiert sich in `hudMinimal.js` wie Washi; die R14-Schicht bleibt unsichtbar als Befehls-Halter |
| `createHudV6` | nein, bleibt Wirt | `HUDMIN` gilt auch bei `hudkit=kiesel`; Deck-Viewer, Meldungen, 3D-Pfeil, Almanach-L3 bleiben |
| Inventar (HudR5f über `chestProv`) | nein | nur gelesen über `dom().chest`; Ausrüsten/Wegwerfen über dessen `equip`/`drop` |
| Audio-Host (`kfbAudio`, ein AudioContext) | nein | `nowPlaying`, `musicTracks`, `musicPlay`, `musicSkip`, `musicPause`, `setVolume`; kein eigener Kontext |
| Eingabe (`hostKeys`) | nein | ein Handler über `addHostKeyHandler` (PRIO.hud + 1); Figur steht im Gespräch über `KIESEL_LOCK` in `M1Player.keys()` |
| `hudMotion.deformer` | nicht benutzt | Hover/Druck kommen als CSS aus dem Entwurf; kein zweiter Deformer |
| Einstellungen | Aussehen ja, Inhalt nein | Reiter und Zeilen aus `dom().setProv` (Game, Character, World, Sound, Controls, Accessibility) im R8-Fenster |
| HudClay-Weichen | – | `globalThis.__kfbKiesel` neben `__kfbWashi` (Rucksack B, Playlist, Einstellungen öffnen im Kiesel-Fenster) |

### Umfang R1 – Stand
1. **Schalter** `hudkit=kiesel`, clay bleibt Standard. Erledigt.
2. **Feste Plätze und Fenster aus R8:** Almanach-Stapel, Leben + 6 Fluff + Summe, Bubble FM mit 5 k2w-Knöpfen, Kompass mit Minimap des Spiels und Zielen, Aktionsleiste (Waffe, Gegenhand, Kontext, Reisen), Tacho beim Fahren/Fliegen, Rucksack, Figur-Knopf; Fenster Fluff, Ziele, Bubble FM, Einstellungen, Rucksack, Fächer Waffen/Gegenhand/Reisen. Gesprächskasten mit Porträt aus der JSON: Höhe = Kastenhöhe × (1 + Überstand), Maßstab = Kastenhöhe / rect.h, unten bündig, oben nicht beschnitten (gemessen: Desktop 63 px, Handy 49 px über der Oberkante, nur transparent bis zur Kappe bei −60/−46 px). Erledigt.
3. **Text-Stream:** Zeichen-Index je Spieltakt, 42 Zeichen/s ohne Stimme, mit Stimme Wortzeiten (`talk(fig, skript, { voice: { '<fig>:<knoten>:<seite>': [[ms, charIndex], …] } })`). Space/Enter/→ zeigt erst den ganzen Text, dann die nächste Seite; Antworten erst bei vollem Text; Reduce motion = sofort. Test `test/unit/kieselStream.mjs`. Erledigt.
4. **k2w-Knöpfe und Washi-Glyphen in einem Maßstab:** alle Radio-Knöpfe 30 × 30, Transport 34 × 34, Blätterknöpfe Washi-`play.png` 15 × 18 (gemessen). Erledigt.
5. **Echte Spieldaten:** Rucksack (Waffen, Fundsachen, Karten, Songs), Fluff (`countsShown`), Bubble FM (60 Songs, Dauer, Favoriten über `radioFavs`, Mixer), Fahrzeuge (`host.racers`, 17 Stück mit R8-Bild oder Spiel-Icon), Jetpacks (`JET_VARIANTEN` Diesel/Rocket/Twin, Wahl lädt neu wie bisher), Karten/Decks, Ziele mit Entfernung. Erledigt.
- **Rucksack > 20 Plätze:** Seiten (20 je Seite) und Stapelzähler ×n (gleiche Fundsache = ein Platz) sind eingebaut; heute begrenzt HudR5f noch auf 20. Wartet auf Claude Design R9.

### Belege (echtes Spiel, Vite-Dev-Server der Worktree, Playwright/Chromium)
Ordner `replies/HUD_KIESEL_EINBAU_R1/`, Protokoll `log.txt`, Skript `beleg_skript.mjs`.
- Desktop 1280 × 720 und Handy 844 × 390: `01_hud`, Gespräch mit drei Figuren (King Kayfabian, Man in Black, Michelle) je `02_…_stream` und `03_…_answers`, `04_backpack`, `05_bubblefm`, `06_settings`, `07_travel_vehicles`, `08_travel_jetpack`.
- Selbst geprüft (aus `log.txt`): nichts außerhalb des Bildes (alle Plätze und Fenster, beide Größen); Glyphen gleich groß; Stream läuft (z. B. 20/87 Zeichen nach 0,7 s), Space → 87/87 ohne Antworten, Space → Seite 2, Enter → voller Text mit Antworten, Esc schließt.
- Konsole: keine Fehler aus dem HUD. Übrig bleiben 404 auf `card-packs/forget_utopia|ignore_dystopia/manifest.json` – identisch mit `hudkit=clay` im selben Dev-Server (Kartenpakete fehlen dort), nicht vom Kiesel-HUD.
- Build: `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` grün. `test/unit/flags.mjs`, `flagsEn.mjs`, `kieselStream.mjs` grün.

### Geänderte Dateien
- neu: `src/hud/kiesel/{HudKiesel.jsx, kieselStyle.js, kieselStream.js, kieselAssets.js, talkLock.js}`, `src/data/hud/portraet_kiesel_r1.json`, `src/data/hud/kiesel_talk_probe.r1.json`, `scripts/hud-kit/kiesel_portraet_r1.py`, `test/unit/kieselStream.mjs`
- geändert (je 1–3 Zeilen): `src/hud/minimal/hudMinimal.js` (Installation), `src/hud/hudV6.js` (Minimal-Wirt bei kiesel), `src/HudClay.jsx` (Fenster-Weiche, Radio-Tasten), `src/m1/M1Player.jsx` (Eingabesperre im Gespräch), `src/main.jsx` (Ladevorhang), `src/flags.js` (Schalter), `src/hud/minimal/washi.js` (`farbe` exportiert, Minimap-Farben wiederverwendet)

### Offene Punkte
1. **Spiel-Gespräch noch nicht im Kasten.** Die echten Gespräche (WissenHost, `wissen=r1`) laufen weiter über Sprechblasen; sobald eins startet, schließt der Kasten. Der Kasten wird heute über `__kfbKiesel.talk('<figur>')` geöffnet (Prüf-Haken). Entscheidung Georg/WS0: Kasten statt Blasen für Wissen-Gespräche? Dann Brücke `wissenTalk` → `talk()` (Zeilen aus der Karten-SSOT, Antworten aus `T.answers()`).
2. **Gesprächstexte und Rollen je Figur** (R8 OFFEN 9): Prüfskript ist der Café-Text des Entwurfs, Rolle leer (das Figuren-Register hat keine Rollen).
3. **VO-Wortzeiten** (R8 OFFEN 7): Schnittstelle steht, Daten fehlen; ohne Stimme 42 Zeichen/s.
4. **Ohne Spiel-Besitzer nicht eingebaut:** Power-up- und Heiltrank-Platz, Cape/Rocket/Teleport im Reise-Fächer, Kayfabrication- und Figur-Fenster (Figur-Knopf öffnet Einstellungen › Character, Almanach-Klick das vorhandene L3-Fenster).
5. **HUD-Größe:** Kiesel skaliert mit Fensterhöhe / 720 (Handy / 390), der Regler „HUD size“ wirkt noch nicht darauf.
6. **Schriftschnitt 400:** Fredoka ist im Spiel nur in 500/600/700 geladen; Fließtexte des Entwurfs mit 400 erscheinen etwas kräftiger.
7. Pinch/Joystick-Deko des Handy-Entwurfs nicht übernommen (das Spiel hat eigene Touch-Steuerung).
