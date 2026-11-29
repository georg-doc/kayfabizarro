# RETURN · Ride R5: echtes Achterbahn-Gefühl (Agent für WS0, 24.11.2026, Georg q865)

**Zweig:** `ws0/ride-r5-achterbahn` @ 28bbeae9 (ab `ws0/ride-r4-hypernorm` @ea9d17a1), gepusht nach georg-doc/KFB-Stunt-Car-Race, **nicht gemergt**. Kein `src/private/` im Zweig (diff-tree gegen ea9d17a1 geprüft).

**Absicht gespiegelt:** Unterwasser-Achterbahn statt Röhrenflug: Die Bahn stürzt, hebt über Kuppen ab, legt sich tief in Kurven, schraubt sich in Spiralen und überschlägt sich, das Tempo kommt aus der Höhe und folgt den Einsätzen des Songs. Die Kamera spürt jede Kraft, der Fisch legt sich hinein, und frontal sieht man ihn reagieren. ECHO spricht von schlichten schwarzen 3D-Flächen. Genre: Cartoon-Unterwasser-Rollercoaster.

**Ergebnis kurz:**
- **Technisch fertig.** Gate in Zahlen grün, Tests grün, `KFB_SPLIT=1`-Build grün, Rauchtest im Aqua-Host ohne Seitenfehler.
- **Bildzeit nicht im Ziel:** +1,4 bis +1,8 ms (Ziel ≤ +1 ms), siehe Abschnitt 3.
- **Blind-Kritik nicht bestanden:** bestes Mittel 5,9 (Runde 1 und 3). Gestoppt nach Regel, weil Runde 2 und 3 das beste Mittel nicht übertroffen haben.
- **Paarvergleich gegen R4:** In allen drei Runden besser bei Absicht, Ziel-Treue sowie Bewegung und Timing.

## 0 · Bestand
- **1:1 übernommen:**
  - HyperNorm-Röhre, Farbwechsel und Engine-Einstellungen aus R4 (`rideHn.js` unverändert).
  - Ringe, Blasen, Welt und Röhre: bestehende Module, nur neu entlang der Linie ausgerichtet.
  - Uhr, Songkarte und Abschnitte; ECHO-Plan, Stimme und Ducking wie R4.
  - Kamera-Schwenk hinten/vorn (R4), jetzt entlang der Bahn geführt.
- **Neu:**
  - `src/ride/rideKamera.js` (Kräfte-Kamera).
  - `src/ride/rideFisch.js` (Fisch-Spur).
  - `src/ride/rideMonitor.js` (schwarze 3D-Fläche).
  - Fahrelemente und Ereignisse in `rideBahn.js`.
  - Songkarte: Choreografie `elemente` und `frontal.takte`.
  - Test `test/unit/rideR5.mjs`.
  - Beleg-Werkzeuge `test/_ride-r5-overlay.sh`, `_ride-r5-hostpatch.py`, `_ride-r5-beleg.mjs`, `_ride-r5-video.py` (aus den R4-Werkzeugen).

## 1 · Was gebaut ist
**Bahn (Denkmodell echte Achterbahn: die Form macht das Tempo):**
- **Grundlinie** wie bisher aus der Songkarte (leise oben, Einsätze unten). Darauf liegen die Elemente als Form, das Tempo kommt aus der Energie.
- **Drop:** Die Bahn hält an der Kuppe und stürzt dann steil (bis 62°). Die großen Drops liegen auf den Einsätzen: Takt 21,4 (13 m), 29,2, 73,4 (17 m, der größte) und 104,9.
- **Airtime-Kuppe:** Die Höhe ist so gewählt, dass der Scheitel bei seinem Tempo schwerelos wird. Auf ruhigen, langsamen Takten bleibt es eine ruhige Kuppe.
- **Steilkurve:** Die Querneigung kommt aus Tempo und Krümmung, bis gut 65°.
- **Helix:** 6 Stück von 360° bis 720°, mit 5–7 m Steigung je Umlauf (sonst läge die Spirale auf sich selbst).
- **Inversion:** 4 Loopings, 2 Korkenzieher (mit Bogen) und ein Zero-G-Roll auf einer Kuppe.
- **Bremsstrecke:** Takt 103–104, die Energie wird flach abgebaut. Danach folgt der letzte Drop in den Ausstieg.
- **Ruhiger Abschnitt C:** weite Serpentine, ruhige Kuppen und eine langsame Spirale, ohne Inversion.
- **Selbstschnitte:** Die Bahn schneidet sich nicht. Richtung und Stärke werden je Kurve gewählt, die Suche ist schrittweise und damit schneller: 0,3–0,6 s Aufbau statt 2,3 s in R4.
- **Ereignisse aus der fertigen Bahn:** drop, airtime, steilkurve, helix, inversion, kuppe, bremse, ausstieg, gelesen aus den gefühlten Kräften mit dem gezeigten Tempo. Die Liste steht als `ride.ereignisse` bereit.

