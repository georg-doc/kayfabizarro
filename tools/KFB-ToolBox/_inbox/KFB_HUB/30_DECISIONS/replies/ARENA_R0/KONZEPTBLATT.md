# Konzeptblatt · Show-Arena „Stadion“ R0 (WS0, 27.11.2026, nach CANON_3D/KONZEPTBLATT_R1.md)

**Quelle (Georg 27.11., wörtlich im Kern):** gemeinsame Arena für Schach, Kicker, Kickoff, Boxen, Disco, Orc-Band, Speakers Corner. Dazu gehören Stadionanzeige, große Uhr, HyperNorm-Flächen, Bandenwerbung, Publikum, Ansager und Musik. Das Amphitheater dient nur als Spender für eine Voxel-Variante. Voxel-Landmarken, Totems und Statuen entstehen aus 2D-Props und sind zerstörbar. Die Arena baut sich ereignisgesteuert um. Sie steht in der Welt statt instanziert. Ludo-Charakter nach der Europa-Karte (Board Game Bits, Aufsteller).

| Feld | Inhalt |
|---|---|
| `one_sentence` | Diese Szene zeigt ein KFB-Sportereignis im Voxel-Stadion, weil hier jedes Minispiel zur großen Show wird, und der Spieler soll zuerst das Spielfeld mit der großen Anzeige darüber sehen. |
| `story` | Fluff-Publikum hat sich aus Spielbrett-Teilen ein Stadion gesteckt. Heute läuft hier eine Partie, morgen ein Konzert. Man soll Vorfreude und Lärm fühlen, wie vor dem Anpfiff. |
| `image_idea` | Ein quadratisches Feld in einer Schüssel aus groben Voxel-Stufen; über einer Längsseite hängt die große Anzeige mit Uhr, rundum läuft die Bande, auf den Stufen stehen Aufsteller-Fans. |
| `focal` | Spielfeld (Mitte) → Anzeige mit Uhr (oben) → Bande und Publikum (Rand) → Totem an einer Ecke. |
| `space` | **Vordergrund:** Bande und unterste Stufe, Kamera-Freiraum. **Mittelgrund:** Feld, frei, kein Objekt darauf. **Hintergrund:** Stufen, Anzeige, Totems, Himmel. **Negativraum:** das Feld selbst, damit das Spiel lesbar bleibt. **Werte:** Feld hell, Stufen mittel, Bande dunkel mit hellem Lauf, stärkster Kontrast auf der Anzeige. **70/20/10:** Stufen und Feld / Bande und Publikum / Anzeige und Totem. |
| `palette_roles` | Aus `kfb-cartoon-palette`. Feld Wiesengrün bzw. Brett-Creme. Stufen warmer Ton in zwei Stufen. Bande Tinte. Akzent die Teamfarben der Fluffs auf Fahnen und Aufstellern, er führt zum Feld. Schattenfamilie des Startzonen-Bioms. 60/30/10. |
| `color_script` | **Stimmung:** Nachmittag, festlich. **Akzent:** nur Teamfarben und Anzeige. **Verboten:** Neon-Flächen ohne Inhalt, eigene Lichter. **Licht:** das eine Rig plus Figurenlicht-Spot für den, der dran ist. |
| `form_dna` | **Grundformen:** Voxel-Stufe, Quader-Anzeige, flacher Aufsteller. **Sekundär:** gerundeter Spielstein, Fahne. **Verboten:** glatte Beton-Schüssel (Realismus-Stadion). Kanten leicht gerundet, Stufen bewusst unregelmäßig gesteckt. |
| `life_anchor` | Publikum reagiert auf Ereignisse (Jubel, Raunen). Die Bande läuft ruhig. Die Anzeige wechselt bei Tor oder Matt. |
| `material_codes` | Höchstens 3: (1) gesteckte Voxel-Stufen, in Reihen, starr; (2) Aufsteller-Pappe mit KFB-Tintenrand, in Gruppen je Team, wippen beim Jubel; (3) Anzeige als HN- bzw. Tafelfläche, mittig oben, wechselt bei Ereignissen. |
| `biography` | **Entstehen:** aus Spielbrett-Teilen gesteckt. **Nutzen:** Abnutzung an den Eingängen. **Vergehen:** zerstörbare Totems nach dem Bruch-Modell. **Signatur:** 1 Hero-Totem, 2 Echo-Fahnen. |
| `groups` | (1) Anzeige mit Uhr über der Hauptseite, Anker Feldmitte. (2) Fan-Block je Team auf den Stufen, Anker Eingang. (3) Totem an einer Ecke, Anker Sichtachse vom Portal. |
| `story_beat` | Eingefrorener Moment: Sekunde vor dem Anstoß, Anzeige zeigt 0:0 und Uhr. Als Probe ein Ereignis „Tor“, dann Rückkehr zur Normalanzeige. |
| `cast` | Publikum als Aufsteller mit KFB-Augen; keine neuen Figuren. |
| `cameras` | 4 feste Kritiker-Kameras + Spielkamera vom Portal aus. |
| `reference` | Europa-Karte (kayfabizarro, Zweig `planning/storytelling-map-animator-v1-2026-09-20`: Board Game Bits, Aufsteller, Voxel-Stufen) · Kickoff-Stadion (Anzeige, Bande, Crowd) · Amphitheater `src/modules/amphitheater.js` als Formspender. |
