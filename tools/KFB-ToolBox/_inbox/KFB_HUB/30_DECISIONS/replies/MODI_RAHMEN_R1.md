# Modi-Rahmen R1 · Bestand je Mini-Spiel + Rahmen-Vorschlag · Rückweg an WS0 · 01.12.2026 (V-2493)

```text
FÜR GEORG
1. Was ist jetzt anders: Es gibt eine Übersicht, was jedes Mini-Spiel heute beim Laden, im Startbild, in den Einstellungen, im HUD, beim Zurück in die Welt und im God-Mode zeigt, alles mit echten Bildern aus dem Spiel. Dazu ein Vorschlag, wie alle Spiele denselben Rahmen aus vorhandenen, abgenommenen Teilen bekommen. Neue Oberflächen sind nicht entworfen.
2. Wo: nur intern. Zum Ansehen: KONTAKTBOGEN_MODI_RAHMEN_R1.jpg im Ordner MODI_RAHMEN_R1 neben dieser Datei (eine Zeile je Spiel, eine Spalte je Stufe).
3. Veröffentlicht: nein, nichts gebaut, nichts gepusht.
4. Wer macht als Nächstes was: WS0 nimmt den Vorschlag und die Lückenliste in die Claude-Design-Runde R13 mit, sobald R12 zurück ist.
5. Was Georg tun muss: nichts.
```

---

## Für WS0

**Pfad:** Stamm › 1 HUD und Interface (Definitionen zuerst, Bestandsindex, keine Bastelteile) + 4 Belege.
**Stand gelesen:** Stamm `game/integration-r2 @02fd2bb32` (wie beauftragt; origin steht inzwischen auf `8ce76037`, nicht verwendet). Zweige mit frischem Stand vom 01.12. (Commits in der Matrix). Register bis V-2493, `HUD_BESTAND_R1`, `HUD_KIESEL_EINBAU_R3`, `HUD_CD_VORLAGE_R12`, `SPIELMODI_R1`, `LADEZEIT_R1`, Aquarium-Erfassung r6.
**Arbeitsweise:** eigener Worktree `~/kfb-ws0/modi-rahmen-wt` (detached 02fd2bb3, node_modules als Symlink), eigene private Sicht `~/kfb-ws0/modi-rahmen-private` (nur Symlinks auf die Einträge von `kfb-mvp/src/private`, nur gelesen, dort nichts angefasst). Aufnahmen mit `skripte/modi_r1.mjs` (Vite im Skript gestartet und beendet, unter `/tmp/kfb_gpu.lock`), 1600×900, nach Vorlage `werkzeug/vorlage_r12.mjs`. Kein Commit, kein Push, kein Download. Für Zweige nur `git show`/`ls-tree`; der Helfer hat dafür veraltete Remote-Tracking-Refs mit explizitem Refspec nachgeholt (nur `refs/remotes/origin/*`).
**Belege (alle selbst angesehen):** `MODI_RAHMEN_R1/aufnahmen_stamm/` (93 Bilder + Protokolle `*_log.txt`), `MODI_RAHMEN_R1/aufnahmen_zweige/` (29 Bilder aus Zweig-Belegen und vorhandenen Erfassungen, Quelle im Dateinamen und unten), `KONTAKTBOGEN_MODI_RAHMEN_R1.jpg`. Zweig-Notizen ausführlich: `MODI_RAHMEN_R1/ZWEIGE_INVENTUR_R1.md`. Konsole in allen vier Stamm-Läufen: nur die bekannten drei 404 (`card-packs/*/manifest.json`).

### Ladezeiten (gemessen)
Entwicklungsserver, nicht mit der Stage vergleichbar. Maßgeblich für die offene Welt bleibt der Build-Wert aus `LADEZEIT_R1` (12,6 s lokal, 21,1 s bei 50 Mbit/s).

