# Garage R3 · Konzept: Boxengasse mit Fahrzeug-Monitor (WS0, 29.11.2026, Georg)

Georg 29.11.: „Die Cars können wir auf einem In-Game-Monitor (wie die ECHO-Tafel im Aquarium) als Slider mit Hero-Shots zur Auswahl zeigen, wie eine Werbe-Broschüre. Select lässt das Car neben dem Monitor mit Beam-Shader erscheinen; erstmal Effekseer ‚Golden Rise‘ um das materialisierende Car. Möglichst modular fürs Finetuning. Als Ort die Kenney-Boxengasse aus dem Racing Kit als Voxel-Modell.“ Ersetzt die Garagen-Vitrine R1d/R2 (Georg 25.11.: Gestaltung Fail).

## Bestand, der genutzt wird (nichts neu erfinden)
| Teil | Bestand |
|---|---|
| Monitor-Look | Garagen-Pult R1f „dunkel wie die ECHO-Tafel“ (fast schwarz, Bernstein #e8a640, Mono, dezente Scanlines; Georg PASS über Kritik) |
| Fahrzeugbilder | Fahrzeug-Hero-Shots von WSB (`50_BLENDER/HERO_R1/out/fz_*`, `hero` 2400 × 1600, Spiel-Standardfarbe, gültig) |
| Fahrzeugliste und Laden | `RACER_IDS` und `racerVitrine` (lädt nur das gezeigte Modell), heute in `garageVitrine.js` |
| Erscheinen | Effekseer-Schicht im Spiel (`src/vfx/effekseerSchicht.js`), Effekt „Golden Rise“ (patch.gg/patch/effekseer, schon im Portal-Sprung R2 genutzt) |
| Materialisieren | Hologramm-Shader „Basic Hologram“ (Daniel Ilett, CC0; Patch-TSL-Port in `50_BLENDER/GARAGE_R1/quelle_patch_hologramm/`) |
| Ort | Kenney Racing Kit (CC0): Boxengasse als Voxel-Modell von WSB im Farbmodell der Voxel-Stadt (Hausfarbe je Teil, ruhige Variation) |
| Bedienung | Taste I (einzige Interaktionstaste), Pfeile bzw. Wischen am Handy |

## Ablauf im Spiel
1. FB steht vor dem Monitor in der Boxengasse, **I** öffnet die Broschüre.
2. **Monitor:** großes Hero-Bild des Fahrzeugs, Name, links/rechts blättern (Pfeile, A/D, Wischen); daneben kleine Vorschau der Nachbarn. Nur Felder, die es im Fahrzeug-Register gibt; keine erfundenen Werte.
3. **I wählt:** Neben dem Monitor auf dem Stellplatz steigt Golden Rise auf; das Fahrzeug baut sich darin mit dem Hologramm-Shader von unten nach oben auf (etwa 1,2 s), wird dann fest und ist fahrbereit (wie heute „Auto rufen“).
4. Ein anderes Fahrzeug wählen: Das alte löst sich umgekehrt auf, das neue erscheint.

## Modular fürs Finetuning
- Eine Datei `src/data/garage/garage_r3.json`: Stellplatz, Monitor-Position und -Größe, Effekt-ID, Effekt-Größe und -Farbe, Shader-Farbe, Zeiten (Aufbau, Halten, Abbau), Kamera beim Auswählen.
- Effekt und Shader sind austauschbar (andere Effekseer-Effekte, anderer Beam-Shader), ohne Code zu ändern.
- Schalter `garage=r3`; ohne Schalter bleibt die heutige Vitrine.

## Reihenfolge
1. **WSB:** Kenney Racing Kit aus dem Bestand prüfen (kayfabizarro bzw. Kits auf dem Mac mini). Wenn er fehlt, holt WS0 Georgs Ja zum Download (kenney.nl, CC0). Dann Boxengasse als Voxel-Modul mit Stellplatz und Monitor-Wand, Bilder mit FrizzleBob und einem Fahrzeug als Maßstab.
2. **WS0:** Monitor-Broschüre, Auswahl und Erscheinen mit Golden Rise und Hologramm-Aufbau hinter `garage=r3` im Starthub, Video aus fester Kamera (vorn und schräg), dann Hub-Frage.
3. **Später:** VFX und Shader feinjustieren (Georg).

## Backlog
- **Himmelsaugen R2:** aus dem Starthub genommen (Georg 29.11.); Konzept für Leistung überarbeiten (heute 168.000 Dreiecke für fünf Augen): ein Mesh mit Instanzen, Detailstufen, in der Ferne Sprites; erst dann wieder einbauen.
