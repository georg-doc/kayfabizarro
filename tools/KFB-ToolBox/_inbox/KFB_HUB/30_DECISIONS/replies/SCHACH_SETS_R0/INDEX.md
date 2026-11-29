# Schach-Sets R0 - Index

Stand 26.11.2026. Nur CC0/gemeinfrei sind Empfehlung; andere stehen zur Info (Spalte Lizenz). Lizenz woertlich wie die Quelle sie nennt (ueber den Asset-Suchdienst; OpenGameArt blockt automatische Abrufe, dort ungeprueft).

| Set | Quelle | Lizenz | Figuren | Polygone | Formate / Groesse | lokal? | Charakter |
|---|---|---|---|---|---|---|---|
| KFB-Primitiv-Satz (chess-set.js, selbst gebaut) | table-diorama/donor/patchworld_r3/chess-set.js (im Spiel-Repo, game/integration-r2) | Eigener Code im Repo, kein Fremd-Asset | alle 6 Typen, beide Farben (Farbsatz frei) | ca. 1-2k je Figur (Zylinder/Kugel/Kegel/Torus) | JS-Builder (three.js), 7,5 KB | JA: ~/kfb-ws0/schachsets-wt/table-diorama/donor/patchworld_r3/chess-set.js | simpel, KayKit-Sprache (rund, klobig); Dame/Springer sehr schlicht, gut fuer Augen und Brauen auf dem Rumpf |
| Poly Haven - Chess Set (Riley Queen) | https://polyhaven.com/a/chess_set | CC0 | 32 Figuren plus Brett, schwarz und weiss | 76.920 | glTF/blend/FBX/USD, 1k-8k; glTF 1k Paket 6,7 MB | nein | realistisch, Marmor, ornamental; kaum Charakter |
| 3D Assets - Classic chess starting position (Chess Set and Board) | https://3dassets.dev/assets/classic-chess-essentials-starting-positi-a640af16-starter-scene | CC0 | 32 Figuren auf Brett (Startaufstellung), 6 Formen geteilt; Einzelfiguren auch einzeln (Battlement-Turm, Coronet-Dame, Sculpted-Springer, Cross-Finial-Koenig) | 16.340 gesamt (Turm 1.128, Dame 1.960, Springer 1.092, Koenig 1.304) | GLB, 343 KB | nein | Low-Poly, eigenwillige Formen (Zinnenturm, Krone); KI-erzeugt laut Quelle (Tag ai-generated); mittlerer Charakter |
| 3D Assets - tiny chess set (Prison Complex Builder) | https://3dassets.dev/assets/prison-complex-builder-tiny-chess-set-194d7033 | CC0 | 32 Figuren auf 24-cm-Brett, alle 6 Typen | 10.260 | GLB, 492 KB | nein | realistisch/klassisch, kompakt; KI-erzeugt laut Quelle |
| Grab3D - Chess Set | https://grab3d.com/models/toys/chess-set/ | CC0 | Holzbrett, helle und dunkle Figuren in Startstellung (Staunton) | nicht angegeben | GLB/FBX/blend/USDZ/OBJ; GLB 1,5 MB | nein | Staunton, schlicht; wenig Charakter |
| Grab3D - Chess Knight (Einzelfigur) | https://grab3d.com/models/toys/chess-knight/ | CC0 | nur Springer | nicht angegeben | GLB/FBX/blend/USDZ/OBJ; Groesse nicht abgefragt | nein | Springer-Kopf als Charakter-Kandidat |
| BlenderKit - Wooden Chess Set (Demz Assets) | https://www.blendkit.com/asset-gallery-detail/0cae1fba-480b-4224-a9ef-3f7deff026a8/ | Royalty Free (BlenderKit, NICHT CC0) | Set, Staunton | 24.470 | blend/GLB | nein | Staunton, realistisch |
| BlenderKit - Einzelfiguren King/Queen/Rook (Aditya C) | https://www.blendkit.com/asset-gallery-detail/9661b88b-2112-4dd4-a2c6-1d952f3d970e/ | Royalty Free (BlenderKit, NICHT CC0) | einzeln: King 850, Rook 690, Queen 962 Polygone | 690-962 je Figur | blend/GLB | nein | low-poly, schlicht |
| OpenGameArt - Chess Set / Low Poly Chess Set / Scifi Chess set / Colorful Chess Pieces / Abstract Chess Pieces | https://opengameart.org/content/chess-set (weitere: /content/low-poly-chess-set, /content/scifi-chess-set, /content/colorful-chess-pieces, /content/abstract-chess-pieces) | UNGEPRUEFT: Seite liefert HTTP 403 an automatische Abrufe; CC0 nicht bestaetigt | unbekannt | unbekannt | unbekannt | nein | Scifi, Colorful und Abstract koennten Charakter haben, ungesehen |
| Zetabots Chess (System76), Roboter-Figuren auf Wikimedia Commons | https://commons.wikimedia.org/wiki/File:Zetabots_chess_King_-_M3LVIN_v1.stl | CC BY-SA 4.0 (NICHT CC0) | Koenig, Dame, Turm, Springer, Bauer als Roboter (je eine STL-Datei) | nicht angegeben | STL | nein | STARK charaktervoll (Roboter mit Namen), aber nur CC BY-SA |
| KayKit Board Game Bits (EXTRA/Patreon-Stufe, enthaelt Schach) | URL nicht geprueft (KayKit-Seite; im Repo-Code steht nur "bezahlte EXTRA-Stufe") | KayKit-Lizenz (CC0), aber Schach-Teile nur in der bezahlten Stufe; Quelle: docs/PACK_GAPS.md im Repo | Schach nur in bezahlter Stufe | unbekannt | glTF/FBX/OBJ | Teilweise: freie Stufe liegt in Dropbox (3D Assets/KayKit_BoardGameBits_*), enthaelt KEIN Schach; Dateien dort zeigen Groesse 0 Byte | chunky, rund; passt zum KFB-Look |

