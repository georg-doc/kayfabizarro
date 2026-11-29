# RETURN R1 · HUD Washi ins Spiel (Brief HUD_WASHI_SPIEL_R1, WS0, 24.11.2026)

**Stand:** Zweig `ws0/hud-washi-r1` @3eaeb483 im privaten Repo (zwei Commits auf Stamm `game/integration-r2` @1582939e, nichts unter `src/private/`), nicht gemergt. Schalter `hudwashi=r1` (flags.js, owner WS0, status `pruefen`). Ohne den Schalter oder ohne die privaten Teile bleibt Papier R2 wie bisher.

## Was gebaut ist
- Neue Schicht `src/hud/minimal/washi.js` im Minimal-HUD (Einbau in `hudMinimal.js`, `HudClay.jsx`). Stile, Markup und Teile kommen unverändert aus dem Prototyp v53 (`scripts/hud/port_washi_r1.py` erzeugt `washiTpl.js` und `src/data/hud/washi_teile.r1.json`, wiederholbar). Washi zeichnet allein, die R14-Schicht ist ausgeblendet, Papier R2 wird bei `hudwashi=r1` nicht installiert. Das alte HUD ist im Lauf nirgends sichtbar (Prüfung im Spiel: `altesHudSichtbar=false`).
- Alle Befehle laufen über die vorhandenen Owner: Waffe/Wurf (`roboarm.loadout`), Reise (`host.travelTo/setRacer`), Rucksack (`dom().chest`), Radio (`audio`), Ziele (`host.setGoal`), Einstellungen (dieselben Reiter und Zeilen wie das alte Fenster, `setProv`), Almanach (`host.almanac`, echte Kartenbilder), Garderobe/Figurenwahl, Fluff-Ziel für den Plopp (`fluffZiel`). Esc: Palette zu, sonst Fenster zu, sonst Pause (Zeit steht, Prototyp). Nie zwei Fenster zugleich.

## Übernommene Teile je Element (alle Leit-Serie Washi-1448, Fenster Paperart 06)
- Oben links: Leben (Papier-Balken, Füllung und Farbe aus dem Spiel), Tempo (7 Zellen), Radio-Leiste senkrecht (Pause/Play, Weiter, Playlist, Ton) mit Takt-Reaktion.
- Oben Mitte: Fluff-Summe (Fuji-Papier) und sechs Fluff-Kugeln mit Zählern.
- Oben rechts: Kompass-Teil mit Minimap nur im Innenfeld, Nadel = Laufrichtung, Wegpunkt-Pfeil am Rand; Zahnrad; darunter der 5er-Satz Wegpunkt-Karten (je Art eine Farbe).
- Unten links: Almanach-Band mit Gesamtzahl und Stapel der letzten drei Karten, Porträt (FB-Kopf), Garderobe-Pfeil.
- Unten Mitte: zwei Fäuste (links aktive Waffe + Palette mit Waffen und Wurfwaffen, rechts Zweitfeuer/Wurf mit Ladung).
- Unten rechts: Rucksack-Palette, Reise-Palette (Fuß, Fahrzeuge, Jetpack).
- Fenster: Einstellungen (6 Reiter), Pause, Almanach (Raster, Klick = große Karte), Orte, Garderobe; Playlist als Palette am Radio.
- Nicht übernommen (Prototyp-Teile ohne Spielfunktion, Liste `OHNE_FUNKTION` im Port-Skript): Rezepte/Kayfabricate, Belohnungswahl, Slop-Album, eigene Touch-Ebene.

## Lücken (bleiben beim R2-Teil/Spiel-Symbol, nichts gezeichnet, Verweis `replies/HUD_CLAYBOUND_R1/AUFTRAG_CHATGPT_HUD_LUECKEN_R1.md`)
- Waffen ohne Washi-Teil: nur Faust, Blaster, Schwert, Gatling, Raketenwerfer, Granate, Bombe haben eins; alle anderen Waffen und Rucksack-Fundsachen zeigen das Spiel-Symbol.
- Fahrzeuge: nur Rust Runner und Crimson Flame Dragster haben ein Washi-Teil, die übrigen das Spiel-Symbol.
- Porträts: FB, Big Vegas, Ortiz, Michelle, The Boss, Hunky, Dory aus Washi; alle anderen Figuren das Porträt aus Papier R2.
- Orte: fünf Ortsbilder (Amphitheater, Theater, Fold, Unterwasser, Aquarium); weitere Ziele ohne Bild.

