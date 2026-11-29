# WS0 → WSB · Voxel-Stadt R0: surreale Voxel-Architektur als Baukasten für die Kickoff-Stadt (29.11.2026, Georg)

Georg: „Können wir für die Kickoff-City als Alternative surreale Voxel-Architekturen bauen bzw. als Baukasten bereitstellen?“

ABSICHT  Ein kleiner Baukasten surrealer Voxel-Bauten, der die Stadt hinter dem Kickoff-Stadion ersetzen kann und später auch anderswo dient (Arena, Viertel, Dungeon-Oberwelt). Kein Einzelstück, sondern Module, die sich kombinieren lassen.
GENRE    Surreale Spielzeug-Architektur aus Voxeln: unmögliche Treppen, schwebende Bögen, gestapelte Türme, verdrehte Blöcke. Freundlich-absurd, nicht düster, nicht Cyber.
OWNER    WSB (Blender auf dem Mac mini, Geometry Nodes bzw. Python, Remesh im Modus „Blocks“). Einbau später durch WSA Kickoff über das Arena-Rezept (`kfb.arena-rezept/1`, Option Stadt).
ZIEL     Konzeptblatt unten.
- Stilanker: die von Georg freigegebene Voxel-Burg von WSA Rooms (q914 PASS) im 50-cm-Raster.
- Referenzen in `KFB_HUB/50_BLENDER/VOXEL_STADT_R0/referenz/`:
  - Burg und Disco-Fassung;
  - Kickoff-Stadion heute;
  - ChatGPT-Stadionvarianten.
GRENZEN
- Nur lokal, keine Cloud, keine Downloads, keine Bezahldienste.
- Keine Neon- oder Leuchtmaterialien, kein eigenes Licht. Das eine Rig.
- Glanz nur aus dem Rig, keine aufgemalten Glanzpunkte.

## Konzeptblatt (Kurzform nach CANON_3D/KONZEPTBLATT_R1.md)
| Feld | Inhalt |
|---|---|
| `one_sentence` | Diese Kulisse zeigt eine träumende Spielzeugstadt aus Voxeln hinter dem Stadion, weil die Fluffs ihre Stadt aus Bauklötzen gestapelt haben, wie sie es sich erträumen, und der Spieler soll zuerst einen schwebenden Bogen über der Tribüne sehen. |
| `focal` | 1 Wahrzeichen (schwebender Bogen oder unmögliche Treppe), 2 Echos (verdrehter Turm, gestapeltes Haus), dann ruhige Blöcke. |
| `space` | **Vordergrund:** Stadionrand (Bestand). **Mittelgrund:** Wahrzeichen und Echos. **Hintergrund:** ruhige Blockstadt im Dunst. **Silhouette** über der Tribüne von der Fahrerkamera lesbar. 70/20/10: ruhige Blöcke / Echos / Wahrzeichen. |
| `palette_roles` | Aus der Burg: Sandstein, Terrakotta, Creme. Akzente aus unseren Biom- bzw. Kartenfarben in kleinen Flächen. Pro Bau höchstens drei Farben. |
| `form_dna` | **Grundformen:** Würfelstapel, Bogen, Treppe, Turm. **Surreal:** Schweben, Verdrehen, Rekursion (Haus auf Haus), Treppen ins Nichts. **Verboten:** feines Rauschen auf allen Flächen, Neon-Adern, dünne Stäbe, die im 50-cm-Raster zerfallen. |
| `material_codes` | (1) Voxel-Block matt, Farbe je Bauteil; (2) leichte KFB-Knete als Klammer; (3) Fenster bzw. Öffnungen als echte Aussparungen. |
| `cameras` | Kickoff-Fahrerkamera (Stadion von innen, Blick über die Tribüne), Übersicht schräg von oben, ein Modul freigestellt in der Seitenansicht. |

## Nachtrag 29.11. · Maßstab höher als die Burg
Georg schätzt die Burg auf etwa 80 % gegenüber guter Voxel-Art und guten Spielen; die Stadt soll besser werden. Deshalb kommt zuerst ein Benchmark mit drei Stilbildern aus Georgs Web-Chat. Ablage: `KFB_HUB/50_BLENDER/VOXEL_STADT_R0/stil/`. Georg wählt eins im Hub.
- **Bis dahin:** nur das Raster-, Material- und Exportgerüst vorbereiten und ein neutrales Testmodul bauen, das Georg nicht sieht.
- **Erst nach der Wahl:** Zielbild und Module nach dem gewählten Stilbild.
- **Abnahme:** neben dem Stilbild, nicht neben der Burg.

## Entscheidung Georg 29.11. (q918–q920) · jetzt bauen
- **Stil:** alle drei Stilbilder kombiniert (Dropbox `KFB_HUB/50_BLENDER/VOXEL_STADT_R0/stil/`):
  - **B Spielzeugstadt** als Stadt: Gassen, Hausgruppen, Fensternischen, Markisen, Ranken, Dachterrassen;
  - **A** der riesige gestufte Bogen als Wahrzeichen;
  - **C** schwebende Inseln mit Brücke und frei hängender Treppe am Himmel.
  - Farbe je Block, weiche aufgehellte Kanten, warmes Sonnenlicht. Abnahme neben den Stilbildern.
