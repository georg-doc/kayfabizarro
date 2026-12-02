# Schattensaum · Mentalmodell R1 · 02.12.2026

Auftrag: Georg „fang mit dem Schattensaum an“ (V-2579). Ein Dokument für alle Ursachen, alle Fixes und den Stand im Stamm.
Quellen: Register (V-203 bis V-2579), WS0-Gedächtnis, SOP-Baum, Code. Nur gelesen, nichts gebaut.
Stamm = `game/integration-r2` @698c1bc4 (02.12., 03:25). Spielstand = `SLICE1_HASH` (`src/siteHash.js`: `TESTFAHRT_HASH` + `SLICE1_SCHALTER`).

## 0 · Kurz

- „Schattensaum“ ist kein Fehler, sondern ein Wort für mindestens sechs verschiedene Mechanismen.
- Fast alle neueren hellen Linien haben dieselbe Form: **ein schmaler Streifen unverdunkelter Boden zwischen zwei dunklen Flächen.** Das Auge liest ihn als hell, obwohl er nur „normaler Boden“ ist.
- Der jüngste Fall (Bühne, V-2541) ist auf einem Zweig behoben, aber nicht im Stamm. Die Startzone hat den alten Code geerbt. Darum sah Georg ihn in q1001 wieder („krasser geworden“).
- Es gibt keine automatische Prüfung in der Spielwelt. Das in V-440 versprochene Gate G6 „Schattensaum“ existiert nicht.

## 1 · Mentalmodell: Wie eine Linie am Fuß entsteht

Grundsatz: Am Fuß treffen drei Dinge aufeinander: das Objekt, der Boden, und die Abdunklung (Sonnenschatten, Kontaktschicht, Fuß-Verlauf).
Eine **helle** Linie entsteht, wenn zwischen zwei dunklen Dingen eine Lücke bleibt oder wenn eine Schicht heller ist als der Boden.
Eine **dunkle** Linie entsteht, wenn zwei Abdunklungen sich überlagern oder eine Schicht auf das Objekt malt.

### U1 · Schattenkarte hebt den Schatten vom Fuß ab (Peter-Panning)
- **Bild:** heller Saum zwischen Objektfuß und Wurfschatten. Stärker bei kleinen, unten runden Teilen.
- **Fälle:** V-203 (Auto schwebt, abgelöster Schatten), V-392 (Selbsttest Spalt 0), V-440 (B28-Bogen Tomate/Käse).
- **Ursache:** three.js schreibt per Vorgabe Rückseiten in die Schattenkarte. `normalBias` hebt jeden Bodenpunkt um 1,5 Texel an. Bei großem Schattenkasten ist der Texel groß, und unter runden Böden liegt der angehobene Punkt im Teil und gilt als beleuchtet. Der Selbsttest von V-392 prüfte nur eine 0,5-m-Kugel.
- **Fix:** `kfb-stage-light.v1.1.js` (V-440): Vorderseiten werfen (`castFrontFaces`), enger Kasten (`fitAround`), Bias aus Texel abgeleitet, `measureShadowSeam` und `selfTest` mit 0,1/0,3/1/6 m.
- **Im Stamm:** ja. `M1World.jsx` importiert v1.1 (Z. 161) und ruft `castFrontFaces` jede Sekunde (Z. 1528).
- **Aktiv in SLICE1:** ja (immer an).
- **Rest-Risiko:** In der Endlos-Welt ist der Kasten mindestens 16·K m Radius um den Spieler (K ≈ 0,65), plus Schattenlänge (`M1World.jsx` RIG.fit). Bei 2048er Karte ist der Texel ≥ ca. 1 cm, `normalBias` ≥ ca. 1,5 cm, bei tiefer Sonne mehr. Der Selbsttest läuft nur in der Bühnen-Szene `#stage` (`test/light.mjs`), nie in der Spielwelt. Ob U1 im Spiel heute sichtbar ist, ist **nicht gemessen**.

