# RETURN · Effekt-Vitrine R2: schlanke eigenständige Fassung (WS0)

Zweig `ws0/vitrine-schlank-r2` ab `game/integration-r2` (f596e7cd), gepusht, nicht gemergt. Flag `vitrineseite=r2` (nur die Seite setzt ihn, im Spiel nie).

## Stand
- **Eigene Seite** `vitrine.html` + `src/start/vitrineSeite.jsx`: setzt zuerst den Seiten-Hash (`vitrineSchlank.js`: Slice-1-Satz ohne HUD-, Welt-, Viertel-, Diorama-, Musik-Schalter plus die Vitrinen-Schalter aus `vitrineSchalter.js`), lädt dann `vitrineBuehne.jsx` (M1World mit Kampfbühne, gleiche Licht-, Knete-, Augen-Wege, kein eigenes Licht). Einzige Oberfläche: Vitrinen-Panel (einklappbar, Handy wie R1).
- **Eigener Build** `vitrine.vite.config.js` (aufgeteilt, Basis `./`, Ausgabe `dist-vitrine/`, Vite-Baustein `scripts/vitrine/viteVitrineSchlank.mjs` lässt Welt-, Viertel-, Diorama-, Himmel-, Musik-, HUD-, Fahrzeug-, Slop-/Pop-up-Dateien aus); Aufruf `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build -c vitrine.vite.config.js`, Größen `node scripts/vitrine/groessen.mjs`.
- **Fund in dieser Runde:** Bilder unter 4 KB wurden als data:-Adressen eingebettet, die Effekseer-Laufzeit scheiterte daran (texImage2D, z. B. Crescent Slash). Behoben mit `assetsInlineLimit: 0` im Vitrinen-Build.
- Spiel unverändert: normaler Build (KFB_SPLIT=1) grün, Rauchtest ohne Schalter (Gate `NUR=rauch`) grün, `#vitrine=r1` im Spiel wie vorher (Unit-Test `spielEinstiegUnveraendert`).