Vorschaubilder (Quell-URLs) stehen in `index.json` (Feld `preview`). Sammelbild der Vorschauen: `web_vorschauen.jpg`.

Hinweis: Ein Set mit fertigem Charakter UND CC0 gibt es in dieser Suche nicht. Charakter-Kandidaten sind die Roboter-Figuren (CC BY-SA, nicht CC0) und die 3D-Assets-Figuren (Zinnenturm, Krone, CC0, KI-erzeugt).

## Lokal gerendert
Nur der KFB-Primitiv-Satz liegt lokal vor (Kontaktbogen `schach_lokal_kontaktbogen.jpg`: Knete, Kristall, Referenz). Kein Rost/Verfall-Material im Spiel-Code gefunden, daher keine Rost-Zeile. Gerendert in Chromium mit Software-Renderer (kein GPU, daher ohne GPU-Lock). Worktree: ~/kfb-ws0/schachsets-wt (Harness-Kopie in `harness/`).

## Part B (HyperNorm)
`hn_kontaktbogen.jpg`: Turm, Koenig, Laeufer (runde Primitive), Lebkuchenhaus, Automat, Laterne (Spiel-Assets). Haut = SKIN_VS/SKIN_FS aus MindSphere.jsx, Textur = createEngine mit hnkern=1 (Engine lief, 127 Bilder). Die Haut ist die Kuppelhaut: Rand-Glut und Russ unten gehoeren dazu. GLB-Modelle sind nur glatt geschattet, nicht neu gerundet. UVs sind zylindrisch projiziert (nur Abbildung, kein neuer Shader).

## Runde 2 (GPU, Apple M1 Max, unter lockf)
Vier Sets lokal unter `quellen/` (Groessen und Lizenz passen zur Liste). Kontaktboegen je Set: `schach_grab3d_`, `schach_classic_`, `schach_tiny_`, `schach_polyhaven_kontaktbogen.jpg`; Vergleich in Knete: `vergleich_alle_sets_knete.jpg`; HyperNorm-Tuerme: `hn_kontaktbogen_gpu.jpg`; Einzelbilder in `einzelbilder_gpu/`.
Charakter: Grab3D und Poly Haven sind klassische Staunton-Figuren mit echtem Pferdekopf, in Knete sehr gut lesbar. Classic (3D Assets) hat die eigenwilligsten Formen (Zinnenkrone, Kronen-Dame, Pferdekopf), Laeufer und Springer lesen sich aber schwach. Tiny sind nur Zylinder, Kugel, Kegel und ein Block, die Figuren sind kaum zu erkennen. Der Springer ist bei Grab3D und Poly Haven der beste Traeger fuer Augen und Brauen.