### U2 · Kontaktlinie an der falschen Kante (Lücke)
- **Bild:** heller, gerader Strich direkt am Fuß, über die ganze Breite. Daneben der dunkle Saum.
- **Fälle:** V-2541 (Bühne Whispering Arches, rosa-weißer Strich vor der Stufe), V-2577 und V-2578/q1001 (Startzone, „Schattensaum krasser“).
- **Ursache:** `kontaktSaum` (`src/world/starthub/kontaktSaum.js`) dunkelt von der Kontaktlinie nur `unter` = 12 cm nach innen ab (Z. 28). Die Linie lag an der Vorderkante des Kollisionsquaders `COL_boden` (z 3,638). Die sichtbare Stufe steht 13 cm dahinter (z 3,508). Rechnerisch bleibt rund 1 cm Boden ohne Abdunklung; im Bild drei Pixelzeilen mit RGB 187/45/127 neben dem Saum mit 100/23/77. Das Saum-Material kann nur abdunkeln; mit abgeschaltetem Hausschatten bleibt der Strich. Also kein Schatten- und kein Z-Fighting-Fehler.
- **Fix:** R1c, Kontaktlinie per Strahl 4 cm über dem Platz gegen das sichtbare Netz (LOD1). Commit `2abeea8d` auf `ws0/buehne-arches-r1`, Prüfung `test/_buehne-arches-saum.mjs`. Derselbe Code liegt auf `ws0/ladebuehne-r1` @2e06b1f2.
- **Im Stamm:** nein. Die Bühne ist gar nicht im Stamm. `origin/ws0/buehne-arches-r1` steht auf R1b @fccd2ce2 **ohne** den Fix; `2abeea8d` ist nur lokal. `ws0/startzone-r1` @7ed9be57 hat den alten R1b-Code (`z1 = COL_boden`, ArchesWirt Z. 49). Das sind Georgs q1001-Bilder.
- **Aktiv in SLICE1:** nein (Bühne nicht drin). Dieselbe Fehlerklasse ist aber im Stamm offen: `kontaktSaum` an der Garage nimmt den Umriss aus Hand-Daten (`GARAGE_FUSS`, `garageVitrine.js` Z. 91), `kontaktObjekt` aus der Weltbox (`kontaktSchatten.js` Z. 50), `MindSphere.jsx` aus dem Radius. Keiner misst die sichtbare Kante.

### U3 · Kontaktschicht ist heller als der Boden (oder legt einen Belag)
- **Bild:** grauer oder brauner Film, nachts und auf dunklem Biom sogar heller als der Boden. Oder ein Ring heller Teilchen am Fuß.
- **Fälle:** V-1701 (Schatten fragmentarisch, 5–6 Einzellösungen), V-1426 R4 (Stamm wird greller statt dunkler), V-2560 (Kügelchen halbtransparent, fremdfarbig), V-2577 (große Steine weiß-grau mit „Pünktchen-Ring“).
- **Ursache:** Der alte `contactBlob` ist ein unbeleuchtetes `MeshBasicMaterial` in #2a211d mit Alpha und normaler Mischung (`modules/contactBlob.js` Z. 8). Er legt eine feste Farbe über den Boden, statt ihn abzudunkeln. Ebenso `createContactAO` (schwarz, Alpha). Dazu die SOP-Zeile „Materialcodes … hell als Standard“ (Ast 3): ein heller Steinchen-Ring am Fuß ist gewollt hell und liest aus der Spielkamera wie ein Saum.
- **Fix:** V-1701 `kontaktMaterial` (`contactBlob.js` ab Z. 27): Multiplikation des Bodens im eigenen Ton, Ergebnis ≤ 1, kann nie aufhellen.
- **Im Stamm:** ja. **SLICE1:** ja für Bewuchs, FB-Füße, Pop-ups und `kontaktSaum` (Schalter `schatten=r1` steht im `TESTFAHRT_HASH`). Nicht umgestellt: `kickerBuehne.js` Z. 120 und `mobs2d.js` Z. 204 (alter Blob), `createContactAO` im Spiel entfernt (`M1World.jsx` Z. 1830).
- **Offen:** Die Regel „Materialcodes hell“ widerspricht im selben SOP-Absatz der Regel „Kontaktsaum nie heller als der Boden“.