## Gate (Metal, hartes Zeitlimit, `test/_vitrine-gate.mjs` mit `DIST=dist-vitrine PROTO=http|file MESSEN=0`)
| Prüfung | Ergebnis |
|---|---|
| Figuren (http) | 109 von 109 |
| Waffen (http) | 35 von 35 (Blaster im ersten Lauf rot, weil parallel CI lief; Wiederholung grün, auch über file://) |
| Effekte (http) | 50 von 50 wählbare (die 4 „zu teuer“ ausgegrauten aus R1 bleiben ausgegraut: abilities.ice, abilities.glacier, quarks.muendung, quarks.treffer-funken) |
| file:// | Seite, Katana, Blaster, 6 Effekte (u. a. alle Effekseer-Wege mit Blob-Texturen) grün |
| Konsolen-/Seitenfehler | 0 (nur 404 für `vehicle_soul_r1/manifest.json` und `h15/index.html`, Musik-Bett bzw. Hypernormalisierung, ohne Wirkung) |
| DOM | nur Panel, Fadenkreuz der Zielhilfe (`combat-aim-r1`, `fadenkreuz`, gehört zu Waffen-Zielen) und leere Sprechblasen-Ebene; kein HUD v6, Radio, Minimap, Fluff-Leiste, Tacho, Kartenziele |
| CI `scripts/ci/run.mjs` | 236 Tests, 234 grün, 2 bekannt rot, Rückfall 0 |

Messungen der Bildzeit (Kosten ≤ 3 ms) nicht wiederholt: Effekte unverändert aus R1, Brief verlangt keine neue Messung.

## Größen (Ziel 3)
| Ziel | Messwert | Ziel erfüllt |
|---|---|---|
| Build auf der Platte ≤ 300 MB | **425,6 MB** (assets 267,7 + kfb-cast 156,9 + basis 0,6) | **nein** |
| Erstladung ≤ 25 MB | **ca. 60 MB** (276 Dateien, ohne Kompression; Bereitschaft nach 8–9 s lokal) | **nein** |
| typische Sitzung ≤ 120 MB | 72 MB (Seite), 90 MB (Waffen), 99 MB (50 Effekte); alle 109 Figuren nacheinander: 254 MB | ja |

Ursachen der Überschreitung: `figuren=alle` (Prüffiguren aus R1 in der Wahl) legt 157 MB Mixamo-Körper unter `kfb-cast/`, davon ist Ortiz allein 47,7 MB; einige Körper liegen zusätzlich als Bundle-Datei in `assets/` (Doppelung, z. B. X-/Y-Bot 15 MB, Boss 5 MB). Die Erstladung enthält Skript 20 MB (vitrineBuehne 12,5 MB, fluffSuck 3,5, rapier 2,2) und ca. 31 MB Figur-/Bewegungs-GLB, die M1World beim Start lädt. Gesenkt werden kann mit: (a) Prüffiguren nur über Schalter statt Standard (Wahl bleibt, Platte ca. 270 MB), (b) Doppelungen cast/assets zusammenlegen, (c) Bewegungsbibliotheken je Figur statt alle beim Start. Das ist Umbau im Ladeweg, nicht in dieser Runde gemacht; Entscheid bei WS0.

## Belege (`_privat/belege_r1/`)
- `runde_30s.mp4`: 30-s-Runde wie R1 über die gebaute Seite (http), Panel sichtbar.
- `stills/start_<Größe>.png` und `stills/effekt_<Größe>.png` für 1600×900, 1280×800, 820×1180, 390×844 und 844×390 (über file://). Selbstprüfung: Panel überlappt nichts Wichtiges und klappt ein; im Querformat 844×390 scrollt das Panel (max. 70 % Höhe, `overflow:auto`, wie R1), nichts Abgeschnittenes ohne Scroll.
- `gate_http_*.json`, `gate_file*.json`, `gate_rauch.json` mit Dateilisten (`*.dateien.json`) und Größen.

## Gekaufte Assets im privaten Build (für öffentlich/privat)
- Mixamo-Körper und Prüffiguren unter `kfb-cast/50_BLENDER/*/_privat_kauf_asset/` (47 Dateien, 121 MB: Ortiz, Michelle, Vegas, Boss, X-/Y-Bot, Bots r4, Spielzeug-Soldaten u. a.) plus Mixamo-Bewegungsbibliothek (library_r3, 7 Dateien 21 MB).
- Unity-VFX-Texturen (`unity_vfx_r1`, 16 MB, u. a. Impact/Fire-Package), Effekseer-NextSoft-Beispiele, 00GameDevs, Elements (Vendor-Pakete im Repo).
- KayKit/Kenney (frei) in `assets/`.
Nichts davon in `src/private/` committet; Build nur privat verteilen.

## Offen
1. Größenziele Platte und Erstladung (oben), Entscheid für (a)/(b)/(c).
2. Doppelte Aufnahme `setPointerCapture` (8 harmlose Seitenfehler im Video-Lauf durch Playwright-Mausklicks, wie in R1).
3. Metal lief ohne Hänger; ein früherer SwiftShader-Gesamtlauf war zu langsam (80 s je Effekt) und wurde abgebrochen.
4. Fadenkreuz der Zielhilfe bleibt auf der Seite (nötig zum Schießen); falls gewünscht, ausblenden.

---
# Ergänzung (Runde nach WS0-Entscheid)

## Umgesetzt
1. **Prüffiguren nur über Build-Schalter:** `VITRINE_ALLE=1 KFB_SPLIT=1 node node_modules/vite/bin/vite.js build -c vitrine.vite.config.js` legt alle 104 Prüffiguren-Dateien unter `kfb-cast/`. Ohne Schalter kopiert der Build nur The Boss (reduzierte `review.json` mit einer Zeile, Körper und Mixamo-Clip-Paket `library_r3`); die Seite zeigt dann die Wahlliste des Spiels plus The Boss (15 Figuren), Namen unverändert. Der Hash der Seite bleibt `figuren=alle`, der Unit-Test ist unverändert grün. Grund für die Boss-Zeile: Schwert und Schild sowie Stangen halten nur mit der Mixamo-Zeile des Boss (die Cabrio-Fassung des Boss reichte im Gate nicht, POSE_LOADING).
2. **Doppelungen:** Im Build werden Prüffiguren-Körper, die schon als Bundle-Datei unter `assets/` liegen, als fester Verweis auf dieselbe Datei gelegt (eine Datei, zwei Pfade; Boss 4,9 MB; im Alle-Build 27 Dateien, 20,6 MB). Zusätzlich aus dem Vitrinen-Build gelassen: Mixamo-Bots X/Y (nur Prüffiguren-Wahl, kommen im Alle-Build aus `kfb-cast/`), KayKit-Kartenbilder, Disco-Figuren, Blob-Turm, Opfer-, Duell-, Marsch-Figuren und Boss-Cabrio-Clips.
3. **Größen:**

| Build | Platte (Summe der Dateien) | Platte (du, Verweise einmal) |
|---|---|---|
| Standard | **248,4 MB** (≤ 256 erfüllt) | 238 MiB |
| `VITRINE_ALLE=1` | ca. 390 MB | ca. 370 MiB (Stichprobe Boss, Ortiz, Big Vegas grün, Sitzung 137 MB) |

Erstladung weiter ca. 60 MB (Spitze: Skript 20 MB, Figur- und Bewegungs-GLB 31 MB). Später: Bewegungsbibliotheken je Figur laden statt alle beim Start (nicht gemacht, nur vermerkt).
4. **Bildzeit mit Metal gemessen** (`lockf -t 600`, Zeitlimit 3000 s, kein Hänger): alle 50 wählbaren Effekte mehr als +1,4 ms, Median −0,4 ms, Grenze 3 ms eingehalten (größte: effekseer.fireball +1,37, abilities.pyre +1,06, effekseer.phantasm +0,91). Beleg `_privat/belege_r1/alt/gate_http_effekte_messen.json` (Build davor, Effekt-Pfade seither unverändert; funktionaler Lauf mit dem endgültigen Build siehe unten).
5. **napi-Abbruch** (`Failed to convert rust &str into napi string`, `vite build` ohne `KFB_SPLIT=1`): tritt im Stamm `game/integration-r2` (f596e7cd, eigene Arbeitskopie, ohne meine Änderungen) genauso auf, mit `KFB_SPLIT=1` baut es. Vorbestehend, nicht behoben.

## Gate mit endgültigem Build (http, Metal)
- Figuren 15 von 15, Effekte 50 von 50, Waffen 34 von 35. DOM nur Panel, Zielhilfe, leere Sprechblasen-Ebene. Seitenfehler 0. file://: Seite, Katana, Sword and Shield grün.
- **Blaster:** rot, wenn er im selben Lauf direkt nach Schwert und Schild (Figurwechsel Boss → FrizzleBob) geprüft wird, grün allein und nach Katana/Pistole. Gleiches Verhalten im Spiel-Einstieg `#vitrine=r1` am Entwicklungsserver, also kein Ergebnis der schlanken Seite. Offen, Ursache in der Prüfreihenfolge oder im Wechsel unklar.
- Belege neu: `runde_30s.mp4`, Stills aller fünf Größen (Standard-Build); CI 236 Tests, 234 grün, 2 bekannt rot, Rückfall 0; Hauptbuild mit `KFB_SPLIT=1` zuvor grün.
- Sitzung im Standard-Build: 95 MB (Effekte), 117 MB (15 Figuren und 35 Waffen in einem Lauf), Ziel ≤ 120 MB eingehalten.

---
# Ergänzung: Artefakt-Grenzen (≤ 500 Dateien, ≤ 256 MB, keine Datei > 15 MB), Stamm cb74170a

Arbeitszweig `ws0/vitrine-schlank-r2` neu ab `cb74170a`, ein Commit obenauf (schneller Vorlauf, kein Force).

## Ergebnis Standard-Build
| | vorher | jetzt | Grenze |
|---|---|---|---|
| Dateien | 1352 | **454** | ≤ 500 |
| Summe | 248 MB | **251,2 MB** (240 MiB, ohne `.vite`-Manifest, das nicht hochgeladen werden muss) | ≤ 256 MB |
| größte Datei | 12,5 MB | **12,9 MB** (vitrineBuehne.js) | ≤ 15 MB |

## Wege (alle drei, begründet)
1. **Kleinkram einbetten:** `assetsInlineLimit` als Funktion, 100 KB. Nicht eingebettet bleiben alles unter `effekseer/`, `.gltf`/`.bin` (externe Nachbardatei), `.efk`, `.efkmat`, `.efkmodel`, `.wasm` (Effekseer-Laufzeit scheitert an data:-Adressen, siehe R2-Fund). Eingebettet werden damit kleine Bilder, GLB, Töne (ogg/mp3/m4a) und Schriften. Damit die Einbettung keine Datei über 15 MB macht, trennt `build.rolldownOptions`-`codeSplitting` sie in 13 Stücke `eingebettet-*.js` (je ≤ 8 MB) und legt alle `*.character.json` in `figuren-daten`.
2. **Chunks zusammenlegen:** Wrapper-Chunks je träger Glob-Datei (229 Stück) wären auch mit Gruppen geblieben. Neuer Vite-Baustein `vitrineGlobEifrig` (nur Vitrinen-Build, `scripts/vitrine/viteVitrineSchlank.mjs`) macht jede träge `import.meta.glob`-Gruppe auf JSON oder `?url` eifrig, gleiche Form (Eintrag = Funktion, die das Modul liefert). Spiel-Quelltext unverändert; Unit-Test des Umbaus im Aufruf geprüft.
3. **Nicht benötigte Dateien raus:** der doppelte Boss-Körper unter `assets/` (kommt über `kfb-cast/`, 4,9 MB, hielt die Summe knapp über 256 MB), Wald-Bewuchs (KayKit Forest Nature, 84 gltf + 84 bin, `veg=0`) und alle 25 `.md` aus dem Build.

## Kosten dieses Wegs (Entscheid WS0)
Weil kleine Dateien jetzt im Skript stecken, wächst die Erstladung von ca. 60 auf ca. 90 MB und die Sitzung (15 Figuren + 35 Waffen in einem Lauf) von 117 auf 146 MB (Effekte 124 MB; Ziel war 120). Auf dem Artefakt zählen Dateizahl und Größe, nicht die Ladeform; Plattengröße gleich. Spätere Entlastung: Bewegungsbibliotheken je Figur laden.

## Gate (Metal, Zeitlimit, endgültiger Build)
- http: 15 von 15 Figuren, 50 von 50 Effekte, 34 von 35 Waffen (Blaster nach Sword and Shield wie bekannt, Prüfreihenfolge, kein Rückfall), DOM nur Panel, 0 Seitenfehler.
- file://: 3 Figuren, Katana, Sword and Shield, Pistole, 5 Effekte (Effekseer, Elements, Abilities, 00GD) grün, 0 Seitenfehler.
- Belege `_privat/belege_r1/artefakt/`.

Einbettungsgrenze 100 KB gewählt: bei 40 KB 699 Dateien, bei 70 KB 597, bei 100 KB 454. Endgültiger Build nochmals geprüft: http 15 von 15 Figuren, file:// Sword and Shield, Polearm, Katana und 2 Effekte grün, 0 Seitenfehler (`artefakt/final_*.json`); die vollen Läufe (50 Effekte, 35 Waffen) liefen mit dem Stand davor (456 Dateien).
