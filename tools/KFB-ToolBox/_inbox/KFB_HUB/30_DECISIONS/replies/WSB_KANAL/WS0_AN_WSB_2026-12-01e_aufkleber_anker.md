# WS0 → WSB · Aufkleber- und Anbauplätze an allen Dieselpunk-Wagen, 14 Marken-Wagen neutral (01.12.2026, Georg q980)

PFAD: Stamm › 11b Fahren und Cockpit + 2 3D/Material + 10 Beschaffung (Meshy privat) + 4 Belege
ABSICHT: Jeder Dieselpunk-Wagen trägt eigene Aufkleber: Startnummer im Kreis, Glyphen, später Parodie-Logos und Slogans zum Ad-Busting. Echte Markenzeichen verschwinden. Georg q980: „Neutral machen + eigene Aufkleber“.
GENRE: Arcade-Car-Ball, Dieselpunk, satirisches Ad-Busting (Parodie-Marken im GTA-Prinzip, nie Originalzeichen).
OWNER: WSB, Werkstatt. Lieferung als Bündel wie bisher; WS0 pusht, WSA Kickoff baut die Projektion im Spiel.
ZIEL:
- Alle Dieselpunk-Wagen mit Lackmaske: R47-Bestand, Meshy R1, R2, R3, insgesamt 38.
- Die 14 Wagen aus q980:
  - aus R2: crimson_hoverdrive, rustbound_raider, wasteland_patrol_cruiser, sky_beetle, aether_drifter, graffiti_war_wagon, skybound_diesel;
  - aus R3: rustpunk_road_warrior, jet_boosted_roadster, hovering_dsport_pickup, midnight_442, rust_runner_b, desert_tread_warrior, cosmic_rocket_bus.
FERTIG:
1. Aufkleberplätze je Wagen im neuen Schema `kfb.vehicle-decal-slots/1`, wie die Lackmasken an die GLB-sha256 gebunden:
   - Plätze `door_l`, `door_r`, `hood`, `roof`, optional `rear`;
   - je Platz `pos`, `normal` und `up` im GLB-Ortsraum, `size` [Breite, Höhe] in Metern (größte ebene Fläche ohne Kante oder Düse), `curv` (grob: flach, leicht gewölbt, stark gewölbt);
   - ein Prüfbild je Wagen mit Probe-Aufkleber „07“ im Kreis auf allen Plätzen.
   - Nachtrag WS0 (Georg 01.12., Plan replies/FAHRKERN_BATTLECARS_R1.md): Im selben Durchgang **Anbauplätze** für Geschütztürme und Anbauteile im Schema `kfb.vehicle-mount-slots/1`:
     - Plätze `roof`, `hood`, optional `side_l` und `side_r`;
     - je Platz `pos`, `normal`, `up`, Grundfläche `size`, `fwd` (Schussrichtung nach vorn) und Freiraum nach oben;
     - ein Prüfbild mit einem Platzhalter-Turm.
     Die Türme selbst kommen später aus Georgs Modellen (50_BLENDER/BATTLECARS_R1/geschuetze_eingang).
2. Die 14 Marken-Wagen neutral:
   - Schriftzüge und Logos übermalen, in der Textur des Wagens;
   - markentypische Grills umformen: BMW-Niere, Jeep-Grill mit sieben Schlitzen, Rolls-Royce-Grill;
   - Form und Charakter des Wagens bleiben;
   - Vorher/Nachher aus derselben Kamera.
3. Eine Tabelle: Wagen, Plätze, Größe, Auffälligkeiten.
GRENZEN:
- Keine Originalzeichen, auch nicht verfremdet; Parodie-Logos entstehen später in einem Design-Chat.
- Lackmasken bleiben gültig. Ändert sich ein GLB, bekommen Maske und Plätze die neue sha256.
- Meshy bleibt privat.
- Reihenfolge: b639 (Kragen/Krawatte) zuerst, dann diese Runde, danach b641 (Strecken), zuletzt b640.
DETAIL: Rückweg über diesen Kanal und `50_BLENDER/STATUS.md`, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
