# Brief an den WSA-Patch-Chat (Infinite Rooms) · Raumbaukasten R0: Raumplakat als begehbare Räume, Beweisraum MK-Ultra (WS0, 26.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg 26.11.: Das Raumplakat (Poster, aus dem man in Räume eintaucht, Beleg-Stufen A–D je Aussage) wird zur Oberfläche der Infinite Rooms: Lern-, Quellen- und Rabbit-Hole-Räume. Erstes Beispiel ist der MK-Ultra-Rechercheatlas, danach „Hilfe, ich bin ein Mensch“ (8 Kapitel, 42 Fragen, je 3 Antworten). Es ist ein Baukasten: ein Datenformat, viele Looks (Infinite-Room-Wände, HyperNorm, KFB-Karten, Med-Karten, Medien an der Wand).

**Voxel-Baukasten:** R4 ist technisch angenommen (Bruch aus dem Rissgraphen, ≤ 16,8 ms, 99 Tests). Die Form bleibt REWORK; die letzten Punkte (Ringkurve weicher in den Boden, Oberflächen für Durchstich, Abrieb und Moos) sind notiert. Der Voxel-Baukasten ruht, bis Georg die Form sieht. Dieser Auftrag geht vor.

**CANON_3D §0 (wörtlich):**
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561). → Konzeptblatt dieses Auftrags: `replies/RAUMBAUKASTEN_R0/KONZEPTBLATT.md`.
2. **Bauen nur mit den Kanon-Werkzeugen:** Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`); Figuren, Material und Licht: Proof-Stage-Module. Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:** mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7); dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`; Georg sieht nur Bestandenes.

```
ABSICHT  Der Spieler betritt ein Thema als Raumfolge: das Plakat als Eingangshalle, Türen in die Tiefe, Aussagen mit Beleg-Marke an den Wänden, eine Frage-Wand mit drei Ausgängen. Star ist der begehbare Rechercheatlas.
GENRE    Begehbares Lern- und Quellenarchiv (Drill-Down als Raumfolge), Dungeon-Logik der Infinite Rooms, Multiple Choice als Weggabelung.
OWNER    WSA Patch (Infinite-Rooms-Chat), Zweig wsa-patch/raumbaukasten-r0, aufbauend auf Erlebnis „mensch“ (Kartendungeon) und src/modules/infiniteRooms/.
ZIEL     Raumplakat-Template (Zweig docs/raumplakat-template-r1: README, build.py, mkultra/daten.json, layer.js) · Erlebnis „mensch“ R1/R2 · src/modules/infiniteRooms/core (generator.js) · Washi-Kit src/private/70_HUD/washi_r1 für Tafeln · Sprungziel-Register src/hud/sprungziele.js (Owner WS0).
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Spiel-Gates (Konsole und Shader-Link fehlerfrei, Bildzeit Desktop und Handy, Tests ohne DOM für Vertrag und Generator, fbKanonPruefen vor jedem FB-Beleg) + Beleg als Video über die festen belegVideo-Presets (nie von hinten).
GRENZEN  Ein Datenformat (daten.json des Templates) als Quelle; keine Inhalte erfinden, Texte nur aus den Daten; keine zweite Raum-Engine.
         Keine Downloads ohne Georgs Ja; keine DocCheck-Inhalte im KFB-Zweig.
         Kein Einbau in den Stamm, kein Deploy; Merges entscheidet WS0 mit Georg.
```

**Vertrag `kfb.raumgraph/1` (R0, Georg kann ihn in der Konzeptsitzung noch ändern):**
| Raumplakat (daten.json) | Raumgraph |
|---|---|
| Plakat (`titel`, `map` mit 3 Spalten = Denkräume, `edges`) | Eingangshalle; die drei Spalten sind Flügelgruppen, ihre Kästen sind Türen, die Pfeile sichtbare Wege zwischen Türen |
| Abschnitt (`secs`, 5 Stück; Raumfeld `section`) | Bereich innerhalb der Flügel (Zuordnung der Kammern) |
| Raum (`knoten` bzw. `R`: id, label, parent, kind) | Kammer; `parent` = eine Ebene höher, `kind` = Farbe der Kammer |
| Tür `door` mit `id` | Durchgang eine Ebene tiefer |
| Tür `door` mit `link` | Sprungtür zu einer anderen Kammer (`querverweise` ist optional und im Beispiel leer; der Loader hängt nicht davon ab) |
| Blöcke (`head`, `p`, `list`, `table`, `aussagen`, `img`, `media`, `quellen`) | Tafeln an den Wänden, je Block eine Tafel; `aussagen` mit Beleg-Marke A–D je Zeile |
| `stufen` | Tiefen-Achse: A oben, D unten (Eisberg-Lesart) |
| `tour` | Führungsweg (Reihenfolge der Kammern) |
| neu: Block `frage` (Frage, 3 Antworten, je Antwort Ziel-Kammer) | Frage-Wand mit drei Ausgängen |


