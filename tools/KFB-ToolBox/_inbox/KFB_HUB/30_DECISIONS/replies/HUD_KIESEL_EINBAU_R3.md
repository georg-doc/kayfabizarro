# HUD Kiesel Einbau R3 · Rückweg an WS0 · 01.12.2026 (Brief BRIEF_HUD_KIESEL_EINBAU_R3, Claude Design R10d)

```text
FÜR GEORG
1. Was ist jetzt anders: Das Kiesel-HUD kennt jetzt alle Modi aus Claude Design R10: offene Welt, Kickoff (Start, Match, Combat) und Dungeon. Je Modus erscheinen nur die passenden Plätze. Am Handy liegt alles innerhalb der sicheren Ränder, der Kampf-Cluster rechts entspricht deiner Freigabe. Unter dem Leben zeigt eine gelbe Stamina-Leiste Verbrauch und Erholung. Neu sind außerdem die Garage, die Fahrzeugwahl beim Kickoff, die Perk-Kacheln und eine gesperrte Rucksack-Seite, die zum Rezept „+20 slots“ führt. Die Knöpfe kommen jetzt aus dem Clay-Bestand, Michelles Zöpfe bleiben wie sie sind.
2. Wo: nur intern, noch nicht veröffentlicht. Große Einzelbilder je Modus und kurze Videos liegen im Ordner HUD_KIESEL_EINBAU_R3 neben dieser Datei (d_ = Desktop, p_ = Handy mit eingeblendeten Sperrzonen).
3. Veröffentlicht: nein – WS0 baut es ein und veröffentlicht.
4. Wer macht als Nächstes was: WS0 übernimmt die neuen privaten Teile, legt die Zahlen fest (Stamina, Fluff-Kosten) und schließt Kickoff und Dungeon an. Claude Design bekommt die Liste „fehlt im Kit“ und ordnet in R11 die Washi-Knöpfe zu (Hub b656).
5. Was Georg tun muss: nichts. Ein Hinweis: Der Prüfknopf „Bühne (J)“ überdeckt am Handy weiter den Rucksack. Die sicheren Ränder lösen das nicht, weil der Knopf selbst im Notch-Rand sitzt. WS0 entscheidet, wohin er wandert.
```

## Für WS0

**Zweig:** `hud/kiesel-r8-einbau`, neuer Commit `0b897b1ff` (auf `903e3b5c4`), gepusht auf den eigenen Zweig mit dem Deploy-Schlüssel. Kein Merge, nichts auf `game/integration-r2`, `src/private` nicht committet, im privaten Checkout nichts gestaget. Alles bleibt hinter `hudkit=kiesel`.
**Geändert:** `src/hud/kiesel/HudKiesel.jsx`, `src/hud/kiesel/kieselAssets.js`; neu `scripts/hud-kit/washi_cut_r2.py`. Außerhalb von `src/hud/kiesel` ist nichts geändert.
**Prüfungen:** `test/unit/kieselStream.mjs` und `test/unit/flags.mjs` grün; `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` grün. Konsole: keine Fehler aus dem HUD. Übrig bleiben die bekannten 404 auf `card-packs/…/manifest.json` im Dev-Server, gleich wie mit `hudkit=clay`.

**Neue private Dateien – bitte nach assets/private übernehmen:**
- `src/private/70_HUD/kiesel_r1/i_bolt.png`, `glyph_jump.webp`: Boost/Fähigkeit und Kickoff-Sprung, unverändert aus R10d `design/hud-r6/a/`. `QUELLE.md` ist ergänzt.
- `src/private/70_HUD/washi_r2/`: 28 Washi-Ausschnitte plus `MANIFEST_washi_r2.json`. Datei, Bogen und bbox stehen in der Tabelle unten.
- Benutzt, aber schon im Bestand: `70_HUD/smooth_r2/i_close.webp`, `glyph_base_exit.webp`; `kiesel_r1/k2w_left.png`, `k2w_right.png`.

