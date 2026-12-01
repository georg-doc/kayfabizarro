# Strecken-Netz R1 · Apex-Strecken, Straßennetz und Baukasten (V-2462)

PFAD: Stamm › 11b Fahren + 3a Spenderszenen + 3 Szene und Welt + 15 Technik

## FÜR GEORG
- **Ein Link für alles:** „KFB Track World“. Oben links wählst du die Startstrecke (Kirishima Pass, Neon Harbor, Sunrise Airfield, Kit Ring). Alle Strecken liegen gleichzeitig in der Welt; du kannst zwischen ihnen fahren.
- **Zufahrten:** Von unseren Kreiseln führen Straßen durch eine Lücke in der Bande auf jede Strecke (je zwei).
- **Eigene Strecken:** Der Kit Ring ist aus Baukasten-Teilen gebaut (Gerade, Kurven, Kuppe, Schikane) und trägt den Apex-Look. So entstehen künftig weitere Strecken: Teile aneinanderreihen, fertig.
- **Behoben:** Die Apex-Fahrbahn lag 75 cm zu tief (Container im Boden, Kai unsichtbar). Jetzt wie im Original.
- **Fragen im Hub:** q976 Abnahme, q977 Farbe am Flugfeld, q978 Look der Zufahrten.

## Mentales Modell
- **Straßennetz** (roadNetwork, Track Core 0.16.10): Kreisel alle 1024 m, Kanten mit sanftem Bogen dazwischen. Das Netz ebnet das Gelände unter jeder Straße (Datum, 12 m Band, 14 m Blende). Merkmale, die belegte Flächen kreuzen, entfallen.
- **Apex-Zone:** Streckenland (track-model) innen, Übergang am Zonenrand (180 m). Apex legt die Fahrbahn auf p.y und senkt nur das Land darunter ab (Bett 0,75 m); Böschung, Bankett und Belag decken das ab.
- **Strecken-Skin:** Apex-Look (Asphalt, Linien, Kerbs, Leitplanke/Jersey/Reifenstapel, Kollider) für jede Mittellinie im Apex-Probenformat {x, z, y, half, sx, sz, dx, dz, bend, s}.

## Bausteine (Code @ws0/spenderwelt-r1)
| Baustein | Datei | Schalter |
| --- | --- | --- |
| Mehrere Zonen, eine Schnittstelle | src/world/apex/apexZone.js (combineApexZones) | apex=alle · apex=a+b+c (erste = Start) |
| Flugfeld-Kulisse | src/world/apex/airfieldScene.js | – |
| Zufahrten | src/world/apex/apexGates.js + roadNetwork addSpur/armInfo | strassennetz=r1 |
| Strecken-Skin | src/world/apex/apexRoad.js (buildStreckenSkin) | – |
| Eigene Strecken | src/world/apex/eigeneStrecke.js (EIGENE) | eigene=<id>, start=<id> |
| Start ohne gesicherte Position | src/m1/M1World.jsx | neustart=1 |

## Eigene Strecke anlegen
1. Eintrag in `EIGENE`: Ort `at` (Mitte einer Netz-Masche, Abstand ≥ 300 m zu den Maschenrändern), `headingDeg`, `y0` (Straßenhöhe am Start), `barrier`, `width`, `pieces`.
2. Teile: STRAIGHT {length}, CURVE_EASE {turn, radius}, OFFSET_S {length, shift}, CREST/DIP {length, height}, KICKER, SPIRAL … (Track Core PIECES). Die Teile müssen die Runde selbst schließen (Summe 360°, Endpunkt = Start; Prüfung meldet offene Runden).
3. Prüfen: `node test/apex-gates-check.mjs` (Gelände = Straßendatum), Probe im Browser.

## Offen / nächste Schritte
- Zufahrt-Look (q978), Flugfeld-Palette (q977).
- Eigene Strecken ans Netz anbinden (Abzweig mitten auf einer Kante; heute nur über freie Kreiselarme).
- Start-Torbogen (Apex hat einen), Pylonen als Physik-Kegel, Regen-Neubau, nasser Asphalt.
- Randflecken am Rand normaler Netzstraßen (Gelände schimmert durch) – bestehender Look des Netzes, eigener Auftrag.
