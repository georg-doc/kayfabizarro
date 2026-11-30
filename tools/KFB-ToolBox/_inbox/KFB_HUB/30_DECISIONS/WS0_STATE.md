# WS0 · Arbeitsstand und Ablauf (lebendes Dokument)
- 25.11. ~10:30 Läuft: Agenten Deck-Lauf R2 (ws0/deckrun-r2), Starthub R1b (ws0/starthub-r1, Turm r10), Radio-Mixer (ws0/radiomixer-r1). assets/private @a4cb8445 (Sammel-Merge WSB). Backlog nach Deck-Lauf R2: Agentische QA R0 (V-2225). WS1 Kanal bis N-303, WSB bis Kicker r1c, WSR Z-004.
- 25.11. ~06:30 Stamm @3ac52556: EN-Schalter (V-2206), Spender-Bühne effectstagedonor=r1 (V-2207), Deck-Lauf R1 deckrun=r1 (V-2208) gemergt, Worktrees entfernt. Nächstes Deck-Lauf R2: Monster im Countdown ruhig, Endmeldung im Spiel prüfen, alle 56 Karten + Bosse (5 unbesetzt → Hub-Bildkarte), Einstieg vom Starthub. Backlog nach Core Game/Onboarding: Löcher (V-2205).
- 25.11. nach Neustart: BACKLOG nach Core Game + Onboarding-Levels (V-2205): Einschusslöcher vereinheitlichen (Fische über wunde.r2.js an WS1, Würfelmonster-Trefferpunkt WS0, Fassaden-Mentalmodell). Jetzt: flags-en prüfen/mergen, deckrun + effectstage-elements fertigstellen (ruhige Maschine für Messungen).
- 25.11. ~05:30 Stamm @0575d96e (Kartenwelten R1, 59 Saaten, V-2204). Vor Georgs Neustart gesichert, NICHT gemergt, nach Neustart prüfen/fertigstellen: (1) ws0/flags-en-r1 @6d9f306f (EN-Schalter, Worktree ~/kfb-ws0/flagsen-wt; offen Adresszeile, Reference-Seiten); (2) ws0/effectstage-elements-r1 @74f3e4d1 WIP (Spender-Bühne, effectstagedonor=r1; offen Meteor/Judgment-Messung auf ruhiger Maschine, Panel-Klick-Test, Kosten im Doc, 2× 404); (3) ws0/deckrun-r1 @64e9162d WIP (deckrun=r1 braucht buehne=r1; offen Deck-Ende + Rückkehr belegen, letzte Karte /50 blieb hängen – Tree ohne Death?, alle 3 Monster im Bild, Einstieg vom Starthub). Wartend: WSB Disco-Diorama (Hub b546), WS1 J-Fisch/J-Kraken/Hammer (N-288/N-289), 5 unbesetzte Bosskarten → Hub-Bildkarte, Starthub-Bau, Adobe Media Cache 15 GB (Georgs Ja offen).
- 12.11. ~23:45 Stamm @91ac7562: RC5 auf site/stage @4a5e30d0 (Release-Check PASS, V-1683); Hub b405 (WSA-Work Stage holen, Georg reicht weiter) + b406 (WSB 4 blinde Kritiker, liest selbst), beide Gate PASS. Q645/q644/q646 erledigt (fluidlook, oasenform, kampfmimik t/r). Plan-Reiter neu (M1–M10). WS1 seit 08.11. pausiert (Q-148) → b399–b401, b404 liegen; Fernwald-Einbau macht WS0 (V-1684): Werkbank R2/R3 in 00_INBOX/claude-design/KFB Fernwald Werkbank R3, Einhakpunkt placeVeg Z. 451 (PLACE_R3 far:-LOD, near_lod_m 45), hain-Gruppen 3/5/8/13 in kfb-place-cascade.r3.json.
- 12.11. ~03:00 Stamm @685fc540: slopkampf=r1 (aus, q632 offen) Zustände Eis/Strom/Feuer/Erde/Tentakel + Teilen + Pups-Pointe; Suno 4+6 eingelesen; Briefings: b393 aktualisiert, b394/b396/b397 erledigt, neu WS1 b399 (Gamefeel-Kritik), b400 (Aufladen diegetisch), b401 (Wirk-Animation/Trefferstopp). HUD-Runde bei Kartenkante (module/hud-runde-r1 @00ba5158, Bilder vom Dev-Server). V-1667 Backlog: Tower-Defense-Kanonen/Geschütztürme (Kenney & Co.) auf Gebäuden/Fahrzeugen.
- 12.11. ~00:50 Stamm @a144daba: abilities=r1 t/r, 10 Waffen mit Ability (q630 Linien + q631 Flächen PASS), Halten ≥0,6 s + Loslassen wirkt, 4 s Abklingzeit, Treffer Linie (segBox) / Kreis 3,5 m (blastTargets), Vorwärmen + Probewurf, Erde ohne Transmission. Offen: Lade-Anzeige beim Halten, Gatling (Dauerfeuer = Halten) prüfen, Tore später Portale. Scratch nach Neustart leer: neuestes build_army.py (r3) verloren, ältere Fassung GEGNER_R1/scripts.
- 11.11. ~19:00 Stamm @Abilities-Vorwärmen: abilities=r1 (aus) mit Waffen-Auslöser (q630 offen: Blaster→Sturmlanze, Railgun→Strahl, Granate→Meteor, Streuschuss→Eislanze, Axt→Erdspitze), Treffer über combatTargets, Vorwärmen + Probewurf (erster Wurf Erde 0,75 s). mizzyradio=r1 t/r (assets/private @da689605). Platte 12 GB, Swap ~15 GB → Messungen unruhig; Neustart empfohlen. Offen nach q630: Aufladen per Halten, Flächen-Effekte, Kosten auf ruhiger Maschine messen.
- 11.11. ~16:30 Stamm @ea601090: Arena mit Soldaten r3 + soldatgruen + God Mode (Einstellungen) + Leben 0 → Neustart Tor + SANDLINE-Taktik (Deckung/Flanke/Nachladen) t/r; Arena: Ducken mit r3-Crouch-Clips, dann Pause. Abilities abilities=r1 aus (q627 PASS → Linien-Effekte zuerst als Waffen, dann Fläche; Tore später Portal-Logik). Radio Mizzy: HEYGEN_RADIO_KAYFABE_TOD_SKRIPT_R1.md bei Georg (q629 PASS), Einbau nach Ablage 40_AUDIO/mizzy_radio_r1. ToolBox v16: b397 (Stiel-Kriterium berichtigt). Spielmodi Chill/Normal/Hard-Seite offen (WS0).
- 11.11. ~15:30 OFFEN HUD-Layout-Runde (eine Runde, Layout-System + Board + Kritiker vor Georg, keine Einzelfixe): Lebensteil Platz 3 (Arena-Leben über CLAY_HOST.hp, Stamm @15100ab2), Lebens-Icon fehlt (Bild-Briefing), Fluff-Leiste/Radio überlappen bei 800 px um 47 px. Arena baut kein HUD-Teil. q627 Abilities + q628 Leben-null offen.
- 11.11. ~14:00 Soldat r3 (q624 FAIL behoben): assets/private @9980d3dd 50_BLENDER/GEGNER_R1/army/army_green_r3.glb + mouths; Original-Prefab-Kit, linke Hand IK (44 Clips), Mund SMILE + 15 Varianten. WSA in #124 (6796423060) informiert, Arena-Sitzung tauscht auf r3 + In-Spiel-Belege → danach Hub-Karte. Netzhelm/Granate nicht im Recon-Pack.
Stand 24.10.2026, Register bis V-729. WS1-Status jetzt auf ws1/status. Nach jedem /compact und zu Beginn jeder Steuerrunde zuerst lesen. Wird von WS0 laufend gepflegt, nicht neu erfunden.