**Klarstellungen (Brief-Gate):**
- **Gates:** Das ist eine reine Laufzeit-Lieferung (three.js, kein Blender). Die Proof-Stage-Gates G1–G7 aus CANON_3D §0 Punkt 3 gelten nur für Figuren, Material und Licht, die du benutzt; für die Räume gelten die Spiel-Gates unter FERTIG.
- **Sprache:** Alle sichtbaren Texte im Spiel sind Englisch und laufen über eine Stringtabelle mit Schlüsseln (Tafeln, Frage-Wand, Tür-Beschriftungen, Sprungziel-Name). Der Loader liest Schlüssel. `mkultra/daten.json` ist deutsch: Die englische Stringtabelle entsteht als treue Übersetzung genau dieser Daten, als Übersetzung markiert, ohne neue Aussagen. Georg prüft sie später.
- **Frage-Wand-Probe:** keinen Fragetext erfinden. Die Probe nutzt nur Text, der schon in den Daten steht: Die Frage ist der Titel des Plakats (These), die drei Antworten sind die drei Denkräume des Plakats (Spalten der `map`) mit ihren Titeln, jede führt in die Kammer des ersten Kastens ihrer Spalte. Echte Fragen kommen mit dem Mensch-Buch (Georgs Manuskript).
- **Tafeln:** Washi-Papier aus dem Kit, 1:1, nie über Eigengröße. Sie heißen Tafeln, nicht Karten; „Karten“ nur für echte KFB-Spielkarten. Fehlt ein Tafelteil, geht es als „fehlt im Kit“ an WS0, nicht basteln.
- **Kein zweites Raumsystem:** Die Kammern sind Infinite-Rooms-Kammern, kein neues Szenen-Pack-System. Der Anschluss an den Cockpit-Knoten (V-465) steht nur im Ausblick.
- **Sprungziel:** Du lieferst den Eintrag als Datenobjekt aus deinem Modul (Form wie `FOLD_SPRUNGZIEL`); das Eintragen in `src/hud/sprungziele.js` macht WS0.

**DETAIL**
0. **Absicht spiegeln:** zuerst Absicht und Genre als einen Satz an WS0 zurück.
1. **Inventur (Tabelle):** Was aus Erlebnis „mensch“ (Räume, Generator, Guide, Buchmaschine) und den Infinite Rooms trägt diesen Vertrag schon, was fehlt? Je Baustein: kann, fehlt, Empfehlung.
2. **Mentalmodell (1 Seite):** Wie wird aus dem Graphen ein Raumplan (Kammergröße nach Blockzahl, Türen, Tiefe als Abstieg, Sprungtüren)? Wie liest man Tafeln im Raum (Größe, Abstand, Kamera)? Wie bleibt es leicht (nur die nächsten Kammern geladen)?
3. **POC hinter dem englischen Schalter `roomgraph=r0`** (ohne Schalter bildgleich):
   - Loader für `mkultra/daten.json` nach dem Vertrag (rein, ohne DOM, mit Test).
   - Eingangshalle mit Plakat, drei Flügelgruppen (die Denkräume), mindestens zwei Ebenen Tiefe, Sprungtüren.
   - Aussage-Tafeln mit Beleg-Marke aus dem Washi-Kit, 1:1, lesbar aus der Spielkamera.
   - Eine Frage-Wand (Block `frage`) als Probe mit drei Ausgängen, Text nur aus den Daten (siehe Klarstellungen).
   - Sprungziel „Beweisraum MK-Ultra“ als Datenobjekt (Art `raum`), Eintrag durch WS0.
4. **Ausblick, nur benennen:** Looks (HyperNorm, KFB-Karten, Med-Karten, Medien), Quelle per Markdown/XML oder MCP, Eisberg-Tiefe als endloser Metacube, „Hilfe, ich bin ein Mensch“ als R1 (Georg liefert das Manuskript), Research Atlas (kayfabizarro `research/hidden-cosmology-atlas`) als Quellenschicht.
5. **Belege:** Video Eingangshalle → Tür → Tiefe → Sprungtür zurück (Preset dreiviertel bzw. Seite), Standbild einer Tafel aus Spielentfernung, Bildzeit.
6. **Rückweg an WS0:** Zweig, Commit, Inventur, Mentalmodell, Vertrag als Datei (`kfb.raumgraph/1` mit Beispiel), Tests, offene Punkte.