| Lauf | bis Spiel bereit | Vorhang weg | Bemerkung |
|---|---|---|---|
| Slice (Georg-Sicht, Samtvorhang) | 36,9 s | 38,0 s | erster Lauf, Vite kalt |
| Kiesel + Dungeon | 34,3 s | 36,0 s | |
| Puppentheater R7 (`intro=r1`) | 19,4 s | 23,5 s | Vite warm; Vorhang bleibt rund 4 s länger stehen (Klopfzeichen, Zug) |
| Entwickler-Ansicht | 20,2 s | 21,9 s | Vite warm |
| Dungeon R4 Luke → drin | 7,2 s | – | Portal-Tunnel, bis `inside && !portalBusy` |
| Dungeon R4 drin → Luke | 6,8 s | – | |
| Kicker (Sprung `buehne:kicker`) | sofort | – | Teleport; FB wird gehalten, bis der Kollider steht |
| Aquarium DocCheck (Erfassung r6, Artefakt v78, 23.11.) | 4,6–6,4 s | – | aus `AQUA_10/_privat/erfassung_r6/README.md` |
| Kickoff-Arena | nicht gemessen | – | lokal nicht lauffähig: 18 von 23 Medien fehlen (`KICKOFF_R0/beleg_ws0/messung.md`), Seite privat (401) |

---

## 1 · Matrix (Zeilen = Spiele, Spalten a–e + God-Mode)
„im Code“ = im Zweig/Stamm gebaut, aber kein Bild im Bestand. „fehlt“ = nicht vorhanden (Suchraum in `ZWEIGE_INVENTUR_R1.md` § Suchraum).