## 0 · Stand 16.11. ~20:45 (Register bis V-1871) – NACH NEUSTART ZUERST LESEN
- **Stamm** `game/integration-r2` @648f932e. Smoke-Skript liegt jetzt dauerhaft in `30_DECISIONS/scripts/smoke2.mjs` (Scratchpad wird beim Neustart geleert): `node <pfad>/smoke2.mjs "/#<RELEASE_HASH>,debug,mute"` aus `~/kfb-ws0/stamm-wt`.
- **Fahren (Patch, fahrphysik=patch1):** Fahrton Mischung als Vorgabe (V-1864/q729), Haftung (V-1866 PASS), Sprung/Drift (V-1865/1867 PASS). Offen: Fassrolle/Zweirad nur K2B, Straße/Viertel als eigener Boden.
- **Soldaten:** Kampf = Sterbe-Clip; Umfahren = Puppe mit Farbfleck (soldatpuppe=r1, q734 PASS); Größe 1,45 Vorgabe (q735); zweifarbiger Verlauf soldatverlauf=r1 → **Hub q737 offen**. Fluff r 0,06.
- **Offen bei Georg (Konzept, 16.11.):** Würfelmonster wegbouncen, KayKit-NPCs Kollision (zwei Wege zeigen), 2D-Props Hartgummi/Umknicken (Gummibäume gummi=1 gibt es, V-1227), Slops als schwere Pop-ups wegwirbeln + Zerfließen (Inkwave-Dissolve für alle), Straßennetz-Draufsicht.
- **Racer:** Briefing b460 (`replies/RACER_KERN_R1/BRIEF_WSR_RACER_KERN_R1.md`) für neuen Chat WS-Racer; Georg startet ihn nach dem Neustart.
- **Infinite Rooms R3:** B2 im Stamm (infiniterooms=r3, aus); WSA-Sichtprüfung offen.

## 0 · Stand 11.11. ~06:00 (Register bis V-1659) – Georg AFK, morgen Hub abarbeiten
- **Trunk** @d39917d1. An: arena=r1, mibfix=r1, fbmund=r1, pupse=r1. Aus/prüfen: figlicht=r1 (q623 offen), waldton=r1 (ungeprüft, kein Beleg), arenagegner (Arena-Sitzung baut Stufe 3 mit Plastik-Soldaten army_green_r2 + Horror-/Pups-Stimmen).
- **Hub offen:** q623 (Figurenlicht + welcher Schatten). Briefings an WSA: b385 (SANDLINE-Vergleich, Veröffentlichung hängt an DNS git.chatgpt-team.site), b386 (ToolBox v13: Mund-Sätze, Brauen, Nase), b393 (Audio-Site: Horror-SFX, Rülpser/Pupse, 2 Songs, Soundbed). Suno b388–b390, b392 warten auf Georgs Stems (1 und 5 aufgenommen).
- **Arena-Sitzung** ("Build Arena R1…"): Stufe 3 Soldaten läuft; Rückgabe prüfen, Belege selbst ansehen, Hub-Karte.
- **Nächste WS0-Schritte:** waldton-Beleg an echter place:kk-Baumgruppe (Instanzpositionen per BatchedMesh richtig lesen) + Fernwald; Brauen/Nase lesen sobald WSA-Format da; Release-Build-Probe (MiB-Ladezeit, Arena-Kosten) erst bei ≥ 25 GB frei (jetzt 22).
- **Regel neu:** Prüfskripte enden mit srv.stop() (Memory kfb-test-server-stop).

## 0 · Stand 11.11. ~01:40 (Register bis V-1645) – NACH NEUSTART ZUERST LESEN
- **Trunk** game/integration-r2 @42754bec (alles gepusht, Arbeitskopie sauber); assets/private @0f35f76a (SpaceRanger.kaykit.glb unter 50_BLENDER/GARDEROBE). Auch lokal nach ~/kfb-ws0/kfb-mvp/src/private kopiert.
- **Platte:** vor Neustart 12 GB frei, Auslagerung 15 GB. Nach Neustart df prüfen; ab ≥ 25 GB dem Verteiler (local_0ce39c3a…, „WS-Verteiler: WFC …“) Bau wieder freigeben. Ein verwaister vite (stamm-wt) war nicht beendbar (Classifier), der Neustart erledigt ihn.
- **Offen, als Nächstes (WS0 baut selbst):**
  1. q612 TUNE-Nacharbeit belegen: Space Ranger Originalfarben + alle Waffen inkl. Robo-Arm mit MiB/Ranger/Mech (test/_fb-garderobe.mjs, Robo-Arm-Schnitt am Leih-Ärmel neu in roboarm.r1.js).
  2. Arena (q615: ganze Demo-Stadt 1:1 als Arena-Viertel): KFB_HUB/50_BLENDER/ARENA_R1 (README, parse/build-Skripte, demo_scene.json) → ein GLB nach assets/private → Einbau neben ViertelZone/viertelLoader, Boden/Licht/Knete, Beleg, Hub-Karte.
  3. q614: Waldgruppen Farbstufen + dunkler Fuß an Kit-Bäumen (placeVeg/endlessVeg) + Fernwald aus einfachen Formen (tinyskies-Rezept, kein Code übernommen), heute|neu-Karte.
  4. Avatar-Knopf rechts (Figuren-Übersicht: Garderobe, Waffen, später Silhouette mit Slots) = HUD-Entwurf aus dem Baukasten, eigene Bildfrage.
  5. Flug-Ohren: erster Windversuch (flugohren=r1, aus) spreizte seitlich; nächster Weg nur auf Georgs Wunsch (Ohren im Vorwärtsflug nach hinten gelegt als Haltung).
  6. q608 TUNE (bodenlicht ≈ 1,75, feine Schattenkarte aus, runden Bodenschatten kleiner), b384 bei WSA (ToolBox-Paket) läuft.
- **Neu im Spiel:** FB-Garderobe (Settings › Character: Outfit, Outfit jetpack; Hash koerper=mib|ranger|mech, jetvar=spaceranger|mechwings), char=frizzlebob_mib, earEnv-Zugriff Jetpack/Dach repariert.

## 0 · Stand 05.11. spät (Register bis V-1532) – SPARMODUS bis Sonntag (Volumen 80 %)
- **Nur:** WS1-Integrationsslices (Reihenfolge N-181: Fassade N-178, Taktung N-180 mit Messfahrt, Rocket R7 N-179, Atlas+SDF N-173/174; HUD-Head ZURÜCKHALTEN). Verteiler nur `welt.grund` nach Messfahrt. Alle anderen pausiert (WSV, WS-Design @73f2685c, Flug, WSB, Kartenkante @99ea8934).
- **HUD:** altes Claymation-HUD als Basis (V-1532): WSA-HUD-Chat Inventur + fehlende Teile per Bildgenerierung → GitHub-Paket (Hub b336) → danach Claude-Design-Briefing schreiben (Gesamtlayout aus dem Paket) → Kartenkante setzt ein. Zielhinweis ohne Plakette (V-1480), Kartenkantes Raster-Regel dazu zurücknehmen. Postmortem V-1519 gilt.
- **Kampf:** WSA Combat (b335 v3: Konzept alle Waffen, Sheets, Klangliste → WS0 erzeugt mit ElevenLabs). Pistolen-Referenz PR #53, Hörabnahme Georg. Flug-Abspieler @c35b3dce ruht; nur ein System behalten.
- **Slops:** Intake #51 fertig (@cdd362a9, privat @35e31dbf); WSA soll Library-Export starten und 128 offene Bögen ins Intake legen. Assets Türme/Spielsteine nach Sonntag.
- **Nach Sonntag:** Flug wertet `kreuzt` in mobs2d aus (Slop-Gruppen laufen über die Fahrlinie, V-1534); Verteiler-Assets Türme/Spielsteine; WS-Design Kit-Tafeln/Schramme belegen.
- **Hub offen:** keine Fragen offen außer ggf. Antworten von Georg; Briefings b335, b336 zum Weiterleiten.

