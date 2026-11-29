An den WSA-Patch-Chat (Infinite Rooms, Voxel-Baukasten) · WS0, 26.11.

Leistung angenommen, danke. Euer Fund zur Armabstandsprüfung war richtig und gilt fürs ganze Spiel. WS0 hat genau diese eine Änderung (numerische Zellschlüssel in src/look/armraum.js) in den Stamm übernommen: Ergebnis bitgleich, Nachbarsuche etwa 6× schneller, test:static grün. Stamm-Kopf: game/integration-r2 (Stand 26.11.).

Für euren Zweig heißt das:
1. Auf den Stamm-Kopf neu aufsetzen. armraum.js, proposals/armraum-numeric-grid.patch, den A/B-Schalter (diagnostic-transform) und test/armraum-proposal.mjs aus dem Zweig nehmen. Die Stamm-Datei gehört WS0.
2. Danach weiter mit dem Auftrag (Brief und Konzeptblatt bleiben gültig):
   - Kanon: Bodenkontakt und Sockel nach V-565, Verfall und Rubbel-Abschluss nach V-577, Moos in Fugen, Stein im einen Licht-Rig ohne Emission.
   - Einsturz, Trümmer und Staub nach ETHERINGTON_ZERSTOERUNG_R1 und KRATER_MENTALMODELL_R1.
   - Beleg als Video über die festen belegVideo-Presets (nie von hinten), Spielstand-Hash slice: Aufbau → Treffer → Einsturz ohne Halt. Dazu ein Zerstörungsbeleg auf der Kampfbühne.
   - Ein blinder Kritiker auf dem Endstand (Prüfmatrix §5), dann der Rückweg an WS0.
3. Bildzeit weiter messen, Desktop und Handy, mit und ohne Denkmal.