- **Voxelgröße nach Entfernung:** Stadt und Wahrzeichen hinter dem Stadion mit 1–2 m Blöcken (aus der Fahrersicht als Voxel lesbar); spielnahe Bauten 50 cm. Das Rezept nimmt die Größe als Parameter.
- **Grundmasse aus vorhandenen Paketen:**
  - KayKit- und Kenney-Stadtmodelle aus dem Stamm (`cascade/r4/assets/city/kaykit/`, `cascade/r4/assets/city/kenney/`) auf das Raster umrechnen;
  - Farben aus den Paketfarben übernehmen, dann Farbe je Block plus Kanten;
  - Wahrzeichen und Hauptgebäude neu nach Stilbild.
- **Markisen und ähnliche Teile in Voxelform** (Georg). Vorbild: patch.gg/patch/voxel-destruction (Town Block, Gebäude- und Brückenrezepte).
- **Das Wahrzeichen A** baut WS0 parallel zusätzlich mit img2threejs. Du baust es trotzdem im Baukasten, danach vergleichen wir beide.

## Lieferung R0
1. **Zielbild:**
   - Kickoff-Stadion heute gegen das Stadion mit Voxel-Stadt dahinter;
   - gleiche Fahrerkamera und Übersicht, gleiches Licht.
2. **Baukasten mit 6–8 Modulen:**
   - Wahrzeichen: schwebender Bogen und unmögliche Treppe;
   - Echos: verdrehter Turm, Haus-auf-Haus;
   - 3–4 ruhige Stadtblöcke in zwei Größen.
3. **Je Modul als GLB:**
   - 50-cm-Raster, gleiche Flächen zusammengefasst (greedy merge);
   - ein Material mit Farbpaletten-Textur;
   - Fußpunkt unten mittig;
   - Dreiecke und Dateigröße in einer Tabelle. Ziel: die ganze Stadt unter 60.000 Dreiecken.
4. **Skript bzw. Rezept**, mit dem du weitere Module erzeugen kannst (Geometry Nodes oder Python, Parameter in JSON).

Danach macht WS0 die Hub-Frage für Georg. Erst nach seiner Wahl bekommt WSA Kickoff den Einbau-Auftrag.

## Rückweg
Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Klartext. Danach für WS0: Bündel mit sha256, Modulliste, Bildpfade. Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.

## Rückmeldung Georg 29.11. (q923) · R0b: Design gut, Architektur schlampig
Georg: „Design ist gut, Architektur sloppy. Das verrutschte obere Haus sieht aus wie ein Bug bzw. AI-Slop, dazu Markisen bis zum Boden.“ Farbe, Palette und Kanten bleiben, wie sie sind. Die Bauten brauchen zuerst ein architektonisches Modell (Prime Directive: erst Modell, dann messen) und eine Prüfung im Skript.

**Regeln (im Rezept als Parameter, im Skript geprüft):**
1. **Geschossraster:** feste Geschosshöhe, etwa 3 m. Bei 50 cm sind das 6 Blöcke, bei 1 m 3 Blöcke. Gesimse liegen auf Geschossgrenzen. Erdgeschoss etwas höher, als Laden- bzw. Sockelgeschoss.
2. **Öffnungsraster:** Fenster je Geschoss auf gleicher Höhe und in senkrechten Achsen übereinander, gleiche Breite je Fassade. Kein zufälliges Fenstermuster (wie bei block small C).
3. **Markisen:** nur über Laden- bzw. Erdgeschossöffnungen, Unterkante mindestens 2,2 m über dem Boden, Tiefe etwa 1 m, schräg nach außen. Nie bis zum Boden, nie über Obergeschossen ohne Balkon.
4. **Stapeln (Haus auf Haus):** Das obere Haus steht auf der Dachfläche des unteren, ganz innerhalb der Grundfläche oder mit sichtbarer Auskragung auf Konsolen bzw. Balken. Versatz nur gewollt und getragen; jede Ebene hat eine begehbare Dachterrasse mit Brüstung. Kein schwebender oder schief verrutschter Körper.
5. **Treppen:** Jede Treppe verbindet zwei Podeste. Gleiche Stufenhöhe und -tiefe. Die „Treppe ins Nichts“ bleibt eine echte Treppe, die oben frei endet und unten getragen ist; keine losen Splitter in der Luft.
6. **Bogen (Wahrzeichen A):** riesig und gestuft. Spannweite deutlich größer als die Stadtblöcke, Bogenstärke etwa 1/8 bis 1/6 der Spannweite, sichtbar gestufte Leibung. Kräftige Pfeiler mit Sockel, begehbares Deck oben mit Brüstung, Türmchen auf den Pfeilern. Maßstab wie im Stilbild A, nicht schlank.
7. **Verdrehter Turm:** ein gemeinsamer Kern, Geschosse drehen sich gleichmäßig um ihn, jedes Geschoss vollständig.
8. **Himmelsinsel:** umgedrehter Felskegel als Sockel mit gestuften Kanten, darauf eine geschlossene Häusergruppe mit Wegen. Größer als heute, im Maßstab wie Stilbild C.