**Kamera (alles aus der Fahrphysik, kein Zufall):**
- Sitzt auf der Bahn hinter dem Fisch (Nachlauf). Vorausblick in die Kurve; vor Drops geht der Blick über die Kante (8 m). In engen Bögen blickt sie nicht über den Bogen hinaus, damit der Fisch im Bild bleibt.
- **Rollen:** Die Kamera rollt mit der Schiene, mit kurzem Nachlauf und leichtem Überschwingen.
  - In aufrechten Kurven hält sie zur Hälfte zum Horizont zurück (Kritik R2: sonst bleiben die Ringe im Bild aufrecht, und keine Neigung ist zu sehen).
  - Über Kopf folgt sie der Schiene ganz.
- **Federn:** Senkrecht mit der gefühlten Last (das Tal drückt, Airtime hebt), seitlich hängt sie mit der Fliehkraft nach.
- **Sichtfeld:** Tempo plus Stoß bei Beschleunigung, Puls an den Fassungen.
- **Rütteln:** nur an Übergängen, aus dem Ruck der Kräfte, als gedämpfte feste Schwingung. Die R4-Zufallswackler auf den Schlägen sind entfernt.
- **Frontale Momente:** 5 Stück (Takt 19,6, 62,8, 72,0, 90,6 und 103,5), je 1–1,6 s plus Schwenk (0,8 s).
  - Der Schwenk läuft entlang der Bahn über den Fisch und bleibt in der Röhre; der Test prüft das.

**Fisch:**
- Er legt sich in die Kurve (mit Nachschwingen), die Nase zeigt nach innen, Airtime hebt ihn im Querschnitt an, das Tal drückt ihn hinunter.
- Gummi-Verformung wie R3/R4.
- Die Spur siehe Abschnitt 2. Die Mimik spielt der Host.

**ECHO:**
- Neue Voreinstellung: ein abgerundeter flacher schwarzer Block mit bündigem Schirm.
  - Ohne Botschaft ist der Schirm schwarz.
  - Text und Glitch kommen aus der Sender-Ebene der Engine.
- Gleiche Takte, Zeilen, `echo` und `ducken` wie R4.
- Nach Kritik R1/R2:
  - Die Schrift ist größer.
  - Der Satz bleibt 1,6 s stehen.
  - Die Fläche fliegt hinaus, sobald die Botschaft weg ist.
  - Sie wird nach dem Röhrenglas gezeichnet (die Glasbrechung lag über dem Text).

## 2 · Schnittstellen-Änderungen für den Aqua-Host
`createRide` ist kompatibel; alle neuen Felder sind ergänzend und in der Kopfzeile von `createRide.js` dokumentiert.

**Geänderter Eingang:**

| Feld | Bedeutung |
|---|---|
| `monitor` | Weglassen (oder `null`): schwarze 3D-Fläche des Moduls (Voreinstellung, Georg q865). Eigene Fabrik wie in R4 geht weiter. `false`: keine Monitore. **Aqua:** Den R4-Patch `monitor: rideMonitor` entfernen, dann gilt die schwarze Fläche. |

