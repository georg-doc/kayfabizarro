# Konzeptblatt · Speed-Parcours R0 (WS0, 27.11.2026, nach CANON_3D/KONZEPTBLATT_R1.md)

**Quelle (Georg):**
- V-2318: Stunt-Strecken aus Versatzstücken (Loopings, Steilkurven, Rampen) wie Joyride, rechnerisch verknüpft, möglichst auf dem Gelände, sonst auf Stützen. Chill & Fun mit Fahrhilfe, leichtgewichtig in der Welt.
- Issue #167, Stufe A: Geschwindigkeit spüren, Cartoon statt Neon-Cyber.

**Skizze:** `docs/speed-parcours-r0/INTENT_AND_PLAN.md` (WSA Racer @09b423de) gilt als Streckenfolge.

| Feld | Inhalt |
|---|---|
| `one_sentence` | Diese Szene zeigt eine gebastelte Stuntbahn, die sich den Hang der Startzone hinunterwirft, weil hier jemand aus Spielzeug-Bahnteilen den schnellsten Weg ins Tal gesteckt hat, und der Spieler soll zuerst den Mega-Sprung am Ende sehen. |
| `story` | Fluffs haben Spielzeug-Bahnstücke in den Hang gesteckt und mit Holzböcken abgestützt. Wer oben startet, will unten mit einem großen Satz landen. Man soll Kribbeln vor dem Absprung und Erleichterung bei der Landung fühlen. |
| `image_idea` | Vom Start aus sieht man die Bahn als helles Band den Hang hinab bis zur Sprungschanze und dahinter die breite Landefläche in der Lichtung. |
| `focal` | Start → Gefälle → Steilkurve (Blick dreht mit) → Boost-Feld leuchtet → Loop als Wahrzeichen bzw. Umfahrung → Mega-Sprung → Landung in der Lichtung. |
| `space` | **Vordergrund:** Startrampe und Bahnrand. **Mittelgrund:** Kurve und Loop. **Hintergrund:** Schanze, Lichtung und Wald (`forest=r1b`). **Negativraum:** die Lichtung als Landefläche; dort stehen keine Bäume und keine Props, damit Flug und Landung lesbar bleiben. **Werte:** Fahrbahn hell, Gelände mittel, Wald dunkel, stärkster Kontrast am Boost und an der Schanzenkante. **70/20/10:** Gelände und Wald / Bahn und Stützen / Boost, Loop und Schanze. |
| `palette_roles` | Aus `kfb-cartoon-palette` bzw. der Startzonen-Palette. **Fahrbahn:** Spielzeug-Kunststoff in Creme mit rot-weißen Randsteinen (Joyride-Bordsteine, Island-Worldbuilder-Quelle). **Stützen:** helles Holz in Knete. **Boost:** Akzent Orange-Gelb. **Loop:** Akzentrot. **Gelände** und **Wald** wie Bestand. Schattenfamilie der Startzone. 60/30/10. |
| `color_script` | **Stimmung:** heller Nachmittag (Standard-Rig). **Akzent:** nur Boost, Loop und Schanzenkante. **Verboten:** Neon, Glas, Chrom, Gitterlinien im Cyber-Look, eigene Lichter. **Licht:** das eine Rig, Scheinwerfer des Wagens wie im Spiel. |
| `form_dna` | **Grundformen:** gebogenes Bahnband, Holzbock, Schanzenkeil. **Sekundär:** runder Loop, Randstein-Kette. **Verboten:** dünne, scharfe Metallträger. Kanten gerundet, Bahn leicht unregelmäßig gesteckt (Fugen zwischen Teilen sichtbar). |
| `life_anchor` | Wagen bzw. Ball mit Rauchfahne, Staubstoß bei der Landung, Speedlines bei Höchsttempo. Boost-Feld pulsiert beim Überfahren. Bäume reagieren nur bei echtem Kontakt (V-1227). |
| `material_codes` | Höchstens 3: (1) Bahnteile mit sichtbaren Fugen, in Folge, starr; (2) Holzböcke in Knete, nur unter freistehenden Stücken, in Paaren; (3) Boost-Feld, ein Stück vor dem Loop, pulsiert beim Kontakt. |
| `biography` | **Entstehen:** aus Bahnteilen gesteckt. **Nutzen:** Reifenspuren in der Steilkurve, Abrieb an der Schanzenkante. **Vergehen:** nichts. **Bewachsen:** Gras wächst an den Böcken hoch. **Signatur:** 1 Hero (Loop), 2 Echos (Schanze, Steilkurve). |
| `groups` | (1) Start mit Rampe und Reset-Punkt, Anker Hangkante. (2) Kurve mit Boost und Loop, Anker Hangmitte. (3) Schanze mit Landung, Anker Lichtung des Waldes. |
| `story_beat` | Fahrt: Start, Gefälle, Kurve, Boost, Loop bzw. Umfahrung, Absprung (Kamera hält kurz die Höhe), Landung mit Staub, Auslauf, Checkpoint. |
| `cast` | Spielerwagen (Patch-Car, Bestand) und Gummiball. FrizzleBob nur als Fahrer im Wagen, mit KFB-Augen. |
| `cameras` | Spielkamera (followCam, Sichtfeld wächst mit dem Tempo). Belege: belegVideo-Presets `seite` und `dreiviertel` an Kurve, Loop und Sprung, `totale` von der Seite über die ganze Bahn. Nie von hinten. |
| `reference` | Joyride-Strecken (V-2318), Startzone mit Wald r1b, Kickoff-Wagen-Effekte (Rauch, Staub) als Effekt-Referenz. |