### Belege (echtes Spiel, erst nach `window.__kfbReady`, kein Vorhang; 28 Einzelbilder, alle angesehen)
Je Bild: was es zeigt · daneben die Definition aus HUD_MODI.md. Handybilder zeigen die Sperrzonen rot gestreift (links/rechts 47 px, unten 21 px), die Notch und die Trefferflächen türkis.

| Bild (Desktop · Handy) | Was es zeigt | Definition HUD_MODI.md |
|---|---|---|
| `d_01_welt` · `p_01_welt` | Offene Welt beim Gehen: Almanach, Leben und Fluff, Bubble FM, Kompass mit Zielen, Rucksack, Kopf, Leiste bzw. Handy-Kampf-Cluster | Offene Welt: OL Almanach-Stapel · OM Leben, Stamina*, Fluff · OR Bubble FM · R Kompass, Ziele · UL Rucksack, Kopf · UM Aktionsleiste · Handy rechts unten Feuer-Cluster |
| `d_02_welt_kampf_stamina` · `p_02_…` | Nach sechs echten Schüssen (Waffe 2) ist die Stamina-Leiste unter dem Leben sichtbar und gesunken | *Stamina in der offenen Welt nur im Kampf (Zielen) oder solange sie sich erholt |
| `d_03_dungeon` · `p_03_dungeon` | Dungeon-Modus: wie die Welt ohne Tacho, Stamina immer sichtbar | Dungeon: Almanach, Leben, Stamina, Fluff, Bubble FM, Kompass, Rucksack, Kopf, Aktionsleiste |
| `d_04_kickoff_start` · `p_04_…` | Kickoff Start über dem gedimmten Spiel: Team, Fahrzeugleiste (16 Fahrzeuge des Spiels), Präsentation des Wagens, Ready | Vollbild Präsentation: Fahrzeugwahl (Start) |
| `d_05_kickoff_countdown` · `p_05_…` | Countdown „2 · Get ready“ in der Mitte, Spielstand 0:0, Uhr 5:00, Boost 33 | Mitte Meldungen: Countdown 3/2/1/Go! |
| `d_06_kickoff_match` · `p_06_…` | Kickoff Match: Spielstand Blue 2 · 3:41 · 1 Orange, Ballkamera On (Y), Boost-Leiste 64; Fluff, Almanach, Kompass, Rucksack und Kopf aus; am Handy Boost groß und Sprung | Kickoff Match: OM Spielstand Blau · Uhr · Orange · R Ballkamera On/Off [Y] · UM Boost-Leiste 0–100 · Handy Boost (groß), Sprung · Radio am Handy ohne Titelzeile |
| `d_07_kickoff_goal` · `p_07_…` | „GOAL!“ mit Team „Blue“, Spielstand 3:1 | Mitte: Goal!, Save! |
| `d_08_kickoff_combat` · `p_08_…` | Kickoff Combat: Spielstand, darunter Leben und Stamina; Leiste Angriff, Gegenhand, Fähigkeit (Boost); am Handy der Kampf-Cluster | Kickoff Combat: Spielstand + darunter Leben, Stamina · Boost-Leiste · dieselben Kampfplätze wie im Dungeon |
| `d_09_gespraech` · `p_09_…` | Gespräch mit Michelle. Am Handy sitzt der Kasten zwischen den Rändern (55 px), die Zöpfe enden genau am Bildschirmrand | Safe Area gilt für alles: Gesprächskasten links/rechts 55 px, unten 25 |
| `d_10_rucksack` · `p_10_…` | Rucksack mit Präsentationsbaustein als Detail (Pistole, „Unequip“) | Vollbild Präsentation: Rucksack-Detail |
| `d_11_rucksack_gesperrt` · `p_11_…` | Reiter Items, Seite 2 gesperrt (gestreifte Plätze), Detail „20 more slots“ → „Open Kayfabrication“ | Rucksack: 20 Plätze, gesperrte Vorschauseite führt in die Kayfabrication |
| `d_12_kayfab_slots` · `p_12_…` | Kayfabrication mit Rezept „+20 slots“ (Platzhalterkosten 3/3/0/3/3/3) neben „Paint“ | Rezept „+20 slots“, Kosten Platzhalter |
| `d_13_garage` · `p_13_garage` | Garage der offenen Welt: Fahrzeuge des Spiels, Präsentation, „Drive“ | Vollbild Präsentation: Garage |
| `d_14_perks` · `p_14_perks` | Drei Perk-Kacheln im Präsentationsbaustein, Hero-Shot-Platzhalter | Vollbild Präsentation: Perk |
| `p_15_buehne_j_kiesel` (+ Ausschnitt), `p_15_buehne_j_clay_vorher` | Mit `buehne=r1` überdeckt „Bühne (J)“ den Rucksack (siehe unten) | – |