**Neue Felder im Stand:**

| Feld | Bedeutung |
|---|---|
| `fisch.stimmung` | `gluecklich` \| `aengstlich` \| `skeptisch` \| `verwirrt` \| `begeistert` \| `erleichtert` |
| `fisch.staerke` | 0…1: fein ≤ 0,35, cartoon 0,4–0,7, extrem ≥ 0,8 (nur bei Drops und Inversionen) |
| `fisch.wechsel` | neue Stimmung, nur im Bild des Wechsels (sonst `null`) |
| `fisch.ereignis` | auslösendes Bahn-Ereignis (`drop`, `airtime`, `inversion`, `kuppe`, `helix`, `steilkurve`, `bremse`, `ausstieg`) oder `null` |
| `fisch.blick` | `{ x, y }` aus Sicht des Fischs: x > 0 rechts, y > 0 oben, 0/0 geradeaus. Ziel: Kurveninnenseite, in den Drop hinunter, zum Monitor, solange ECHO spricht, in die Kamera bei frontal |
| `fisch.frontal` | true, solange die Kamera vor dem Fisch ist (Gesicht sichtbar) |
| `fisch.lage` | `{ roll, nick, gier }` in rad, zusätzlich zum Rahmen der Schiene: roll > 0 = rechte Seite unten, nick > 0 = Nase hoch, gier > 0 = Nase rechts. Das Modul setzt sie schon auf die Figur |
| `fisch.heben` | Versatz im Querschnitt nach oben in m (Airtime); setzt das Modul schon |
| `kraft` | `{ gU, gR }`: gefühlte Last in g, für Ton und Host-Effekte |

- **Neu am Ride-Objekt:** `ereignisse`, `gate`, `stimmungsPlan`, `frontalPlan`.
- **Songkarte** `cartoon_chase.songkarte.json`:
  - `elemente` ist neu choreografiert.
  - Neuer Block `frontal.takte`.
  - Bei C und B4h steht `kamera` jetzt auf hinten.
  - **Aqua:** Die Songkarte gehört zum Modul und muss mitkopiert werden; mit der R4-Karte fährt die R5-Bahn nicht.

**Host-Patch (Referenz, so im Beleg gelaufen: `test/_ride-r5-hostpatch.py`):**
```js
ride = await createRide({ THREE, camera, sea: seaWorld, karte: rideKarte, ringBilder: rideRinge, renderer, echoDauer })   // monitor weglassen = schwarze 3D-Fläche
// in rideFrame nach ride.update: wie R4 speak(o.echo.text) und Ducking; dazu die Spur auf das Augen-Rig des Fischs:
if (o.fisch) { /* Stimmung + Stärke → Mimik (Aqua), o.fisch.wechsel als Auslöser, o.fisch.blick → Pupillen (x rechts, y oben) */ }
```
- **Nur im Beleg (Platzhalter, keine Mimik-Lösung):** Die Stimmung wird auf eine vorhandene Pose des Aqua-Fischs gelegt, der Blick über `lookAt`. Die Kritiker lesen diese Gesichter als zu ähnlich; die echte Mimik baut der Aqua-Chat.

## 3 · Bildzeit (Readback wie R4, Takt 15–30, 30 fps im Echtzeit-Takt, gepaart R4/R5 im Wechsel, MacBook Pro M1 Max unter Last paralleler Agenten)

| Lauf | R4 p50 | R5 p50 | Δ p50 | Δ Mittel |
|---|---|---|---|---|
| 1 | 18,3 / 18,0 | 19,7 / 19,4 | +1,4 / +1,4 | +1,5 / +2,0 |
| 2 (ohne Vektor-Neuanlagen je Bild) | 17,5 / 18,0 | 19,3 / 19,5 | +1,8 / +1,5 | +1,7 / +1,7 |
| 2, nur Takt 23–30 | 17,3 / 18,1 | 18,1 / 18,8 | +0,8 / +0,7 | +0,9 / +0,8 |
| R5 mit R4-Kameraabstand und -Sichtfeld | 17,9 / 18,1 | 19,4 / 19,0 | +1,5 / +0,9 | +1,4 / +1,4 |

