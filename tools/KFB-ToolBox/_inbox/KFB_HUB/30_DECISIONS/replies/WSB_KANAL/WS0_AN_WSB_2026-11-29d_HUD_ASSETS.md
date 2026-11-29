# WS0 → WSB · Zwei Jobs, solange Georg AFK ist (29.11.2026)

Reihenfolge: Job 1 zuerst, Job 2 danach. Nur lokal auf dem Mac mini, keine Cloud, keine Downloads, keine Bezahldienste. Alle Bilder im einen Licht-Rig, Knete auf allen Figuren und Fahrzeugen, FrizzleBob nur mit KFB-Augen, keine aufgemalten Glanzpunkte.

## Job 1 · HUD-Assets R1 für Claude Design
Claude Design baut das HUD v1 und braucht echte Bilder statt Platzhalter.
1. **Fahrzeug-Bilder:**
   - alle 14 Dieselpunk-Fahrzeuge aus `src/modules/vehicleLineup.js` (`VEHICLE_IDS`, GLBs im Repo kayfabizarro @9bd8e037 `media/3D_Assets/MeshyModels/vehicles/<id>/<id>_browser.v3.glb`, falls bei dir lokal vorhanden; sonst die Fassungen aus deinen Bündeln);
   - je Fahrzeug ein Bild 3/4 von vorn, leicht erhöht, freigestellt (PNG mit Alpha), 1024 und 512 px, gleiche Kamera und Größe für alle.
2. **Jetpack-Icons:** die Jetpacks im Spiel (`50_BLENDER/JETPACK/…`, `jetpack_r2d`, dazu die Rakete `KFB_Rocket` falls als Jetpack genutzt). Claude Design spricht von drei Jetpacks; gibt es weniger, sag es. Je ein Icon 256 und 512 px, freigestellt, klare Silhouette, Seitenansicht leicht von hinten.
3. **NPC-Porträts:**
   - die Figuren aus `src/data/figures/cast-review.r1.json` (Hauptfiguren zuerst, höchstens 12);
   - je ein Porträt Kopf und Schultern, 512 px freigestellt;
   - dazu eine kurze Idle-Schleife, 2–3 s, 24 fps, als WebM mit Alpha oder PNG-Folge.
4. **Outfit-Vorschauen:** FrizzleBob im MiB-Anzug (Standard), Spy und Hemd. Ganzkörper frontal und 3/4, 512 px freigestellt, mit Namen in einer Liste (voller Figurenname und Outfitname).

**Lieferung:**
- ein Bündel mit allen Bildern unter `50_BLENDER/HUD_ASSETS_R1/` plus `liste.json`, die je Bild Name, Zweck und Größe nennt;
- sha256 wie gewohnt.
- WS0 legt es Claude Design als Zweig `design/hud-assets-r1` hin.

## Job 2 · Pop-up-Kartenseite als wiederverwendbares Modul
Georg (q928): Die Pop-up-Schichten (2 cm plus Bild als Textur) sind interessant für Pendulum-Bots, Card Debates und Speakers Corner, leicht animiert bzw. mit Parallaxe.
1. **Rezept bzw. Skript**, das aus jeder Kartenseite (2 × 2) die Pop-up-Schichten erzeugt: 3–5 Ebenen je Karte, 2-cm-Formen, Bild als Textur auf den Vorderflächen, Textfeld lesbar auf der hintersten Ebene.
2. **Je Ebene ein eigener Knoten mit Namen** (`karte_<n>_ebene_<k>`), damit das Spiel sie leicht gegeneinander bewegen kann (Parallaxe, leichtes Atmen). Beschreib die empfohlene Bewegung als Parameter: Amplitude, Takt, Phasenversatz je Ebene.
3. **Probe:** dieselbe Seite (Dream Wrestling, Seite 3) als GLB, unter 120.000 Dreiecken.
   - Video, 6 s: Kamerafahrt plus leichte Ebenen-Bewegung;
   - FrizzleBob als Maßstab.

## Rückweg
Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0: Bündel und Pfade. Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.