**Bäume an der Bahn (Georg 27.11.):** An der Bahn stehen die patch.gg-Low-Poly-Bäume aus dem Bestand: `src/vendor/lowpoly-trees/` (trees.bin/json, 6 Archetypen × 2 Saaten, MIT). Sie werden geladen wie in `table-diorama/stage/lowpolyTrees.js`. Kein neuer Generator, kein Riesenwald; der Wald `forest=r1b` bleibt Hintergrund.
- **Instanziert in kleinen Gruppen** entlang der Bahn und um die Lichtung. Je Archetyp ein Mesh, Varianten über Saat, Größe, Drehung und Farbton.
- **Lebendig, Cartoon-Bewegung:**
  - Bäume hüpfen aus dem Boden, wenn der Spieler naht: Wachsen aus Höhe 0 mit Vorspannung, Überschwingen und Nachfedern.
  - Kronen atmen bzw. verformen sich: Stauchen und Strecken mit erhaltenem Volumen, je Instanz versetzt, Kronen leicht verzögert gegen den Stamm.
  - Alles über Instanz-Transformation bzw. Shader. Pro Bild wird kein Mesh neu gebaut.
- **Einzelne Kollisions-Bäume** an markanten Stellen, z. B. am Kurvenausgang: einfacher Stamm-Kollider (Kapsel). Bei echtem Kontakt biegt und federt der Baum wie harter Gummi (V-1227) und fällt nie um. Deko-Bäume haben keinen Kollider.
- **Freiraum:** Kein Baum steht im Fahrschlauch oder in der Landezone. Das prüft das Gate unten.

**Gate im Spiel (statt kfb_env, wie V-2329):** Das ist eine Laufzeit-Szene ohne Blender. Es gelten:
- Szenario-Läufer `test/scenario/run.mjs` mit Hash `slice` und `speed=r0`: alle Programme linken (LINK_STATUS), 0 Konsolenfehler.
- **Bodenkontakt:** Jede Stütze steht auf dem Gelände (Abfrage über die Gelände-Höhe, Toleranz 3 cm wie das Vitrine-Gate). Bahnstücke ohne Stütze liegen bündig im Gelände.
- **Freiraum:** Bäume in einem Schlauch um die Bahn und in der Landezone über die vorhandene Freiflächen-Liste `src/world/keepout.js` (`KEEPOUT`, `inKeepout`), die der Verteiler schon nutzt. Keine Bahn durch Bäume.
- Bildzeit Desktop und Handy, Schalter aus und an am gleichen Ort.
- Danach der blinde Kritiker nach Prüfmatrix §5.
- FB-Bilder nur im Spiel-Look mit Augen.