- **Ziel ≤ +1 ms:** nicht erreicht. +1,4 bis +1,8 ms über Takt 15–30, +0,7 bis +0,8 ms über Takt 23–30.
- **Ursache:** nicht die Modul-Rechnung (Kamera und Spur sind wenige Mikrosekunden je Bild). Die neue Bahn zeigt mehr Bildfläche je Bild: Röhre, Engine-Schalen und Ringe liegen in engen Bögen hintereinander im Blick. Dazu kommen der frontale Moment bei Takt 19,6 (Fisch groß im Bild) und der nähere Kameraabstand (gut 0,3 ms).
- p90/p95 steigen ebenfalls um 1–2 ms.
- **Messdaten:** `_privat/messung/bildzeit_r4_r5.jsonl`.

## 4 · Gate in Zahlen (`test/unit/rideR5.mjs`, sichtbare Fahrt ab Takt 9 bis zum letzten Ring)

| Prüfung | Wert | Ziel |
|---|---|---|
| Anteil gerader Strecke (Krümmung < 1/60 m und Querneigung < 0,15 rad) | **6,4 %** (R4: 40 %) | < 10 % |
| längstes gerades Stück | **0,57 s** (R4: 6,1 s) | ≈ 2 s |
| Drops | 16 (größter 17,3 m, Takt 73,4) | ≥ 1 |
| Airtime | 23 (kleinste Last −3,4 g) | ≥ 1 |
| Steilkurven | 30 (Neigung bis 1,15 rad) | ≥ 1 |
| Helix | 6 | ≥ 1 |
| Inversionen | 7 | ≥ 1 |
| Kamera-Querneigung folgt der Schiene | Korrelation 0,99, aufrecht 50 % der Schienenneigung, über Kopf 3,8° Abweichung | folgt |
| Kamera bleibt in der Röhre (auch beim Schwenk) | 0 Bilder außerhalb | 0 |
| Fisch-Spur | an jedem Ereignis gesetzt, alle 6 Stimmungen kommen vor, extrem nur bei Drop/Inversion, Ausstieg erleichtert, frontal Blick in die Kamera | ja |
| ohne Zufall | zwei Läufe identisch | ja |
| Selbstschnitte | 0 | 0 |

## 5 · CI, Build, Rauchtest
- **`node scripts/ci/run.mjs`:** 234 Tests, 229 grün, 2 bekannt rot, 3 Rückfälle.
  - `contract-static` war ein eigener Fehler (`camera.fov = …` gilt als globaler Zustand). Behoben auf das R4-Muster `camera.fov += …`, jetzt grün.
  - `bombVariantsR1` und `clownBombReferenceR1`: fehlende `src/private-gen`-GLBs, lokale Umgebung wie bei R4.
  - `ride.mjs`, `rideR4.mjs` und `rideR5.mjs` sind grün.
- **`KFB_SPLIT=1 npx vite build`:** grün. Gebaut in einen Scratch-Ordner (1,4 GB), danach gelöscht.
- Die vom CI-Lauf erzeugten `test/evidence`-Dateien wurden verworfen, nicht committet.
- **Rauchtest:** Ride im Aqua-Host (Overlay) fünfmal ganz durchgefahren, 0 Seitenfehler, keine Konsolenwarnungen aus Ride oder Engine.

## 6 · Belege (`replies/AQUA_RIDE_R5/_privat/`)
- **`belege_r1` … `belege_r3`:** je Kritik-Runde.
  - `ride_r5.mp4`: ganzer Ride mit Song, ECHO-Stimme und Ducking, 1280 × 720, 30 fps, Ton nach dem Ausstieg wie im Host.
  - `stills/`: je Fahrelement (`element_*`, z. B. Drop, Inversion, Helix, Steilkurve, Airtime, Kuppe), je frontalem Moment (`frontal_1…5`), die drei Monitore und je Abschnitt.
  - `protokoll.json`: Elemente mit Takt, Songzeit, Videozeit und Wert; alle Stimmungs-Wechsel; frontale Momente; Monitore; Farbwechsel; Gate.
