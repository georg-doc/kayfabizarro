# Wetter-Design-Pass R1 · Regen, Nässe mit Spiegelung, Blitz, Bildschirm-Tropfen (V-2545, Nachtrag V-2546) · Rückweg 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Der Regen fällt jetzt in feinen Strichen statt in dicken Banden, im Fahren ziehen sie auf dich zu. Straßen werden nass: Laternen und Neon spiegeln sich wie bei Apex als lange Lichtbahnen. Der Blitz ist ein harter Dreifach-Schlag mit sichtbarer Bahn. Die Knet-Tropfen auf dem Bildschirm sind weg.
2. Wo: nur intern, noch nicht veröffentlicht. Bilder und Videos liegen im Ordner WETTER_DESIGN_PASS_R1 neben dieser Datei.
3. Veröffentlicht: nein. Es liegt hinter dem Schalter rainfx=r2 auf dem Zweig ws0/wetter-r1. WS0 nimmt es in den Stamm, WSA Stage veröffentlicht.
4. Wer macht als Nächstes was: Die stille Prüfung ist knapp nicht bestanden: Alles ist besser als vorher, aber Startzone und Landstraße bei Nacht wirken noch zu wenig nass. WS0 entscheidet, ob du das per Hub-Karte mit Video selbst ansiehst oder ob eine weitere Runde läuft, und übernimmt danach den Zweig. WSA Kickoff schaltet den neuen Regen in Kickoff mit einem Schalter ein (Anleitung liegt bei). Der Himmel ist gebaut und von WS0 angenommen (Mond mit Phase, Sternbilder im Kreidestrich, Zeitregler; Schalter sky=r2). Die Himmelsaugen sind neu gebaut (Schalter skyeyes=r2): Sie sehen aus wie vorher, kosten aber fast nichts mehr, und jedes Auge hat jetzt einen Suchscheinwerfer mit Lichtfleck. Die stille Prüfung ist knapp nicht bestanden. Danach hat WS0 zwei Punkte nachschärfen lassen: Die Lichtflecken bleichen den Boden nicht mehr aus, und die Augen sind in der Nähe rund. WS0 legt dir die Karte mit dem Video vor.
5. Was Georg tun muss: nichts. Zur Wetter-Manipulation kommen höchstens drei Bildfragen als Hub-Karte von WS0.
```

---

## Teil für WS0

**Zweig:** `ws0/wetter-r1` auf `game/integration-r2` @4cf74463 (neu angesetzt nach V-2547). Commits ee68d371 (Bau), de259d8b, 5624d295 und e5a3ab61 (Reparaturen nach Blind-Kritik), gepusht nach origin. Kein Merge in den Stamm, `src/private` nicht angefasst.
**Schalter:** `rainfx=r2` (englisch, aus, Status prüfen). Dazu `screendrops=0` (Tropfen ganz aus). `weather` bleibt der Wetter-Wert (V-759): `weather=klar` heißt kein Regen. Ohne Schalter bleibt das Spiel bitgleich. Der Nässe-Baustein wird dann nicht installiert, `createDriveWeather` liefert den alten Regen, und kein Zufallswert wird zusätzlich gezogen. Der Unit-Test prüft das.

### 0 · Bestand (drei Zeilen)
- **Übernommen:** Schnittstelle `createDriveWeather` (V-619; auch Kickoff `tools/kickoff/site/arena-environment.js` ruft sie), Wind `kfbWind`, Luftfarben `kfbAir` (sky-r1), Bodenlicht-Mischer `kfb-groundfx` (Laternen, Scheinwerfer) als Lampenliste, Blitz/Donner-Takt und `thunder()` aus `driveAtmos`, Nachtpass V-2461 (Lampen und Neon im Hafen).
- **Neu:** `src/world/weather/` mit `rainR2.js` (Niederschlag), `kfbWet.js` (Nässe als Zustand des einen Rigs, gemeinsamer Wetterzustand, Blitz-Hüllkurve, H3-Schnittstelle), `chemtrail.js` (H3-VFX), `INTEGRATION.md`. Dazu die gebackene Blitz-Bahn `src/data/weather/bolt_atlas.png` (Blender, `tools/wetter/bake_bolt.py`).
- **Spender:** TinySkies (lokal, nur gelesen), Apex Drift (Mirror, nur gelesen), Skill `blender-weather-fx` (Werte, Regeln, `lightning.py` zum Backen).

### 1 · Mentalmodell (vorher gemessen)
**Warum der alte Regen falsch wirkte** (`driveWeather.js` R1):
- **Breite in Metern** (2,2 cm). Nah an der Kamera wird ein Strich dadurch 10–20 px breit (dicke Banden), in der Ferne flimmert er unter einem Pixel.
- **Feste Länge** (75 cm) entlang der Fallrichtung, ohne Bezug zur Fahrt. Bei Tempo bleiben die Striche senkrecht.
- **Kasten um die Kamera** mit Ausblendung nur waagrecht. Oben und unten entstehen Lagen, die als Banden durchs Bild laufen.
- **Farbe** aus dem Nebel aufgehellt, normal gemischt. Nachts leuchtet Regen weiß vor dem dunklen Himmel, obwohl ihn dort nichts beleuchtet.
- **Bildschirm-Tropfen** als gemalte Knet-Linsen: Glanzpunkt, dunkler Rand, gleich bei Stand und Fahrt.

**Wie es richtig ist** (Skill `blender-weather-fx`): Ein Tropfen ist auf dem Bild ein Strich, nämlich die Bahn relativ zur Kamera während der Belichtung (Länge = Geschwindigkeit × halbes Bild, Regen 7–9 m/s). Nichts liegt näher als 1,5 m an der Kamera. Regen sieht man nur gegen Gegen- oder Seitenlicht. Erst die Schichten zusammen wirken: Nebel, Striche, Ringe, nasse Spiegelung. Nässe nach Lagarde: dunkler, glatter, Wasserfilm, Pfützen als Spiegel.

**Was TinySkies wirklich macht** (Quelltext gelesen): Dort gibt es weder Boden-Spiegelung noch nasse Flächen. Die „Spiegelungs-VFX“ ist der Glas-Effekt: Tropfen auf dem Bildschirm brechen die Szene dahinter, über eine Bildkopie je Bild. Dazu kommen Funkeln auf dem Meer (Sinus-Produkt) und ein Fresnel-Rand. Die Regenstriche dort sind flache Bildschirm-Striche ohne Perspektive, 200 Meshes. Übernommen wurde nur die Idee der brechenden Tropfen, sparsam umgesetzt.
**Was Apex Drift macht** (Mirror gelesen): Die Himmelskuppel wird einmal in eine kleine Umgebungskarte gebacken. Die nasse Straße hat Rauheit 0,5, Pfützen 0,05 und ist dunkler. Laternen und Neon haben Lichtpfützen auf dem Boden. Das ist das Prinzip, das hier übernommen ist. Statt einer gebackenen Karte rechnet R2 den Himmel live aus der Luft (Konzept V-1161: „gespiegelt wird kfbAir(Reflexion)“), so folgt er der Tageszeit.

**Messung vorher** (Bildzeit des alten Regens, gepaart, gleiche Fahrt, GPU-Rücklese unter dem Lock): Landstraße p50 klar 28,4/28,0 ms, alter Regen 27,9/27,6 ms. Der alte Regen kostet im Rauschen nichts. Andere Sitzungen lasten die GPU aus, darum gelten nur Paare.

### 2 · Bau
**Regen** (`rainR2.js`, ein Draw Call):
- Striche aus zwei projizierten Punkten (Kopf, Kopf − v_rel · 1/48 s), Breite in Bildpunkten, nah 1,8× und fern 0,8×. Kantenglättung über den Abstand in Pixeln.
- v_rel = Fall + Wind − Kamerageschwindigkeit. Bei Fahrt kippen die Striche zur Kamera.
- Zwei Schalen um die Kamera (9 m, 30 m) mit 18 000 Instanzen, Handy 9 000. Kugelförmig ausgeblendet, keine Kasten-Kanten.
- Dichte nach Stärke. Der Wind kommt aus `kfbWind`.
- Additiv gemischt (Regen hellt nur auf). Grundton aus dem Nebel. Heller beim Blick gegen Sonne bzw. Mond und im Kegel jeder Laterne und jedes Scheinwerfers.
- Die Kamera holt sich das Modul selbst aus dem Hauptbild (ein leerer Fühler), weil die Host-Kamera nicht die Bildkamera ist.
- Schnee als Variante: Flocken 1,1 m/s, Pendeln, etwa 9 mm groß.

**Nässe als Zustand des einen Rigs** (`kfbWet.js`, kein zweites Material, kein Licht):
- Eine ShaderChunk-Erweiterung für alle Standard-Materialien, nach dem Muster von `kfbAir`. Sie wirkt in kfb-clay, im Gelände, auf Straßen, Fahrzeugen und in der Kickoff-Arena.
- Physik: poröse Flächen dunkeln, die Rauheit fällt, Wasserfilm, Fresnel nach Schlick.
- **Profile:** Gelände (`KFB_WET_GROUND` in terrain3): dunkler, Pfützen nur auf fast ebenen Flächen, kein Film. Böden mit Pfützen (`markWetFloor`: Apex-Asphalt, Hafen-Kai, für Kickoff das Spielfeld): Pfützen mit flacher Normale, Spiegel und Einschlag-Ringen, solange es regnet. Figuren (Skinning) bekommen nur 30 % und keine Pfützen. Wagen bekommen Film, aber keine Pfützen.
- **Spiegelung ohne zweite Renderung:** Der Himmel wird je Pixel aus der Reflexionsrichtung gerechnet (Horizont → Zenit aus der Luft, beim Blitz heller). Dazu kommen die 8 hellsten nahen Lampen: Spiegelbild entlang der Reflexion, quer schmal, längs nach Rauheit gestreckt. So entsteht der Lichtstreifen zur Kamera von selbst, auf jeder Fläche und Höhe (Nachtpass V-2461 im Shader statt flacher Streifen-Flächen). Neon geht in der Auswahl vor.
- Trocknet nach: voll in rund 30 s, trocken in rund 90 s. Wer im Regen startet, startet nass. Der Hafen bleibt nachts nass wie im Nachtpass.

**Blitz** (`driveAtmos` mit Schalter und `kfbWet.flashEnvelope`):
- 3 Rückschläge etwa 50–80 ms auseinander, je Schlag harter Gipfel und in rund zwei Bildern weg (Skill `lightning.py`). Ersetzt das alte Sinus-Flackern.
- Hellt das eine Rig auf (Hemisphäre und `uFlash` wie bisher), dazu den gespiegelten Himmel in den Pfützen.
- Bahn: gebackenes Sprite (Blender 5.2 kopflos, `lightning.py`: Mittelpunkt-Verschiebung, 4 Äste), 3 Varianten in einem Atlas, additiv in der Ferne am Einschlagsort.
- Donner unverändert über `driveAtmos.thunder()` und `kfbAudio`, mit echter Entfernung.
- Gewitter selten (V-1161): im Auto-Wetter wird jede Regenphase mit 30 % Wahrscheinlichkeit zum Gewitter.

**Bildschirm-Tropfen:** kleine Linsen, die die Szene verkleinert und umgedreht brechen. Dafür gibt es eine Bildkopie je Bild, nur solange Tropfen da sind. Sie erscheinen nur bei Fahrt über 4 m/s und Blick gegen den Regen, höchstens 12, und trocknen in 1,4–3 s. `screendrops=0` schaltet sie ganz aus, am Handy sind sie immer aus.

**Eine Steuerung:** `window.__kfbWeather` bzw. die Exporte aus `kfbWet.js`: `setWeatherOverride({ rain, wet, snow })` (Aquarium-Wetterstation, Karten), `WEATHER` (Zustand), `noteStrike`/`strikeAt`, `chemtrail`, `markWetFloor`, `registerWetLights`. Der Tageszyklus steuert wie bisher über `setAmount`. Anleitung für WSA Kickoff: `src/world/weather/INTEGRATION.md`.

### 3 · Belege (aus dem Spiel, `SLICE1_HASH` + `hosttest` + nur `rainfx=r2`, Fahrkamera des Spiels, ohne HUD und Debug-Text)
Ordner `replies/WETTER_DESIGN_PASS_R1/`, je Ort vorher und nachher aus derselben Kamera und demselben Ablauf:
- `strasse_tag_vorher.png` / `strasse_tag_nachher.png`, Video `strasse_tag_fahrt_regen.webm`
- `strasse_nacht_vorher.png` / `strasse_nacht_nachher.png`, Video `strasse_nacht_fahrt_regen.webm`
- `hafen_vorher.png` / `hafen_nachher.png`, Video `hafen_fahrt_regen_blitz.webm` (mit drei Blitzen)
- `startzone_vorher.png` / `startzone_nachher.png`, Video `startzone_regen.webm`
- `hafen_blitz.png` (Standbild am Gipfel eines Schlags)

Skripte: `test/_wetter-beleg.mjs` (Belege), `test/_wetter-perf.mjs` (Bildzeit), `test/_wetter-trim.mjs` (Videos kürzen ohne ffmpeg), `test/_wetter-repl.mjs` (Werkbank), Unit `test/unit/wetterR2.mjs`.
**Abweichung von V-1609:** Für Fahrbelege gilt die Fahrkamera des Spiels (wie `_patchfahrt-video.mjs`). `belegVideo` rahmt FB und Gegner und passt nicht auf eine Fahrt. Die Kicker-Bühne als Stamm-Arena ist nicht belegt: Ich hätte den Wagen dorthin versetzen müssen, und das erledigt WSA mit Kickoff selbst.

### 4 · Bildzeit (gepaart A/B, zwei Runden, 300 Bilder je Lauf, GPU-Rücklese unter `/tmp/kfb_gpu.lock`)
| Ort | alter Regen p50 | R2 p50 | Unterschied |
|---|---|---|---|
| Landstraße Tag (Desktop) | 27,9 / 27,6 ms | 30,1 / 28,9 ms | +1,7 ms im Mittel |
| Hafen Nacht (Desktop) | 39,4 / 40,6 ms | 41,1 / 40,6 ms | +0,9 ms im Mittel |
| Landstraße Handy (halbe Dichte, dpr 2) | 27,5 / 25,3 ms | 25,9 / 25,4 ms | kein messbarer Unterschied |

Am selben Ort und Stand: alter Regen 202, R2 204–205 Draw Calls. R2 bringt rund 36 000 Dreiecke dazu (Regen-Quads). Die Absolutwerte (25–40 ms) liegen weit über 16,7 ms, weil parallel andere Sitzungen auf der GPU rechnen und der Vite-Dev-Server läuft. „≥ 60 fps“ ist hier nicht nachweisbar, nur „kein großer Rückschritt“. Das Budget „≤ 2 ms zusätzlich“ (Kickoff-Briefing) hält im Mittel. Eine saubere Messung auf ruhiger GPU bzw. am Build steht noch aus.

### 5 · Prüfungen
- Unit `test/unit/wetterR2.mjs` PASS: Schalter aus = alter Stand, Blitz 3 Schläge, Baustein einmal installiert, Uniforms geteilt, Bodenprofil, `strikeAt`. `flags`, `flagsEn` PASS.
- Konsole in allen Nachher-Läufen ohne Fehler (nur 404 auf fehlende Medien wie vorher).
- Blind-Kritik §5 Runde 1: siehe Abschnitt 6.

### 6 · Blind-Kritik
Getrennter Agent, nur Absicht, Ziel (Georgs Worte, paarweiser Vergleich, weil es kein Zielbild gibt), Erfassung und Matrix `tools/qa_matrix.r1.json`. Bewegung bewertet er aus je 6 Einzelbildern pro Video, weil er Videos nicht abspielen kann.
- **Runde 1: FAIL**, Mittel 6,0 (A 7, B 6, C 5, D 6, E 5, H 7; F, G n/a). Paarvergleich: A, B, D besser; C, E, H gleich. Mängel: Nässe bei Tag überdreht (Gras spiegelt wie Hochwasser, Straße milchig), Neon fehlt in der Spiegelung, Blitzbahn klein und hinter dem Schild.
  → Behoben: Pfützen nur auf fast ebenen Flächen und auf Erde selten und matt, Film gedämpft, Neon-Vorrang, Blitz-Textur vorgeladen und frei im Himmel platziert.
- **Runde 2: FAIL**, Mittel 6,5 (A 7, B 7, C 6, D 6, E 6, H 7). Paarvergleich: A, B, D besser; C, E, H gleich. Mängel: Striche bei Tag-Fahrt wie ein Sternfeld, Spiegelband bei Tag noch hell, Ringe wirken gestempelt, Blitzbahn endet in der Luft, Regen wird beim Blitz zu Gestöber.
  → Behoben: Fahrt-Anteil der Striche gedeckelt, fern und hoch im Himmel blasser; Film weiter gedämpft; Ringe zufällig je Zelle und Takt; Bahn neu gebacken mit Einschlag unten in der Mitte (endet am Boden) und größer; Blitz hellt den Regen nur leicht auf.
- **Runde 3: FAIL**, Mittel 6,8 (A 7, B 7, C 6, D 7, E 7, H 7). Paarvergleich: A, B, C, D besser; E gleich; H gleich bis leicht schlechter. Mängel: Regen nachts überall gleich hell, Scheinwerfer brennt in der Spiegelung am Horizont aus, Nachthimmel grau statt blau-violett, dunkles Querband auf der Tag-Straße (Wolkenschatten der Landschaft, den der nasse Glanz sichtbar macht).
  → Behoben: Regen nachts nur mit Lampen- und Mondlicht; Scheinwerfer raus aus der Nässe-Spiegelung (ihr Spiegelbild sieht man nur von vorn); bedeckte Regennacht blau-violett (Grau der Wolkendecke und des Nebels nachts zur Nachtfarbe, nur mit Schalter); Regen fern blasser.
- **Runde 4: FAIL**, Mittel 6,8 (A 7, B 7, C 6, D 7, E 7, H 7), Plateau gegenüber Runde 3. Paarvergleich: A, B, C, D, E besser; H leicht schlechter (+1–2 ms Desktop). Mängel: heller Fleck auf der Nachtstraße (vermutlich Mondglanz in einer Pfütze, nicht eigens geprüft), Regen nachts fast unsichtbar, Spiegelstreifen am Tag-Horizont.
  → Behoben: ferne Pfützen nach Entfernung ausgeblendet, Pfützen-Glanz weicher (Rauheit 0,1), Regen nachts etwas heller, Scheinwerferkegel hellt Regen doppelt auf.
- **Runde 5: FAIL knapp**, Mittel 7,5 (A 7, B 8, C 7, D 7, E 8, H 8). Keine Achse liegt unter 7, alle Paarvergleiche sind besser (H gleich). Mängel: Startzone nur dunkler, nicht sichtbar nass (Erde hat bewusst keinen Film und nur seltene Pfützen); das Düsenglühen des eigenen Wagens spiegelt sich nicht; nah vor einer Laterne überstrahlt deren Spiegelung die Fahrbahn gold; Regen nachts auf der Landstraße ohne Lampen kaum sichtbar; Strichlängen am Tag gleichförmig.

**Stand nach 5 Runden** (SOP §2 Schritt 5: höchstens 5 Runden): Die Kurve lief 6,0 → 6,5 → 6,8 → 6,8 → 7,5, PASS (Mittel ≥ 8) ist nicht erreicht.
**Kleinster Blocker als Kartenvorschlag für WS0:** „Wie nass soll Erde (Startzone, Wiesen) aussehen?“ Zwei Bilder: A heute (nur dunkler, Pfützen selten) gegen B mit leichtem Glanz und mehr Pfützen. Runde 1 hat B als „Hochwasser/Schnee“ gerügt, darum ist das eine Geschmacksfrage für Georg und keine Handwerksfrage.
**Weitere kleine Punkte für eine R1b:** Düsenglühen als Lampe in die Spiegelung melden (`registerWetLights` aus dem Fahrzeug); Laternen-Spiegelung nah deckeln; Regen nachts ohne Lampen leicht vom Himmel aufhellen; Strichlänge stärker nach Entfernung staffeln.

### 7 · Beifunde (nicht aus diesem Pass)
- ~~Startzone nachts stürzt ab~~ **zurückgezogen (Nachprüfung 02.12. auf Stamm ab0267e5):** Der Fehler ließ sich nicht reproduzieren, weder im exakten Belegablauf (2×) noch in längeren Läufen (2×) noch mit absichtlichem Vite-Neuladen über driveWeather.js, driveAtmos.js und terrain3.js (3×). Beide Abstürze fielen genau in Momente, in denen ich während des Laufs Quelldateien des laufenden Dev-Servers geändert habe. Sie waren also sehr wahrscheinlich selbst verursacht. Am Stamm ist nichts zu tun.
- **Halbdurchsichtige Ringe über dem Wagen bei Fahrt:** Das ist der Düsen-Effekt (jetantrieb), mit und ohne Regen und Nässe gleich (geprüft).
- **Dunkle Wolke rechts im Hafen:** Staub bzw. Rauch des Wagens, vorher auch da.

### 8 · Offene Punkte R1
- Saubere Bildzeit am Build auf ruhiger GPU (Ziel ≥ 60 fps Desktop).
- Spritzer am Boden (Kronen beim Aufschlag) sind nicht gebaut. Ringe gibt es nur in Pfützen.
- Meer im Hafen: Beim Blitz spiegelt es wie nasser Asphalt. Ein eigenes Wasser-Profil fehlt (kfbWater).
- Neon spiegelt nur, wenn die Szene es meldet (Hafen). Apex-Neon an anderen Orten muss je Szene `registerWetLights` aufrufen.

### 9 · Modul-Katalog (Zeilen für `KFB_MODULE_KATALOG_R1.md`)
- **TinySkies** (lokal, V-092): übernommen ist die Idee der brechenden Tropfen. Noch zu haben: Funkeln auf dem Meer (Sinus-Produkt mit Maske), Fresnel-Rand als geteilte Uniform, deterministisches Wetter aus Weltsaat für Mehrspieler.
- **Apex Drift** (V-2456): übernommen sind das Prinzip nasse Straße und Pfützen sowie Himmel als Spiegelquelle. Noch zu haben: Himmel-Shader mit Sonnenscheibe, Lichthof, Mond und Sternen (für H1), Umgebungskarte aus der Kuppel für Lack und Glas, Bloom-Werte je Stimmung.
- **Skill blender-weather-fx**: Werte (Fall 7–9 m/s, Belichtung, Nahausblendung), Blitz-Taktung, `lightning.py` zum Backen. Noch zu haben: `surface_weather.py --vertex-mask` (Pfützen-/Schnee-Maske als Vertexfarbe), Schnee-Decke als Mesh, Ring-Flipbook.

---

## H1 · Himmel (gebaut, Schalter `sky=r2` zusätzlich zu `sky=r1`, `stars=1`; Commits 1af9f0e3 → 2fadaf4b → 9eb1fcb4 → bc9c46bc → 7dc1a233 → 1117dbc0; von WS0 angenommen @7dc1a233)
Bestand, schon da und übernommen: Sonnenscheibe mit Lichthof in Key-Richtung (Ü39, sky-r1), eine Lichtquelle des Rigs (driveAtmos: Sonne bzw. Mond), echte Sterne aus dem Yale-Katalog mit Drehung nach der Stunde und ruhiger Uhr (V-1211, V-2463), Wolken verdecken Sterne und dämpfen die Sonne. Das ist auch das Apex-Prinzip (eine Kuppel in einem Shader, Sonne mit Scheibe und Lichthof, nachts der Mond in Lichtrichtung).
**Neu:**
- **Mond mit Phase, Ort und Phase aus demselben Licht:** Bisher war der Mond nachts immer voll, weil er aus seiner eigenen Richtung beleuchtet wurde. Jetzt kommt sein Licht aus der echten Sonnenrichtung (dieselbe Lichtquelle). Der Mond läuft auf der Sonnenbahn, um sein Alter verzögert (Neumond bei der Sonne, Vollmond gegenüber); das Alter folgt Spieltag und Stunde (29,53 Spieltage, Start zunehmend). So passen die helle Seite und der Ort immer zusammen. Die Nachtseite ist fast himmelsfarben, mit schwachem Erdschein. Das gilt auch für den gemalten Baseball-Mond aus dem Planeten-Atlas.
- **Firmament mit Sternbildern im Kreidestrich:** Orion, Großer Wagen, Kassiopeia und Schwan liegen auf denselben Katalogsternen (`src/data/looks/kfb-sternbilder.r1.json`). Alle 25 Katalognummern sind gegen Name und Lage geprüft, kein Stern ist erfunden. Die Linien sind in der Kuppel gemalt, mit dem Kreidestrich aus dem Bestand (INKLINE aus `bildparallel.js`: Dicke, Rauschen, Frequenz, Tempo). Sie stehen damit hinter der nahen Wolkenebene und erscheinen nur in klarer Nacht. Sterne an der Wolkenkante werden jetzt ganz verdeckt.
- **Nachtwolken:** Der Mond beleuchtet sie (dasselbe Hauptlicht), heller zur Mondseite. Nachts sind sie kühl schiefergrau wie im Mondlicht und behalten die gemalte Schattierung; sie sind nie schwarze Felsbrocken und auch nicht weinrot. In der Dämmerung bleibt das Abendrot, der Wechsel läuft stufenlos.
- **`setSkyTime(h)`** in `driveAtmos` (auch `window.__kfbDrive.atmos.setSkyTime`): stufenlos vor und zurück. Sonne, Mond, Sterne und Licht folgen im nächsten Bild. Gleiche Stunde gibt das gleiche Bild, es gibt keinen Nachlauf. Vorbereitet für Sonnenuhr-Diorama und Zeitreise.
- **Bestand und Vorgabe, bewusst so gelassen:** Einzelne helle Sterne sind am Tag schwach zu sehen (V-1211: „tags schwach, nachts voll“). Die ferne, kleine Wolkenebene liegt hinter Mond und Planeten; das ist Georgs Festlegung vom 17.11., nur die nahe Ebene deckt sie ab.

Belege in `WETTER_DESIGN_PASS_R1/h1_himmel/`, alle aus derselben Himmelskamera (nach Süden, 27° nach oben):
- Tag, Dämmerung und Nacht je vorher und nachher (`vorher_*.png`, `nachher_*.png`).
- Zeitreihe vor und zurück, 12 → 23 → 12 Uhr (`reihe_*.png`).
- Dichte Reihe 18:24 bis 20 Uhr in 12-Minuten-Schritten als Beleg „ohne Sprünge“ (`dicht_*.png`).
- `zeitreise_setSkyTime.webm`: 12 → 24 → 12 Uhr in 9,5 s.

Tag und Dämmerung unterscheiden sich vorher und nachher wenig, weil die Sonne Bestand ist. Der Unterschied liegt bei Mond, Nacht und Übergang.

**Blind-Kritik H1:** R1 6,5 → R2 6,7 → R3 7,3 → R4 6,8 → R5 7,0 (FAIL, die fünf Runden sind ausgeschöpft; in R5 lag nur Lesbarkeit unter 7).
- R1: Beteigeuze schien durch die Wolke, die Mondphase war zu schwach, das Video hatte Versatz. Alles behoben.
- R2: Die Wolken bekamen nachts kein Mondlicht. Behoben.
- R3: Phase und Mondort widersprachen sich, Nachtwolken wirkten wie Felsbrocken, die Mond-Schattenseite war zu sichtbar. Alles behoben (bc9c46bc).
- R4: Die Nachtwolken waren weinrot (Fehler meiner Reparatur aus R3), die Lichtgrenze des Mondes war hart. Beides behoben (7dc1a233).
- R5, offen: Absicht 8, Ziel-Treue 7, Handwerk 7, Timing 7 (dichte Reihe ohne Sprung, Vor- und Rücklauf deckungsgleich), Lesbarkeit 6, Technik 7. Die Mängel aus R5:
  1. **Wolkenebene (WS0: Festlegung bleibt, keine Änderung):** Die mittelgroße obere Wolke liegt hinter dem Mond, verdeckt aber Orion. Sie gehört zur fernen Ebene, die laut Georgs Festlegung vom 17.11. hinter Mond und Planeten liegt. Sie ist aber nicht klein und sieht aus wie die nahen Wolken, darum liest sich das als Fehler. Das ist Bestand, die Festlegung habe ich nicht angefasst. Entscheidung für WS0: die ferne Ebene kleiner oder blasser machen, oder die Festlegung ändern.
  2. **Nachtbild 23 Uhr:** Der Mond steht dort hinter der großen rechten Wolke, und die obere Wolke schneidet Orions Schultern ab. Das ist eine ungünstige Bildwahl, kein Fehler im Bau. Das Bild 20 Uhr (`reihe_3_20.png`, `dicht_8_20.png`) zeigt Mond mit Phase und Orion frei. Für eine Hub-Karte eignet sich 20 Uhr besser.
  3. **Naht des Baseball-Monds:** Rote Nahtstücke reichten im Halbschatten auf die Nachtseite. Behoben in 1117dbc0: Im Halbschatten verliert der Mond erst die Farbe, dann die Helligkeit.
  4. **Nicht belegt:** Es fehlen eine dichte Reihe 16:00 bis 18:24 (Sonnenuntergang, der Mond erscheint), ein Handy-Bild und ein Konsolen- und Test-Log im Ordner. Konsole und die vier Unit-Tests (wetterR2, skyEyes, skyFlock, skyPlan) liefen bei mir fehlerfrei bzw. grün.
**Offen:** Sternbilder gibt es nur für diese vier Figuren. Mehr Figuren gehen über dieselbe Datei, mit geprüften Katalognummern.

## H2 · Himmelsaugen R2 (gebaut, Schalter `skyeyes=r2` zusätzlich zu `himmelsaugen=r1`; Konzept freigegeben V-2572; Commits fe63fa72 → 5360eff1 → 095e3d99 → f35ea8ea → 20c7f02d → H2b, siehe unten)
**Bestand gemessen** (`test/_himmelsaugen-mass.mjs`: Starthub zu Fuß, ohne und mit `himmelsaugen=r1`, gepaart in zwei Runden, je 300 Bilder mit GPU-Rücklese, 1280×720):

| | ohne Augen | mit 5 Hub-Augen (R1) | Unterschied |
|---|---|---|---|
| Dreiecke im Bild | 812 000 | 980 000 | **+167 700** |
| Draw Calls | 224 | 239 | +15 |
| Bildzeit p50 | 22,7 / 23,1 ms | 24,9 / 23,5 ms | +0,4 bis +2,2 ms |
| Bildzeit p95 | 31,6 / 32,8 ms | 41,4 / 37,7 ms | **+5 bis +10 ms** |

Die 168 000 Dreiecke aus V-2428 gelten also schon für die 5 Augen im Hub, nicht für 12. Bei Stufe S5 mit 12 Augen wären es rund 400 000.
Aufteilung je Auge (gemessen):
- **Lid-Haut (`lid_skin`, Knetlid): 31 360 Dreiecke, 94 % der Kosten.**
- Augapfel und Iris: 2 174 Dreiecke.
- Rest: 12 Dreiecke.
- `mountEyes` baut außerdem je Auge ein zweites, unsichtbares Auge (Paar-Rig). Das sind 55 Meshes, von denen nur 20 sichtbar sind.

Vermutung, nicht gemessen: Der Sprung bei p95 kommt vom Lidschlag, bei dem die CPU die Lid-Haut (15 700 Ecken je Auge) verformt.

**Konzept R2** (Schalter `skyeyes=r2`, R1 bleibt unverändert daneben):
- **Ein InstancedMesh für alle Augen, ein Draw Call.** Jedes Auge ist eine niedrige Kugel (Ikosaeder Stufe 2, 320 Dreiecke).
- **Iris, Pupille und Lider malt der Fragment-Shader.** Die Lider sind Kugelkappen in Hautfarbe, ohne Geometrie. Oberlid, Unterlid und Schräge kommen je Instanz aus den bestehenden AUSDRUECKE (ruhig, misstrauisch, wach, müde). Der Ausdruck bleibt also erhalten, anders als im ersten Entwurf („ohne Lider“).
- **Lidschlag als Zeit je Instanz** im Shader, ohne CPU-Verformung.
- **Blick zum Spieler im Vertex-Shader:** Die Spielerposition kommt als Uniform. Je Bild aktualisiert die CPU höchstens 12 Instanz-Matrizen (Lage, Größe, Aufpoppen).
- **Farben, Iris-Bild und Goo-Variante** kommen aus dem EyeRig-Profil und `eye-goo` als Uniforms. Ein Auge sieht also aus wie heute, nur ohne eigene Geometrie für die Lider.
- **Fern:** Ab etwa 90 m reicht dieselbe Instanz mit kleinerer Kugel (V-1960). Eine eigene Stufe braucht es bei 12 Augen nicht.
- **Verteilung und Stufen bleiben, wie sie sind:** `skyPlaetzeWfc`, die festen Hub-Plätze und die Stufen S0–S5 (V-1986, V-1960). Die Schnittstelle `createSkyEyes(THREE, {…})` mit `setStufe`, `setVariante`, `update` und `status` bleibt gleich. Hub und Studio wechseln nur über den Schalter.
- **Suchkegel** (`vfx/scheinwerferKegel.js`) sind optional, als zweites InstancedMesh, additiv, ein Draw Call. Nur bauen, wenn Georg Kegel will.

**Dreiecksbudget R2:**

| | R1 heute (5 Augen) | R1 bei S5 (12) | R2 bei S5 (12) |
|---|---|---|---|
| Dreiecke | 167 700 | ≈ 400 000 | **≤ 3 840** (12 × 320), mit Kegeln ≤ 4 500 |
| Draw Calls | 15 | ≈ 36 | **1** (mit Kegeln 2) |
| CPU je Bild | Rig-Update je Auge plus Lid-Verformung | ×2,4 | 12 Matrizen |
| Bildzeit | p50 +0,4 bis +2,2 ms, p95 +5 bis +10 ms | — | **Ziel p50 ≤ +0,3 ms, p95 ohne Sprung** |

**Abnahme R2:**
- Dieselbe Hub-Kamera, R1 und R2 als A/B-Bild: Die Augen müssen gleich lesbar sein (Ausdruck, Blick auf FB, Goo).
- Gepaarte Bildzeit mit demselben Messskript.
- Ein Handy-Lauf.
- Blind-Kritik nach §5.

**Gebaut** (`table-diorama/stage/studio/skyEyesR2.js`, Unit-Test `test/unit/skyEyesR2.mjs`):
- `createSkyEyes` schaltet bei `skyeyes=r2` auf die Instanz-Fassung um. Ohne Schalter bleibt R1 unverändert. Hub und Studio brauchen keine Änderung.
- **Augen:** ein InstancedMesh (Ikosaeder, 320 Dreiecke je Auge) mit MeshStandardMaterial. Licht und Nebel kommen also aus dem einen Rig der Szene.
  - Der Shader malt Augapfel, Pupille (#070707), Lider in der gemessenen R1-Farbe #9d821f mit dunklerer Lidkante, die Falte auf dem Augapfel und einen Umriss in Lidfarbe (wie die überstehenden Lidschalen von R1).
  - Die Lidstellung kommt aus den AUSDRUECKE, die Grundöffnung habe ich an den R1-Nahaufnahmen eingestellt. Lidschlag je Auge im eigenen Takt.
  - Goo-Variante (schwarzer Augapfel, rot glühende Pupille) über eine Uniform.
  - Die Plätze sind exakt wie bei R1 (Formel und feste Hub-Plätze gleich, im Beleg auf 0,1 m geprüft).
- **Suchkegel (Georg V-2468):** ein zweites InstancedMesh, ein Draw Call. Drei Instanzgruppen nutzen denselben Kegel:
  - Schaft: Shader aus `vfx/scheinwerferKegel.js`, additiv. Blickt man längs der Strahlachse, blendet er aus, sonst überzieht er das Bild.
  - Bodenfleck mit Rand: derselbe Kegel, flach gedrückt.
  - Lichthof hinter dem Auge: Der Strahl zielt auf FB und damit in die Spielkamera, darum liest sich der Scheinwerfer dort als Blendung an der Quelle. Der Hof leuchtet nur, wenn der Strahl zur Spielkamera zeigt.
  - Der Fleck kreist um FB, je höher die Stufe, desto enger (S5: auf FB). Beim Lidschlag ist das Licht aus.
  - Die Mimik ist 1,8-fach verstärkt, die Schattenseite des Augapfels aufgehellt.

**Gemessen** (dasselbe Skript, gepaart in zwei Runden, mit GPU-Lock):

| | ohne Augen | R1 (5 Augen) | R2 (5 Augen + Kegel + Flecken) |
|---|---|---|---|
| Dreiecke der Augen | – | 167 730 | **1 840** |
| Draw Calls | 224 | 239 | 225–226 |
| Bildzeit p50 Desktop (Endstand) | 20,7 / 19,0 ms | 21,7 / 22,5 ms | 19,1 / 20,2 ms |
| Bildzeit p95 Desktop (Endstand) | 31,0 / 29,4 ms | 36,5 / 34,3 ms | 28,5 / 30,7 ms |
| Bildzeit p50 / p95 Handy-Emulation | 20,9–21,4 / 29,1–29,5 ms | 18,2–22,0 / 29,9–36,6 ms | 16,6–21,2 / 24,8–28,8 ms |

R2 kostet also nichts Messbares, im Rauschen fremder GPU-Last, und p95 springt nicht mehr. Bei S5 mit 12 Augen sind es höchstens 4 416 Dreiecke (12 × 320 Augen, 12 × 48 Kegel, Fleck und Hof) und 2 Draw Calls (Unit-Test). Der Kegel hat dafür 16 Segmente. Der Handy-Wert kommt aus der Emulation (844×390, dpr 2) auf dem Desktop, nicht von einem echten Gerät.

Belege in `WETTER_DESIGN_PASS_R1/h2_himmelsaugen/`:
- `r1_hub.png` / `r2_hub.png`: Spielkamera.
- `r1_nah_*.png` / `r2_nah_*.png`: Nahaufnahmen misstrauisch und müde.
- `r1_seite.png` / `r2_seite.png`: Strahlen von der Seite.
- `r1_handy_hub.png` / `r2_handy_hub.png`: Handy-Ansicht.
- `r2_augen_folgen.webm`: Telekamera, FB läuft 45 m hin und her, die Pupillen folgen.
- `mass*.json`: Messdaten.

**Blind-Kritik H2:** R1 5,7 → R2 6,0 → R3 6,2 → R4 6,5 → R5 6,2. FAIL, die fünf Runden sind ausgeschöpft. Technik lag in jeder Runde bei 8.
- R1: Fleck und Strahl waren aus der Spielkamera nicht zu sehen, die Mimik war zu schwach. Behoben.
- R2: Der Strahl leuchtete beim Lidschlag, die Spitze lag als Keil auf der Pupille. Behoben.
- R3: Der Kegel überzog von innen das ganze Bild, dadurch graue Pupillen und blasser Boden. Behoben mit der Achsblende.
- R4: Der Strahl endete in der Luft, der Lichthof hing nicht vom Winkel ab, der Augapfel war unten zu dunkel. Behoben.
- R5, offen:
  1. **Ausgebleichter Vordergrund im Hub (echter Mangel):** Fünf Bodenflecken überlagern sich in wenigen Metern um FB, direkt vor der Kamera. Die Sättigung im unteren Bildfünftel fällt messbar (195 → 149, Handy 192 → 108), der Schatten von FB wird schwach. Der nächste Schritt wäre klein: Flecken im Hub deutlich schwächer, oder nur 1 bis 2 Augen mit Fleck.
  2. **Lichthof in der Seitenansicht:** Das kommt aus dem Beleg, nicht aus dem Spiel. Der Hof richtet sich nach der Spielkamera, das Seitenbild rendert eine freie Kamera. Im Spiel ist die Spielkamera immer die Bildkamera.
  3. **Haarlinien an Kegelkanten:** Sie entstehen, wenn ein Strahl knapp an der Telekamera vorbeiläuft (Video bei 0 s und 9,3 s), und sind schwächer als in R3. Offen.
  4. **Pupillenfolgen schwach belegt:** 45 m Weg auf 250 m Entfernung sind nur etwa 10° Blickwechsel. Im Video ist es zu sehen, auf sechs Einzelbildern kaum.
- **Zur Entscheidung für WS0:**
  - Die Silhouette ist in der Nahsicht eckig (320 Dreiecke je Auge, Budget). Mit Ikosaeder Stufe 4 wären es 500 je Auge, bei S5 rund 6 900 Dreiecke statt 4 416.
  - Ob der Schwarm aus der Spielkamera als Späher mit Suchscheinwerfer liest, zeigt am besten das Video an Georgs Karte.

**H2b (WS0 nach der Kritik):**
- Bodenfleck nur noch an 2 Augen und deutlich schwächer. Die Sättigung im unteren Bildfünftel des Hub-Bilds liegt jetzt bei 184, R1 ohne Flecken bei 189 (vor H2b 149). Schaft und Lichthof bleiben.
- Ikosaeder Stufe 4 mit 500 Dreiecken je Auge: Die Nahsicht ist rund. Bei S5 sind es 6 576 Dreiecke und 2 Draw Calls (Unit-Test), im Hub mit 5 Augen rund 2 740.
- Die Bildzeit habe ich nach H2b nicht neu gemessen: rund 900 Dreiecke mehr im Hub, bei Werten im Rauschen.
- Neu aufgenommen sind `r2_hub.png`, `r2_nah_0.png`, `r2_nah_3.png` und `r2_seite.png`. `r2_augen_folgen.webm` und die Handy-Bilder stammen noch von vor H2b; sichtbarer Unterschied dort nur die etwas eckigere Silhouette.
- Lichthof im Seitenbild und Haarlinien an den Kegelkanten bleiben laut WS0 offen, ohne Änderung.

**Offen:** Eine eigene Fern-Stufe (V-1960) ist nicht gebaut: Bei höchstens 12 Augen und 320 Dreiecken je Auge lohnt sie nicht. Die Größe folgt den Hub-Plätzen von R1 (im Hub rund 20 px Radius). Ob „nah höchstens FrizzleBob-Kopfgröße“ so passt, entscheidet Georg an der Karte.

## H3 · Wetter-Manipulation (Schnittstelle und VFX gebaut, Spielregeln offen)
- `strikeAt(target, { follow, height, id })`: ein Blitz an einen Ort oder auf ein Ziel, das er bis zum letzten Schlag verfolgt. Die Bahn kommt aus etwa 140 m Höhe. Ereignis `weather:strike` mit `{ target, pos, at }` auf `window`. Auch erreichbar über `window.__kfbWeather.strikeAt`.
- `chemtrail({ from, dir, length, speed, alt })`: eine Flugzeug- bzw. Drohnenspur in 150–250 m. Die Wölkchen entstehen dicht, treiben mit dem Wind, gehen in 30–60 s zu einem Wolkenband auf und verblassen. Der Look ist Cartoon (Licht- und Schattenseite mit harter Stufe, Farben aus der Luft), ein Draw Call. Ereignis `weather:chemtrail`.
- Beides lässt sich aus Karten bzw. Decks über `window.__kfbWeather` auslösen. Bild: `WETTER_DESIGN_PASS_R1/h3_chemtrail.png` (Band oben am Himmel, Fahrkamera; die Fahrkamera zeigt nur einen schmalen Himmelsstreifen, V-1161).

**Bildfragen für Georg** (drei Fragen ohne Zahlen, WS0 macht daraus Hub-Karten). Grundlage sind Georgs Worte vom 02.12.: „Blitze des Wetters können den Spieler gezielt verfolgen und treffen, ggf. Tin Foil Hat zum Schutz … Chemtrail-VFX für die Conspiracy-Kontexte und -Decks.“
1. **Was passiert, wenn ein Blitz FrizzleBob trifft?** Bild: `hafen_blitz.png`.
   - A: Es tut weh, er verliert dabei etwas.
   - B: Nur ein Schreck: Er zuckt und qualmt, sonst passiert nichts.
   - C: Der Blitz schlägt knapp neben ihm ein, nie auf ihm.
2. **Wie schützt der Tin Foil Hat?**
   - A: Man sieht ihn auf FrizzleBobs Kopf, und Blitze prallen sichtbar daran ab.
   - B: Er schützt unsichtbar, wie ein Bonus.
   - C: Er schützt gar nicht, er ist nur Kostüm.
3. **Wo tauchen Chemtrails auf?** Bild: `h3_chemtrail.png`.
   - A: Nur in den Conspiracy-Decks und -Kontexten.
   - B: In allen Decks, als Wetter-Karte.
   - C: Auch von selbst am Himmel, ohne Karte.

Spieltext ist noch keiner geschrieben (Englisch als Daten, sobald Georg entscheidet; keine interne Lore im Spieltext).