### U4 · Kontaktschicht verschwindet im Boden oder malt aufs Objekt (Tiefe, Höhe, Reihenfolge)
- **Bild:** Kontakt fehlt stellenweise (Objekt steht auf blankem Boden, Wurfschatten setzt erst daneben an), oder ein dunkler Schmier am Objektfuß.
- **Fälle:** V-2423/V-2424 (q944 „wir hatten das schon“): 385 von 1651 Runden lagen unter dem sichtbaren Boden, weil das Gelände nach dem Setzen noch stieg.
- **Fix:** Runden je Bild auf Bodenhöhe nachführen, Kontaktmaterial 3 cm + 0,25 % zur Kamera schieben, Zeichenreihenfolge Boden −0,6, Runde −0,5, dann Objekte (`kontaktSchatten.js`, Commit `c814741f`).
- **Im Stamm:** ja. **SLICE1:** ja (`schatten=r1`).
- **Rest-Risiko:** `kontaktSaum` hat `renderOrder` 2 und ist transparent, also nach den Objekten gezeichnet. Mit dem Kamera-Versatz kann er die unteren Zentimeter einer Stufe mit abdunkeln. Die Bühne setzt die Höhe fest auf `S.fy` (eben); auf welligem Boden taucht der Saum ab.

### U5 · Lichtfleck unter Geometrie
- **Bild:** heller Strich an einer Kante, vor allem nachts.
- **Fall:** Bühne R1 (`BUEHNE_ARCHES_EINBAU_R1.md`): Bodenflecken der Deckenlampen lagen unter dem Bühnenboden und schauten an der Kante heraus.
- **Fix:** R1b, Flecken entfernt, Practical-Licht im Material. **Im Stamm:** nein (nur Zweig). **SLICE1:** nein.

### U6 · Rand-, Gegenlicht und Light-Wrap (Saum um die Silhouette)
- **Bild:** heller Heiligenschein um Figur oder Bild.
- **Fälle:** V-382 (heller Saum um FB), V-392 („J17-Gegenlicht malt den Saum“), V-1450 (kein Light-Wrap-Saum), V-2276 (Fresnel-Rand der Kuppelhaut, offen).
- **Fix:** ein Rig ohne Rand- und Gegenlicht (v1/v1.1), `kfbInsert` ohne Light-Wrap-Saum. **Im Stamm:** ja. **SLICE1:** ja. Kuppel-Fresnel offen, aber `startdome=0`.

### U7 · Alpha- oder Bildrand bei 2D-Bildern
- **Bild:** heller Aufkleberrand oder harte gerade Bildkante am Boden.
- **Fälle:** V-1450 (Paris-Kulisse, eingemalter Rand), V-2560/V-2563 (Kolosseum mit harter Kante).
- **Fix:** Einfüge-Modul `kfbInsert` mit Fuge in Bildpunkten (Stamm, `popups=clay`, aktiv). Fuß-Wulst `startenv/fussWulst.js` nur auf `ws0/startzone-r1`, nicht im Stamm.

### U8 · Säume am Körper (gleiches Wort, anderer Ort)
- **Bild:** heller Hals oder Streifen unter dem Kopf, dunkle Schultern.
- **Fälle:** V-417, V-842, V-964, V-1627.
- **Ursache:** Lichtkante (Terminator), grober Eigenschatten, eigenes Licht in der ToolBox.
- **Fix:** Boden-Bounce, `uFigBleed` 0, kein grober Eigenschatten (FIG_SKIP), `halsSchatten.js`. **Im Stamm:** ja (`FigureShade`). Hat mit dem Fuß nichts zu tun; nur zur Abgrenzung hier.

### U9 · Objektseite ungelöst, dafür viele Bodenschichten
- **Bild:** harte Hell-Dunkel-Kante zwischen beleuchtetem Objektfuß und abgedunkeltem Boden. Jede Lücke (U2, U4) wird darin sofort sichtbar. Wo Schichten doppelt liegen: zu dunkle Flecken („Doppelschatten zu gebastelt“, V-1701).
- **Fälle:** V-1426/V-1437/V-1451 Kontakt-AO am Objekt (`kontakt=r1`) nach R4 FAIL geparkt; `flags.js`: „Haken ohne Erzeuger“. V-1726 Erdlippe (`lippe=r1`) geparkt, aus. V-1701 zählt 5–6 Schatten-Lösungen, V-2577 zählt 11 scheibeneigene Füße.
- **Teil-Fix:** Fuß-Verlauf am Stamm (`fussVerlauf`, `KS_FUSS`) für Obstgarten und Umgebung; dunkler Fuß an Figuren (`terrain3.js applyFootShade`). Beides im Stamm, aktiv.
- **Hinweis:** V-1367 „Fußschatten aus“ ist überholt. Mit `schatten=r1` zeichnet `EndlessDrive.jsx` (Z. 201) den Fußfleck für FB immer. Pop-up-Bilder werfen unter `schatten=r1` keinen Sonnenschatten mehr (`popupClayCore.js` Z. 118), nur den Kontaktfleck.

