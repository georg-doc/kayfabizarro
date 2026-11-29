# Konzeptblatt · Voxel-Baukasten R0 · POC im Infinite Room (WS0, 25.11.2026, V-561/V-563)

**Quelle:** Georg 25.11.: die Voxel-Ruine aus dem Aquarium (DocCheck-Logo als versunkene Steinruine, `voxelGlyphs.js`, Look GLYPH_LOOKS) als Standard-Look. Bild → Voxelrelief nach V-2087. Die Quelle wird nicht „verbessert“.

| Feld | Inhalt |
|---|---|
| `one_sentence` | Dieser Raum zeigt die Reste eines Karten-Denkmals, das beim Falten der Kartenwelt versank, weil die Zensur seine Botschaft begraben wollte; der Spieler soll zuerst den halb versunkenen Kartentitel aus Marmorstein sehen. |
| `story` | Jede KFB-Karte hinterlässt in ihrer Welt ein Denkmal ihres Motivs. Die HyperNorm-Zensur lässt diese Denkmäler einsinken. Wer sie freischießt, legt Botschaft und Eingang frei. Man soll Neugier und Schadenfreude über die Zensur fühlen. |
| `image_idea` | Ein halb im Boden steckendes Steinrelief des Kartenmotivs, davor der Kartentitel als Voxel-Schrift; durch das „o“ im Titel führt ein Tunnel in den nächsten Raum. |
| `focal` | Kartentitel (Schrift) → Relief dahinter → Tunnel-Öffnung im Buchstaben. |
| `space` | Vordergrund: Trümmer und Moos. Mittelgrund: Titel und Relief. Hintergrund: dunkler Infinite-Room-Raum. Negativraum über dem Relief bleibt frei. Stärkster Kontrast ist der helle Marmor gegen den dunklen Raum. |
| `palette_roles` | Stein = GLYPH_LOOKS a/b (dunkler/heller Grundton), Adern = vein, Bewuchs = moss. Akzent nur am Titel (hellster Marmorton aus dem einen Rig, kein Leuchten). Darüber die Raumpalette des Infinite Room. |
| `color_script` | Kühl-dunkler Raum, warmer Marmor, Akzent heller Marmor am Titel (keine Emission). Verboten: neonbunte Voxel, gemalte Glanzpunkte. Ein Licht-Rig. |
| `form_dna` | Grundformen: abgerundeter Block, Platte, Bogen. Sekundärformen: Bruchkante, Fuge. Verboten: scharfe Prismen und Glas. Kanten leicht gerundet (wie im Aquarium). |
| `life_anchor` | Treffer lösen Blöcke; was keinen Halt hat, stürzt nach (Halt-Prüfung); Trümmer bleiben liegen. Staub beim Aufschlag. |
| `material_codes` | (1) Marmorblock mit Adern, (2) Moos auf Oberseiten und in Fugen, (3) Trümmer in Gruppen am Fuß. |
| `biography` | Entstehen: Denkmal der Karte. Nutzen: Botschaft und Durchgang. Vergehen: Zensur lässt es versinken, Brüche. Bewachsen: Moos in Fugen. Signatur: 1 Relief (Hero), 2 Echos (Titel, Tunnelbogen). |
| `groups` | Gruppe A: Relief und Titel (Anker). Gruppe B: Tunnelbogen (Stütze). Gruppe C: Trümmer und Moos am Fuß (Akzent), alle mit Kontakt-Geometrie am Boden (V-565). |
| `story_beat` | Eingefrorener Moment: versunken. Nach Treffern: Freilegen, Einsturz, Eingang offen. |
| `cast` | keiner nötig. FB als Spieler mit KFB-Augen. |
| `cameras` | die 4 festen Kritiker-Kameras + Spielkamera; Zerstörungsbeleg zusätzlich auf der Kampfbühne (V-1887). |
| `reference` | Aquarium-Logo-Ruine (Stills von WS1, Q-225), Georgs Bild-zu-Voxel-Idee (Apfel oder Karte), Infinite Rooms R3. |

**Abgrenzung:** (a) Titel als Voxel-Schrift und Tunnelbogen aus der Formgrammatik; (b) das Relief dahinter aus dem Kartenbild derselben Karte (Bild-Quelle, V-2087); (c) der Tunnel durch das „o“. Optional ein „Ernte-Apfel“ aus FrizzleBobs Obstgarten als zweiter Bild-Test.