**Videos** (`video/`, WebM):
- `*_video_moduswechsel`: Welt → Dungeon → Kickoff Start → Countdown → Match → Goal → Combat → zurück zur Welt.
- `*_video_countdown`: 3 / 2 / 1 / Go!.
- `*_video_stamina`: Angriffe, Verbrauch, Erholung nach 0,9 s.
- Gemessen (log.txt): Stamina 100 % → 73 % nach den Angriffen → 2,5 s später wieder 100 %, Desktop und Handy gleich.

**Safe Area gemessen (Handy 844 × 390):** Kein Bedienelement liegt in den Sperrzonen. Das Prüfskript meldet nur die Vollbild-Behälter `bar` und `lobby` (inset 0). Beispiele: Almanach ab x = 55, Rucksack ab x = 50 (Entwurf R10: E − 5), Radio bis x = 796, Kompass bis x = 789, Gesprächskasten 55…789, Kickoff-Boost unten bei y = 365.
**Zusätzlich zur Übersicht:** `zusatz_kontaktbogen_desktop.jpg`, `zusatz_kontaktbogen_handy.jpg`, `zusatz_washi_r2_ausschnitte.png`.

### Teil → Quelle (wer liefert die Daten)
| Teil | Quelle / Besitzer | Stand |
|---|---|---|
| Modus world / dungeon | `__kfbKiesel.mode('dungeon')`, sonst `host.gameMode()`, sonst Welt | Dungeon-Besitzer im Spiel noch nicht aktiv (`infiniterooms` aus); in den Belegen über den Datenplatz gesetzt |
| Modus Kickoff Start / Match / Combat | `__kfbKiesel.kickoff({ phase, combat, b, o, clock, ot, boost, cam, count, ev, evTeam, evSub, title, onCam, onBoost, onJump, onReady })` | Kickoff hängt noch nicht an; Belege speisen den Datenplatz. Fehlt ein Wert, bleibt der Platz leer (kein erfundener Torschütze, kein Tempo) |
| Leben | `st.hp` (HudClay) | echt |
| Stamina | `__kfbKiesel.stamina(v)` vom Besitzer; ohne ihn das Platzhaltermodell (R10-Werte: links 9, rechts 16, Erholung nach 0,9 s mit 30/s) an echten Schüssen aus `host.combat().shots` und an den Faust-Knöpfen | Werte = Platzhalter bis WS0 |
| Fluff, Rucksack, Bubble FM, Karten, Ziele | wie R1/R2 (`countsShown`, `dom().chest`, `kfbAudio`, `host.almanac`, `host.goals`) | echt |
| Kickoff-Fahrzeuge, Garage | `host.racers()`, R8-Bilder `veh_*` bzw. `host.vehicleIcon`, „Drive“ = `host.setRacer` + `travelTo('drive')` | echt (16 Fahrzeuge inkl. Bathtub Kart und Combat Mech; Combat Mech ohne Bild → Name) |
| Perks | `__kfbKiesel.perks(list, onPick)` | kein Spiel-Besitzer; Belege mit den Platzhalter-Perks aus R10 |
| Fähigkeit (Handy, Desktop im Kickoff Combat) | Kickoff: `ko.onBoost`; sonst `host.ability()` | `host.ability` fehlt im Spiel |
| „+20 slots“ | `host.addBackpackPage()` | fehlt; ohne Besitzer wird kein Fluff verbraucht, Meldung „Backpack size comes with the fluff economy“ |
| Joystick-Platz (Handy) | nur Anzeige (Ring 84 px) | Eingabe gehört der Touch-Schicht (`touch=r1`, nicht in der Testfahrt) |
| Kickoff-Sprung, Boost (Handy) | `ko.onJump`, `ko.onBoost` | Besitzer fehlt |

