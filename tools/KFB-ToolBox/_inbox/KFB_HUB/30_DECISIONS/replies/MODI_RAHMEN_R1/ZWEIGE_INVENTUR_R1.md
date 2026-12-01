# Branch-Inventur · Spielrahmen in 5 Stufen · Stand 01.12.2026

Repo `~/kfb-ws0/kfb-mvp` (origin `georg-doc/KFB-Stunt-Car-Race`). Alle Refs am 01.12. frisch geholt; Commit = Kopf von `origin/<zweig>`.
Stufen: (a) Laden/Übergang · (b) Start/Titel/Auswahl · (c) Konfig/Regeln/Einstellungen · (d) HUD im Spiel · (e) Ausstieg/Rückkehr.
Nur Fakten aus dem Code bzw. den Docs im Zweig. "fehlt" = im genannten Suchraum nichts gefunden.

Zusatz außerhalb der Liste, weil von R12 als Basis genannt: `02fd2bb32` (game/integration-r2 Merge-Kandidat 01.12.b) enthält `src/hud/kiesel/HudKiesel.jsx` (Schalter `hudkit=kiesel`) mit `MODES` world/kickoff/kickoffCombat/dungeon, Komponenten `Lobby` und `Kickoff` und Datenplätzen `kickoff({phase:'lobby'|'play', …, count, ev, onReady})` und `mode(gm)`. In diesem Stand sind das nur HUD-Datenplätze ohne Spiel-Besitzer. Weltweiter Ladevorhang: `src/hud/clayCurtain.js` (`mountClayCurtain`, hudkit=clay, Samtvorhang mit Erzählzeile und Ladebalken, bereit = `kfb:ready`), `src/hud/loadingChip.js` (`loadingStart`, Knet-Chip „Wrestling data …“), beide z. B. in `wsa-rooms/dungeon-r4`.

---

## 1 · Kickoff (Arena-Fußball mit Autos)