## 0 · Stand 05.11. früh (Register bis V-1502) – nach Neustart zuerst lesen
- **NACH NEUSTART (05.11. ~00:40):** Slot-Reihenfolge: Kartenkante (Endlauf 6 Skins × 4 auf 77bd1d30, Code @ac4a433f, privat @2f96ab21 – darauf aufsetzen), dann WS-Design (@013c7b6c: Kit-Nischen, große Schrift, Puder, Putz-Risse, Karte in der Bresche, Schramme, ebenen=0-Messung, 20-m-Wortbild). WSV: Ladebildschirm-Animatic R1 fertig, Kritiker fehlt, NICHT zeigen; neues Kit Stage+Curtain 02 (5 Bögen, MixedBag 05) an WSV zum Abgleich der Fehlteil-Liste. Cutter-Befund für HUD-Chat: Hazard-Knauf = Sirene statt Pfeilplatte, Teal-Knauf winzig. q528 = Konzept passt, Design folgt (V-1503).
- **Browser-Slot (ein Browser auf Georgs Mac):** jetzt WS-Design (Fassade nach Georg-FAIL q527/V-1500, @631c9554, drei Häuser gegen H15, Risse/Schramme/Aufkleber/Bresche zensur=1). Danach Kartenkante (sechs Skins × drei Größen, @9333eca9, Belege max. 4×2 in den Hub, Matrix ins Repo; keine 600-MB-Kopie, Weg = Stage über WS1, Skin-Schalter `hudskin=`).
- **Hub offen:** q528 Aktionsleiste (Leiste skinbar, flache Scheiben, 3D-Hero-Icons N32 r2, V-1498/1502). Beantwortet heute: q525 PASS Slops sammeln (V-1496), q526 TUNE → V-1498, q527 FAIL → V-1500.
- **Neue Regeln:** V-1498 Aktionsleiste (nur HUD-Elemente skinbar, 3D-Icons nie); V-1500 Fassade = lesbare, nicht repetitive Engine-Ebenen (Shot-Ring K=12, REDACT max. 1 Feld/Haus, Vorfüllen hinter dem Ladebildschirm `fassadeVorfuellen`).
- **Slops sammeln:** SSOT replies/SLOP_SAMMELN_STUFEN_R1.md; Verteiler-Daten @1535d4cf (absurd, stufe 1–6, wanted, slop-sammeln.r1.json, Fenster je Stufe, min_ohne normie). Writer's-Room-Nachtrag b334 im Hub (Georg leitet weiter). Spawn (Flug), Almanach-Blatt (Kartenkante), MiB-Plakate (WS-Design) erst nach Testlauf 5.
- **Ladebildschirm (V-1501):** WSV = Art Direction; Recherche, ein Konzept, Storyboard, Timing 10–30 s, Animatic aus theater_kit_r1 (assets/private @793ac09e, 21 Teile), Fehlteil-Liste für EINEN Bildlauf Georgs; Bau erst nach Georgs Ja (Kartenkante). WSV: keine großen Downloads mehr (Vertov, Prelinger) bis Platte geklärt.
- **WS1:** Stand 6 @09ac1212, Stand 7 @767fe8a1 (Spielstand) auf site/stage, an WSA PR #49 gepostet (Smoke-Antworten fehlen für 1–7). Stand 8 = Eingänge Nahring @861ed630 + Tintenspur; start=wfc im Release. Letzte Nachrichten: N-169 / Q-081.
- **Heads:** assets/popups-ingest-r1 @0795305c, module/hud-clay-r1 @e7865b33 (lokal 9333eca9), design/aufprall-r3 @631c9554, assets/private @c760aaf9.
- **Platte:** 11 GB frei, Swap 4,8 GB (andere Apps); ≥ 9 GB halten.

## 0 · Stand 29.10. abends (Register bis V-1046) – zuerst lesen
- **Seit 31.10. (V-1059, V-1060):** Sechs Arbeiten parallel auf eigenen Branches (spike/viertel-r1, module/card-edge-r1, design/kartengebaeude-r1, cast/alle-figuren-r1, game/flight-mib-r1, WS1-Testlink N-004); WSB Rakete, dann K10, Badewanne/Cape; WS0 merged nach So 20 Uhr; Gap-Liste Perplexity `replies/PERPLEXITY_GAP_R1.md`.
- **Überholt durch V-1060:** Fokus bis So (V-1041): WS1-Integrationsblock hat Vorrang; keine neuen Nebenaufträge; Kleinkorrekturen genau eine Runde; Gate-Prüfer nach §1.4 (sonnet, eine Runde, nur Design/Specs/Architektur) – am 29.10. zu oft und zu breit eingesetzt.
- **Kanal WS1 (V-1024):** Branch `comms/ws0-ws1` im privaten Repo, Worktree `~/kfb-ws0/comms-wt`; nur auf Georgs Zuruf lesen, kein Polling. Stand: Q-001–Q-008 beantwortet bzw. zur Kenntnis, N-001–N-003 gesendet.
- **Stand 31.10. früh (Georg AFK):** Hub q323–q329 beantwortet (V-1089). Laufend: WS-Verteiler (Dichte, Mustergarten), WS-Himmel, WS-Weltwissen, Spiel-Sitzung (`game/ufo-licht-r1`, UFO-GLB, Icon), Kartenkante (Site-Bereitschaft), Figuren (OVERRIDE, Merge), Mess-Spike (Seite), WS1 (N-012, braucht Georgs „schau in den Kanal“). WSB wartet. Georg hat Kanal-Hinweis bekommen, ob erledigt unbekannt. Merge in `game/integration-r2` nur mit Georg (Rechteprüfung), Samstagabend. Nach Merge: Pop-up-Dioramen V-1085, federnde Props V-1086, Gilliam V-1087, Asset-Linie V-1088.
- **Spike R1 (V-1090):** Pixel sind die Grenze; beim Integrations-Abend zuerst Kantenglättung und dpr, dann H15-Upload. 5-Minuten-Nachmessung auf ruhigem Rechner steht aus (Befehle in docs/spike/SPIKE_VIERTEL_R1.md).
- **Merge-Liste Georgs Abend (je Branch, Merge nur mit Georg):** `game/ufo-licht-r1` @5da1b75c (UFO HD, Lichtkegel, Wanne, Flug-Rücken; UFO-Hänger-Reparatur läuft; Mund Hunky/Dory offen). `design/kartengebaeude-r1` @ae06a12 (Viertel als EIGENE Seite `#viertel=1`, `npm run build:viertel` rund 59 MB, nicht in offener Welt, muss in Site-Build oder Welt; HUD-Änderungen wirken ohne Schalter, Hauptspiel-Tests fehlen; review-Ordner nicht mitnehmen). `cast/alle-figuren-r1`, `module/card-edge-r1`, `world/verteiler-r1`, `world/himmel-r1` @c4e8994d (Hub q330; Kosten in Spielkamera mean/p95 evtl. schlechter, auf ruhigem Rechner prüfen; P1 WS0-Auslegung, Y2/Y3 offen), `game/weltwissen-r1` @871eba47 (Hub q331; world-save/2 an WS1 melden; Bewohner müssen mit wissen=r1 zusammen laufen; hud-3d rot auf Stamm; Antwort-Blasen-Flächen von WS1), WS1-Wasser. Beobachtung: FrizzleBob im Gegenlicht dunkel oliv prüfen. Georg entscheiden lassen: Viertel in offene Welt oder Site-Seite; Standard-Schalter; 5-Minuten-Nachmessung Spike wenn ruhig.
- WS1 (31.10.): N-012 fertig, Stamm @22d98ca, Urteil Hub q332; kfb-hydro.v1 lakeDepth/endFromTerrain an den Owner der Probe-Quelle geben; Fenstergrenzen in WS1 R2.
- Verteiler @73769a85 (Hub q333, leichte Steine drin, Pflichtliste über `scripts/ir2/pflicht.sh` grün, npc-suite offen; place=r2 erst Standard nach echter Fahrt mit HUD nach AA/dpr, V-1097; Größen aus kfb-place-field.r2.json nach kfb_place überführen; street-plan @99d21e57 erst nach Viertel-Entscheidung). Geste salute_a 1,7–2,4 s an Weltwissen nach Urteil q331.
- Kartenkante @6b311889 (Hub q334, ohne Schalter): vor Merge volle Testliste gegen Endstand, npc-suite und die fünf nicht wiederholten Tests.
- Site (V-1096): `site/readiness-r1` @dbc75c94 in die Merge-Liste; getrennte Dateien; `src/siteHash.js` auf Endlos-Welt mit HUD v6 und Standard-Schaltern; WSA-Paket neu schreiben (Ton, Proxy-Last, fremde Adressen, Branch, Größe); Messung nach Merge wiederholen.
- Figuren @53226ab8 (Hub q335 Lücken; Merge: Build mit `flight-wt/src/private`, weil `kfb-mvp/src/private` @da990fe Flug r1h und Rocket r1e fehlen; `pflicht.sh` bei niedriger Last, npc-suite gegen Endstand; closing-build tank prüfen).
- **Aktueller Plan (V-1083):** `replies/AFK_PLAN_R1.md`. Stopp für neue Aufträge bei 70 % Wochenbudget.
- **Keine Termine (Georg 31.10., V-1077):** Keine Sonntags-Grenze mehr. game/integration-r2 ist der Stamm, jede Sitzung bringt ihren Branch nach Georgs KEEP selbst hinein, hinter Schalter, mit fester Testliste. Ältere Zeilen mit „nach So“ in diesem Dokument gelten nicht mehr.
- **Regel (Georg 31.10.):** „Offen bei Georg“ gilt nur mit Hub-Frage. Grenze Blender und Spiel: V-1065. Weltwissen-Entwurf: V-1066, Hub q313.
- **WSB (Mac mini, „Blender-Jobs für KFB“, Adresse per ListAgents holen):** Rakete r1e, Cape R1, MiB V1 geliefert (assets/private, V-1062). Läuft (V-1064): Flug-Clips für Rig_Large, Badewanne R6; Auswahl aller Flug-Clips liegt bei WSB. K10 auf Ansage bei Kampf-Slice. Kein Stopp wegen „nach So“: Die Grenze gilt nur für den Merge in die Integration.
- **Spielrichtung (V-1049, 30.10.):** Karten und Weltwissen zuerst, Fluff Nebensache, Leben und Fluff getrennt. Intake der übrigen Bausteine aus PR 460 nach So.
- **Offen bei Georg:** HUD-Prototyp b271 (Claude Design, Paket design/claude-design-r3/hud_r1) zum Durchklicken.
- **Wartet auf Rückgabe:** WSA Prop-Pool R2 (b264), WSA audio Songs/ASMR (b266), WSA Cascade R5 Folgeauftrag (Pappwand-Zielsequenz, schreibt WS0 bei Bedarf).
- **Nach So, Reihenfolge:** Architektur-Seite + Mess-Spike Stadt/Gelände/Zerstörung/Fluff/Rauch (V-1042/V-1043) → Figuren freischalten + Lückenliste (V-1027) → HUD-Einbau nach KEEP → Reise-Zubehör/Rauch (V-1030, V-1033) → MiB-Mannequin, Waffen-VFX (V-1044).