### Knöpfe im Clay-Look (Georg q982)
- Schließen: freistehendes X `smooth_r2/i_close` in allen Panels und Fenstern statt des gezeichneten X.
- Gespräch verlassen: `smooth_r2/glyph_base_exit` in der Antwortzeile „Leave“.
- Blättern: `kiesel_r1/k2w_left` / `k2w_right` (Original-Scheibe mit Washi-Glyphe, gleiche Familie wie die Radioknöpfe). Ersetzt wird die CSS-Scheibe mit gespiegeltem `icons/play.png`, die Ursache des schiefen linken Pfeils. Gilt im Gespräch, im Rucksack, in Fächern, beim Kickoff-Start und bei den Fahrzeugen. Optisch gemessen liegt das linke Dreieck bei 98,25/200, das rechte bei 100,75/200; links ist es um +0,9 % nachgerückt. `chev_l`/`chev_r` bzw. `g_left`/`g_right` aus dem Nachtrag wären ohne Scheibe flach. Die k2w-Knöpfe enthalten dieselben Washi-Glyphen auf der Clay-Scheibe.
- Annehmen/Ablehnen: In den Kiesel-Fenstern gibt es heute keinen reinen Annehmen- oder Ablehnen-Knopf, die Aktionen sind Text-Pillen wie „Ready“, „Drive“ oder „Equip“. `r_check`/`r_close` sind angebunden (`ck()`), aber nicht platziert. Ohne Zuordnung aus R11 wird nichts erfunden.
- **Fehlt im Kit:**
  - Antwort-Nummern 1–3 als Clay-Kappe (Beschriftung der Antwort-Sprechblasen, V-1099). Heute braune Text-Kappen.
  - Tastenkappe „Esc“ und andere Tasten-Chips („Space“, „Y“, „I“, „LMB“).
  - Aufklapp-Chevron am Fluff und an „All targets“ (heute CSS-Kiesel mit Dreieck).
  - Runde ✓, i und ? auf Bogen 04: Es gibt dort nur ▶ ⏸ ↻ ✗ ≡ ⚙ ▲ ▼. ✓ und ✗ gibt es nur eckig auf Bogen 05 (mit ausgeschnitten), ? nur als Kartennadel, i gar nicht.

### Washi-Ausschnitte (Nachtrag 5b) · Teil → Quelle
Regel WASHI_VORLAGEN: ausgeschnitten, nie nachgezeichnet, 4 px Rand, Bogen-Maßstab. Nachbarteile im Rechteck sind transparent. Bogen 04 hat einen halbtransparenten Schleier statt freien Grund, deshalb dort die Schwelle Alpha > 120. Mehrteilige Zeichen (vier Punkte, Doppel- und Dreifach-Chevron) sind als ein Teil geschnitten. Nur geschnitten, nicht zugeordnet: Die Zuordnung zu den Rufen im Ruf-Radial macht Claude Design in R11 (b656). Ablage `src/private/70_HUD/washi_r2/`, Skript `scripts/hud-kit/washi_cut_r2.py`.

