# WS0 → WSB · Köln-Voxel R0: die vorhandene OSM-Stadt Dom/Zentrum als Voxel-Stadt (29.11.2026, Georg)

Georg: „Lass uns die bestehende OSM Cologne als Voxel-City umsetzen.“ Bestand ist das OSM City Lab im Repo kayfabizarro (`tools/osm-city-lab`, Ausschnitt `dom-zentrum-v0`). Register: V-306 (Köln echter Maßstab 1:1), V-708 (echte Stadtviertel als vorbereitete Zonen, zuerst Köln Dom/Zentrum), V-736 (nie platt eingestampfte OSM-Zonen; Einbettung später über die prozedurale Logik).

## Eingabe
In Dropbox liegt für dich `KFB_HUB/50_BLENDER/KOELN_VOXEL_R0/eingang/`:
- `normalized.json` (`kfb.osm-city.normalized.v0`): lokale Meter um 50.942° N / 6.96225° O, x Ost, z Nord, y hoch. 2,28 × 2,12 km mit 6.351 Gebäuden (Grundriss plus OSM-Tags wie building:levels, height, roof:shape, building:part), 5.236 Straßen, 456 Flächen (Parks usw.), 6 Gewässerlinien (Rhein, Kanal);
- `DESIGN_CONTEXT.json`, `SOURCE_SPEC.json`, `PROVENANCE.json`, `CREDITS.md` (OSM/ODbL; Credit-Zeile mitführen);
- `OSM_CITY_LAB_README.md`.

## Ziel R0
Die echte Kölner Innenstadt als Voxel-Spielzeugstadt im Farbmodell von Voxel-Stadt R0c. Wiedererkennbar (Dom, Rhein, Ringe, Hohenzollernbrücke falls im Ausschnitt), aber im KFB-Look: Farbe je Block, organische Variation, weiche Kanten.

## Regeln
1. **Maßstab 1:1** (V-306). Voxel 1 m im Kern (etwa 400 m um den Dom), 2 m im Rest des Ausschnitts. Beides als Parameter.
2. **Gebäude:**
   - Grundriss auf das Raster;
   - Höhe aus `height` bzw. `building:levels` × etwa 3,2 m, sonst ein plausibler Standard je Gebäudeart;
   - Geschossraster und Fensterachsen nach deinen R0b-Regeln;
   - Dachformen aus `roof:shape` (flat, gabled, hipped, …), sonst flach mit Brüstung.
3. **Dom als Wahrzeichen:**
   - aus den `building:part`-Teilen (Türme, Schiff), Türme mit Spitzen;
   - dunkler Sandstein bzw. Grau mit eigener Variation;
   - darf feiner sein (0,5 m), wenn es lesbar bleibt.
4. **Farben:** je Gebäude eine Hausfarbe aus einer Köln-Palette (Sandstein, Ziegelrot, Putz in Ocker, Rosa und Hellgrau, Schiefer- und Ziegeldächer), plus Variation wie in R0c. Markisen höchstens an Läden im Erdgeschoss, sparsam.
5. **Boden:**
   - Straßen als helle Flächen, Parks grün, Rhein als Wasserfläche;
   - alles flach als Grundplatte je Kachel, damit es später in die Welt eingebettet werden kann (V-736). Kein eigenes Gelände bauen.
6. **Kacheln:** 200 × 200 m je GLB, mit Kachel-Index im Namen, Ursprung an der Kachel-Ecke. Instanzen bzw. Wiederverwendung, wo Gebäude gleich sind.
7. **Budget je Kachel:** Kern höchstens 250.000 Dreiecke, Rest höchstens 120.000. In die Tabelle schreiben; wenn es nicht passt, Voxelgröße erhöhen und sagen.

## Lieferung R0
- Kacheln des Kerns um den Dom (etwa 4–6 Kacheln) plus eine Übersicht des ganzen Ausschnitts in 2 m.
- **Bilder:**
  - Drohne über Dom und Rhein;
  - Straßenblick auf Domplatte bzw. Hohe Straße aus Augenhöhe mit FrizzleBob (Knete, KFB-Augen) als Maßstab;
  - Totale des ganzen Ausschnitts.
- **Tabelle:** Kacheln, Gebäude, Dreiecke, Dateigröße.
- **Skript bzw. Rezept**, das jeden OSM-Ausschnitt im Format `kfb.osm-city.normalized.v0` so umsetzt (Hürth und Ehrenfeld liegen im Lab auch vor).
- Bündel mit sha256.
- WS0 macht daraus die Hub-Frage.

## Rückweg
Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0: Bündel, Pfade, Zahlen. Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.

## Nachtrag 29.11. · Georg q937: Richtung stimmt, als Nächstes der Dom als Detail-Wahrzeichen
Der Dom steht auf Augenhöhe heute als flache Kulisse da (Grundriss fehlt in OSM, nach Maßen gebaut). Bitte als eigenes Wahrzeichen-Modell neu, ohne OSM:
- **Maße nach Veröffentlichung:** Länge 144 m, Breite 86 m, Türme 157 m.
- **Gliederung:**
  - Westfassade mit zwei Türmen (gestufte Geschosse, Maßwerk-Fenster als Nischen, Turmhelme durchbrochen);
  - fünfschiffiges Langhaus;
  - Querhaus mit Fassaden;
  - Chor mit Kapellenkranz.
- **Gotische Details, die den Dom ausmachen:**
  - Strebepfeiler und Strebebögen ums Langhaus und den Chor;
  - Fialen auf den Pfeilern;
  - Wimperge über den Portalen;
  - Maßwerkfenster;
  - Dachreiter (Vierungsturm);
  - die drei Westportale.
- **Voxelgröße:** am Dom 0,5 m (feiner als die Stadt), sonst wird er zur Kiste. Budget höchstens 400.000 Dreiecke, gern mit zwei Detailstufen (nah 0,5 m, fern 1 m).
- **Farbe:** dunkler Sandstein bzw. Grau mit Farbe je Block und organischer Verwitterung (oben dunkler, Wetterseite fleckiger); Dach Schiefergrau; keine Glanzpunkte.
- **Bilder** wie R0: Domplatte auf Augenhöhe mit FrizzleBob, Drohne, Seitenansicht mit Strebewerk. Dazu ein Vergleich mit dem R0-Dom aus derselben Kamera.
- **Einbau:** als Ersatz in Kachel Dom, gleicher Ursprung, gleiche Achsen.

## Nachtrag 29.11. · Georg q942 zum Dom R1: TUNE „weniger düster“
Form und Gliederung bleiben. Nur Farbe und Helligkeit:
- **Stein heller:** heller, warmer Sandstein (Ocker bis Hellgrau) statt dunkler Schwärze; Verwitterung nur als leichte Flecken oben und auf der Wetterseite, nicht als Gesamtdunkel.
- **Dach:** Schiefergrau mittel, nicht fast schwarz.
- **Kontrast über Licht, nicht über Schwarz:** Tiefe kommt aus dem einen Licht-Rig (Nischen, Strebewerk werfen Schatten), die Grundfarbe bleibt hell.
- **Bilder:** dieselben drei Kameras wie R1, dazu R1 und R1b nebeneinander aus derselben Kamera.
- Bündel mit sha256, Eingang in `50_BLENDER/STATUS.md` bestätigen; Meldung mit Block FÜR GEORG.