- **`belege_r4`:** Endstand 28bbeae9, aufgenommen nach dem Stopp, ohne neue Kritik.
- **Erfasst** wie R4: Overlay der Aqua-Seite, nur `index.html` mit Host-Patch, Ride aus diesem Zweig, feste Zeitschritte. Aqua-Dateien sind unangetastet.

## 7 · Blind-Kritik (frischer Kritiker je Runde, nur ABSICHT, GENRE, Belege, Prompt und Matrix; Paarvergleich gegen `belege_r4/ride_r4.mp4` aus Ride R4)

| Runde | A | B | C | D | E | F | G | H | Mittel | Urteil |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 6 | 6 | 5 | 6 | 5 | 7 | 6 | 6 | **5,9** | FAIL |
| 2 | 5 | 5 | 5 | 5 | 5 | 6 | 5 | 6 | 5,25 | FAIL |
| 3 | 6 | 6 | 5 | 6 | 5 | 7 | 5 | 7 | **5,9** | FAIL |

**Paarvergleich gegen R4:**
- **Jede Runde besser:**
  - Absicht: Querlage, rollende Kamera, frontale Momente statt „gerader zentrierter Röhrenflug“.
  - Ziel-Treue: schwarze 3D-Flächen statt gemalter Rahmen, Fischreaktion.
  - Bewegung und Timing.
- **Handwerk:** in R1 gleich, in R2 und R3 schlechter, wegen der Schwenk-Bilder, Fisch außer Bild bei Inversionen und Weißblenden.
- Lesbarkeit, Ablauf, Ton und Technik jeweils gleich.

**Umgesetzt je Runde:**
- **Nach R1:**
  - Leere Monitorfläche: fliegt jetzt mit dem Ende der Botschaft hinaus; Schrift größer, Satz steht länger.
  - Fisch zu klein: Kamera näher (1,3 statt 1,55 m), Sichtfeld etwas enger.
  - Frontale Momente vor die großen Drops gelegt, damit man den Drop von hinten erlebt.
  - Bremsstrecke als eigenes Ereignis „erleichtert“, Zeitlupen-Kuppe ganz „skeptisch“.
  - Platzhalter-Posen deutlicher getrennt.
- **Nach R2:**
  - Helix und Steilkurven unlesbar, weil die Ringe im Bild aufrecht blieben: Die Kamera hält in aufrechten Kurven zur Hälfte zum Horizont zurück, jetzt kippen Bahn, Ringe und Fisch sichtbar.
  - Schwenk über den Fisch statt seitlich aus der Röhre.
  - Monitor nach dem Glas gezeichnet.
  - Abschnitt C abwechslungsreicher (eine Spirale statt sieben gleicher Kuppen).
  - Längerer Vorlauf der Angst vor großen Drops.
- **Nach R3 (ohne neue Kritik, Stamm §5):**
  - Fisch bei Inversionen aus dem Bild: Der Vorausblick ist in engen Bögen begrenzt; mit Stills geprüft, der Fisch ist im Looping jetzt im Ring.
  - Schwenk: läuft jetzt entlang der Bahn, die Kamera bleibt in der Röhre (Test).
  - ECHO-Schrift nochmals größer.
  - Steckt in 28bbeae9 und in `belege_r4`.

**Stopp nach Regel:** Runde 2 und 3 haben das beste Mittel (5,9) nicht übertroffen. Wie in R4 schwanken die absoluten Werte ohne Zielbild stark, die Paarurteile bleiben stabil.

