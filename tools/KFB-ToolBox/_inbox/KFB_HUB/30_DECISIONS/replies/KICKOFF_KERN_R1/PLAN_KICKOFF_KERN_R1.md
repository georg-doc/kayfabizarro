# Kickoff als Leitspiel · Plan R1 (WS0, 30.11.2026, Georg)

Georg 29./30.11.: Kickoff ist das reifste KFB-Spiel. Fahrphysik, Kollision, Cartoon-Deformer, VFX und SFX sollen in Kickoff, Racer und Welt möglichst gleich sein, damit Steuerung und HUD überall gleich funktionieren. Dazu die Cockpit-Kamera von patch.gg/patch/car, später Combat als Spielmodus, neue Wagen-Kandidaten (zuerst Crimson Skyrunner) und als Benchmark ein Bot-Spiel, das man sich wie einen Bildschirmschoner gern anschaut. Der Art Director bekommt den Kickoff-Fokus.

## Bestand
- **Kickoff (WSA Kickoff):** Version 36–39, Verfolgungs- und Ballkamera, 4-gegen-4-Bots, 162 Tests; baut die Wagen gerade auf passende Größe um (q957). Art-Direction-Paket für Work: `docs/kickoff/art-direction-r43/BRIEF_DECK_PLAN.md`. Referenzatlas: `docs/kickoff/GAME_REFERENCES_ART_DIRECTION_R1.md` (24 Spiele, 11 Modi, 3 Rollen).
- **Welt:** Fahrphysik `fahrphysik=patch1`, Fahrton `fahrton=mix`, Hartgummi.
- **Racer (WSA Racer):** Fahrbahnen Patch und Kart-Rally, wählbar je Strecke (q958), Hartgummi r1, eigene Fahrzeugprofile.
- **Boxen:** Bot-Kampf CPU gegen CPU auf der Kampfbühne (`ws0/boxen-r1`), ebenfalls ein Kandidat für „Bot-TV“.

## Schritte
1. **Gemeinsamer Fahrzeug-Kern** (Owner WSA Kickoff, Einbau WS0)
   - Kickoff legt nach dem Größen-Umbau seinen Fahrzeug-Kern als ein Modul mit Datei je Wagen offen: Physik-Werte, Kollisionsmaße, Hartgummi-Deformer, VFX (Boost, Aufprall, Staub), SFX (Motor, Reifen, Aufprall), Steuerung.
   - WS0 bindet ihn als Schalter in die Welt ein und vergleicht ihn mit `fahrphysik=patch1` aus denselben festen Kameras und im Golden Path; Racer übernimmt ihn danach.
   - Ein Fahrzeugmaß für alle: dieselbe Wagengröße in Kickoff, Racer, Welt und Garage.
2. **Cockpit-Kamera** (Spender patch.gg/patch/car, Ansicht „driver“)
   - Kamera am Fahrersitz, Taste V schaltet Verfolgung/Cockpit; zuerst im Kickoff, dann im gemeinsamen Kern.
   - Unsere Wagen haben kein Innenleben: zuerst ein schlichtes, gemeinsames Armaturenbrett im KFB-Stil aus dem Spender abgeleitet, später je Wagen.
3. **Arena-Skins nach Benchmark** (Owner WSA Kickoff, AD: Work)
   - Benchmark und Vorlage: Rocket-League-Karten auf Liquipedia, Standard-Arenen https://liquipedia.net/rocketleague/Portal%3AMaps und Sonderformen https://liquipedia.net/rocketleague/Portal:Non-Standard_Maps.
   - Gleiches Spielfeld, wechselnde Hülle in fünf Ebenen (Feld, Banden/Tore, Tribünen, Stadt/Architektur, Himmel/Ferne), aus unserem Bestand: Voxel-Stadt, Voxel-Banden, Kicker-Arena, Skydome, Biome.
   - Sonderformen (andere Feldformen, Hindernisse) erst nach den Standard-Skins.
4. **Bot-TV / Bildschirmschoner** (Owner WSA Kickoff)
   - Automatische Bot-Matches mit Regie-Kamera (wechselnde Einstellungen, Zeitlupe bei Toren, Replays), nie gleich, Skins und Arenen wechseln.
   - Dient zugleich als Dauerprüfung für Fahrgefühl, VFX und SFX; Boxen läuft später im selben Rahmen.
5. **Neue Wagen** (WSB, nach dem Größen-Umbau)
   - Kandidaten in Dropbox `…/3D Assets/_inbox/KFB Meshy Cars + Elefant + Drummer`, zuerst Crimson Skyrunner.
   - Aufbereitung wie die übrigen Wagen: KFB-Maß, Kollision, Knete; Meshy-Modelle nur privat.
6. **Combat als Modus** (später)
   - „Battle Kickoff“ aus dem Referenzatlas (Rollen Striker, Blocker, Trickster); erst wenn Kern und Kamera stehen.
7. **Art Director (Work)**: Kickoff-Fokus zusätzlich zu Welt, NPCs und Gesamtdesign; Eingaben sind das Kickoff-AD-Paket, der Referenzatlas und die Liquipedia-Karten, Ausgangsbilder aus dem Spiel.
