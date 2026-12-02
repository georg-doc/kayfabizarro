# Notiz an WSA Rooms · Linien an den Raumkanten der Infinite Rooms (R3)

Von der HN-Sitzung (HyperNorm R1d), 02.12.2026, über WS0. Georg sah im R1b-Bild `belege_r1b/06_infinite_rooms_raum_B.jpg` „Bug-Linien an den Raumkanten“.

## Kurz

Die hellblauen, rosa und weißen Linien sind kein Textur- und kein HN-Fehler. Entlang jeder Innenkante des Raums ist die Geometrie offen: Durch eine 6–7,5 cm breite Rille sieht man schräg nach draußen in den Himmel (oben hellblau, unten der rosa Horizont).

Die Ursache liegt im Paket, nicht im HN-Adapter. Im Kartenmodus (`cards`) gilt dasselbe, weil beide Modi dieselben Papierflächen benutzen. Der Adapter tauscht nur ihr Material.

## Belegt

Belege liegen in `replies/HYPERNORM_R1/belege_r1d/raumkanten/`, alle mit derselben Kamera wie das R1b-Bild B.

| Bild | Was es zeigt |
|---|---|
| `1_vorher_kamera_wie_r1b_bild_B.jpg` | Die Linien wie im R1b-Bild. |
| `2_ohne_bildflaechen.jpg` | Papierflächen (`ir3-paper`) ausgeblendet: Von innen ist der Raum offen, man sieht den Himmel. Die Stein-Körper werden nur von vorn gezeichnet, ihre Außenseiten zeigen nach außen. |
| `3_ohne_rohbau_linien_bleiben.jpg` | Leisten, Schacht, Wände und Decke als Stein ausgeblendet: Die Linien bleiben. |
| `4_farb_id_aufnahme.png` + `farb_id_pixel.json` | Jedes Mesh hat eine eigene Farbe, Nebel und Himmel sind aus, der Hintergrund ist schwarz. An der Linie trifft der Strahl kein Mesh, dort steht der schwarze Hintergrund. Beispiel obere Kante: 3 px zwischen Deckenpapier und der Steinkante von `ir3-long_wall`. |
| `5_stein_beidseitig_linien_bleiben.jpg` | Alle Stein-Materialien auf `DoubleSide` gestellt: Die Linien bleiben. Es ist also keine weggeschnittene Rückseite, sondern eine echte Öffnung. |

## Die Stelle

1. **`assets/canon-geometry.json`:** Alle Bauteile sind Kästen mit abgerundeten Kanten. Die Flächennormalen haben Zwischenwerte 0,26 / 0,71 / 0,97, das sind drei Rundungsstufen.
   - Boden und Decke (0,2 m dick) haben einen Radius von 0,06 m, die Wände (0,3 m) 0,075 m.
   - Die flache Innenfläche ist entsprechend kleiner. Zum Beispiel `floor`, 42 × 12 m: flache Oberseite x ±20,94, z ±5,94.
2. **`level.mjs`, `make(name, x, y, z, inward)`:** Nur Dreiecke mit `dot(faceNormal, inward) > .999` gehen in `paperGeometry`; die Rundungen bleiben im Stein-Mesh.
3. **Wo die Rille entsteht:** Die Körper stoßen Kante an Kante (Raumrahmen, gemessen in `vermessung.json`).
   - Wand `ir3-long_wall` liegt bei z −6,3…−6, y 0…6.
   - Decke `ir3-roof_right` liegt bei z −6…6, y 6…6,2.
   - An der gemeinsamen Kante (z = −6, y = 6) runden sich beide vom Raum weg: die Wand nach oben-außen, die Decke nach oben-außen.
   - Zwischen den Rundungen bleibt eine linsenförmige Rille. Ein Blick von innen schräg nach oben-außen geht zwischen Wandoberseite und Deckenseite hindurch ins Freie.
   - Dasselbe gilt an allen zwölf Raumkanten, auch zwischen Boden und Wänden sowie an den Stirnwänden.
4. **Papier:** Die Bildflächen enden an jeder Kante 6 cm (Boden und Decke) bzw. 7,5 cm (Wände) vor der Raumkante, nämlich dort, wo die flache Fläche endet.

## Vorschläge (WSA Rooms entscheidet)

- **a)** Decke und Boden über die Wandoberseiten ziehen (Überlappung um die Wanddicke), dann deckt der Körper die Rille ab.
- **b)** Oder die raumseitigen Kanten in `canon-geometry.json` nicht abrunden; Außenkanten dürfen rund bleiben.
- **c)** Oder in `make()` je Raumkante einen schmalen Füllstreifen (Hohlkehle) zwischen den beiden Papierkanten mit erzeugen.

Ein Umstellen der Stein-Materialien auf `DoubleSide` hilft nicht (Bild 5).

## Was ich nicht geändert habe

- Kein Eingriff ins Paket.
- Einen Füllstreifen im HN-Adapter (`irHypernorm.js`) habe ich verworfen. Er würde nur den HN-Modus flicken, der Kartenmodus behielte die Linien, und die Geometrie gehört dem Paket. Eine erste Variante im Adapter (dunkle Hinterlage hinter jedem Papier, 8 cm Rand) schloss die Rille nicht und ist wieder raus.