## 2 · Inventar: jede Kontakt- und Fußschatten-Lösung im Stamm

| Datei | Was sie macht | Wer sie nutzt | Schalter | SLICE1 |
|---|---|---|---|---|
| `vendor/light/kfb-stage-light.v1.1.js` | Sonne, `fitShadow`, `castFrontFaces`, Saum-Selbsttest; `createContactAO` (schwarzer Fleck) | alle Szenen; AO im Spiel entfernt | immer | ja (AO nein) |
| `look/shadowEdge.js` | Sonnenschatten blendet am Kastenrand aus; außerhalb nur Kontakt | Spielwelt | `schattenrand=1` | ja |
| `modules/contactBlob.js` | `contactBlob` (alt, Farbe + Alpha) und `kontaktMaterial` (Multiplikation) | Basis aller Flecken | – | ja |
| `look/kontaktSchatten.js` | Runde je Baum, Stumpf, Busch, Stein (ein InstancedMesh), `kontaktObjekt` (Weltbox), `fussVerlauf` am Stamm | `placeVeg`, `umgebungR1`, `orchard3d` | `schatten=r1` | ja |
| `world/kontaktHook.js` | Haken `KONTAKT` für den Bewuchs | kontaktSchatten, erdlippe, (contactAO fehlt) | – | ja |
| `look/footContact.js` | Fleck je FB-Fuß, Topfpflanze, Szenen-Figur, MiB | `EndlessDrive`, `M1World` Szenen, `mibEvent` | `schatten=r1` oder `fussschatten=1` | ja |
| `world/popupClayCore.js` | zwei Flecken (Kern + Auslauf) unter aufsitzenden Pop-ups; Fuge an Eingängen; kein Sonnenschatten | Pop-ups | `popups=clay` | ja |
| `look/kfbInsert.js` (`insertFuge`) | dunkle Fuge an der Bild-Fußlinie | Pop-up-Eingänge, `PopupKulisse` | `popups=clay` | ja |
| `world/starthub/kontaktSaum.js` | Saum entlang der Kontaktlinie, `kontaktBand` auf Kugeln | Garage, Spawn-Kuppel, MindSphere; Bühne (Zweig) | `starthub=r1` | ja (Garage), Kuppel aus |
| `world/dioramen/einbettung.js` + `steinbaender.js` + `randTraeger.js` | Düne mit Sprenkel, Steinbänder, Rand-WFC am Fuß | nur die 20 Katalog-Dioramen | `diorama=r2`, `uebergang=r1`, `randwfc=r1`, `dioboden=r1` | ja |
| `look/terrain3.js` (`applyFootShade`) | dunkler Fuß im Figuren-Material | Figuren | `look=terrain3` | ja |
| `look/erdlippe.js` | Erdlippe aus Gelände-Material | Bewuchs | `lippe=r1` | nein |
| `look/figurSchatten.js`, `look/halsSchatten.js` | Eigenschatten FB, Halsschatten | FB, MiB | `figschatten=1` aus / `mibfix=r1` | teils |
| `look/bodenkontakt.js`, `world/landingDebris.js` | Staub und Körner beim Laufen, kein Schatten | Fortbewegung | – | ja |

**Nur auf Zweigen:** `ArchesWirt.jsx` (Bühnen-Saum), `startenv/fussWulst.js`, Fuß-Saum aus Kügelchen (`placeVeg saumIn`), Kugelgruppen an Turm-Ecken (`ws0/startzone-r1`).

