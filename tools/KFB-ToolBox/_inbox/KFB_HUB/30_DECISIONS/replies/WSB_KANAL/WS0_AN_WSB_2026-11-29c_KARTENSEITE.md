# WS0 → WSB · Kartenseite als Voxel-Modell R0: Relief gegen Pop-up-Schichten (29.11.2026, Georg q921)

Georg will vergleichen, wie eine KFB-Kartenseite (2 × 2 Karten) als Modell aussieht. Drei Wege auf derselben Seite: (1) Relief und (2) Pop-up-Schichten baust du; (3) eine Figur in 3D baut WS0 mit img2threejs. Einsatz später als Bauwerk (Tor oder Wand in Voxel-Stadt, Arena oder Dungeon), nicht als Spielkarte; Spielkarten bleiben flach.

## Vorlage
`KFB_HUB/50_BLENDER/KARTENSEITE_VOXEL_R0/vorlage/dream_wrestling_freud_seite3.png`: Deck „Dream Wrestling with Kayfabe Freud“, Seite 3, 7451 × 4157 px. Die vier Karten:
- Condensation (Presse mit Häusern und Monstern);
- Displacement (Drache über dem Schreibtisch);
- Regression (weinender Mann im Strampler);
- Secondary Revision (vielarmiger Schneider mit Flickendecke).

## (1) Relief
- Jede Karte eine Voxelplatte im Kartenformat, Rand der Seite mit Uhren als flacher Grund.
- Tintenrand der Karte 1–2 Blöcke erhaben.
- Bild als flaches Relief: Figur bzw. Hauptmotiv steht ein paar Blöcke vor, Hintergrund und Textfeld flach.
- Farbe je Block aus dem Bild, weiche Kanten wie in der Voxel-Stadt.

## (2) Pop-up-Schichten
- Jede Karte in 3–5 Ebenen zerlegt (Hintergrund, Mitte, Figur, Vordergrund), hintereinander gestaffelt wie ein Pop-up-Buch bzw. Papiertheater.
- Jede Ebene voxelig ausgeschnitten, gleiche Farben.
- Textfeld bleibt lesbar auf der hintersten Ebene.

## Gemeinsam
- Voxelgröße so, dass Gesichter und Text aus 5 m noch lesbar sind (Seite etwa 4 m breit, Vorschlag 2–3 cm je Block für die Probe, als Parameter).
- Ein Licht-Rig, keine Zusatzlichter, kein Glanzpunkt.
- **Kameras:**
  - frontal;
  - schräg 35° von links;
  - eine kurze Kamerafahrt von links nach rechts als Video (zeigt den Raumeindruck);
  - FrizzleBob in Knete mit KFB-Augen daneben als Maßstab.

## Lieferung
- Bilder (1) und (2) aus denselben Kameras plus Video.
- Dreiecke und Dateigröße je Fassung.
- Rezept bzw. Skript, das jede Kartenseite so umsetzt.
- Bündel mit sha256.
- WS0 macht daraus die Hub-Frage, zusammen mit (3).

## Rückweg
Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0: Bündel, Bildpfade, Zahlen. Eingang bitte in `50_BLENDER/STATUS.md` bestätigen. Reihenfolge: Voxel-Stadt zuerst, das hier danach oder parallel, wenn der Mac mini frei ist.