Hauptquelle `kickoff/arena-rezept-r1 @ c8ceaa127` (Draft PR #172). Eigenständige Site, gebaut aus `tools/kickoff/site/` mit dem Spender `src/vendor/kickoff/game/` (patch.gg blendi/kickoff). Kein Einstieg aus der KFB-Welt.

| Stufe | Fund (Datei · Schalter · Funktion · was man sieht) |
|---|---|
| (a) Laden | `tools/kickoff/site/index.html` `.launch-status` → `#loading` „Loading stadium…“; `entry.js`: lädt `stadium.js` per `import()`. Bei Fehler `#retry-kickoff` „Try again“. Bei ungültigem `?kickoff=` (≠r1), `?online`, `?localrooms` oder patch-Rooms: Text `strings.disabled` „This Kickoff link is unavailable.“ plus `#return-home` „Back to Kickoff“. Während Fahrzeuge nachladen: Submit-Knopf zeigt „Loading selected vehicles…“ (`stadium.js:350`). Countdown vor jedem Anstoß: `countdown.js` `mountKickoffCountdown(game)` → `#kickoff-cue` KICKOFF-Ring READY→3→2→1→GO, „Drive on GO“ (Original-`Ring`/`COUNT_RING` aus `ui/hud.ts`). Kein Vorhang, kein Portal. |
| (b) Start/Auswahl | `index.html` `<dialog id="lobby">` mit `<form id="config">`: `#title` „KFB Kickoff“, `#format` (Modus play/tv = „Play match“/„Bot TV“, 1v1/2v2/3v3, Ball, Spielfeld Card page/Original grass), `#teams` (je Slot Fahrzeug + Botstufe). Aufbau in `stadium.js` `startKickoff(query)` (Z. 225 ff.). Grafische Fahrzeugwahl: `team-select.js` `mountTeamSelect()` (echte Modelle, einmal fotografiert). Knöpfe `#submit`, `#close-setup`, `#open-workshop` „God Mode“ (`workshop.js` `mountWorkshop`), „Bubble FM“. Ohne `?autostart` läuft im Hintergrund ein Attract-Match (`start({attract})`), dann `showSetup()`. URL-Vorbelegung: `?mode=tv`, `?team=1..3`, `?ball=`, `?field=grass`, `?seed=`, `?rule=glue+ramp+portal`, `?practice=`, `?garage=r3`, `?antrieb=original|spiel`. |
| (c) Konfig/Regeln | Im Lobby-Dialog: `<details class="match-settings">` „Match settings“ → `#options` (Variante Standard/Unlimited boost, Feldregeln Kleber-Regen/Rampe/Portal als Checkboxen, Teammarker, Seed), `#audio-setting` Lautstärke, `<details class="match-credits">`. Pausen-/Arena-Menü: `<dialog id="arena-settings">` über `arena-settings.js` `mountArenaSettings()` (Auslöser Nav-Knopf `#setup`): Stimmung (`RECIPE_NAMES` original/tag/abend/nacht-regen, auch `?arena=`/`?look=`), Stadt-Hintergrund Original/Voxel, Sichtbarkeit Dach/Ränge/Publikum, Bildschirmschrift, „Match setup“, „Resume“; speichert in `localStorage` `kfb.kickoff.arena-settings.v1`. Kein eigenes How-to-play; Steuerungszeile `#hint` = `strings.controls`. |
| (d) HUD | Eigenes DOM-HUD in `index.html` `#hud`: `.scores` (`#home-score`, `#clock`, `#away-score`), `.boost` (`#boost-arc`, `#boost-value`, `<meter id="boost">`), `#status`. Nav-Leiste `#nav` (`#setup`, `#mute-match`, `#tv-camera`, `#tv-camera-select`), Icons über `hud-icons.js` `decorateHud()`. Spielrückmeldung `match-feedback.js` `mountMatchFeedback()` (Namensschilder, Respawn-Ring, Replay-Tag, R30). Bubble FM `bubble-radio.js` `mountKickoffRadio()` mit `bubble-native/hud/hudMotion.js`. Kein hudkit des Hauptspiels. Lücken zum Original laut `docs/kickoff/UI_DELTA_R29.md`. |
| (e) Ausstieg | Esc während des Spiels → `showSetup()` (Lobby, Spiel pausiert; `stadium.js:447`); Esc/0 im TV-Modus → `returnTv()`. Spielende: `match-result.js` `mountMatchResult()` → `<dialog id="match-result">` Sieger, Endstand, MVP, Statistik (`statsTable` aus `ui/hud.ts`), Knöpfe „Rematch“ und „Match setup“. Rückkehr in die KFB-Welt: **fehlt**. `docs/kickoff/RETURN.md` (v14) beschreibt sie nur als späteren Einbau (der Fahrzeug-Host verlässt seinen Modus, bevor das Match übernimmt). |

Weitere Kickoff-Zweige:
- `kickoff/v14-direktstart @ f922b0d51`: Implementierung `771337e0c` „Backport direct lobby startup“. Root-URL ohne Query öffnet direkt das Spielmenü. Neu sind `.launch-status`, `#return-home`, `#retry-kickoff` in `index.html`/`entry.js`, Test `test/kickoff-entry.test.mjs`. Doc `docs/kickoff/RETURN.md` Abschnitt „V14-Direktstart“.
- `kickoff/r0 @ d60d6c65a`: Basis von arena-rezept-r1 (dort als Basis genannt), Zirkus-/Diorama-Archivpfad (`?look=zirkus|diorama`), letzte Commits nur Tor-/Crowd-Belege.
- `web/kickoff-start-r1 @ 80f3b4c32`: statische Startseite `web/kickoff-start-r1/{index.html,styles.css,app.js}`. Arena als Hero, ein „Play“-Link (`[data-play]`, Ziel `https://kfb-kickoff-r0.frizzlebob.chatgpt.site/?kickoff=r1`) und eine Garage als Coverflow mit 18 WSB-Wagen, davon 3 als „Playable“ markiert. Keine Fahrzeug-Vorwahl an das Spiel (es gibt keinen Schalter dafür). Kritik `evidence/CRITIC.md`.

Belege im Zweig (arena-rezept-r1):
- Countdown: `docs/kickoff/countdown-r28/{ready,number,go,portrait,landscape,live-go}.jpg`, Doc `docs/kickoff/COUNTDOWN_R28_RETURN.md`
- Replay/Neustart: `docs/kickoff/restart-ui-r29/{full-replay,skip-replay}.json`, `RESTART_UI_R29_RETURN.md`, `UI_DELTA_R29.md`
- Feedback-HUD R30: `docs/kickoff/feedback-r30/{landscape,portrait,live,respawn-isolated}.jpg`, `FEEDBACK_R30_RETURN.md`
- Ergebnisdialog R32: `docs/kickoff/RESULT_R32_RETURN.md`, `RESULT_R32_PUBLISHED_RETURN.md`, `docs/kickoff/result-r32/{QA.json,BACKLOG.md,DEPLOYMENT.json}` (Screenshot nur im Work-Chat, nicht im Zweig)
- Startscreen/Auswahl/HUD/Radio: `docs/kickoff/DESIGN_SLICE_UI_RADIO_R1.md`, `docs/kickoff/design-ui-radio-r1/{RETURN.md,MOBILE_RETURN_R1.md}`
- Arena-Einstellungen: `docs/kickoff/arena-settings-r1/MOBILE_QA.md`; Arena-Rezepte: `docs/kickoff/arena-rezept-r1-belege/*.jpg`, `ARENA_REZEPT_R1_QA.md`
- Match-Video: `docs/kickoff/match-r36/evidence/match-r36-short.mp4`
- Startseite (web/kickoff-start-r1): `web/kickoff-start-r1/evidence/{desktop-1600x900,phone-390x844,phone-844x390}_{full,top,garage,garage_side}.png`, `garage_clip.mp4`
- Site-URLs: `https://kfb-kickoff.frizzlebob.chatgpt.site/` (V14 bis V31), `…/?antrieb=spiel`, `…/?mode=tv&seed=5`; alt `https://kfb-kickoff-r0.frizzlebob.chatgpt.site/?kickoff=r1` (`docs/kickoff/PRIVATE_SITE_R0_2026-11-26.json`)

Startbefehl: Vite mit `tools/kickoff/vite.config.mjs` (root `tools/kickoff/site`, out `dist/kickoff`, braucht `KFB_KICKOFF_MEDIA` mit verifizierten Medien laut `docs/kickoff/MEDIA_SHA256SUMS.txt`). `package.json` hat dafür kein eigenes Skript. Einstieg `index.html` → `entry.js` → `stadium.js startKickoff()`. Hash/Query: ohne Parameter Menü; `?kickoff=r1` weiterhin gültig; `?autostart` überspringt das Menü.

---

## 2 · Aquarium (AquaCare II · Grand Theft Aqua)

Quelle `dc/aquarium-standalone @ 1cb5388d5` (Waisenzweig ohne Stamm-Historie, three.js ohne Build). `dc/aquarium-r2 @ 4f2d52c84` = standalone + Marke KFB (`marke=kfb`) + Weihnachts-Scenelet. `ws1/aqua-kollegen-r1 @ 946db0ba8` ist Vorfahr von standalone (Kollegenfassung). `ws1/aquarium-erlebnis-r1 @ 2aff8d1c9` = KFB-Paket als eigene Seite `/aquarium/`, gebaut aus `dc/aquarium-r2` mit festem `marke=kfb`.

| Stufe | Fund |
|---|---|
| (a) Laden | `index.html` Z. 679 `#ctaBox.laden` mit `.loading`: Balken `#lbarFill`, Meldung `#loadMsg` (Schritte modul/becken/radio/bild/fertig: „Teaching fish to swim …“, „Filling the tank…“, „Bribing the filter …“, „Loosening the bolts …“, „Tank you for waiting.“), Tipps `#loadTip` alle 2,4 s. Inline-Skript `window.__lade(k)` (Kommentar: „kein eigener Ladeschirm“, Logo und Hintergrund stehen sofort). Bei fehlgeschlagenem Modul-Import einmaliger Reload (`sessionStorage dc.neuLaden`). Übergänge im Spiel: `#fade` mit `#fadeText` (Funktion `fade()`, Z. 1413, z. B. Meer → Menü). Schlafstart `js/schlafStart.js` `createSchlafStart` (N-317, Fisch schläft, wird geweckt, Autopilot zum Bedienfeld; aus mit `?nosleep`). |
| (b) Start/Auswahl | `#menu` (`.menu.hero`, zwei Stufen `menuStage` hero/select): Logo `#mTitle` (`tex/hud/logo.webp`, bei `marke=kfb` `logo_kfb.webp`), `#mEyebrow` „A DocCheck VibeLabs Game“ + Beta-Stempel, Spruch `#mSub` (`GTA_SUBS`, Schalter `TITLE_GTA`), CTA `#go` „Escape Now!“ → Auswahl: Kachel `#legend` (Figur, Werte, Figurenblatt), Picker `#prev/#dots/#next`, Line-up `#lineup` „Pick a suspect“ (+35 WSB-Fische mit `fishselect=r1`), CTA „Let's go!“, `#keybar`. Hintergrund `core/backdropShow.js` (Diashow). Zusätzlich `form#tuer` „The tank has a bouncer. He wants the word.“ (Codewort-Tür). Beschrieben in `sea-escape/UI_HUD.md` §3. |
| (c) Konfig/Regeln | Zahnrad `#bGear` → `#pop.gearpop`: im Spiel `#popGame` (`#bPause`, `#bView`, Figurenblatt, Menü) und immer `#opts` (Modus `#modeSeg` chill/normal/hard, Sprache, Ton, Stimme, Schreck-Szenen …), `#popCredits`. God-Mode `#god` (Ente `#duck`, Taste G) mit Feature-Schaltern `FEAT` (kraken/holo/wetter/schlaf/onboarding, `localStorage dc.features`; Link-Schalter `?kraken ?holohint ?weather ?nosleep ?nofeatures`, `#onboarding`). Figurenblatt `#sheet` (Taste K). How-to-play: Tastenzeile `#keybar`, Lade-Tipps, Onboarding Wissens-Riff hinter `#onboarding`. Schalterliste `sea-escape/SWITCHES.md`. |
| (d) HUD | Eigenes DOM-HUD `#hud` (Z. 656): `#tally` (Muscheln `#shellN`, Kombo, Power, Leben `#lives`), `#sonar` (Radar `#radar`, `#dist`), `#timer` (hard), `#hint`; Ecke `#corner` (`#mBack`, `#duck`, `#bGear`); Radio oben rechts `radio/radio.js` + `radio/hudReakt.js` (HUD pulsiert mit Musik, `radio/vendor/hudMotion.js`); Touch `sea-escape/core/touchControls.js`. Grafik `tex/hud/*.webp`, Teile-Tabelle in `sea-escape/UI_HUD.md` §2. HUD-Baukasten-Prüfseite `tools/hud-kit/demo.html` („HUD-Baukasten (kfb.hud-kit/1)“). Laut `UI_HUD.md` „DocCheck-Hülle, kein KFB-HUD“. |
| (e) Ausstieg | Pause `#pauseOv` (Esc oder P, `pauseAuf()`/`pauseZu()`, Z. 1388–1395): `#pWeiter` (resume), `#pNeu` (restart), `#pVersteck` (→ Menü). Game over `#goCta` (`#goAgain`, `#goMenu` → `fade()` → Titel) und `#endeBuehne`. Endkarte `#end` „ECHO:// escaped“ mit Statistik, `#again` (play again), `#roam` (free swim). „Exit Now“: `#tankExit`/`#rideExit` (Becken bzw. Röhre überspringen, `rideAussteigen()` mit Esc/I). Rückkehr in die KFB-Welt: **fehlt**. `docs/aquarium/AQUARIUM_MODUL_R1.md` §5 plant A3 „Sprungziel `raum:aquarium` (Schalter `aquarium=r1`), Zurück springt zum Startplatz“; in `src/hud/sprungziele.js` von `ws1/aquarium-erlebnis-r1` gibt es keinen Aquarium-Eintrag. |

Belege im Zweig:
- standalone/r2: `belege/J3_hud_quer/844x390_{auswahl,game_over,game_over_volle_liste,karte_offen,radio_liste,radio_mixer}_{vorher,nachher}.jpg` (Doc `RETURN_J3_HUD_QUER.md`)
- `docs/belege/n317/{s1_schlaf,s2_schreck,s3_fuehrung,s4_bedienfeld}.jpg` (Schlafstart)
- `docs/belege/q278/startkamera_{A_heute,B_nah_seite,C_naeher}.jpg`, `kapern_heute_vs_vorschlag.mp4`
- `docs/belege/holo_r1/holo_kapern.mp4`, `docs/belege/wetter_r1/wetterstation.mp4`
- Docs: `README.md`, `HANDOVER_MVP1.md`, `sea-escape/UI_HUD.md`, `sea-escape/SWITCHES.md`, `docs/konzepte/SCHLAFSTART_MENTALMODELL_R1.md`, `docs/UEBERGABE_AQUARIUM_R1.md`
- erlebnis-r1: `docs/aquarium/AQUARIUM_PAKET_A2_R1.md`, `docs/aquarium/AQUARIUM_MODUL_R1.md`, Tests `test/aquarium/{smoke,tour,dev-check}.mjs`
- URLs: Prüfstand `https://claude.ai/artifact/7YugRwJLzE531W7WnLV1rb` (`sea-escape/UI_HUD.md`), `https://claude.ai/artifact/XpyefxmcrTEyXN8vKmAWdP` (`docs/UEBERGABE_AQUARIUM_R1.md`). Keine chatgpt.site-URL gefunden.

Startbefehl: standalone/r2 `python3 -m http.server 8000` im Zweigordner, dann `http://localhost:8000/` (Musik vorher `node radio/scripts/musik.mjs --mode intern`). KFB-Marke: `?marke=kfb` oder `#marke=kfb` (nur r2). erlebnis-r1: Dev-Server-Plugin `scripts/aquarium/viteAquarium.mjs` liefert `/aquarium/`; Site-Build nur mit `KFB_SITE_AQUARIUM=1` (`scripts/aquarium/site-copy.mjs`); Paketbau `scripts/aquarium/paket.mjs`.

---

## 3 · Infinite Rooms / Karten-Dungeon / Erlebnis „Mensch“ / Buchmaschine

| Zweig @ Commit | Was es ist |
|---|---|
| `wsa-rooms/dungeon-r4 @ 8fe7457b4` | Karten-Dungeon in der KFB-Welt: `src/world/dungeonR4Host.js` `createDungeonR4Host()`, Module `src/modules/infiniteRooms/*`. Schalter `dungeon=r4`, `dungeonego=r1` (FPS), `dungeonbresche=r1`, `dungeonkampfwand`, `dungeonqualitaet` (`src/flags.js:230–234`). |
| `wsa/erlebnis-mensch-r2 @ 1ddca7e03` (r1 `cb9245961`) | Erlebnis „Hilfe, ich bin ein Mensch“: `src/modules/kartenDungeon/` (`ErlebnisMensch.jsx`, `hud.js`, `entry.js`, `plan.mjs`, `guide.mjs`). Start `#erlebnis=mensch`. |
| `wsa/rooms-core-r1 @ 8df98c330` | Fortsetzung von erlebnis-mensch-r2: Raumrezepte `kfb.room-preset/1`, Roadrunner-Guide, persistente Schäden, Gewölbe. Doc `docs/wsa/rooms-core-r1/RETURN_CORE_R1.md`. |
| `wsa/rooms-fps-blaster-r2 @ b48dac111` | Nur Belege und Patch für Dungeon-FPS: `docs/rooms-fps-blaster-r2/{RETURN.md,dungeon.patch,muendungsblitz.jpg,schussspur.jpg,proof.json}`. |
| `ref/infiniterooms-r2 @ d1785fe3f` | Integrationspaket (eigener Baum): `index.mjs` `createInfiniteRoomsTestLevel`/`generateDungeon`. README: „No Website onboarding is started by the exported entry.“ Der Host behält Renderer, Input und HUD. Quelle der Website R52 in `reference-source/`. |
| `wsa/infiniterooms-r28-website-20261115 @ fc1b9ad95` | Standalone-Website „KFB InfiniteRooms“: `infiniterooms/probes/patch-transfer-r1/index.html` + `main.mjs`. |
| `scenelet/buchmaschine-r1 @ 51504c233` | Scenelet-Testbühnen `tools/buchmaschine/{index.html,kammer.html,voxel.html}`, Module `src/scenelets/buchmaschine/`. Kein Spielrahmen. |

| Stufe | Fund |
|---|---|
| (a) Laden | Dungeon R4: Eintritt über die Portal-Reise `portale.addLuke` / `portale.go(target, handle)` in `dungeonR4Host.js` (Z. 74–78, Rezept `hatch.exit.v1`, `SPIEL.starte(ziel.recipe)` bei `portal.cross`). „Während der Portalreise wird die Ego-Ansicht abgegeben“ (`docs/dungeon-r4/RETURN.md`). Eigener Ladebildschirm: fehlt. Weltweit gelten Ladevorhang/-chip (siehe oben). Mensch: Washi-Panel `#erlebnis-mensch-ui` mit Status „Der Kartenraum wird vorbereitet …“, bei Fehler „Der Raum konnte nicht geladen werden“ (`kartenDungeon/hud.js`, `ErlebnisMensch.jsx:21`). Website r28: `#status` „Kartenwelt wird vorbereitet …“, Selects bis zur Bereitschaft `disabled`. Buchmaschine: fehlt. |
| (b) Start/Auswahl | Dungeon R4: Interaktion „Karten-Dungeon betreten“ an der Luke (`INTERAKTIONEN.register('dungeon-r4.luke', …)`, Taste I), kein Titel- oder Auswahlbild. Mensch: Panel-Titel „Hilfe, ich bin ein Mensch“, Knöpfe „Opener überspringen“, „Weiterreisen“, „Selbst erkunden“; Preset per Query `?irPreset=mensch-demo&irInstance=main` (rooms-core-r1), Varianten `irTravel=roadrunner`, `irArchitecture=vault`, `irEntry=10`, `irSeed=42`, Studien `?irStudy=escher`. Website r28: `<header>` „KAYFABIZARRO · InfiniteRooms“ mit Welt-Saat `#seed`, Oberflächen `#look` (Karten/Seiten/HyperNorm/Terrain3), `#pageJump`, Knöpfe „Zum Kartenportal“, „Im Eingang“, „Portal-Rundgang“, „Deck-Rundgang“; Links „Card Dungeon spielen“ (`?dungeon=r0`), „Karten-Galerie“ (`?`), Escher (`?escher=r2`), „Erste Patch-Wand testen“. Onboarding-Route `/onboarding/` (Setup → Spark, Kartenwahl Name it/Claim it/Power it) in `ref/infiniterooms-r2:reference-source/docs/r42-setup-spark.md`. Buchmaschine `kammer.html`: Knöpfe „Schleife“, „Spielmodus“, „Buch einwerfen (I)“, „Kamera-Regie“, „Ton an“. |
| (c) Konfig/Regeln | Dungeon R4: nur Flags (`dungeonqualitaet`, `dungeonego` …); Spielregeln im Format-Doc `docs/dungeon-r4/FORMAT.md`, Combat `docs/dungeon-r4/r02/COMBAT_WS0.md`. Menü-UI: fehlt. Mensch: Werkzeuge „Schuss/Sprengen/Bohren“, „Wiederherstellen“; Studienpanel `#ir-study-controls` (Dach/Podest per Dropdown). Website r28: `#quality` (Scharf/Sparsam), Checkboxen „Vertikalen Blick invertieren“, „Weiche Schattenkanten“, „HyperNorm durchgängig projizieren“, „Raumton einschalten“, „Kopfhörer · binaural“, Steuerungszeile `<small>`, `#ui` „Menü ausblenden“. Navigationsregeln (geführte Reise / freies Erkunden / ruhig lesen) in `ref/infiniterooms-r2:reference-source/docs/handoffs/r44-claude-design/NAVIGATION-UND-ZUSTAND.md`. |
| (d) HUD | Dungeon R4: Welt-HUD Washi `src/hud/minimal/washi.js` (Waffen-Palette nimmt die Dungeon-Waffe auf, `host.dungeonWeapon()`, Z. 212–215). HUD-Design-Modus „Dungeon“ in R10/R12 (siehe §6), im Spiel nur als Datenplatz `mode('dungeon')` in `02fd2bb3:src/hud/kiesel/HudKiesel.jsx`. Mensch: Hash `entry.js` setzt `hud=0` (Welt-HUD aus); eigenes Washi-Panel `kartenDungeon/hud.js` `mountMenschHud()` (Teile `src/private/70_HUD/washi_r1/pap_rahmen.webp`, `pap_fuji.webp`). Website r28: DOM-Header als Bedienleiste, kein Spiel-HUD. |
| (e) Ausstieg | Dungeon R4: Interaktion „Zurück zur Luke“ (`dungeon-r4.ausgang`, `dungeonZurueck()` → Portal zur Oberfläche, Ziel `dungeon-r4.surface`); Belege `docs/dungeon-r4/belege/rueckkehr.webm`, `rueckkehr-kameranachtest.webm`. Mensch: „Zurück“ (vorheriges Kapitel), „Wiederherstellen“ (Reset); Ausstieg in die Welt: fehlt. Website r28: „E: am Cover bewusst zurück“, Knopf „Zum Kartenportal“; R42 Onboarding hat einen Return-Knopf über dieselbe Route. Rückkehr-/Zeitreise-Begriffe („Zur Gegenwart zurück“) in `NAVIGATION-UND-ZUSTAND.md`. Buchmaschine: fehlt. |

Belege im Zweig:
- dungeon-r4: `docs/dungeon-r4/belege/{abstieg,seite,dreiviertel,ego-sequenz,durchstieg,rueckkehr,rueckkehr-kameranachtest}.webm`; `docs/dungeon-r4/r4b/*.webm` (Fußweg, Pappbruch, Kurven A/B); Stills `docs/dungeon-r4/belege/{ankunft,ankunft-luke,ego-vor-ausgang,ego,bresche,handy-ankunft,handy-ego,handy-bresche}.jpg`; Crawler `docs/dungeon-r4/crawler/**/*.jpg` (u. a. `integration/washi-touch-844x390.jpg`, `integration/kartenfund-390.jpg`, `integration/kampfwand-3.jpg`); Docs `docs/dungeon-r4/{RETURN,FORMAT,KONZEPTBLATT,BLINDPRUEFUNG,DUNGEON_CRAWLER_CORE}.md`, `src/modules/infiniteRooms/{README,HOST_CONTRACT,CHOREOGRAFIE,ACCEPTANCE}.md`.
- erlebnis-mensch: `docs/wsa/erlebnis-mensch-r1/belege/{kammer-1280x800,kammer-1600x900,kammer-390x844,kammer-820x1180,kammer-844x390,dungeon}.png`, `reise.mp4`; `docs/wsa/erlebnis-mensch-r2/belege/{guide.mp4,guide-seite.png,mensch-*.png}`; Faltraum `docs/wsa/erlebnis-mensch-r2/fold-study/fold.mp4` (laut RETURN „lokal“); `RETURN_R1.md`, `RETURN_R2.md`, `src/modules/kartenDungeon/{README,ROADMAP,TRAVEL_NATIVE_R2}.md`
- fps-blaster-r2: `docs/rooms-fps-blaster-r2/{muendungsblitz,schussspur}.jpg`
- r28 website: `infiniterooms/probes/patch-transfer-r1/INFINITEROOMS_SITE.json` (URL `https://kfb-infiniterooms.frizzlebob.chatgpt.site`, privat, Version 2), `RETURN_R2…R5.md`, `RETURN_TO_WS0.md`
- buchmaschine: `tools/buchmaschine/README.md` → Artefakt `https://claude.ai/artifact/1WP4gufMd41Uum7JV2fQuF`

Startbefehl: Dungeon `#…,dungeon=r4` (plus optional `dungeonego=r1`, `dungeonbresche=r1`) im Hauptspiel; Mensch `/#erlebnis=mensch` (entry.js erweitert den Hash um `m1, look=terrain3, world=probe, hud=0, char=frizzlebob …`); rooms-core: `/?irPreset=mensch-demo&irInstance=main#erlebnis=mensch`. Website: `npm run build` bzw. Vite in `infiniterooms/probes/patch-transfer-r1/` (README `infiniterooms/README.md`). Buchmaschine: Testbühnen-HTML direkt; Artefakt-Bau `python tools/buchmaschine/bau_artefakt.py`. ref/infiniterooms-r2: `npm test` (nur CPU-Integration).

---

## 4 · Kicker (Tischfußball / Straßenfußball 2v2)

`dc/kicker-r1 @ a0f1a7983` (DocCheck-Skin + Bildschirmschoner + Disco), `ws1/kicker-r1 @ 72ab1f23e` (KFB-Fassung, Vorfahr von dc/kicker-r1). Beide sind eigenständige Bäume auf Basis von Friendlies (patch.gg blendi/friendlies, `src/menu.js`, `src/main.js`). `ws1/kicker-erlebnis-r1 @ 648a29c6a` = Kicker-Kern im Hauptspiel (`src/modules/kicker/`) plus Bot-Bühne in der Welt.

| Stufe | Fund |
|---|---|
| (a) Laden | `index.html` `#load` (Z. 76 ff.): Bild `ui/pitch.jpg` (DC: `pitch-dc.jpg`), Logo, Fortschrittsbahn `.track` (`--p`), Spinner `.spin`, Sprüche `.say`, Warte-Hüpfer `.wait`. `src/main.js:51` `THREE.DefaultLoadingManager.onProgress` → `along()`. Debug `?hold=1500` (Ladebild bleibt je Schritt stehen), `?still` (Titelmatch eingefroren für das Ladebild). |
| (b) Start/Auswahl | `src/menu.js` `createMenu()` (Kopfkommentar Z. 1–18): Seiten `main` (Titel: play with friends, quick match, play alone, controls, settings, credits), `alone` (wie viele je Seite, wie lange, kick off; practice), `joining`, `room` (Seiten/Teams, Start). Schalter `direct` (alt `direkt`) springt vom Titel direkt ins Spiel. Artefakt-Startseite `artifact/start.html` „KayfaBizarro Kicker“: Fieldsets Regeln, Ball, Spielfeld, Arena, Himmel, Teamfarben, Modus, Aufstellung („Zufallsteams“), Deine Figur, Start → „Anstoß“ (setzt `window.KFB_OPTS`). |
| (c) Konfig/Regeln | `menu.js` Seiten `settings` (u. a. Full screen, Grafik High/Medium/Low/Auto über `src/settings.js`, `src/quality.js`), `controls` (Tastenbelegung pro Pad-Marke), `credits`. Schalter-Tabelle in `docs/KICKER_R1.md` (`ball=`, `bots`, `director`, `teamcolor=r1`, `arena=hn`, `sky=r1`, `skin=dc|kfb`, `field=card|page`, `glue=r1`, `shotfar=off`, `saver=r1`, `disco=r1` …), gelesen über `src/kfb/opts.js`. |
| (d) HUD | `index.html` `#top` (Teampunkte, `#score`, `#clock`), Toast `#toast`, Kameraname `camName` („TV direction“/Spieler, `main.js:149`), Radio `src/kfb/radio/kickerRadio.js` (Skin `src/kfb/vendor/stamm/audio/radio/skins/kicker/radio.skin.json`). Bildschirmschoner `saver=r1`: `src/kfb/schoner.js` `createSchoner` (Bedienung und Zeiger verschwinden ohne Eingabe). Im Hauptspiel (erlebnis-r1): kein HUD; HUD-Design-Hintergrund `kickoff_kicker_buehne` in R12. |
| (e) Ausstieg | `menu.js` `pause` (Esc): resume, start again, controls, settings, „Leave the match“ → Titel. `over` (Abpfiff): Score, „Play again“, „Back to the room“ (Host), Leave. Mit `saver=r1` kein Menü nach Abpfiff, Ergebnis 2,5 s, dann Bankwechsel und neuer Anstoß. Hauptspiel (`ws1/kicker-erlebnis-r1`): `src/modules/kicker/view/KickerHost.jsx`, `kickerBuehne.js` `createKickerBuehne`, `kickerSite.js` (`#kicker=r1`, Platz bei −320/400, Sprungziel `buehne:kicker`). Dort laufen nur Bots; Ein- und Ausstiegs-UI: fehlt. |

Belege im Zweig (dc/kicker-r1): `docs/team/{team-spiel,team-vegas-gesicht,…}.png`, `docs/radio/kicker-leiste.png`, `docs/flitsch/*.png` + `flitsch_film_r1.webm`, `docs/kleber/kleber_moment.jpg` + `kleber_film_r1.webm`, `docs/stehauf/abnahme/bilder/*.jpg|png` + `stehauf_film_r1.webm`, `docs/botmodus/BALANCING_r2.html`. Konzepte `docs/KONZEPT_bildschirmschoner_r1.md`, `KONZEPT_disco_r1.md`, `KONZEPT_radio_bubblefm_r1.md`, `KICKOFF_CROSSOVER_R1.md`. Bilder von Titel, Menü oder Ergebnis: keine im Zweig. URL: Artefakt `https://claude.ai/artifact/XqxHrFqQR3h4DDg788e7Gt` (`docs/KICKER_R1.md:54`), Patch `https://patch.gg/games/blendi/friendlies`. Hauptspiel-Docs `ws1/kicker-erlebnis-r1:docs/kicker/{KICKER_MODUL_R1,KICKER_K2_R1,KICKOFF_BAUSTEINE_R1}.md`.

Startbefehl: `npm ci`, `bash tools/kfb-prep.sh`, `npm run build`, `node tools/serve.mjs dist 5560` → `http://localhost:5560/` (kein Dev-Server). Artefakt: `artifact/start.html` als `index.html` neben dem Build. Hauptspiel: Hash `#kicker=r1`.

---

## 5 · Schach · Boxen · Racer

### Schach `world/schach-r0 @ f22737bc3`
| Stufe | Fund |
|---|---|
| (a) | fehlt (gesucht: `src/modules/schach/*`, `docs/schach-r0/*.md`). Modul lädt asynchron, `info().loadingTeam`. |
| (b) | Bühnen-Panel `src/world/buehne/buehnePanel.js` `createBuehnePanel({chess})`, Abschnitt „Schach“: Partie-Select (`chess.select`), Tempo, Brett (`chessboard=artifact`), je Seite Satz/Oberfläche/Farbe (`setTeam`), Knöpfe „Zur Partie“, „Zur Figur“, „Start“, „Pause“, „Anfang“, Status `[data-ui=chess-status]`. Panel mit Taste J; `buehnepanel=0` blendet es aus. |
| (c) | Gleiches Panel. Eine Partie (Morphys Opernpartie, 33 Halbzüge, `games.mjs`). Regeln, Tutorial: fehlt. |
| (d) | Kein eigenes HUD. Doppeluhr als 3D-Objekt `double-clock.js` / `replay-clock.mjs`. Welt-HUD bleibt. |
| (e) | „Zur Figur“ (`chess.leave()`), laut `HOST_CONTRACT.md` Rückgabe über Knopf/Escape/Dialog/Abbau an StageOrbitCam/Player-Controller. |

Schalter: `#chess=r0` (`src/modules/schach/flag.js`), braucht `buehne=r1` und Szenario-Hash `slice`; Diagnose `chesssource=`, `chesspiece=`, `chesscompare=r1`. Belege: `docs/schach-r0/{RETURN,ARTIFACT_R0,HOST_CONTRACT,ARENA_MASTERPLAN_R0,ARENA_INTERFACE_R0,VISUAL_R2}.md`, `docs/schach-r0/evidence/*.json`. Videos laut ARTIFACT_R0 privat unter `artifacts/schach-artifact-r0/`, nicht im Zweig. Site: `https://kfb-world-studio-mvp1.frizzlebob.chatgpt.site/schach/`. Szenario `test/scenario/schach-artifact-r0.json` (Hash `slice,buehne=r1,chess=r0,chessboard=artifact,debug,drivepanel=0`).

### Boxen `ws0/boxen-r1 @ 174146701`
| Stufe | Fund |
|---|---|
| (a) | Szenen-Lader `src/modules/boxen/flag.js` `boxenSzene()`: Status `LOADING`/`ERROR`, kein sichtbarer Ladeschirm. |
| (b) | fehlt. Bot-Kampf Big Vegas gegen Ortiz startet automatisch; Besetzung aus `src/data/choreo/boxen_kampf.r0.json`. |
| (c) | fehlt (nur Daten `boxen_kampf.r0.json`, `boxen_paare.r0.json`). |
| (d) | fehlt. Rundenende als Sieger-/Verliererpose (`rundeEnde()`, `index.js:264`) mit Figurenlicht-Spot. Kein Runden- oder Punkte-HUD. |
| (e) | fehlt. |

Schalter `#boxing=r0` (braucht `buehne=r1`, `szenen=r1`), Einbau `src/world/buehne/Kampfbuehne.jsx`, `src/m1/M1World.jsx`. Doc `docs/boxen/BOXEN_R0_MENTALMODELL.md`. Szenarien `test/scenario/boxen-r0-{dreiviertel,seite,mess}.json`. Bilder oder Videos: keine im Zweig. Zusätzlich liegt `boxing-reference.html` im Wurzelordner aller Hauptspiel-Zweige (Referenzseite, nicht Boxen R0).

### Racer
- `racer/kern-r1 @ ab9caeb3b`: Racer ist eine eigene private Site, im Repo nur Deltas unter `_inbox/RACER_SHARED_ROADS_R1_2026-11-17/src/main.js`. (a) `#start` zeigt „Welt wird geöffnet …“, `#status` „<Wagen> · Originalmodell wird geladen …“ (`loadGarageChoice()`), Toast „Fahrton konnte nicht geladen werden“. (b) `<dialog id="panel">`: Startpunkt-Wahl (README: „Weiterfahrt · westliches Straßennetz“), Wagen `#vehicle` (`GARAGE` aus `racer-host/vehicleGarage.js`), `#seed`, `#start` „Losfahren“. (c) `#mode` (time/…), `#assist` (fun/competitive). (d) `#speed`, `#gear`, `#surface` (WIESE/ASPHALT/SCHOTTER), alle 0,1 s aktualisiert (Z. 255–256); Rundenrekord `readBest()`. (e) `pause()` → `panel.showModal()`, Knopf „Weiterfahren“; `#menu` öffnet/schließt das Panel. Site `https://kfb-racer-open-world.frizzlebob.chatgpt.site` (v11). Beleg `…/evidence/road-module-r1/browser/outer-flush-road.jpg`.
- `racer/rally-r0 @ 34de161df` (Draft PR #161): Rennen im Hauptspiel `src/rally/RallyWorld.jsx`, `raceAdapter.js`, `live.js`. (a)/(b) Zufahrt und „höhen-/positionsgeprüfter Start“ mit Taste I, Countdown, drei Runden. (c) nur Schalter. (d) `rallyhud=lite` + `hudwashi=r1`: Washi-Fuji für Tempo/Countdown, Zielpapier für Runde/Platz, Boost-Guthaben, Kompass mit Streckenlinie; Texte `strings.en.json`. (e) „Platzierung und Weiterfahrt“, „Race completion releases the player to the world“ (`docs/racer-rally-r0/HOST_CONTRACT.md`). Belege `docs/racer-rally-r0/evidence/{grid-v7,ork-v7,placement-v7,radio-mixer-r3,webkit-touch-r1}.png`, `one-lap-v7.mp4`; Docs `RETURN.md`, `HOST_CONTRACT.md`, `MENTAL_MODEL.md`.
- `racer/speed-parcours-r0 @ 69ca8dfb0` (Draft PR #169): `src/modules/speedParcours/{SpeedParcours.jsx,SpeedBall.jsx,course.js,…}`, Schalter `speed=r0`, Einstieg über God-Sprungziele `buehne:speed` / `buehne:speed-ball`, R = Reset über den Fahrzeugbesitzer. Kein Start-, Ergebnis- oder Ausstiegsbild beschrieben. Site-Versionen v17–v21 (privat) in `docs/speed-parcours-r0/RETURN.md`, Belege `docs/speed-parcours-r0/evidence*/`.
- `wsa/hud-racer-v3-game-hud-2026-09-19 @ 8918471bf` (älterer Baum): `ChatGPT_web/hud-game-v3/{index.html,hud-game.mjs,hud-game.css,SPEC.md,RETURN.md,TEST_REPORT.md}`. Game-HUD v3 mit Tacho, Fractal Almanac (Karten oben rechts, fächert nach unten), Radio mit 3 Knöpfen + Lautstärke, Minimap. Start, Laden, Ausstieg: fehlt.

Startbefehl Racer: Site extern (nicht im Repo). Rally: Hauptspiel mit `rally=r0` (+ `rallyhud=lite,hudwashi=r1,fahrphysik=patch1,fahrprofil=r1,racercontrols=r04,fahrersitz=r3`). Speed: `speed=r0` + God-Sprung.

---

## 6 · Gemeinsame HUD-Design-Referenzen (Claude Design)

### `cd/hud-r10-modi @ 40cb95666` · `HUD_MODI.md`
Grundsatz: feste Plätze, je Modus ein-/ausgeblendet oder umbelegt, „Kein Minispiel bekommt eine eigene Oberfläche“. Code: `MODES` in `design/KFB HUD R10 Modi.dc.html` (Z. 942).

| Platz | Offene Welt | Kickoff Match | Kickoff Combat (Car Battle) | Dungeon |
|---|---|---|---|---|
| OL oben links | Almanach-Stapel | aus | aus | Almanach-Stapel |
| OM oben Mitte | Leben, Stamina*, Fluff | Spielstand Blau · Uhr · Orange | Spielstand + Leben, Stamina | Leben, Stamina, Fluff |
| OR oben rechts | Bubble FM | Bubble FM | Bubble FM | Bubble FM |
| R rechts oben | Kompass, Ziele | Ballkamera On/Off [Y] | Ballkamera | Kompass, Ziele |
| UL unten links | Rucksack, Kopf | aus | aus | Rucksack, Kopf |
| UM unten Mitte | Aktionsleiste | Boost-Leiste 0–100 | Boost-Leiste | Aktionsleiste |
| Handy rechts unten | Feuer-Cluster | Boost groß, Sprung | Boost, Sprung | Feuer-Cluster |
| Mitte (Meldungen) | – | Countdown 3/2/1/Go!, Goal!, Save! | wie Match | – |
| Vollbild (Präsentation) | Perk, Garage, Rucksack-Detail | Fahrzeugwahl (Start) | Fahrzeugwahl | Perk, Rucksack-Detail |

`MODES`-Flags: world {alm,status,fluff,radio,comp,bar,bag,head,tacho, sta:'combat'}, kickoff {radio,score,boost,cam, sta:'off'}, kickoffCombat {+status,bar,combat, sta:'always'}, dungeon {alm,status,fluff,radio,comp,bar,bag,head, sta:'always'}. Handy quer 844×390: Safe Areas 47/47/21 px, HUD-Rand 55 px, feste Kampfplätze (Joystick 101/305, Angriff 729/305, Waffenwahl 773/250, Gegenhand 641/305, Fähigkeit 667/243, Interaktion 729/217, Items 393·451·509/342). Typografie: Bangers für Zahlen, Countdown und Kickoff-Titel, Fredoka für den Rest.
Kickoff-Start im Entwurf: Modus-Zeile „Kickoff · Start“ (`ko.phase:'lobby'`) → Overlay „Kickoff · 3 vs 3 · 5:00 / Choose your car“ mit Präsentationsbaustein (media `car`), Team-Knöpfen, Wagen-Leiste mit Pfeilen, „Ready“ → `koCountdown()`. Demo-Schalter Kickoff: Countdown, Goal, Save, Overtime, Ball cam.
**Präsentationsbaustein** `design/KFB Praesentation.dc.html`: eine Komponente für Perk-Auswahl, Kickoff-Fahrzeugwahl, Garage (offene Welt) und Rucksack-Detail. Bühne `media: hero|car|card|ph`, darunter Tag/Kicker, Titel, Text, optional Wertebalken, eine Aktion; Größen `l` (260 px Detail/Garage), `m` (Perk-Kachel), `s` (Handy), `fill`.
Belege: `beleg/r10/{perk,garage,rucksack}_{desktop,handy}.png`, `rucksack_gesperrte_seite_desktop.png`, `handy_rucksack_safe_areas.png`, `beleg/handy_faecher_fahrzeuge.png`. Docs `HUD_START.md`, `docs/HUD_INVENTAR_R1.md`, `docs/HUD_KRITIK.md`, `docs/WASHI_VORLAGEN.md`.

### `cd/hud-r11-clay @ 258786c59` (Diff zu R10d)
Design `design/KFB HUD R11 Clay.dc.html`, `design/KFB Praesentation R11.dc.html`, Teile `design/hud-r11/a/` (`bed_*`, `AUSSCHNITTE_R11.json`, `BETT_R11E.json`).
Fenster („jumps“, immer nur eins offen): Desktop: Weapon fan, Off hand, Travel, Targets, Big map, Bubble FM, Settings, Backpack, Almanac, Kayfabrication, Garage, Perk choice. Handy: Einstellungen, Rucksack, Almanach, Kayfabrication, Figur, Karte, Garage (dazu `character`, `fluff`, `radio`). Zweck laut Dateitexten: Waffen- und Wurffächer, Reisewahl, Wegpunkte/Ziele, große Karte, Radio, Einstellungen, Rucksack mit 20 Plätzen je Seite, Almanach mit Karten/Galerie, Kayfabrication mit Rezepten („+20 slots“, Paint), Garage mit Fahrzeugen, Perk-Auswahl.
`docs/KNOPF_QUELLEN.md`: Tabelle Knopf → Quelle (Antwortnummern `k2_disc`, Tastenhinweise als eingeprägtes Feld, Leave = Esc-Kappe + `leave_arrow.png` (`glyph_base_exit` fehlt im Projekt), Radio-/Panel-Knöpfe `k2w_*`, Blätterpfeile `k2c_left/right`, Schließen `i_close.webp`, Reiter/Pillen/Aktionen im Knopf-Bett `bed`/`bed_on` (u. a. Use, Drive, Ready, Teleport), Ruf-Gesichter BINGO/BONGO/BOGGLE/BLÖDSINN!). Zustände global für 111 Knöpfe (R11e): Hover −2 px, scale 1,04/1,08; Klick +1 px, 1,08/0,90; Feder 0,32 s `cubic-bezier(.34,1.7,.6,1)`; Aktiv `bed_on`; Gesperrt blass. Liste „fehlt im Kit“ (Nummernkappe, rundes ✓/?/i, Aufklapp-Chevron) und „fehlt im Projekt“ (`r_check`, `r_back`, `glyph_base_exit`).
Belege `beleg/r11/{gespraech,rucksack,einstellungen,rufe}_{desktop,handy}.png`, `kayfab_desktop.png`, `rufe_gewaehlt_desktop.png`, `pruef_mitte*.png`, `BELEGE_R11.md`.

### `cd/hud-vorlage-r12 @ eb4c1c2e6`
README: Vorlage für Claude Design aus dem echten Spiel (Stamm `game/integration-r2 @02fd2bb3`, Kiesel-HUD R3 `hudkit=kiesel`, FB-Kopf `bc713108`). Je fünf Hintergründe ohne HUD (`bg_{desktop,handy}_{welt_tag,welt_figur_gespraech,garage_rucksack,kickoff_kicker_buehne,dungeon_raum}.jpg`; Kickoff-Hintergrund = Kicker-Bühne, „die eigentliche Kickoff-Arena ist noch nicht im Stamm“) und neun HUD-Referenzen (`hud_{desktop,handy}_0{1..9}_*.jpg`: Welt, Gespräch, Rucksack, Kayfabrication, Settings, **Kickoff Start „Choose your car“**, Kickoff Match, Kickoff Combat, Dungeon). Kickoff- und Dungeon-Werte sind Platzhalter (2:1, 3:41, Boost 64). Safe-Ebenen `safe_desktop_1920x1080.png`, `safe_handy_844x390@2x.png`; Maße: Desktop für 720p gebaut (×1,5 bei 1080p), Handy HUD-Rand 55 px.
`TEILE.md`: Teil → Datei im ZIP (`teile_r12.zip`) → Ort im Spiel. Avatar `avatar/fb_kopf.webp`, 13 Gesprächsporträts `portraets/por_*.webp` + `portraet_kiesel_r1.json`, Clay-Knöpfe (`k2w_*`, `i_close.webp`, `glyph_base_exit.webp`, `r_check/r_close/r_back/r_next`), HUD-Glyphen (backpack, health_heart, i_bolt, direction_arrow, fist, Waffen, t_walk/t_car/t_jetpack, glyph_talk, glyph_jump, clay_grain …), Fahrzeuge, Jetpacks, Washi R2. Werkzeuge `werkzeug/{vorlage_r12.mjs,paket_r12.py,safe_ebene.py,fb_kopf_r1.py}`.

---

## Suchraum bei „fehlt“
- Kickoff Rückkehr in die Welt: `tools/kickoff/site/*.js` (Esc, return, world), `docs/kickoff/RETURN.md`, `src/modules/kickoff/*`.
- Aquarium Rückkehr: `index.html` (exit, Zurück, menu), `src/hud/sprungziele.js` (erlebnis-r1), `docs/aquarium/*.md`.
- Dungeon/Mensch Ladebild, Konfig: `src/world/dungeonR4Host.js`, `src/modules/infiniteRooms/*`, `src/modules/kartenDungeon/{hud.js,ErlebnisMensch.jsx,entry.js}`, `docs/dungeon-r4/*.md`.
- Kicker Hauptspiel Ein-/Ausstieg: `src/modules/kicker/view/*`, `src/flags.js`.
- Schach Laden/Regeln: `src/modules/schach/*`, `src/world/buehne/buehnePanel.js`, `docs/schach-r0/*.md`.
- Boxen alle UI-Stufen: `src/modules/boxen/{index,flag,kampfKern,boxenCues}.js`, `docs/boxen/BOXEN_R0_MENTALMODELL.md`, Commit-Stat 174146701.
- Racer Site-Start: nur Delta `_inbox/RACER_SHARED_ROADS_R1_2026-11-17/src/main.js`. Vollständige Site-Quelle nicht im Repo.