| Spiel · Quelle | a Laden / Übergang | b Start / Auswahl | c Config / Regeln | d HUD | e Rückweg in die Welt | God-Mode / Dev |
|---|---|---|---|---|---|---|
| **Offene Welt** · Stamm 02fd2bb3, Slice-1-Hash | Samtvorhang (`src/hud/clayCurtain.js`, über `hudkit=clay`), Ladezeile + Balken, dann Kuppel-Auftakt (`starthub=r1`, camIntro). Bild `slice_a_laden_*`. Puppentheater R7 nur hinter `intro=r1` (Flag-Status „aus“), Bild `intro_a_laden_*` | kein Startmenü; Spiel beginnt nach dem Vorhang am Startplatz. Alter Start-Vorhang mit Fahrzeugwahl `src/start/startCurtain.js` nur mit Schalter `start` | Washi: Esc-Pausenfenster (`slice_c_esc`). Kiesel (`hudkit=kiesel`): Settings mit 6 Reitern Game / Character / World / Sound / Controls / Accessibility (`kiesel_c_settings_*`). God-Mode im Spiel nur als Arena-Schalter (`src/world/arena/godMode.js`, `kfb.godmode`, nur `arena=r1`); Kiesel zeigt „God · soon“ | Slice: Washi-HUD (`hudwashi=r1`). Kiesel-HUD R3 hinter `hudkit=kiesel` mit R10-Modus-Tabelle (`HudKiesel.jsx` `MODES`) | – (ist die Welt) | Bühnen-Panel J (`buehne=r1`), Licht-und-Wetter-Tafel (mit `debug`, ohne `drivepanel=0`), Sprungziele nur als `window.__kfbSprung`, Marken „Console: missing“ / „Speaker Corner: missing“ (Starthub, `debug`), Schalter „Developer info“ in Settings. Bilder `dev_g_*` |
| **Dungeon R4 / Infinite Rooms** · Stamm `dungeon=r4` (Zweig `wsa-rooms/dungeon-r4@8fe7457b4`) | Portal-Tunnel (lila, `portale.go` aus `tuerPortal`, Rezept `hatch.enter.v1`), rund 7 s, kein Ladebild. Bilder `kiesel_dungeon_a*` | Interaktion „Karten-Dungeon betreten“ an der Luke (Taste I), kein Titel. Sprungziel `dungeon:luke` | nur Link-Schalter `dungeondeck`, `dungeonseed`, `dungeongroesse`, `dungeonego`, `dungeonbresche` | Welt-HUD läuft weiter; Kiesel-Modus `dungeon` nur über Datenplatz `__kfbKiesel.mode('dungeon')` (kein Besitzer im Spiel). Bilder `kiesel_dungeon_d_*` | Interaktion „Zurück zur Luke“ → `dungeonZurueck()`, gleicher Tunnel, rund 7 s. Bilder `kiesel_dungeon_e*` | `dungeonqualitaet=sparsam|standard|hoch`, `raumSpringen(id)`, `dungeonInfo()` (nur `debug`) |
| **Infinite Rooms R3 (Luke am Start)** · Stamm `infiniterooms=r3` (Status „aus“) | Portalweg `tuerPortal` (Luke `infiniterooms.luke`) | I an der Luke | fehlt | Welt-HUD | I an der Tür von Raum B → zurück | `__kfbInfiniteRooms.status()` |
| **Mensch-Erlebnis + Buchmaschine** · `wsa/erlebnis-mensch-r2@1ddca7e03`, `wsa/rooms-core-r1@8df98c330`, `scenelet/buchmaschine-r1@51504c233` | Panel-Text „Der Kartenraum wird vorbereitet…“ (im Code). Buch-Intro R6 ist ein abgenommener Film (V-2140), im Erlebnis noch nicht eingebaut | Panel „Hilfe, ich bin ein Mensch“ mit „Opener überspringen“ (`src/modules/kartenDungeon/hud.js` `mountMenschHud`), Einstieg `#erlebnis=mensch` | fehlt | eigenes Washi-Panel, Spiel-HUD aus (`hud=0`) | „Zurück“ / „Weiterreisen“ im Panel; Rückweg in die Welt: fehlt | `irPreset=mensch-demo`, `irInstance=…` im Link, „Wiederherstellen“ im Panel |
| **Kicker im Stamm** · `kicker=r1` (Slice) | Sprung `buehne:kicker` = Teleport, kein Übergang. Bild `kiesel_kicker_a_*` | fehlt (Bots spielen, nach Abpfiff sofort neue Partie) | fehlt | Welt-HUD. Bild `kiesel_kicker_d_hud` | fehlt | Sprungziel `buehne:kicker` (debug), `kickerseed`, `kickerat`, `__kfbKicker` (nur lesen) |
| **Kicker DocCheck** · `dc/kicker-r1@a0f1a7983` (Vorfahr `ws1/kicker-r1`) | im Code: `#load` mit Bild, Fortschrittsbahn, Spinner, Sprüchen | im Code: Titelmenü `src/menu.js` `createMenu` (allein / beitreten / Raum), Schalter `direct` überspringt; Artefakt-Startseite „Anstoß“ | im Code: Settings, Steuerung, Credits; Schalterliste `docs/KICKER_R1.md` | im Code: `#top` Spielstand + Uhr, Toast, Kicker-Radio | Pause „Leave the match“, Abpfiff „Play again“ / „Back to the room“; Welt: fehlt | fehlt (Bildschirmschoner `saver=r1`) |
| **Kickoff (Autofußball)** · `kickoff/arena-rezept-r1@c8ceaa127`, `kickoff/v14-direktstart@f922b0d51`, `web/kickoff-start-r1@80f3b4c32`; nicht im Stamm | „Loading stadium…“ + „Try again“ (`entry.js`), Countdown READY→3→2→1→GO (`countdown.js`). Bild `kickoff_a_countdown_*` | Lobby `<dialog id="lobby">` (Play / Bot TV, 1v1–3v3, Ball, Feld, Teams, `team-select.js`), Attract-Match dahinter (im Code). Statische Startseite mit Garage-Coverflow (Bild `kickoff_b_*_web`). Im Stamm nur die Kiesel-Lobby „Choose your car“ mit Platzhalterdaten (Bild `r12_kickoff_start_lobby`) | im Code: „Match settings“ in der Lobby, Arena-Einstellungen `arena-settings.js` (Stimmung, Stadt, Dach/Ränge/Publikum, Schrift) | eigenes DOM-HUD (`#hud`, `#nav`, `match-feedback.js`, Bubble FM). Bild `kickoff_d_hud_match`. Kiesel-Modi Kickoff Start/Match/Combat nur als Datenplatz | Esc → Lobby, Ergebnis `match-result.js` „Rematch“ / „Match setup“; Rückweg in die Welt: fehlt | „God Mode“-Werkstatt `workshop.js` (Wagengröße, Verfolgungskamera, FOV, Checkliste); Link-Vorbelegung `?mode=tv&team=&ball=&field=&seed=&rule=&practice=&garage=&antrieb=`; TV-Kamera-Wahl |
| **Aquarium DocCheck** · `dc/aquarium-standalone@1cb5388d5`, Erfassung r6 (Artefakt v78) | Codewort-Tür, dahinter `#ctaBox.laden` mit Balken, Schrittzeilen und Tipps; Übergänge `#fade`/`#fadeText`; Schlafstart; Flexa-Intro. Bilder `aqua_dc_01_tuer`, `aqua_dc_06_flexa_intro` | Startbild „Escape Now!“ → Fischwahl („Pick a suspect“). Bilder `aqua_dc_02_startbild`, `aqua_dc_04_fischwahl` | Zahnrad: Modus chill / normal / hard, Sprache, Ton, Stimme; Figurenblatt (K). Bild `aqua_dc_21_einstellungen` | eigenes DOM-HUD (`#tally`, `#sonar`, `#timer`), Radio mit `hudReakt.js`; laut `UI_HUD.md` „DocCheck-Hülle, kein KFB-HUD“. Bilder `aqua_dc_07_becken`, `aqua_b_auswahl_handy` | Pause (Esc/P: weiter, neu, Menü), Game Over → Menü, Endkarte, „Exit Now“ in Becken und Ride; Rückweg in die Welt: fehlt. Bilder `aqua_dc_18/20_*`, `aqua_dc_10_ride_exit_knopf` | Ente `#duck` (Taste G) mit `FEAT`-Schaltern (kraken, holo, wetter, schlaf, onboarding), Link `?kraken ?holohint ?weather ?nosleep ?nofeatures #onboarding`, Prüfanzeige `#hninfo`; Testskripte `test/aquarium/{smoke,tour,dev-check}.mjs` (keine Oberfläche) |
| **Aquarium KFB-Paket** · `dc/aquarium-r2@4f2d52c84` (`marke=kfb`), `ws1/aquarium-erlebnis-r1@2aff8d1c9` (Seite `/aquarium/`) | wie DocCheck | wie DocCheck, Logo `logo_kfb.webp` | wie DocCheck | wie DocCheck | Sprungziel `raum:aquarium` nur geplant (`docs/aquarium/AQUARIUM_MODUL_R1.md` §5), nicht in `sprungziele.js` | wie DocCheck |
| **Racer Rally** · `racer/rally-r0@34de161df` (`rally=r0`) | fehlt | Start per I am Startplatz, Countdown. Bild `rally_b_startaufstellung` | fehlt | Washi-HUD lite (`rallyhud=lite`, `hudwashi=r1`). Bild `rally_e_platzierung` | nach der Platzierung frei in die Welt (im Code) | Speed-Parcours (`racer/speed-parcours-r0`) nur über God-Sprungziel `buehne:speed` / `buehne:speed-ball` |
| **Racer Open World (Site)** · nur Delta in `racer/kern-r1@ab9caeb3b` | „Welt wird geöffnet…“ | `<dialog id="panel">`: Startpunkt, Garage, Seed, Modus, Hilfen, „Losfahren“ | im selben Panel | `#speed`, `#gear`, `#surface` | `pause()` öffnet das Panel | fehlt. Ruht laut Fokus R1 (V-2449) |
| **Schach** · `world/schach-r0@f22737bc3` (`chess=r0`, braucht `buehne=r1`) | fehlt | Bereich „Schach“ im Bühnen-Panel J (Partie, Tempo, Brett, Teams, Zur Partie / Zur Figur, Start / Pause / Anfang) | wie b | fehlt | fehlt | Bühnen-Panel; `chesssource`, `chesspiece`, `chesscompare` |
| **Boxen** · `ws0/boxen-r1@174146701` (`boxing=r0`) | fehlt | fehlt (Bots kämpfen automatisch) | fehlt | fehlt. Bild `boxen_r1_bilder` | fehlt | nur Schalter `boxing=r0`. Ruht laut Fokus R1 |

