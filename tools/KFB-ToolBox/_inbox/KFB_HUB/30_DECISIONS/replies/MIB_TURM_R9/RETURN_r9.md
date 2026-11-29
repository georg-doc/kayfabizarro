# B40 r9 · Effekt-Anker für Landung und Tür (Georg 24.11.: „bau die Anker schon mal ein“; WS0-Bestellung Turm r9)

**Datei:** `_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r9.glb`, sha256 `8a1b4d9ea9a9bc29d0e7d84a83e6de78b665783d0e156e4de155620ed96b46d1`.
- Dieselbe r8-Fassung (Tür, Führung, HyperNorm-Zonen, Clips), nur ergänzt um sechs leere Knoten unter `KFB_BlobCorp`. Es gibt keine neue sichtbare Geometrie.
- Skript `scripts/b40_tower_r8.py` (Abschnitt 7b), Bericht `data/b40_tower_Eye.r9.json`.
- Gate wie r8: offene Kanten 0, Durchdringung in beiden Clips 0.
- Prüfbild `renders/r8/b40_r9_effekt_anker.png`: Risslinien orange, Landering blau, nur zur Ansicht.

**Gedacht für Georgs Ablauf:**
1. Der Turm fliegt an.
2. Beim Aufsetzen wachsen Kristalle aus dem Boden.
3. Glühende Risse brechen um die Tür auf.
4. Die Hubtür fährt hoch, die Agenten kommen heraus.
5. Die Risse verglühen, die Kristalle sinken zurück.

## Risse (`extras.kfb`, art = riss)
- Jede Linie ist gezackt und auf die Fassade projiziert.
- `punkte` liegen 1 cm vor der Fläche, dazu `normalen`. Raum: `KFB_BlobCorp` in glTF-Achsen (x, y oben, z vorn).
- Der Knoten sitzt am ersten Punkt. Die Linien brechen vom ersten zum letzten Punkt auf.
- Vorschlag: Breite 0,06 u; Startzeiten stehen je Knoten unter `start_vorschlag_s`.

| Knoten | Lage | Punkte | Länge (u) | Start-Vorschlag |
|---|---|---|---|---|
| `KFB_Riss_Links` | Pfeilerfront links neben der Laibung, unten → oben | 19 | 5,51 | 0,00 s |
| `KFB_Riss_Rechts` | Pfeilerfront rechts, unten → oben | 19 | 5,52 | 0,05 s |
| `KFB_Riss_Sturz` | Front über der Tür, unter dem Schild, links → rechts | 15 | 4,50 | 0,25 s |
| `KFB_Riss_Ast_L` | Abzweig links unten nach außen | 6 | 0,64 | 0,15 s |
| `KFB_Riss_Ast_R` | Abzweig rechts oben nach außen | 5 | 0,60 | 0,20 s |

- Die Linien laufen über glatte Fassadenstreifen.
- Nur an den Sockelstufen unten springt die Tiefe um bis zu 0,21 u; dort klettert der Riss über die Kante.

## Landung (`KFB_Landung_Ring`, art = landung)
- Der Knoten sitzt in der Bodenmitte.
- `punkte_fuss`: 24 Punkte am Fußumriss des Turms auf Bodenhöhe. Vor der Tür zählt die Türebene als Fuß.
- `punkte_ring`: dieselben 24 Punkte, 0,4 u nach außen versetzt.
- `kristall_band_u`: 4,80–6,20 vom Mittelpunkt, Vorschlag für das Band, in dem die Kristalle wachsen.
- `gasse_frei`: x −2,3…2,3 vor der Tür freilassen, die Agenten laufen dort. Die Ring-Punkte vor der Tür stehen unter `ring_indizes_vor_der_tuer`.

**Farb-Vorschlag** (aus der Turm-Palette, Georg zweifelt an Lila):
- Kristalle dunkel-glasig mit dem kühlen Blau des Leuchtrands.
- Risse orange wie die Glühkugel.

**Nicht geprüft:** im Spiel. Die Effekte selbst baut WS0 bzw. WS1.

**Name:** Die Datei ist byte-gleich mit der vorab gebauten `game.r8b.glb`, die nur lokal liegt und nicht geliefert wurde. Deshalb steht im Wurzel-extras-Text noch „r8b“. Maßgeblich ist der Name r9.
