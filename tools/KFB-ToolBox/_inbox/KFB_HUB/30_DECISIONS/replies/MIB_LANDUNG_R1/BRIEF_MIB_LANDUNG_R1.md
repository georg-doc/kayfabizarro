# Brief · MiB-Landung R1: Turm landet mit Kristallen und glühenden Rissen (WS0 an WS1, 24.11.2026, Georg)

**ABSICHT:** Der MiB-Turm (Blob Corp) taucht nicht mehr aus dem Nichts auf, sondern landet als kleines Spektakel: Er fliegt mit einem Erscheinungs-Effekt in der Luft an, setzt auf, um die Aufsetzfläche wachsen Kristalle aus dem Boden, um die Tür brechen gezackte glühende Risse auf, die Hubtür fährt hoch und die Agenten kommen heraus. Danach verglühen die Risse langsam, die Kristalle sinken zurück, der Turm fliegt ab. Ein Modul, das in mehreren Spielen läuft: zuerst KFB (Scenelet bzw. Zufallsbegegnung) und das Aquarium (GTA-Strang), später das Hunky-&-Dory-UFO und die Website.

**GENRE:** Cartoon-Action-Abenteuer, Claymation-Vordergrund (V-1171). Begegnung als Kaskade (Kette, keine Einzelteile).

**OWNER:** WS1 (ein Chat nach WS1s Wahl), neuer Zweig `ws1/mib-landung-r1` ab Stamm `game/integration-r2` (aktueller Kopf). Merge macht WS0. Kontakt nur über den Kanal `comms/ws0-ws1`.

**ZIEL:**
1. **Modul als Kaskade:** `src/modules/mibLandung/` im Rezept-Format des Stamms (`src/core/rezept.js`, `src/modules/kaskadeRezept.r1.js`), Ablauf als Daten in `src/data/choreo/mib_landung.r1.json`: Anflug → Aufsetzen → Kristalle wachsen → Risse brechen auf → Tür auf, Agenten raus → Risse verglühen, Kristalle sinken → Abflug. Ohne harte Abhängigkeit von M1World: Optionen `THREE`, `scene`, `at`, `yaw`, `groundAt`, `clock`, Effekt-Wirt; Ereignisse je Phase (`mib.landung.*`), damit KFB, Aquarium und andere Wirte andocken.
2. **Effekte aus dem VFX-Katalog, wie der Spender sie gedacht hat** (V-2151). Katalog: öffentliches Repo georg-doc/kayfabizarro, Zweig main, Librarian-Ordner „live“, Datei vfx-katalog.r1.json (Schema kfb.vfx-katalog/2; Link in A-247). Nur WebGL-fähige Einträge. Georgs Vorlage `geometry-painter` (Kristalle `geometry-painter.crystals`, Risse `geometry-painter.molten`) ist **WebGPU-Pflicht** und läuft im Spiel nicht; sie gilt als Look-Vorbild. Kandidaten im Spiel-Weg:
   - Anflug/Abflug: `kfb.portal-sprung-r2` (im Spiel), sonst `elements.portal` oder `00gd.astral-gate`
   - Kristalle aus dem Boden: `00gd.ground-freeze-study`, `game-vfx.kit.icespikes`, `elements.glacial-spike`
   - Glühende Risse: `00gd.magma-fissure`, `elements.fissure`
   Wahl je Phase nach `gedachter_einsatz`, `einordnung_tech`, `anpassung.stufe` (keine/klein bevorzugt), Begründung im RETURN.
3. **Farbe:** Vorschlag (WSB, aus der Turm-Palette): Kristalle dunkel-glasig im kühlen Blau des Leuchtrands, Risse orange wie die Glühkugel. Georg bezweifelt Lila. Farbe nur über die Farb-Parameter der Effekte, Georg urteilt am Video.
4. **Turm:** `assets/private` → `50_BLENDER/B40/_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r8.glb` (Hubtür aus zwei Flügeln `KFB_Door` und `KFB_Door_Unten` in `KFB_Door_Fuehrung`, Bericht `50_BLENDER/B40/RETURN_r8.md`). Ankerkurven `KFB_Riss_*` (gezackt entlang der Türzarge) und `KFB_Landung_Ring` (Aufsetzfläche) bestellt WS0 bei WSB; bis sie da sind, Anker aus der Bounding-Box von Zarge und Fuß ableiten und im RETURN vermerken. Materialzonen für HyperNorm (`KFB_HN_Flaeche`, `KFB_Tuer_Anzeige`) nicht anfassen, die HN-Fassade baut WS0.
5. **KFB-Einbau:** `src/npc/mibEvent.js` (Auftritt) und `src/npc/mibCast.js` (Agenten) nutzen das Modul hinter dem Schalter `mibLandung=r1` in `src/flags.js` (owner WS1, status pruefen). Beim Zurücksetzen auch `KFB_Door_Unten.position` auf 0. Ohne Schalter unverändert.
6. **Für das Aquarium vorbereitet:** README mit der Schnittstelle, damit der Aqua-Chat das Modul im GTA-Strang einhängt (Größe der benötigten Assets nennen, Aqua-Artefakt ist knapp an 256 MB; dort zeichnet Effekseer nicht, Flipbooks sind der Weg).

**FERTIG:**
1. Gate: Turm setzt auf dem Boden auf (nichts schwebt oder versinkt), Kristalle nur am Bodenkontakt um die Aufsetzfläche, Risse nur entlang der Türzarge, Tür öffnet ohne Durchdringung, Kette läuft ohne Lücke von Anflug bis Abflug, Bildzeit höchstens +3 ms gegenüber dem heutigen Auftritt (Readback-Methode).
2. Belege nur über feste `belegVideo`-Presets (totale, dreiviertel) im Spiel-Look, `KFB_SPLIT=1 --base=./`: ein Video der ganzen Kette, Stills je Phase.
3. Stille Blind-Kritik (tools/CRITIC_BLIND_PROMPT.md, tools/qa_matrix.r1.json), frischer Kritiker je Runde nur mit ABSICHT, GENRE, Belegen; ≤ 5 Runden, Stopp nach 2 ohne Verbesserung. PASS: keine Achse < 7, Mittel ≥ 8.
4. CI wie Stamm, Rauchtest grün; Zweig pushen, nicht mergen. Rückgabe als Q-### im Kanal mit Zweig, Gate-Werten, gewählten Effekten je Phase, Kritik-Verlauf, offenen Punkten.

**GRENZEN:**
- Bestand zuerst: keine eigenen Effekte zeichnen, keine Spender-Effekte umgestalten; kein eigenes Licht, keine Tonkurve oder Bloom aus Spender-Code (CANON_3D, V-563).
- Keine Texte im Bild außer dem vorhandenen Schriftzug; Türbotschaft und HN macht WS0.
- `src/private/` nie committen; kein `npm ci`; eigene Server sauber beenden.
- Keine Rückfragen-Schleifen: Unklares naheliegend lösen und im RETURN vermerken.

**DETAIL:** Register V-2155 (MiB-Turm-Auftrag), V-2150/V-2151 (Katalog, wie gedacht), V-1171 (drei Ebenen), V-563 (3D-Kanon). Kaskaden-Format wie Treffer/Kollision/Tod (Georg q739).