## 1 · Ablauf für jedes Briefing und jede Antwort an eine Sitzung
0. **Jede Frage an Georg** aus einem Status, RETURN oder Briefing kommt sofort als Karte in den Hub (`decisions`). Ausnahme: Abnahmen mit Bildern auf der WS1-Abnahme-Seite präsentiert WS1 selbst in seiner Sitzung (Georg kann die Seite nicht aus dem Hub öffnen); WS0 trägt die Urteile aus dem WS1-Status ins Register ein.
1. **Bereich bestimmen:** HUD, Figuren, Licht, Welt, Fahren, Kampf, Audio oder Spiel (siehe `tools/brief_domains.json`).
2. **Erst lesen, dann schreiben:** die Specs des Bereichs aus `brief_domains.json` und den Ist-Stand (Status der Sitzung, Abnahme-Seite, letzter RETURN). Für „wie sieht es gerade aus“ gilt nur der laufende Build bzw. die Sitzung, die ihn hat, keine Referenzordner.
3. **Briefing als Datei** schreiben, dann `python3 tools/brief_gate.py <datei>` ausführen. Exit 2 bedeutet: korrigieren.
4. **Frischer Prüf-Agent** (Modell sonnet, eine Runde) mit `tools/BRIEF_GATE_PROMPT.md` und dem Paket aus `GATE/`, nur für Briefings, die Design, Specs oder Architektur betreffen. Kurze Antworten und Bestätigungen laufen nur durch den mechanischen Schritt 3. WS0 setzt die Befunde um, eine zweite Runde nur bei strukturellem BLOCK.
5. **Erst danach** folgen Register (d() + WHY + CHANGELOG, `build_decisions.py` rc=0), Sync und Hub.

## 2 · Wo die Wahrheit liegt
| Was | Ort |
|---|---|
| Entscheidungen | `build_decisions.py` → `decisions.json`, `DECISIONS.md`, `CHANGELOG.md`; GitHub-Register-Branch über `sync_github.sh` |
| 3D-Kanon | `CANON_3D/CANON_3D_R1.md` |
| Licht | `replies/LIGHT_MODEL_R2.md`, Modul kfb-stage-light |
| HUD | `replies/HUD_R4_DESIGN/BRIEF_CLAUDE_DESIGN_HUD_R4.md` (Plan), `HUD_LAYOUT_R3.md`, `HUD_UX_STATES_R1.md`; Georg arbeitet das Design extern neu aus |
| Figuren | `CHARACTERS_R1/` (Register, 133 Figuren, `GAPS.md`); Figurenkarten kfb.figure/1; E2-Referenz `replies/E2_REFERENCE/` |
| Audio | `replies/CHATTERBOX_SPEC_R2.md`, `SONG_SPEC_R3.md`, Suno: `replies/SUNO_SSOT_R1.md`; Sets unter `40_AUDIO/elevenlabs_r1/<set>_lufs` |
| Abnahmen | Bilder über die Abnahme-Seite „KFB Abnahme“ (WS1) bzw. die Proof-Stage (WSB); Fragen im Hub (`decisions`) |
| Private Assets | Repo KFB-Stunt-Car-Race, Branch assets/private; `tools/push_private_assets.sh` + `private_assets_list.txt` |
| Hub | https://claude.ai/artifact/WxG16gvt7LNrBXxYkAhr9d (Stand, Fragen, Briefings, Plan); lokale Kopie im Scratchpad, sonst vor dem Publish neu lesen |

## 3 · Sitzungen und Kanäle
| Sitzung | Status lesen | An sie schreiben |
|---|---|---|
| WS1 (Lead + b–e) | `tools/status_latest.sh` (sucht alle Branches) | oben in `replies/WS0_TO_WS1.md` |
| WS-NPC, WS-Audio | dito | dito |
| WSB (Blender, Mac mini) | Cross-Session-Nachrichten, `50_BLENDER/<job>/RETURN.md` | SendMessage; sonst `50_BLENDER/ANTWORT_WS0_2026-10-21_FLUFFER.md` |
| WSA (ToolBox, Arena) | `replies/WSA_TO_WS0_*.md`, PRs KFB-Combat-Arena | unten in `replies/WS0_TO_WSA_COMBAT_ARENA_R2.md`; Georg reicht weiter |