| Datei | Bogen (raw/) | bbox x, y, b, h |
|---|---|---|
| `rb_play.png` | washi_04_hud_set_radio_karte_leisten | 1190, 120, 79, 80 |
| `rb_pause.png` | washi_04 | 1275, 120, 79, 79 |
| `rb_refresh.png` (↻) | washi_04 | 1358, 120, 80, 80 |
| `rb_close.png` (✗) | washi_04 | 1442, 119, 81, 82 |
| `rb_menu.png` | washi_04 | 1184, 198, 85, 85 |
| `rb_gear.png` (⚙) | washi_04 | 1275, 199, 80, 80 |
| `rb_up.png` | washi_04 | 1365, 205, 72, 72 |
| `rb_down.png` | washi_04 | 1447, 205, 73, 72 |
| `sq_check.png` (✓ eckig) | washi_05_hud_set_radio_portraetleiste | 1322, 588, 95, 87 |
| `sq_close.png` (✗ eckig) | washi_05 | 1427, 588, 99, 87 |
| `s_star_gold.png` | washi_01_wimpel_flaggen_anhaenger | 967, 726, 85, 81 |
| `s_star_cream.png` | washi_01 | 1058, 736, 62, 61 |
| `s_sparkle.png` | washi_01 | 1123, 726, 71, 77 |
| `s_bolt.png` | washi_01 | 1197, 733, 53, 75 |
| `s_shield.png` | washi_01 | 1264, 725, 78, 88 |
| `s_heart.png` | washi_01 | 1351, 735, 82, 73 |
| `s_dots4.png` | washi_01 | 1292, 810, 59, 55 |
| `s_dot.png` | washi_01 | 1371, 813, 47, 48 |
| `s_chev2.png` | washi_01 | 1266, 870, 59, 50 |
| `s_chev3.png` | washi_01 | 1345, 870, 79, 50 |
| `s_arrow_curved.png` | washi_01 | 1098, 926, 79, 55 |
| `s_cycle.png` | washi_01 | 1186, 922, 62, 62 |
| `s_rosette.png` | washi_01 | 1254, 924, 79, 103 |
| `s_crown.png` | washi_01 | 1338, 929, 99, 77 |
| `s_laurel_l.png` | washi_01 | 789, 982, 58, 96 |
| `s_laurel_r.png` | washi_01 | 849, 982, 58, 96 |
| `s_wings_star.png` | washi_01 | 917, 995, 155, 80 |
| `s_belt.png` | washi_01 | 1077, 984, 174, 94 |

Nicht geschnitten, weil schon in `icons/` (Bogen 08): Plus, Minus, Häkchen, Kreuz, Dreiecke auf/ab/links/rechts, einfache Pfeile.

### Bühne (J) – Merge-Befund geprüft
Mit `buehne=r1` am Handy (844 × 390) gemessen: Der Knopf „Bühne (J)“ liegt bei x 12–98, y 179–211, der Rucksack bei x 50–94, y 156–200. Sie überlappen weiter. Die Safe Area löst das nicht, weil das Bühnen-Prüfpanel (`src/world/buehne/buehnePanel.js`, `left:12px; top:50%`) selbst im Notch-Rand sitzt. Das Panel gehört der Kampfbühne, ich habe es nicht geändert. Vorschlag für WS0: am Handy `left:55px; top:214px`, im freien Band zwischen Rucksack (bis y 200) und Joystick-Ring (ab y 263).

### Abweichungen von R10 (nur wo das Spiel es erzwingt)
1. Kickoff-Sprung und -Boost am Handy sitzen 25/29 px statt 18/22 px über dem Rand, damit sie über der Home-Leiste liegen (R10d: Safe Area gilt für alles).
2. Kickoff-Kicker „Kickoff · 3 vs 3 · 5:00“ und die Goal-Unterzeile „FrizzleBob · 87 km/h“ waren Entwurfstexte. Sie erscheinen nur, wenn `kickoff()` sie liefert (`title`, `evSub`).
3. Kickoff-Start zeigt die Fahrzeuge des Spiels (16) statt der 14 aus dem Entwurf.
4. Power-up und Heiltrank fehlen im Handy-Cluster und in der Leiste, weil sie keinen Spiel-Besitzer haben (wie R1). Reisen sitzt auf dem R10-Platz 509/342.
5. Die Garage ist im Spiel noch nicht erreichbar (R10 öffnet sie über eine Prüfzeile), nur über `__kfbKiesel.openGarage()`. Ein Einstieg (z. B. über das Fahrzeug im Reise-Fächer) wäre eine Entscheidung für Claude Design oder WS0.