## Abweichungen vom Prototyp (jeweils nur, damit nichts überlappt oder abgeschnitten wird)
1. Handy quer: Porträt und Fäuste liegen anders als im Prototyp (dort überdeckten Rucksack/Reise die Fäuste und das Porträt das Tempo). Porträt unten links neben dem Radio, Fäuste links neben Rucksack/Reise; Radio bleibt auf dem Handy sichtbar (Prototyp blendete es aus, die Playlist hing dann am Porträt).
2. Reise- oder Rucksack-Palette offen: die Wegpunkt-Karten blenden aus (sonst überdeckt die Palette die unteren Karten des 5er-Satzes). Reise-Palette bricht bei vielen Fahrzeugen in eine zweite Spalte um, Rucksack scrollt.
3. Fenster schrumpfen nur als Ganzes, wenn die Seite zu klein ist (Maßstab nie über 1, nichts gedehnt): Almanach und Orte waren höher als 700 Einheiten.
4. Tablets behalten das Desktop-Bild; Handy-Maßstab und Dreh-Hinweis (hoch) nur, wenn die kurze Seite unter 600 px liegt (Prototyp: jedes Touch-Gerät).
5. Fluff-Wimpel „Kolben“ (Kayfabricate) entfällt, `hudReakt` bekommt die Option `vars:false` (Bildzeit, siehe Gate); sonst Code unverändert.
6. Aktive Wegpunkt-Karte behält den goldenen Schein des Prototyps (der einzige Schatten mit Farbe); die Prüfung nimmt ihn aus.

## Gate
- **Treffertest** `test/_washi-treffer.mjs`: echte Mausklicks auf Radio (4), Fäuste, Waffen-/Wurf-/Reise-/Rucksack-Paletten, Wegpunkt-Karten, Almanach, Zahnrad, Einstellungen (Schalter, Auswahl, Regler, Reiter, Schließen), Pause (Weiter, Steuerung, Neustart-Frage, Orte), Orte, Garderobe: **31/31**, keine Seitenfehler. Im echten Spiel (DOM-Klicks, weil der Mausfang echte Klicks schluckt wie beim alten HUD): Waffen-, Reise-, Rucksack-, Playlist-Palette, Einstellungen, Pause öffnen/schließen, Esc schließt Palette, Pause stoppt die Zeit und gibt sie zurück.
- **Regel-Prüfung 1–7 als Code** (`__washiPruefung` in `test/_washi-harness.js`): Maßstab je Bild ≤ 1, kein Seitenverhältnis-Fehler bei gedehnten Teilen, nichts abgeschnitten, keine Überlappung der HUD-Gruppen und der Paletten, höchstens ein Fenster, kein farbiger Schein auf Teilen. **50/50 Zustände grün** (5 Geräte × 10 Zustände: Grund, Waffen, Reise, Rucksack, Playlist, Einstellungen, Pause, Almanach, Orte, Garderobe).
- **Bildzeit** (HUD-Update samt erzwungenem Layout, 12 s im Spiel, GPU): Washi 0,63 ms, Papier R2 0,63 ms, Differenz 0 (Grenze +0,5). Vorher 1,88 ms; Ursache waren die `--puls-*`-Variablen von `hudReakt` auf allen Gruppen.
- **CI** `node scripts/ci/run.mjs`: 235 Tests, 233 grün, 2 bekannt rot (audioMixer, deps), Rückfall 0. `KFB_SPLIT=1 vite build --base=./` grün.

## Geräte-Prüfung
1600×900, 1280×800, Tablet 820×1180, Handy 390×844 hoch und 844×390 quer, je 10 Zustände (`belege_r1/geraete/*.jpg`, Prüfstand `test/washi-harness.html` mit den echten Washi-Teilen und Spiel-Stubs). Maßstab 1,0 / 0,8 / 0,51 / 0,24 (hoch) / 0,56 (quer). Handy hoch zeigt den Dreh-Hinweis des Prototyps über dem HUD. Alles passt ohne Überlappung und Abschneiden.

## Belege (`replies/HUD_WASHI_SPIEL_R1/_privat/belege_r1/`)
- `spiel/` Stills im Spiel-Look: Grund, Waffen offen, Reise offen, Einstellungen, Pause, Ziele, Rucksack, Playlist.
- `neben_prototyp/` Prototyp links, Spiel rechts (Grund, Waffen, Reise, Einstellungen, Pause, Ziele); `proto/` die Prototyp-Bilder.
- `geraete/` 50 Stills; `video_fahren_kampf.webm` (Fahren, Wechsel zu Fuß, Faust und Waffe); `treffer.json`, `geraete.json`, `spiel.json`.

## Offen
1. **Private Teile:** `src/private/70_HUD/washi_r1/` (103 Dateien, 4,2 MB) liegen untracked im Arbeitsbaum von `kfb-mvp/src/private` und sind NICHT im Zweig. Ohne sie bleibt der Schalter ohne Wirkung (Rückfall auf Papier R2). WS0 muss sie in assets/private aufnehmen.
2. Der Mausfang (`mausblick`) schluckt Klicks aufs HUD wie beim alten HUD; Alt gibt die Maus frei. Nicht geändert.
3. Das Video zeigt im Seitenprotokoll `setPointerCapture`-Fehler aus dem Spiel selbst (nicht aus der Washi-Schicht, deren Regler fängt den Fall ab).
4. Tablet hochkant ist klein (Maßstab 0,51, Schrift der Wegpunkt-Karten um 9 px), weil die Breite begrenzt; der Prototyp kennt keinen eigenen Tablet-Maßstab.
5. Nach Georgs PASS: `hudwashi=r1` in `SLICE1_SCHALTER` statt `hudpapier=r2` (WS0).