**Kleinster Blocker als Karte:** Die drei wiederkehrenden Blocker liegen überwiegend beim Host bzw. außerhalb dieses Briefs.
1. **Weißblenden:** Bloom bzw. Sonne der Aqua-Nachbearbeitung, wenn die Kamera nach oben blickt (Drops, Inversionen, Zeitlupen-Kuppe bei 121 s). Die ersten 5 s gehören zum Host-Übergang Phantasm/Einsaugen.
2. **Gesichter im Platzhalter nicht unterscheidbar:** Das ist die Mimik-Arbeit des Aqua-Chats, die Spur liegt bereit.
3. **Flacher Song-Mix:** LRA 0,9–1,0 LU, Drops sind nicht hörbar (Host bzw. Song).

Vorschlag für die Hub-Karte: R5-Video (`belege_r4`) gegen R4 als Paar mit der Frage „Achterbahn-Gefühl jetzt da? PASS/TUNE/FAIL“. Die Mimik folgt als eigener Schritt beim Aqua-Chat.

## 8 · Abweichungen vom Brief und Entscheidungen ohne Rückfrage
- **„Querneigung der Kamera folgt der Schiene“:**
  - In aufrechten Kurven folgt die Kamera zu 50 %, über Kopf ganz.
  - Bei 100 % (Runde 1 und 2) sah der Kritiker in der geschlossenen Röhre keine Neigung, weil alles mitrollt. Das Gate prüft deshalb Korrelation und Anteil.
- **Tempo und Takt:**
  - Weil Kuppen bremsen, ist das gezeigte Tempo je Abschnitt leicht gestreckt (wie R2–R4). Höchsttempo 41–45 m/s statt 35 m/s, Zeitlupen-Kuppen bleiben 1–2 m/s.
  - Drops beginnen auf dem Einsatz, der Boden kommt gut einen Takt später (Physik). `test/unit/ride.mjs` und `rideR4.mjs` prüfen das jetzt so: Drop ab dem Einsatz, Soll-Tempo statt Momentan-Tempo. Die Absicht dieser Tests bleibt.
- **Bremsstrecke vor dem Ausstieg:** Die Songkarte hat nach dem Auslauf noch den Abschnitt D (Takt 105, Tempo 30). Deshalb folgt der Bremse ein letzter Drop in den Ausstieg. Im frontalen Moment 5 kippt „erleichtert“ deshalb in „ängstlich“.
- **GPU-Lock:** `lockf -k /tmp/kfb_gpu.lock` um jede Browser-Aufnahme und Messung. Ein fremder Lauf (`_vitrine-gate`) hielt den Lock einmal über 30 min; dann wurde gewartet, nichts beendet.
- **Belege:** Ein Video ist wie in R4 rund 400 MB groß, weil die Engine-Bilder schlecht komprimieren. Der Scratch ist aufgeräumt (Bildfolgen und Build gelöscht).

## 9 · Offene Punkte
1. **Bildzeit +1,4 bis +1,8 ms** (Ziel +1). Einfachste Stellschraube ohne Bahnänderung: Kameraabstand wie R4 (−0,3 ms, Fisch kleiner). Sonst Kosten der Engine-Schalen in engen Bögen (Kern/WSV, R4-Grenze „Engine unverändert“).
2. **Mimik beim Aqua-Chat:** Spur verdrahten (Stimmung, Stärke, Wechsel → Lider, Brauen, Pupillen; Blick → Pupillen), Eye-Pop nur bei extrem. Die Platzhalter-Posen reichen nicht für unterscheidbare Gesichter.
3. **Host-Look:** Bloom bzw. Sonne überstrahlt bei Blick nach oben. Im Ride ggf. Bloom-Schwelle oder Belichtung absenken (Aqua).
4. **Ton:** Fahrgeräusche bzw. Akzente auf `kraft.gU` und `fisch.ereignis` (Drop, Airtime) wären möglich; der Song-Mix selbst ist flach (Host bzw. Song). Die Stimmdateien der drei Sätze erzeugt Aqua mit `echo_stimmen.py` (wie R4).
5. **Für Aqua:** Songkarte und `src/ride/` aus dem Zweig übernehmen, im Patch den Monitor weglassen, Spur auf das Augen-Rig legen.
6. Eine Handy-Messung fehlt; es stand kein Gerät zur Verfügung.