**Prüfung im Skript (Ausgabe je Modul als Tabelle):**
- Fenster auf Geschoss- und Achsenraster;
- Markisen-Unterkante mindestens 2,2 m;
- kein Körper ohne Auflage;
- obere Ebenen innerhalb der Grundfläche oder auf Konsolen;
- Treppen verbinden Podeste.
Ein Modul mit einem Verstoß wird nicht abgegeben.

**Lieferung R0b:**
- dieselben zehn Module, nach den Regeln neu;
- Blatt „Stilbild gegen Modul“;
- Prüftabelle;
- ein Seitenriss je Wahrzeichen mit Geschosslinien.
Danach zeigt WS0 es Georg erneut.

## Rückmeldung Georg 29.11. (q925/q926) · R0c: Farbmodell falsch, Markisen überall
Georg: „Das wird immer sloppier. Keine Farbvariation, dafür Dauer-Markisen.“ Gilt für die R0b-Module und für die voxelisierten Kenney/KayKit-Pakete (die hat WS0 lokal mit deinem Skript gebaut: `~/kfb-ws0/_src/citypacks_voxel/` auf dem MacBook, Skript `citypack_voxel.py`).

**Ursache (Modell, nicht Parameter):** Das Zusammenfassen gleicher Flächen (greedy merge) verschmilzt viele Blöcke zu einer Fläche einer Farbe. Damit kann es keine Farbe je Block geben; die Normalen-Kachel täuscht nur Kanten vor. Die Palette mit ±14 % Schattierung ist zu flach.

**Referenz (Georg):** three.js-Beispiel `webgl_instancing_dynamic` (Cubescape von oosmoxiecode), https://github.com/mrdoob/three.js/blob/master/examples/webgl_instancing_dynamic.html. Dort hat jeder Würfel seine eigene Farbe: Farbton der Familie, Sättigung zufällig 0,5–1,0, Helligkeit zufällig 0,5–1,0 (HSL), multipliziert mit der Familienfarbe. Dazu eine Kantentextur `edge3.jpg` auf jeder Würfelfläche: helle, weiche Kante, ruhige Mitte. Weiches Umgebungslicht.

**R0c, neues Farb- und Netzmodell:**
1. **Kein greedy merge mehr.** Je Voxel nur die sichtbaren Flächen (innere Flächen weg), jede Fläche eigene UV 0–1 für die Kantentextur.
2. **Farbe je Block als Eckpunktfarbe:** Grundfarbe aus der Bauteil-Familie (Wand, Dach, Rahmen, Ranke …). Darauf zwei Schichten:
   - eine **organische, langsam wechselnde Variation** über Rauschen im Raum (Flecken, Verwitterung, Sonnenseite; ganze Bereiche etwas wärmer bzw. heller);
   - **Variation je Block** in Helligkeit und Sättigung, kräftig wie im Beispiel. Pro Familie als Parameter: Helligkeit ±25–35 %, Sättigung ±20–30 %, Farbton ±3–6°.
   - Ergebnis: sichtbar lebendige Wände wie im Beispiel und in Georgs Stilbildern, nie flache Flächen.
3. **Kantentextur** nach dem Vorbild `edge3.jpg`: eine eigene kleine Textur mit heller, weicher Kante je Blockfläche, als Kachel 0–1 je Fläche.
4. **Kosten:** Sichtbare Flächen ohne Verschmelzen kosten mehr als greedy, bleiben aber klein. Ein 14 × 10 × 9-m-Haus hat bei 1 m etwa 700 sichtbare Blockflächen, also rund 1.400 Dreiecke. Für die Ferne 2 m. Messen und in die Tabelle schreiben.
5. **Markisen:** nur an einem Teil der Läden. Höchstens jedes dritte Haus, nie alle Fenster eines Erdgeschosses, Farbe je Markise verschieden. Ohne Laden keine Markise.
6. **Neu bauen:**
   - die zehn Module R0b mit dem neuen Modell (Architekturregeln bleiben);
   - Suburban, KayKit und die Commercial-Hochhäuser aus den Paketen. Die Quellen liegen im öffentlichen Repo georg-doc/kayfabizarro unter `media/3D_Assets/` (kenney_city-kit-suburban_20, KayKit_City_Builder_Bits_1.0_FREE, kenney_city-kit-commercial_2.1).
   - Industrial weglassen.

**Abgabe:**
- je ein Blatt „three.js-Beispiel (Bildschirmfoto) | Modul nah | Modul 1 m Stadt“;
- Übersicht der Pakete;
- Tabelle mit Dreiecken;
- Prüfung wie R0b, plus Prüfung „keine zwei benachbarten Flächen gleicher Farbe in mehr als 5 % der Fläche“.