## 4 · Offen (Stand 24.10.)
- Übergabe-Tag ist heute (Georg zurück): WS1-Unterlagen auf ws1/status (UEBERGABE_MVP_R1.md, sessions/*.md), empfohlener Site-Stand game/mvp-r1 @188e4f7 (76 PASS). Site KFB · WS1 Staging steht hinter ChatGPT-Login; ob WSA den Stand veröffentlicht hat, ist unbestätigt (kein WSA-Return seit b203). Danach führt WS0 die Stränge zusammen.
- HeyGen: Georg produziert drei POCs von Hand (Hub b204–b206, Skripte replies/HEYGEN_POC_SKRIPTE_R1.md). Freier API-Test erst, wenn der Schlüssel im Anmelde-Schlüsselbund liegt. Offen q180 (Fantasiesprache, Ausnahme zu V-492).
- WSB: N38 Landung fertig (V-729), N36 ruht bis zum WS1-Terrain-Export, MiB-Turm (V-530) als Vorschlag ohne Bau. Konzeptblatt schreibt WS0 vor jedem Szenen-Bau.
- Figuren-Register, nächste Erzeugung: kind locus bzw. vehicle (V-714), Signatur-Deck und Tratsch-Typ (V-698), Weltwissen und Haltung (V-702), chatter.motif und chatter.grains (V-688).
- Audio: SUNO_SSOT §8 (ElevenLabs-Weg). Mindspace-Schichten liegen bereit, Mischung bei WS-Audio. S2b-Fundament nur mit Georgs Suno-Go.
- Wiedervorlage Georg: Skill kfb-deep-research installieren (Hub b211, Datei KFB_HUB/80_SKILLS/kfb-deep-research.skill). Hub q185 Splats offen (nach MVP messen?). HeyGen b204–b210 bei Georg.
- Für die Übergabe 25.10. (Georg-Backlog 24.10., zur Diskussion): Boids für HyperNorm und Mindspaces (Text aus Schwärmen, Knetkugel-Boids, Basis three.js GPGPU-Birds); Claybound-Lücken-Liste (Recherche liegt, kaum umgesetzt); prozedurale Landschaft (Erosion, Straßen mit Steigungskosten, SDF-Kreuzungen als Knet-Bänder, Voronoi-Felder, Hecken, L-System-Wälder) als Vorlage für WS1b.
- WSV: Test mit 69 BNWN-Clips, wenn Georg startet (V-723).
- Karten-JSON für den Druck: ws1/karten-druck erst nach Anpassung aller Decks durch WS1 und Georgs Ja.
- FrizzleBob: weiter gesperrt (FB_CANON), erst mit Referenzbild aus der ToolBox.
- WSA: Inventur des Arbeitsordners; Löschen nur nach Georgs Ja.

## 5 · Feste Grenzen
Keine Löschungen ohne Georgs Ja. Keine Merges. Keine Credits ohne Georgs Go im Chat. Private Assets nie öffentlich. Keine Freigaben an andere Sitzungen weiterreichen. Agenten laden nichts per git fetch in `~/KFB_GitHub_sync`. Cowork-Sitzungen werden nie gelöscht.

**Übernahmekarten (V-713):** je laufender Sitzung `sessions/<kürzel>.md` auf `ws1/status`, dazu `sessions/site.md`. WSB: `50_BLENDER/STATUS.md` + RETURN. Bei Übernahme einer Sitzung zuerst diese Karte lesen.

## Stand 25.10. abends (nach V-756)
- **WS0 baut die prozedurale MVP-Welt selbst** (V-746, V-756): Zweig `game/proc-world-ws0` im privaten Repo KFB-Stunt-Car-Race, lokal `~/kfb-ws0/kfb-mvp` (src/private und node_modules liegen dort, Platte 98 % voll). Push mit Deploy-Key `kfb_private_assets_deploy`. Site-Pakete als `site/mvp-rN-dist` für WSA (b214, R2 @e76c26a). Lokaler Test: Startkonfiguration `kfb-mvp-local` (Port 5250, /raw-Proxy).
- **kfb-place** (V-748–V-755): Regeldatei `CANON_3D/lib/kfb_place.r1.json`, Löser `CANON_3D/lib/kfb-place-core.v1.mjs` + CLI `kfb-place.mjs` (Golden-Test), Konzeptblatt `replies/KONZEPTBLATT_KFB_PLACE_R1.md`. WSB Nachtrag 36 (N39) nach N35 D. P0-Frames bei Claude Design (b224).
- **Claude-Design-Material immer über GitHub** `design/claude-design-r3/<ordner>` (hypernorm_r3, mib_turm_r1, kfb_place_p0), nie ZIPs.
- Offen bei Georg zum Rausgeben: b214 (WSA), b222 + b224 (Claude Design), b223 (WS1 nur Schritt 0).

## Stand 25.10. spät (V-797 … V-803)
- **Welt-Farben:** V-800 Biom-Paletten aus dem Generator; V-801 J17-Bänder (Boden + Erde 1 + Sand) und zweifarbige Props; V-802 Biom-Übergang Band für Band, Sprenkel nur noch mit `biot=speckle`. Spiel @3512531, Standard `veg=cartoon`.
- **V-803 Ausrollen:** Rollentabelle in `replies/COLOR_CONCEPT_R1.md` → „Nachtrag 25.10. · Ausroll-Rollen“; Brief `replies/BRIEF_FARBROLLEN_AUSROLL_R1.md` an WS1, WSA, WSB.
- **FrizzleBob:** R7 abgelehnt (q221: zwei Bisse, Ohren klobiger als v5). WSB baut R8 mit Probe A (v5-Ohren + Biss links) und Probe B (Meshy unangebissen gespiegelt + Biss links), Brief `replies/BRIEF_WSB_FB_R8_OHREN_R1.md`. Vor dem Weitergeben: Biss je Ansicht zählen. FB-Lock bleibt.
- **Offen im Stilbild:** Wiese zu gleichmäßig gefüllt (Modell R3: Ebenen und Kanten, wenig und groß); Asset-Register aller Nature-Kits für WFC.

## Fahrplan (V-805, verbindlich, Stand 25.10. spät)
| # | Stufe | Inhalt | Abschluss |
|---|---|---|---|
| 1 | Fahrphysik S1 (V-783) | Messfahrt: Landestoß, Festfahren, Kippen, Drehrate, Sprungbogen, Stand am Hang (Parkbremse). Fixes hinter Schalter in `src/m2/k2t.js`. Danach Kamera (Georg 25.10.): Folgekamera bei Drift, harten Kurven und Fassrollen träger nachziehen, sodass man den Wagen auch von der Seite sieht; zweite Spielkamera von weiter oben als Umschalter für Fahren, Flug und Gehen (Vorbild Dust-Racer-Demo, Reddit). Dann Fahrzeug-Tricks (Georg 25.10.): Fassrolle länger und mit größerem Drehradius, passende SFX; Tricks zusätzlich als Aktions-Knöpfe bzw. 3D-Icons im HUD (Interaktions-Platz V-674); Speedlines beim Fahren: gebaut, aber geparkt (Georg 25.10.: überlagern Frontansichten, sitzen nicht cartoonig hinten; nur speedlines=1). Dann Dieselpunk-Flug, Combat-Mech als Jetpack-Dummy, Drehung beim Gehen. Stand 25.10.: Fahrphysik-Fixes @baf786f, Messung alt gegen neu siehe Hub. | Vorher-nachher-Video + Messtabelle im Hub |
| 1b | Hero-Run-Teaser (Georg 25.10.) | Shot-Liste `replies/HERO_RUN_SHOTLIST_R1.md`, Skript `scripts/m2/hero-run.js` (Mitschnitt aus dem Canvas → `60_VIDEO/hero_run_r1/raw/`), Aufnahme nach Fassrolle, Speedlines, Motor-Audio; Schnitt in Video-Sitzung (Remotion), Track aus dem Pool (Vorschlag Surf & Rockabilly 150 BPM), Abspann Logo + Credits (Meshy-Urheber folgt) | Clip im Hub |
| 2 | Gameplay-Critic (R1 25.10.: 4/10, V-825) | blinder externer Prüf-Agent auf dem Stand nach Stufe 1 (Fahren, Gehen, Flug, Welt) | Bericht + Fix-Liste im Hub |
| 2b | Audio (Georg 25.10.) | Musik: Mindscape-Stems (S2, S3, S8, S13, S14, S15 in `KFB MusicalChatterbox/`) als ruhige Soundbeds statt der Radio-Tracks aus R3; Fahr-/Flug-Sound visceraler (Motor nach Drehzahl/Last, Schalten, V8-Blubbern, Boost, Wind) nach Recherche `replies/RESEARCH_VEHICLE_AUDIO_R1.md`; dazu (Georg 25.10.) ElevenLabs-SFX-Satz nach Ereignis-Audit (jedes Spiel-Ereignis: hat Ton? passt Timing?) für Motor-Ohne-Last, Turbo, Flug, Fassrolle, Bremsen, Drift, Banking, Kollision, Bumps, Abheben/Landen, Rauch, Fahrtwind, Racer-/Flug-/Destruction-Layer und Soundscape; Recherche + Kritiker vor der Generierung | Hörprobe im Hub |
| 2c | Fahrzeug-Seele (Georg 25.10., V-810) | KnuckleBob als Seele aller beseelten Fahrzeuge: HeyGen-Clips (Englisch, sarkastisch, Kayfabe) in einer abschaltbaren Vignette, Rahmen in der Fahrzeug-Grundfarbe; Pilot 6 Anlässe × 8 Sprüche `replies/VEHICLE_SOUL_PILOT_R1.md`; Bildpaket Vignette vor dem Bau | Hub-Karte Sprüche → Georg produziert in HeyGen → Einbau |
| 3 | Wasser | Seen und Ufer (kfbWater), Flüsse (kfb-hydro) in der endlosen Welt, Fluid-Farben aus dem Biom-Schema (V-750) | Bilder im Hub |
| 4 | Amphitheater | einpassen und farblich ins Biom integrieren (q225) | Bilder im Hub |
| 5 | Karten-Gelände | Verteilung nach Modell R3 (eine je Zone, Ortsbezug), Auto stößt Kugeln (q226) | Bilder im Hub |
| 5b | Endlos-Welt komplett (Georg 25.10., V-815) | world=endless und veg=cartoon als Standard (heute nur per Adresse aktiv; ohne Hash laufen Insel-Probe und alter endlessVeg); Bewuchs je Biom (placeVeg schickt dem Worker bisher fest biome 'moos', Befund Prüfpaket R2); Bühnen und Dioramen mit Terrain-Einbettung, Übergängen aus Steinen/Fragmenten und Dünen-Logik prozedural integriert (Georg, V-817); später Unity-Inseln als Baustein eingebettet, schwebend oder schwimmend (V-819); Wasser im Endlos-Gelände (aus 3); Orte, Bühnen, Dioramen und Karten je Zone prozedural und reproduzierbar verteilt (aus 5, auf alle Baukästen); Bewohner, Fluffer, Obstgärten, Fluff je Zelle mit festem Seed; Gedächtnis je Zelle (eingesammelt, gesprengt, erledigt); mitwandernder Weltursprung für große Entfernungen; Orientierung (Kompass/Minikarte, POI-Hinweise, später Fahrzeug-Seele) | Video einer langen Fahrt ohne Rand, mit Orten und Bewohnern, im Hub |
| 6 | Splat-Probe | kleinster Test nach SPLAT_EXAMPLES_R2 (V-733) | Bilder im Hub |
| danach | Combat, Destruction | V-782, V-767 | |

- 25.10. spät nachts: V-830 externe Prüfung R2 umgesetzt (V-831 Zellgrenzen q240), V-832 Rollentabellen (WSB Schritt 2 läuft), V-833 Zoom Ich-Sicht↔Drohne, V-834 Karten über die Welt (q241: welche Karten?), V-835 Mindscape-Sphäre in der Welt (q242). Als Nächstes: Café; offen KB-Clip „Nope…“, Schwimm-Clips, Claude-Design-Feinschliff Sphäre.
- 25.10. nachts: Critic-Fixes V-826 Bänder gröber, V-827 Durchblick-Portal, V-828 Geländeschatten kräftiger (q238). V-829 Bühnenfarben: 7/21 fertig (q239), WSB Runde 2 r829 als letzte Farbrunde für 12, Grüne Ruinen wie geliefert. Offen: Café ins Spiel, Critic R2, Trick-Knöpfe (b240), Café-Zeile ankunft 4 „mon ami“.
- 25.10. spät abends: V-818 Fahrzeug-Seele im Spiel (q234 A Plakette unten rechts, KB-Knopf); V-817 Georg Utopia r814 PASS → Ausrollen bei WSB; V-815 Fahrplan 5b; Prüfpaket R2 (b234).
- 25.10. abends: V-807 Fahrgefühl-SFX eingebaut (q228 PASS); Teaser v1 passt, Tuning vor dem Posten (q229); V-809 Meshy-Bühnen voll (q230); V-810 Fahrzeug-Seele Pilot freigegeben, Sprüche PASS (q231), HeyGen-Skript b238 bei Georg; V-811 Mindscape-Betten für Fahrt/Flug im Spiel.
- 25.10. spät: Stufe 1 Fahren erledigt (V-783 Fixes, Kameras, Fassrolle länger/höher, Motor-Audio ±28 %/Last/Live-Auto/langer 5. Gang). Hero-Run: 22 Clips in 60_VIDEO/hero_run_r1/raw (Flammen-Dragster, Parade 14 Racer, Bullet-Time S05, Spiel-Ton), Schnitt läuft in WSV-Agent nach BRIEF_WSV_HERO_RUN_CUT_R1. Offen in Stufe 1: Tricks als HUD-Knöpfe, Dieselpunk-Flug, Mech, Drehung beim Gehen; dann Gameplay-Critic.

## Stand 27.10. (nach V-872, Konsolidierung)
- **Spiel:** `game/proc-world-ws0` @51c9cbe = gemeinsamer Stand WS0 + WS1 (`game/mvp-r1` @9a95ea9). S1 hat zwei Wege: `mount=live`/`CAR_LIVE` (Basis) und `travel=1` (WS1, hinter Schalter); summon/dismount setzen `TRAVEL.car`, damit `carLive()` überall stimmt.
- **Tests:** `bash test/npc-suite.sh` nach `npx vite build` (75/80; c2/c3g Altfehler, stage/cast/drift brauchen ~/kfb-ws1). Stumme WS0-Prüfung: `node scripts/ws0/feature-check.mjs` gegen Site-Build (`node scripts/site/build-site.mjs`, Server kfb-mvp-local 5250).
- **Site:** Paket R4 `site/mvp-r3-dist` @ec7b057, Übergabe WSA Hub b244.
- **Sync:** nur `zsh sync_github.sh` im Vordergrund aus `30_DECISIONS` (V-871).
- **Offen:** eyeoval-Vereinheitlichung mit Sichtprüfung (V-870); q249/q253/q254 im Hub; Krater geparkt (V-863); Einbettung (V-864) geparkt.

## Stand 27.10. abends (nach V-876)
- V-873 Deck-Analyzer übernommen; V-875 Bewertung Mission Control + Ego Mania eingetragen (kayfabizarro data/kfb-deck-analyzer-r1 @6773f20). q256 Bildvergleich Uruk/Anti-Rules offen bei Georg.
- V-874 P3 Höhenmuster: Brief an WS1 (Gate PASS), b245 wartet auf Weitergabe.
- V-876 im Arbeitsbaum ~/kfb-ws0/kfb-mvp (noch nicht committet): Schatten und Bänder Standard wie vorher, Portal queres Oval mit organischem Rand; Prüfbild mit scripts/look/portal-shot.mjs ausstehend.
- Übersetzung restlicher Spieltexte (Dialog, hudL3, Hud, HudClay, M1World-Ziele …) im Arbeitsbaum, noch nicht gebaut/getestet. Danach: vite build, npm test, feature-check, Portal-Bild, Commit + Push game/proc-world-ws0.

## Stand 27.10. spät
- Erledigt: V-884 Portal waberend + Dach-Fahrer Lenkrad/Ohren (q260 PASS), V-885 Props 30° gekippt (Icons R2 + schwebende Fundsachen), V-886 WSB-Auftrag Käfer-Dach (b247, Gate PASS), V-887 Blasen nie über Köpfen + Pfeil zur Kopfmitte (global). Spiel game/proc-world-ws0 @31c8ea8.
- Offen bei Georg: q261 Portal, q262 Icons R2, q263 Blasen; Briefings b244–b247.
- HUD-Design läuft in einer anderen Sitzung weiter (design/hud-icons-r1: Gemini-Vorlagen R3, R4-Entscheidungen). WS0 liefert nur Objekt-Renders (renders_r2).
- Nächster WS0-Schritt: Cartoon-Locomotion V-880, Gate SOURCE_ISOLATION_01; danach Dach-Anker für die übrigen Racer.
- 27.10. nachts: WSB arbeitet V-886 → V-891 → V-890 (Quellen/Konzeptblätter in 50_BLENDER/V886_KAEFER, CARTOON_LOCO, J7; WSB pusht nicht, WS0 bringt Stände auf Branches, Abnahme-Blätter aus <Job>/out/abnahme/ in Hub). Cartoon-Loco Gate 01 erledigt (V-889). Offen bei Georg: q264 Portal-Rasterpunkte; WS1-Paket „Bewuchs je Biom“ wartet auf Georgs Ja; b245 wartet auf Weitergabe. Bei J-7 R2: roofDriver.js auf Vertrag r2 + Clip-Datei r2 erweitern.

## Stand 28.10. spät (nach V-980) · Sparmodus bis So 22 Uhr
- **Budget:** WS0 hat gut 40 % des Wochenvolumens verbraucht, Reset So 22 Uhr. WS0 schreibt bis So keinen Spielcode, steuert nur (Hub, Register, Merges). Reserve Sa/So tagsüber für Merge-Hilfe.
- **Spiel:** `game/proc-world-ws0` @9fc8d09 (privates Repo). Pflicht-Tests: host, j7-roof (13 + Wechsel), closing-build, fb-shoulder-shadow, `node test/fb-canon.mjs`, dazu feature-check gegen Site-Build (lokal mit /raw-Proxy, Skript im Scratchpad rawproxy.py-Muster).
- **Site:** Paket R5 `site/mvp-r5-dist` @891a81a, Hub b257 an WSA. R6 nach WS1-Übergabe So.
- **WS1:** Integrations-Block V-963 (b256, Brief `replies/BRIEF_WS1_INTEGRATION_SLICES_R2.md`), Zweig `game/integration-r2`, Übergabe So 20 Uhr auf ws1/status (UEBERGABE_INTEGRATION_R2.md, ein Commit).
- **WSA:** Cascade Sphere (b248; Brief `replies/WS0_AN_WSA_V962_CASCADE_SPHERE_POC_R2.md`, Konzept `replies/KONZEPT_CASCADE_SPHERE_GAME_IN_GAME_R1.md`), zuerst Quellen-Gate + Designpaket an WS0. Danach P2: b254 Prop-Pool, b255 Resident Atlas.
- **WSB:** ruht. Werkzeuge camLock, lieferung.py, groessen.py (WSB_TOOLS). Offener Wunsch: A11 sauber als Template exportieren, dann ganzer FB-Tausch statt Ohr-Graft.
- **Offen bei Georg:** q312 ASMR (übernommen), VFX-01-Auswahl (Review Bank), itch.io-Explosions-Flipbooks nur nach Ja, Push-Schlüssel für WSB (Vorschlag 5).
- **Regel neu:** Abnahme-Clips immer im Spiel-Look (`look=terrain3`), nie in der Testwelt (grüner Boden, orange Kuppel).
- **Nach dem Reset (So):** erster WS0-Slice KFB Random Maze (V-984), Design zuerst; Quellen in `replies/GIZMO_MAZE_RECOVERY_R1.md`.
- **Danach (V-985):** Tunnel (4 Skins aus Joyride/Orgel-Attraktionen), Berge/Schluchten (mit WS1 b245), Mine und Untergrund-Ebenen bzw. Rabbit Holes unter Karten-Geländen.
- **Site:** R5.1 `site/mvp-r51-dist` @b3b8ae8 (b258). Cascade Sphere: Quellen-Gate HOLD bei WSA (V-986).
- **Leitidee nach dem Golden (V-1002):** Kartenviertel als Hauptachse der Karten-Platzierung, `replies/KONZEPT_KARTENVIERTEL_R1.md`; zuerst Module aus der Cascade Sphere ins Hauptspiel übernehmen.
- **Verteiler (V-1007):** `replies/KONZEPT_KFB_VERTEILER_R1.md` – nach dem Reset Himmel und Planeten (N Körper, verteilt) als WS0-Slice.
- **29.10. nachts:** WS1-Start Fr 30.10. früh ab @72fbb25 (b256 aktualisiert). Site R5.2 bei WSA (b260). WSA-Golden R4 läuft; Gesamtupdate Gutter-Spec + Treffer-Löcher (V-1000/V-1001) noch nicht an WSA, wird nachgebrieft. Offene Kleinigkeiten: inneres Portal Mindscape, steile Kamera vor der Kuppel, „CM“-Icon, fb-shoulder-shadow endless_gold_hals.

## 29.10. vormittags
- V-1009: WSA-Golden R4 mit Bürgersteig + Treffer-Löchern zurück, Mechanik PASS, Kritik REWORK 7,1; Golden-Entscheidung bei Georg. b248 done.
- V-1010: Web-Chat-Gewichte R1 (PR 459) als optionale I2-Startwerte in WS0_TO_WS1 + b256.
- V-1011: Golden-Feedback Georg (Loch≠Treffer, Bänder grau) → Ausbau-Vorschlag Treffer-Grammatik R17, Bänder farbig, Heilstrahl=Bau/Heil-Werkzeug. WS1 gestartet (b256 done).
- V-1014 Gatling-Seitenhaltung nachgetragen; WSA-Brief R5 (V-1011) Gate PASS nach 5 Runden, Konzeptblatt KONZEPTBLATT_CASCADE_R5_TREFFER_R1; WSB K10 R2 in Prüfung.
- WSB K10 R2 Schusswaffen Gate PASS (8 Runden), Hub b262. Schilde (Survivalist, Monstrosity u. a.) als Ergänzung vorgeschlagen, wartet auf Georg.
- V-1018 Paket-Check; MiB-Turm-Paket R2 (design/claude-design-r3) Gate PASS, Hub b222 v5. V-1019/1020 Energieschild-Tune + MiB-Sphäre. Offen: Georg zu 3D-Werkbank Energieschild und UFO-Lab-Bausteinen.
- V-1022 FAIL MiB-Paket bei Claude Design (keine Bildgenerierung); RECEIVER_CAPABILITIES_R1 + Guard im brief_gate; b222 done(FAIL). Memory kfb-claude-design-capabilities.

## Stand 31.10. nachmittags (V-1099, V-1100)
Georg: q330 TUNE, q331 TUNE, q332 TUNE (direkt an WS1), q333 KEEP als Richtung, q334 KEEP plus dünnere Tusche, q335 Einzelfehler. Kein Sammelblatt mehr im Hub. Laufend: Weltwissen R2 (Blasen nach SPRECHBLASEN_SSOT_R2), Verteiler Einzelbilder, Kartenkante Tusche, WSB vier Figuren. WS-Himmel wartet auf Hub q336 (Planet-Vorlage); danach Bild an WS-Himmel. Rückgaben sehe ich selbst an, dann Hub.

## Stand 31.10. spätnachmittags (V-1101 bis V-1109)
Hub offen: q339 Verteilung, q340 Gespräch, q341 drei Figuren; b274 Pop-up-Pilot bei Georg. Laufend: WS-Himmel R2, WS-Design Sky-Card, Spiel-Sitzung Audio, WSB Brick-Fish, Joyride-Analyse. WS1 hat N-015 bis N-017 im Kanal. Merge-Liste neu: card-edge @a8554963, weltwissen @57bea6af, verteiler @e12e21c1, cast @3077e33c (private Körper in assets/private @023b70c9). V-1104 Augen-Vorberechnung bei WS1, GLB-Pilot nach dem Merge. Testregel V-1107.

## Stand 31.10. Abend (V-1115)
Budget 70 %: keine neuen Aufträge. FRAKTAL_R1 fertig, Freigabe Hub q351; danach WS1 Kanal mit TIER0, brief_domains und Kanon umstellen. Laufend: Spiel-Sitzung (Blaster, Hüpfen, Fluff-Klang), WS-Design Sky-Card TUNE, Figuren (Fisch, Lider, NPC-Lider). Hub-Speicher frei gemacht, weitere alte Videos bei Bedarf.

## Stand 31.10. spätabends (V-1118 bis V-1120)
Hub offen: Verteilungs-Muster (q353), Brick-Fish (q354). Sky-Card TUNE bei WS-Design (Umriss des Viertels). Audio: Georg-Notiz, Prüfung erst nach Merge. WS1 hat N-025 (Figuren-Branch). Bei Ja zu q353: TIER0 und brief_domains umstellen, N-024 aufheben, WS1 Einbau unter 4 m samt Einzelbildern, WSA Folgetext. Danach Wurf-Weg Brick-Fish; WSB: Lorekeeper-Brille, demon_lord, Timelines.

## Stand 31.10. Nacht (V-1121, V-1122)
Hub offen: Karten-Schwelle (q355). Reparaturrunden laufen: WS-Verteiler (Muster mit Bezug zu Objekten und Gelände), WSB (Fisch r4), Figuren (Augen-Verankerung global), WS-Design (Sky-Card-Umriss). WS1 nach Q-030: ufo-licht, himmel plus Planeten, cast, Stufe C; N-026 gesendet. Georgs Screenshot zu den Lidern fehlt.

## Stand 31.10. Nacht, Reihenfolge (V-1126, V-1127)
WS1 nach Merge-Runde: Kartenzonen (N-028), dann Joyride, Site (V-1123). WSA work: Waffen-Effekte, Brief im Hub, Georg gibt ihn weiter. Rückgaben offen: WS-Verteiler, Figuren (Augen, Fisch r4), WS-Design (Sky-Card-Umriss).

## Stand 31.10. abends (V-1132 bis V-1138)
Reparaturrunden laufen: WS-Verteiler (Fels-Fuß, Ansammlungen mit Grund, Blumen; N-024 gilt weiter), WS-Design (Sky-Card als Kuppel und Kraftfeld, Stadtplan danach). WS1: Stufe C ohne Termin und ohne Render-Pause (N-033), danach elf neue Planeten (N-031), dann Kartenzonen; Bilder zu den Himmel-Fragen kommen über den Kanal, WS0 macht die Hub-Karte; roter Himmelsanteil-Test nach Stufe C an WS-Himmel. WSA: Waffen plus Nachtrag bei der Combat-Slice-Ebene, Planeten-Katalog als Hinweis. Hub-Archiv: KFB_HUB_ARCHIV/hub_karten, Karten mit Antwort bleiben im Hub.

Nachtrag 31.10.: Sky-Card nach V-1142, V-1143 bei WS-Design (Modell-Seite, Strich-Modul, Formvergleich, dann Stopp und Hub-Frage zur Form). WSA Combat: Schritt 1 angenommen (V-1140), Antwort und Linien-Zusatz liegen im Hub zum Weitergeben. Hub-Archiv: 271 Dateien warten auf Georgs Knopf unter Fragen; Knopf konnte WS0 nicht selbst sehen, Hub-Stand nach dem Klick in archiv/rest prüfen. WS0 löscht nichts mehr selbst.

## Stand 01.11. bis V-1196
Hub offen: Steinchen hell oder voll, Verteilung dicht genug. Kartenbilder Ja (Kartenkante baut Sperr-Regel, Uebergabe folgt). Waffen-Ton PASS und uebergeben (N-048), Bild: Schichtlogik V-1194, WSB rendert auf dem Mini, Flug-Sitzung wartet. Mini-Messung Verteiler nach WFC_BEWEIS_R7/MINI. Kartenzonen zones=1 Standard in naechster Runde. Warten auf: WS-Himmel, Mini, Kartenkante, WS1 Testfahrt.

## Stand 01.11. bis V-1204
Plan replies/MVP_PLAN_R2.md. N-051 an WS1: Teil 1 schliessen, Merge-Runde 3, Spielchronik. Hub offen: Explosion in Schichten. Blaetter nach assets/private pushen. Papierkorb-Gang: WOLKEN_R1, WFC_BEWEIS R2 bis R6 verschoben, Georg leert. Worktrees stale: spike, nature, cd-r3, streetplan, wissen, alles gepusht. Ueberholt: wsa/combat-vfx-r2-*, PR 48 mit Merge von waffen-fx schliessen.

## Wiedereinstieg 22 Uhr 01.11. (bis V-1241)
Plan replies/MVP_PLAN_R2.md. Stamm @d6df214 mit Runde 3, Stufe C lief zuletzt. Hub frei. Beim Start zuerst WS1-Kanal lesen, wenn Georg ruft.
Zuerst: WS1 meldet Stand und Testfahrt-Adresse (Q-049, mit place=r3, hero=1, cardart=pack, N-071) an Georg geben. Dann in Reihenfolge: Hero-Shot-Merge, Planeten nachladen, Chronik mit LEAN_MEMORY_R1, sammel=1 mit Seiten (V-1231, V-1237), Hartgummi (V-1229) mit WS-Verteiler, deckGround-Go an WS-Design samt Planeten-Collage (V-1240), Deck-Moment, Befreiung, MiB-Druck, Ladezeit, Site-Paket durch WSA.
Waffen, Sterne R2, Hero-Shot: PASS, Feinschliff spaeter (Mario-Funken, Explosions-Farben und Groessen). Offen klein: 26 alte PRs zuklappen (Formular-Thema V-1207), Winkel az120/240 nach MVP, Sporen nach MVP.

## Stand 30.11.2026 früh (vor Georgs Neustart)
- Stamm `game/integration-r2` @56b9ae91 (Starthub im Slice, ohne Himmelsaugen; Kontaktschatten q659-Werte + Zeichenreihenfolge; Tür-Leuchten R3 an). Worktree `~/kfb-ws0/mergecheck-wt` detached auf dem Stamm. Zweig `ws0/boxen-r1` @17414670 (Boxen auf Stamm, nicht gemergt).
- Offen bei WS0:
  1. **Kickoff-Vision** (Register V-2432/V-2433): Plan steht (replies/KICKOFF_KERN_R1), Hub q961 offen; nach PASS Brief an WSA Kickoff – gemeinsamer Fahrzeug-Kern aus Kickoff (Physik, Kollision, Hartgummi, VFX/SFX, Steuerung, HUD) für Racer und Welt; Cockpit-Kamera nach patch.gg/patch/car; Bot-TV/Bildschirmschoner; neue Wagen (Crimson Skyrunner zuerst, Meshy privat); AD-Lauf mit Kickoff-Fokus.
  2. **Garage R3** (q960): Boxengasse am Hub vor einer Ausfahrt, Gelände eben, nahtlos an Kreisverkehr; dann Monitor-Broschüre, Golden Rise, Hologramm (Konzept replies/GARAGE_R3).
  3. **Racer q958**: Brief „beide Fahrbahnen wählbar je Strecke“ an WSA Racer.
  4. **Boxen q953**: Kopf, Deckung, Füße ohne neue Clips; Georg lädt Mixamo-Clips (b620).
  5. **AD-Lauf**: Kameras auf Plan-Set (Startzone-Totale jetzt mit Starthub, Fahrkamera, Kicker, MiB-Platz), Paket + Work-Startbrief (q954 Bedingungen, q952 Umfang).
  6. **Fähigkeiten für drei Figuren** (q950): Vorschlag aus Figurenkarten.
  7. **Fluff-Obst R3**: kleiner, Knete statt Plastik, Cartoon-Apfelbäume/Etherington.
  8. **Farbbänder als Abstufungen** einer/zweier Grundfarben (Probe mit Schalter).
- Warten auf: WSB R1d (Köpfe + Krone), dann Voxel-Stadt R1b; WSA Stage b621 (Deploy @56b9ae91); WSA World b596; Rooms b597/b625; Regeln b624.
- HUD: Arbeitsdatei `KFB Claymation Reference/KFB Clean HUD v2/KFB_HUD_R7_SESSION_2026-11-29/design/KFB HUD R8 WS0.dc.html` (R8d Zwischenstand, nach WSB r1d auf neue Köpfe umstellen).
- Scratchpad wird beim Neustart geleert; alles Wichtige liegt unter replies/ bzw. im Register.

## Nachtrag 30.11. ~01:00 (vor Georgs Neustart)
- Erledigt seit dem letzten Stand: q961 PASS; AD-Briefing Work Phase 0 im Hub (b626, nach b627 einfügen), Kickoff-Ausgangsbilder-Auftrag (b627); Bilder privat `ad/work-r0`; WSB R1d Köpfe → HUD R8e (q962 offen); WSB Voxel-Stadt R1b gesichert (`assets/wsb-voxel-stadt-r1b` @6c5b456d).
- Als Nächstes WS0:
  1. **Voxel-Stadt R1b an den Kicker** (q959): Zweig `ws0/kickerstadt-r0` liegt auf GitHub (lokal nicht vorhanden → `git fetch origin ws0/kickerstadt-r0`); Module aus `refs/wsb/voxel-stadt-r1b` (`50_BLENDER/WSB_VOXEL_STADT_R1/r1b/module/voxel_block_<a–d>`), Blöcke a 260×169, b 200×186, c 283×300, d 81×296 m um den Kicker (Plateau r 145 + 45); danach assets/private mergen.
  2. **King-Krone r1d**: erledigt (Stamm @a560fff4, assets/private @de0cd225).
  3. Garage R3 am Hub (q960), Racer-Brief q958, Boxen-Fixes q953, AD-Kameras, Fähigkeiten-Vorschlag, Fluff-Obst R3, Farbband-Probe (Liste oben).