---

## 2 · Gemeinsame Teile im Bestand (Stand der Freigabe)

| Teil | Wo | Stand |
|---|---|---|
| Puppentheater-Ladebild R7 mit Rampenlichtern (Fortschritt), Tafel (Ladetexte je Abschnitt aus `src/data/hud/ladetexte.r1.json`), Klopfzeichen, Zugvorhang, Prospekt | `src/hud/puppentheater.js`, Kits `theater_kit_r1`, `theater_kit2_r1` (privat) | Georg PASS q535 (V-1517), Intro-Modul V-1549, gebaut V-1565 (`intro=r1`). **Im Slice nicht an:** dort läuft der Samtvorhang (`clayCurtain.js`) |
| Samtvorhang mit Ladezeile und Balken | `src/hud/clayCurtain.js` (`hudkit=clay|kiesel`) | heute Standard im Slice; Nachfolger des FAIL V-1379 |
| Reise ohne Vorhang: Portal R2 (Golden rise, Gutter Space bis das Ziel geladen ist), Portal R3 (Plasmakugel, Warp), Tür-/Luken-Portal (Tunnel) | `data/choreo/portal_sprung.r2.json`, `portal_kugel.r3.json`, `src/world/tuerPortal.js` | V-1952: kein Theatervorhang beim Teleportieren. Dungeon nutzt den Luken-Tunnel. R2/R3 „prüfen“ |
| Modus-Tabelle mit festen Plätzen (offene Welt, Kickoff Start/Match/Combat, Dungeon), Handy-Safe-Areas | `cd/hud-r10-modi@40cb9566` `HUD_MODI.md`; im Spiel `HudKiesel.jsx` `MODES` (`hudkit=kiesel`) | übernommen V-2476; Handy-Kampf-HUD von Georg freigegeben. Grundsatz dort: „Kein Minispiel bekommt eine eigene Oberfläche“ |
| Präsentationsbaustein (Perk, Fahrzeugwahl Kickoff-Start, Garage, Rucksack-Detail; Medien hero/car/card) | `cd/hud-r10-modi` `design/KFB Praesentation.dc.html`; im Spiel Kiesel `Lobby`, Garage, Perks | übernommen V-2476, im Kiesel-HUD R3 eingebaut (Belege `HUD_KIESEL_EINBAU_R3/d_04,d_13,d_14`) |
| R11-Fenster (immer nur eins offen): Settings, Rucksack, Almanach, Kayfabrication, Garage, Perk-Wahl, Reise, Ziele, große Karte, Bubble FM; Clay-Knöpfe in Georgs Betten, globale Zustände; Leave = Esc-Kappe + `leave_arrow.png` | `cd/hud-r11-clay@258786c5`, `docs/KNOPF_QUELLEN.md` | übernommen V-2487; Hub q987 offen (Rufe, Schalter/Regler, rotes Bett), Einbau als HUD-Runde 4 |
| Settings mit 6 Reitern | Kiesel-HUD im Stamm | gebaut, hinter `hudkit=kiesel` |
| Spielmodi chill / normal / hard (eine Tabelle, Speicher `kfb.spielmodus`) | `SPIELMODI_R1.md` (V-1665); Aquarium hat dieselben drei Stufen | Plan; Aquarium gebaut |
| Kartenkante-Vorlage R12 (echte Hintergründe ohne HUD, HUD je Modus, Safe-Area-Ebenen, Teile) | `cd/hud-vorlage-r12@eb4c1c2e` | bei Claude Design (R12 läuft) |