**Überlagerungen heute (SLICE1):**
- Baum: Sonnenschatten + Kontaktrunde + Fuß-Verlauf am Stamm. Drei Schichten, drei Dateien.
- FB: Sonnenschatten + zwei Fußflecken + dunkler Fuß im Material.
- Pop-up: zwei Flecken + Fuge im Bild, kein Sonnenschatten.
- Katalog-Diorama: Düne + Steinbänder + Rand-WFC, aber keine multiplizierte Kontaktschicht aus dem einen Material (V-2259 verlangt sie).
- Startbauten (Zweig): `kontaktSaum` + Fuß-Saum aus Kügelchen + Wulst + Kugelgruppen. Vier Schichten, jede mit eigenem Umriss.

**Widersprüche:**
- Umriss: Strahl am sichtbaren Netz (nur Bühne R1c) gegen Kollisionsquader, Hand-Daten (`GARAGE_FUSS`), Weltbox (`kontaktObjekt`), Radius (MindSphere), Fußspanne (Pop-ups). Fünf Wahrheiten für „wo ist der Fuß“.
- „Materialcodes hell“ (SOP Ast 3, V-1189/V-1201) gegen „nie heller als der Boden“ (V-2541, gleicher Absatz).
- V-564/V-587 „keine Blob-Schatten“ und V-1367 „Fußschatten aus“ gegen `schatten=r1` mit Fußflecken (Standard).
- V-2259 „aus dem Bestand (kontaktSchatten/bodenkontakt)“ gegen V-2577 „ein Einbettungs-Modul, keine scheibeneigenen Füße“. `bodenkontakt.js` ist dazu gar kein Schatten, sondern Staub.

## 3 · Warum es immer wiederkommt

1. **Jede Scheibe baut ihren eigenen Fuß.** Bühne, Garage, Turm, Kolosseum, Pop-ups, Bewuchs, Dioramen haben je eigenen Code und eigenen Umriss (V-2577). Jeder neue Objekttyp macht die Platzierungsfehler neu.
2. **Fixes landen auf Zweigen, nicht im Stamm.** R1c liegt nur lokal auf zwei Zweigen. Die Startzone hat vorher abgezweigt und zeigt den alten Fehler. Georg sieht dasselbe Bild wieder und hält es zu Recht für ungelöst.
3. **Kein Gate in der Spielwelt.** Der Selbsttest misst Kugeln und Kisten in `#stage`. G6 aus V-440 ist nie gebaut worden. Die SOP-Prüfung „Nahbild vom Fuß“ ist Handarbeit. WS0 hat den Streifen in R1b gesehen und als Nebensache abgelegt (Gedächtnis `kfb-kontaktlinie-sichtbar`).
4. **Ein Wort, viele Ursachen.** Jeder Fix traf genau einen Mechanismus (U1, U3, U4, U2 …) und wurde als „Schattensaum behoben“ gemeldet. Der nächste Mechanismus sah gleich aus.
5. **Der Fuß wird aus Daten genommen, nicht aus dem Bild.** Kollisionsquader, Footprint, Weltbox und Hand-Tabellen stimmen selten auf den Zentimeter mit dem sichtbaren Netz überein. Bei 12 cm Innenrand reicht 1 cm Abweichung für einen Strich.
6. **Die Objektseite ist geparkt.** Kontakt-AO und Erdlippe sind aus. Nur der Boden wird dunkel. So entsteht am Fuß eine harte Kante, in der jede Lücke auffällt.
7. **Regeln standen im Register, nicht im Baum** (V-2543), und widersprechen sich (Abschnitt 2).

## 4 · Vorschlag Wurzel-Fix (nur Vorschlag)