### Offene Punkte
1. Zahlen von WS0: Stamina-Regeln, Fluff-Kosten für „+20 slots“ und „Paint“, Obergrenze an Rucksack-Seiten.
2. Besitzer fehlen: Dungeon-Modus (`host.gameMode`), Kickoff-Daten und -Befehle, `host.ability`, `host.addBackpackPage`, `host.paintVehicle` (aus R2), Perks.
3. Fehlt im Kit (siehe oben) → Claude Design.
4. „Bühne (J)“ → WS0 (Vorschlag oben).
5. Aus R2: Lorekeeper-Porträt fehlt · Kayfabrication speichert nichts · Michelles Zöpfe überdecken am Desktop den Figur-Knopf (Georg q982: bleibt so).

## NACHTRAG 01.12.2026 · Bühne (J) behoben (WS0-Auftrag)
- Commit `87da50453` auf `hud/kiesel-r8-einbau` (gepusht): `src/world/buehne/buehnePanel.js` – Breite < 900 (quer oder hoch): `left:55px; top:214px; transform:none`, Desktop unverändert (`left:12px; top:50%`). Die Lage folgt der Fenstergröße, `dispose` meldet den Hörer ab.
- Beleg `p_16_buehne_j_nachher.png` (844 × 390, `buehne=r1`): Knopf bei x 55–141, y 214–246; keine Überlappung mit Rucksack (y bis 200), Kopf, Almanach oder Joystick-Ring (ab y 263); liegt rechts der Sperrzone (≥ 47). `d_16_buehne_j_desktop_unveraendert.png`: Desktop wie vorher (x 12–98, mittig), ohne Überlappung.
- Hinweis: Das aufgeklappte Prüfblatt hängt jetzt am Handy unter dem Knopf statt mittig, längere Inhalte reichen nach unten. Es ist ein reines Prüfpanel, ich habe es so gelassen.

## NACHTRAG 01.12.2026 · Rucksack und Rezepte aus der Fluff-Ökonomie R1 (WS0-Auftrag)
- Commit `cf9d09dca` auf `hud/kiesel-r8-einbau` (gepusht, auf `87da50453`). Geändert ist nur `src/hud/kiesel/HudKiesel.jsx`. Der Zweig ist **nicht** auf `ws0/fluff-oekonomie-r1` gesetzt: Der Code liest `host.fluff`, `host.backpackPages()` und `host.addBackpackPage()`, sobald sie da sind; ohne sie bleibt alles wie in R3.
- „+20 slots“ kostet `host.fluff.kosten('backpack_page')` je Stufe (Seite 2 = 3/3/0/3/3/3 wie bisher, Seite 3 = 3/3/3/3/3/3 usw.). Das Ergebnis zeigt den Titel der gerade gekauften Stufe (Extra Pocket … Pocket Multiverse).
- Bei 5 Seiten zeigen die gesperrte Seite („full size“) und das Rezept „Backpack is full size“ statt des Rezepts.
- Kapazität = Seiten × 20. Belegt = Waffen + Stapel (gleicher key = ein Platz). Die Paint-Menge kommt aus der Ökonomie (6 einer Sorte).
- Beleg im echten Spiel aus einem lokalen Probe-Merge (`ws0/fluff-oekonomie-r1` @209159f6 + dieser Zweig; nur lokal, nicht gepusht, danach gelöscht). Je Sorte 30 Fluff gutgeschrieben (180), dann Seiten 2 → 5 gekauft: 180 → 165 → 147 → 117 → 69 Fluff, Rucksack 4/100.
  - `d_17_eco_rezept_seite3.png`: Rezept für Seite 3 mit 3/3/3/3/3/3.
  - `d_18_eco_rezept_voll.png`: Rezept bei 5 Seiten.
  - `d_19_eco_rucksack_voll.png`: Seite 6 „full size“, Kopfzeile „4 / 100 slots“.
  - Konsole: nur die bekannten 404 der Kartenpakete.