---

## 3 · Rahmen-Vorschlag (eine Seite)

**Gedanke:** Jedes Mini-Spiel ist ein Modus des einen Spiels. Es bekommt dieselben fünf Rahmen-Stufen aus demselben Kit, nur der Inhalt wechselt. Das deckt sich mit R10 („kein Minispiel bekommt eine eigene Oberfläche“) und V-1952 (kein Vorhang beim Reisen). Nichts davon ist neu zu entwerfen. Was fehlt, steht in § 5.

1. **Laden: eine Familie, zwei Fälle.**
   - *Kaltstart* (die Seite lädt zum ersten Mal, auch eine eigenständige Seite wie Kickoff oder Aquarium): Puppentheater R7. Inhaltsplätze je Spiel: Prospekt (Hintergrund), Tafel (Tipps und Ladezeilen je Spiel als eigener Block in `ladetexte`), Rampenlichter (echter Fortschritt). Der Samtvorhang wäre damit abgelöst.
   - *Wechsel im Spiel* (Welt → Dungeon, Kickoff, Aquarium …): Reise ohne Vorhang. Luken- und Türportal wie heute im Dungeon, Portal R2 mit Gutter Space, solange das Ziel lädt. Inhaltsplatz je Spiel: die Panels im Gutter Space.
2. **Start und Auswahl: Präsentationsbaustein R10.** Ein Startbild je Spiel = Präsentation mit Medium (Arena, Becken, Kartenraum, Wagen, Fisch), Titel, Text, einer Hauptaktion („Ready“, „Let's go“) und optionaler Leiste zum Blättern (Wagen, Fische, Decks). Die Kiesel-Lobby „Choose your car“ ist dafür schon das Muster.
3. **Config und Regeln: ein R11-Fenster.** Dasselbe Settings-Fenster mit Reitern; je Spiel kommt ein Reiter „Game“ dazu (Modus chill / normal / hard aus SPIELMODI_R1, Teams, Ball, Feld …). Regeln, wo es passt, als KFB-Regelkarten im Almanach-Stapel (Kickoff-Feldregeln, Aquarium-Leben je Modus).
4. **HUD: die R10-Modus-Tabelle.** Feste Plätze, je Modus ein- oder ausgeblendet. Offene Welt, Kickoff Start/Match/Combat und Dungeon sind definiert; die übrigen Spiele bekommen eine Zeile in derselben Tabelle statt eines eigenen DOM-HUD.
5. **Rückweg: ein Weg.** Ein Leave-Knopf (R11: Esc-Kappe + Pfeil) und dieselbe Esc-Pause in jedem Spiel: „Weiter“, „Neu“, „Zurück in die Welt“. „Zurück“ reist über dasselbe Portal an den Ort, von dem man kam (Sprungziel-Register merkt den Ursprung). Ergebnisbildschirme (Kickoff, Aquarium, Rally) enden mit dieser Aktion.

**Je Spiel, aus dem Bestand:**

| Spiel | Laden | Start | Config | HUD | Rückweg |
|---|---|---|---|---|---|
| Offene Welt | Puppentheater R7 (Kaltstart) statt Samtvorhang | – (Kuppel-Auftakt bleibt) | Settings R11 (6 Reiter, heute Kiesel) | Modus Welt (R10) | – |
| Dungeon / Infinite Rooms | Luken-Tunnel (vorhanden) | Präsentation: Deck/Kartenraum vor „betreten“ | Reiter Game: Deck, Größe, Qualität (heute nur Link-Schalter) | Modus Dungeon (R10; Besitzer fehlt) | „Zurück zur Luke“ (vorhanden) → gemeinsamer Leave |
| Mensch / Buchmaschine | Buch-Intro R6 als Opener im Gutter-Space-Platz bzw. vor dem ersten Raum | Präsentation statt eigenes Panel | Settings R11 | Modus Dungeon | gemeinsamer Leave (fehlt heute) |
| Kickoff | Portal in die Arena; Kaltstart-Seite Puppentheater | Kiesel-Lobby / Präsentation „Choose your car“ (vorhanden, Daten fehlen) | Reiter Game: Match settings, Arena-Stimmung | Modi Kickoff Start/Match/Combat (R10, gebaut, nicht angeschlossen) | Ergebnis → „Rematch“ / „Zurück in die Welt“ |
| Kicker | Portal zur Bühne | Präsentation: Teams, Ball (Daten aus Kicker-Kern) | Reiter Game | neue Zeile in der Modus-Tabelle (Spielstand-Platz wie Kickoff) | gemeinsamer Leave |
| Aquarium (KFB) | Portal; Kaltstart-Seite Puppentheater | Präsentation: Fischwahl | Reiter Game: chill / normal / hard (vorhanden) | Zeile in der Modus-Tabelle statt DocCheck-Hülle | gemeinsamer Leave + Sprungziel `raum:aquarium` (geplant) |
| Aquarium (DocCheck) | bleibt DocCheck-Hülle (Kollegenfassung, eigene Marke) | – | – | – | – |
| Rally / Racer | Portal zur Strecke | Präsentation: Garage (vorhanden) | Reiter Game: Hilfen | Modus wie Welt mit Tacho (R10 kennt den Tacho-Platz) | Platzierung → Leave (vorhanden) |
| Schach, Boxen | Portal | Präsentation | Reiter Game | Zeile in der Modus-Tabelle | gemeinsamer Leave |

---

## 4 · God-Mode (Nachtrag WS0/Georg 01.12.)

### Bestand
| Ort | Was es gibt |
|---|---|
| Offene Welt (Stamm) | Bühnen-Panel J (`src/world/buehne/buehnePanel.js`, `buehne=r1`): FB auf A/Z, Wagen-Anlauf, Ziel setzen (Würfelmonster, Soldaten, Zielscheiben), Leeren, Sprünge zu Dioramen, Effekt-Vitrine (`vitrine=r1`). Licht-und-Wetter-Tafel (`EndlessDrive.jsx`, nur mit `debug`, aus mit `drivepanel=0`). Settings: „Developer info“, HUD-Skin, „HUD for comparison“, „God · soon“ (Platzhalter), World: Tageszeit, Wetter, Farbfluss, Seed. Link-Schalter: `flags.js`, `SLICE1_SCHALTER`, `hour`, `tlapse`, `tagmin`, `weather`, `preset`, `tod` (Referenzseiten). Sprungziele: 59 Ziele (Orte, Kuppel, Viertel, Kampfbühne, Kicker, Arena, Dungeon-Luke, Fold-Raum, 27 Szenen, 20 Dioramen) nur über `window.__kfbSprung` (Kompass-Flyout geplant, V-1947). God Mode „kein Schaden“ nur mit `arena=r1` (`godMode.js`). „Console: missing“-Marken am Starthub (`debug`). 110 Prüfzugänge `window.__kfb*` |
| Dungeon | `dungeonqualitaet`, `dungeondeck`, `dungeonseed`, `dungeongroesse`, `raumSpringen`, `dungeonInfo` |
| Kicker (Stamm) | `kickerseed`, `kickerat`, Sprungziel `buehne:kicker` |
| Kickoff | „God Mode“-Werkstatt (`workshop.js`), Link-Vorbelegung, Bot TV, TV-Kamera-Wahl |
| Aquarium | Ente (G) mit Feature-Schaltern, Link-Schalter, `#hninfo`; Testskripte tour/dev-check (keine Oberfläche) |
| Mensch / Rooms | `irPreset`, `irInstance`; Website-Probe mit Kopfzeile Seed / Look / Qualität / Portal / Tour (`wsa/infiniterooms-r28-website`) |
| Rally / Speed | God-Sprungziele `buehne:speed`, `buehne:speed-ball` |
| Schach | Bereich im Bühnen-Panel; `chesssource`, `chesspiece`, `chesscompare` |
| Kameras | `BUEHNE_KAMERAS` nur in `test/lib/buehne.mjs` (Belegskripte, nicht im Spiel). `gross_vorn`, `gross_kopf`, `gross_tele` sind ein WSB-Vorschlag (`WSB_KANAL/WSB_AN_WS0_2026-11-22.md`), nicht im Code. `StageOrbitCam` existiert für die Stage-Ansicht, in der Welt nicht geprüft |
| „kfb-dev“-Hash | im Stamm nicht gefunden (gesucht: `kfb-dev`, `KFB_DEV`, `DEV_HASH` in `src`, `scripts`, `vite.config.js`) |

### Vorschlag
- **Ein Knopf** an einem festen Platz, der kein Spielplatz der R10-Tabelle ist, nur sichtbar mit dem vorhandenen Schalter `debug`. Heute sitzt „Bühne (J)“ dort und überdeckt am Handy den Rucksack (Befund `HUD_KIESEL_EINBAU_R3`): Der God-Knopf ersetzt ihn; den Platz legen WS0 / Claude Design innerhalb der Safe Area fest.
- **Ein Overlay** = dasselbe R11-Fenster wie Settings (Reiter als Pillen im Bett, Clay-Knöpfe, Schieber und Schalter aus dem Master-Kit), vier Reiter:
  - **Game:** Start / Neustart / Sprung (Sprungziel-Register mit Suche), Spawnen (Bühnen-Panel: Ziele, Soldaten, Zielscheiben), God Mode an/aus (`godMode.js` aus der Arena allgemein machen).
  - **Settings:** Qualität (`QualityDpr`, `dungeonqualitaet`), Developer info, HUD-Skin / Vergleich.
  - **Views:** Tageszeit, Wetter, Zeitraffer (Licht-und-Wetter-Tafel), Kameras (siehe Lücke).
  - **Modes:** die Schalter des laufenden Spiels aus `flags.js` mit ihrem Status, chill / normal / hard.
- **Je Spiel:**

| Spiel | Game | Settings | Views | Modes |
|---|---|---|---|---|
| Offene Welt | Sprungziele (59), Bühnen-Panel-Ziele, God Mode | Qualität, Developer info, HUD-Skin | Licht-und-Wetter-Tafel | Slice-Schalter |
| Dungeon | `raumSpringen`, Neustart, Luke | `dungeonqualitaet` | wie Welt | Deck, Seed, Größe, Ego, Bresche |
| Kickoff | Rematch, Bot TV, Spawnen fehlt | Werkstatt: Wagengröße | Werkstatt: Verfolgungskamera, FOV; TV-Kamera | Link-Vorbelegung (Modus, Teams, Ball, Feld, Regeln) |
| Kicker | Neustart (Kern) | – | – | `kickerseed` |
| Aquarium | Neustart, Station wählen fehlt | – | – | Ente-Schalter (kraken, holo, wetter, schlaf, onboarding), chill / normal / hard |
| Mensch / Rooms | Preset, Instanz, Wiederherstellen | Qualität (Probe-Kopfzeile) | – | Look, Portal, Tour |
| Rally / Speed | Speed-Sprungziele, Reset (R) | – | – | Rally-Schalter |
| Schach | Bühnen-Panel-Bereich Schach | – | – | Diagnose-Schalter |

---

## 5 · Lücken (nichts erfunden; Sammelauftrag-tauglich)
1. **Rückweg in die Welt** fehlt bei Kickoff, Aquarium, Kicker DocCheck, Mensch, Schach, Boxen. Kein gemeinsamer Leave-Knopf im Spiel; `glyph_base_exit` fehlt laut `KNOPF_QUELLEN.md` im Projekt (Ersatz Esc-Kappe + `leave_arrow.png`).
2. **Puppentheater im Slice aus:** das abgenommene R7 läuft nur mit `intro=r1`; der Slice zeigt den Samtvorhang. Entscheidung WS0 (V-1549 sagt Puppentheater statt Vorhang).
3. **Prospekt je Spiel** für das Puppentheater: im Kit gibt es `prospekt_nacht` und die Kulissen Berge, Mond, Schloss, Baum, Sternwolke, aber keinen Hintergrund je Spiel (Arena, Becken, Kartenraum). Bildauftrag nötig, nicht basteln.
4. **Ladetexte je Spiel:** `ladetexte.r1.json` kennt Abschnitte der Welt, keine Blöcke für Kickoff, Aquarium, Dungeon. Aquarium und Kicker DocCheck haben eigene Sprüche im Code (Quelle für Verdichtung, Texte nicht erfinden).
5. **Modus-Besitzer fehlen:** Kiesel-Modi Kickoff und Dungeon laufen nur über Datenplätze; Kickoff ist nicht im Stamm.
6. **Modus-Zeilen fehlen** in der R10-Tabelle für Kicker, Aquarium (KFB), Rally, Schach, Boxen, Mensch.
7. **Kickoff lokal nicht lauffähig** (Medien fehlen), daher keine echten Bilder von Lobby, Match settings, Ergebnis; Seite privat. WSA Kickoff kann sie aus dem Work-Chat liefern.
8. **Kicker DocCheck:** keine Bilder von Ladebild, Menü, Einstellungen im Bestand.
9. **Kameras im God-Mode:** Kamera-Presets gibt es nur in Belegskripten (`BUEHNE_KAMERAS`); WSB-Vorschlag `gross_*` nicht übernommen; freie Kamera in der Welt nicht geprüft.
10. **God Mode „kein Schaden“** nur in der Arena; Settings zeigt „God · soon“.
11. **Startbild der offenen Welt:** Es gibt kein Startmenü. Ob eins gewünscht ist, ist offen (nicht Teil dieses Auftrags).
12. **Aquarium KFB-Sprungziel** `raum:aquarium` nur geplant.

---

## Dateien
- `MODI_RAHMEN_R1.md` (diese Datei)
- `MODI_RAHMEN_R1/KONTAKTBOGEN_MODI_RAHMEN_R1.jpg`: Matrix als Bild
- `MODI_RAHMEN_R1/aufnahmen_stamm/`: `slice_*` (Georg-Sicht), `kiesel_*` (Kiesel, Settings, Kicker, Dungeon rein/raus), `intro_*` (Puppentheater), `dev_*` (Entwickler-Tafeln); Protokolle `*_log.txt` (Settings-Inhalte, Sprungziele, `__kfb*`-Liste, Zeiten)
- `MODI_RAHMEN_R1/aufnahmen_zweige/`: Kickoff (`kickoff/arena-rezept-r1` docs/kickoff, `web/kickoff-start-r1` evidence), Aquarium DocCheck (`AQUA_10/_privat/erfassung_r6/chill_desktop`, verkleinert; `dc/aquarium-standalone` belege/J3), Dungeon (`wsa-rooms/dungeon-r4` docs/dungeon-r4/belege), Rally (`racer/rally-r0` evidence), R10 (`cd/hud-r10-modi` beleg/r10), R12 (`cd/hud-vorlage-r12`), Boxen (`BOXEN_R1`), Buchmaschine (`buchmaschine/schluesselbilder_intro7_lupe_r6`), Portal (`PORTAL_R2`)
- `MODI_RAHMEN_R1/ZWEIGE_INVENTUR_R1.md`: ausführliche Zweig-Inventur mit Suchraum je „fehlt“
- `MODI_RAHMEN_R1/skripte/`: `modi_r1.mjs` (Aufnahme), `matrix.py` (Kontaktbogen), `kontakt.py`
