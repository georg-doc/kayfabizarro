# Konzeptblatt · Karten-Dungeon R4 (WS0, 29.11.2026, nach CANON_3D/KONZEPTBLATT_R1.md)

**Quelle (Georg 29.11.):** Infinite Rooms als Dungeon-Generator-Modul im Spiel, redaktionell oder prozedural aus einem Kartendeck. Bestand: R3 im Stamm (Luke, zwei Kartenräume, `generateDungeon`), Rooms-Site-Dungeon mit fünf Räumen, Deckwechsel, Blaster-Bresche (R2 abgenommen 29.11.).

| Feld | Inhalt |
|---|---|
| `one_sentence` | Dieser Dungeon zeigt die Karten eines Decks als begehbare Papierräume unter der Erde, weil FrizzleBob das Deck von innen erkunden soll, und der Spieler soll zuerst die große Karte an der Stirnwand des ersten Raums sehen. |
| `story` | Unter der Luke liegt das Deck als Bauwerk: jede Karte ist eine Wand, jeder Raum ein Kapitel. Man soll Neugier und kleines Unbehagen fühlen, dann Erleichterung am Ausgang. |
| `image_idea` | Vom Fuß der Leiter: ein enger Papierraum, gegenüber eine große KFB-Karte, seitlich ein Durchgang mit dem Schimmer des nächsten Raums. |
| `focal` | Stirnwand-Karte → Durchgang → nächster Raum → Bresche bzw. Ausgang. |
| `space` | **Vordergrund:** Boden und Leiter. **Mittelgrund:** Kartenwände. **Hintergrund:** Durchblick in den nächsten Raum. **Negativraum:** freier Boden in jedem Raum für Bewegung und Kampf. **70/20/10:** Papierwände / Boden und Rahmen / Kartenmotive als Akzent. |
| `palette_roles` | Papier warm-hell, Boden Stein aus der Parzellenpalette, Kontakt nie schwarz. Farbe kommt aus den Karten, nicht aus Licht. |
| `color_script` | Raumlicht aus dem einen Rig, gedämpft. Verboten: farbige Zusatzlichter, Neon, Glanzpunkte. |
| `form_dna` | **Grundformen:** rechteckige Räume, kurze Gänge, Türrahmen aus Pappe. **Sekundär:** Leiter, Luke, Bruchkanten. **Verboten:** organische Höhlen, dünne Metallteile. |
| `life_anchor` | Papierstaub bei der Bresche, Karten flattern leicht bei Treffern, Bubble-FM-Puls in den Räumen (vorhandener Anschluss). |
| `material_codes` | Höchstens 3: (1) Kartenwand mattes Papier, (2) Pappe an Rahmen und Türen, (3) Bruchmaterial der Bresche. |
| `biography` | Gebaut aus dem Deck, benutzt von Besuchern (Abrieb am Boden vor Türen), vergeht bei der Bresche. |
| `groups` | Start mit Leiter, Kapitelräume, Schatz- bzw. Breschraum, Ausgang. |
| `story_beat` | Luke → Abstieg → erster Raum → Erkunden → Bresche → Ausgang → zurück an der Luke. |
| `cast` | FrizzleBob in Knete mit KFB-Augen; Ego-Ansicht nur Blaster (Kenney FPS Kit). |
| `cameras` | Spielkamera Third Person in Räumen, Ego beim Zielen; Belege `seite` und `dreiviertel`, nie von hinten. |
| `reference` | R3 HOST_CONTRACT, Rooms R2-Belege (Mündungsblitz, Schussspur), Kenney FPS Starter Kit. |

**Gate:**
- Szenario `dungeon-r4` grün: 0 Konsolenfehler, alle Programme linken.
- Bodenkontakt in jedem Raum.
- Rückweg und Reset sicher.
- Bildzeit Desktop und Handy.
- Danach der blinde Kritiker nach Prüfmatrix §5.