### 4a · Ein Kontaktmodell
Ein Modul (Arbeitsname `look/kontakt.js`) als einziger Weg für jedes Objekt mit Fuß. Es ersetzt die scheibeneigenen Füße und wird der Kern des Einbettungs-Moduls aus V-2577.
- **Eingang:** das Objekt (`object3d`) und die Bodenhöhe. Sonst nichts. Keine Hand-Umrisse, keine Kollisionsquader.
- **Fuß messen:** Das sichtbare Netz knapp über dem Boden (2–4 cm) in Sektoren schneiden. Das gibt es schon zweimal: `fussRadien` in `einbettung.js` und die Strahlen aus R1c. Ergebnis: ein Umriss je Objekt, in Weltkoordinaten.
- **Eine Kontaktschicht:** `kontaktMaterial` (Multiplikation, ≤ 1). Der Innenrand liegt immer **innerhalb** des gemessenen Umrisses (mindestens 2 Texel bzw. 3 cm). So kann keine Lücke entstehen, egal wie ungenau die Messung ist. Der Auslauf nach außen ist monoton.
- **Objektseite:** derselbe Ton als Fuß-Verlauf im Objekt-Material (`fussVerlauf`, nur Helligkeit senken, nie Sättigung heben; Lehre aus Kontakt-AO R4).
- **Darauf, in fester Reihenfolge:** Düne/Lippe, Materialcode-Steine, Rand-WFC. Alle lesen denselben Umriss. Materialcodes dürfen nicht heller als der Boden direkt am Fuß sein; die SOP-Zeile „hell als Standard“ wird für den innersten Ring geklärt.
- **Sonnenschatten:** bleibt beim einen Rig. Das Modul dunkelt nur, wo der Sonnenschatten nicht reicht.
- **Ablösen:** `kontaktSaum`, `popupSchatten`, `footContact` (Props), `kontaktObjekt`, Fuß-Saum, Wulst und Kugelgruppen werden zu Aufrufen des einen Moduls. Danach keine neuen Füße mehr in Scheiben.

### 4b · Eine automatische Prüfung
Arbeitsname `test/kontakt-saum.mjs`. Läuft auf `SLICE1_HASH` in der echten Spielwelt, nicht in `#stage`.
- **Objekte:** je ein Vertreter jeder Klasse: Baum, Stein, Busch, Pop-up, FB, Topfpflanze, Katalog-Diorama, Startbau, Bühne.
- **Kamera:** Nahbild frontal und schräg, Tag und Nacht, Belichtung fest.
- **Drei Durchgänge** wie in `_buehne-arches-saum.mjs`: A normal, B ohne Kontaktschicht, C ohne Sonnenschatten. Dazu eine Objektmaske (Objekt weiß, Rest schwarz).
- **Messung 1, Pixelspalte über die Fußkante:** an 20 Stellen entlang der Kante je eine Spalte von 10 px im Objekt bis 40 px außerhalb. Bodenwert = Median bei 30–40 px außerhalb. **FAIL**, wenn ein Pixel 0–15 px außerhalb der Kante heller ist als der Bodenwert (Toleranz ΔL 3) oder wenn das Profil nach außen nicht monoton heller wird.
- **Messung 2, nie aufhellen:** A ≤ B in jedem Bodenpixel. **FAIL** bei einem Cluster ≥ 5 px, der mit Kontaktschicht heller ist als ohne.
- **Messung 3, Peter-Panning:** auf der Schattenseite der Abstand von der Objektmaske bis zum Schattenbeginn (A gegen C). **FAIL** über 1 px. Grundlage `measureShadowSeam` aus v1.1.
- **Ausgabe:** JSON je Objekt und ein Streifenbild mit den Spalten. Rot ist nicht fertig.
- **Gate:** Pflicht vor jedem Merge, der ein Objekt mit Fuß, eine Kontaktschicht oder das Licht berührt; dazu im SOP-Baum Ast 2 und Ast 3 als Gate eintragen (ersetzt das nie gebaute G6).

### 4c · Prozess
- Der Bühnen-Fix R1c zuerst in den Stamm; `ws0/startzone-r1` danach neu auf den Stamm setzen.
- Ein Besitzer für das Kontaktmodell (WS0). Kontakt-Fixes nur dort, nie in der Scheibe.
- Abnahme erst mit grüner Prüfung und Nahbild aus der Prüfung, nicht aus einer Prüfszene.

## Anhang · Register-Zeilen zum Thema
V-203, V-382, V-392, V-417, V-440, V-842, V-864, V-964, V-1358, V-1362, V-1364, V-1367, V-1426, V-1437, V-1450, V-1451, V-1562, V-1578, V-1581, V-1627, V-1643, V-1701, V-1714, V-1726, V-1729, V-1773, V-2259, V-2263, V-2276, V-2423, V-2424, V-2540, V-2541, V-2543, V-2560, V-2561, V-2563, V-2577, V-2578, V-2579.
