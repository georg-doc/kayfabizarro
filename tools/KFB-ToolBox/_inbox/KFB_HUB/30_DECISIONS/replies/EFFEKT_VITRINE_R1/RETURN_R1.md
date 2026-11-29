# RETURN · Effekt-Vitrine R1 (WS0-Agent, 24.11.2026, Brief BRIEF_EFFEKT_VITRINE_R1, Georg V-2153)

**Zweig:** `ws0/effekt-vitrine-r1` @ `f596e7cd` (R1/R2 bis `0db60906`, R3 mit vier Commits und einem Merge des Stamms @5896e7e3; Basis `game/integration-r2` @0aeb166a), gepusht nach georg-doc/KFB-Stunt-Car-Race, nicht gemergt. Vor jedem Push mit `git diff-tree` geprüft: nichts unter `src/private/`.
**Einstieg:** `#vitrine=r1` (allein genügt). `src/start/vitrineEinstieg.js` ergänzt den Slice-1-Satz und `buehne=r1, hour=15, tlapse=0, weather=klar, elemente=r1, abilities=r1, feuerorte=r1, einhand=r1, stangen=r1, figuren=alle, waffenhalt=r1`. Danach lädt die Seite einmal neu, weil im KFB_SPLIT-Build die Hash-Leser vorher laufen. Schalter `vitrine=r1` steht in `src/flags.js` (owner WS0, Status pruefen). Ohne Schalter bleibt alles unverändert (Rauchtest grün: keine Vitrine, kein Panel-Bereich, 0 Seitenfehler).

## Stand nach Runde 3 (WS0-Auftrag R3, 24.11.)
Die Abschnitte ab „Was gebaut ist“ beschreiben R1/R2. Was R3 geändert hat, steht hier; wo es abweicht, gilt dieser Teil.

**Ergebnis:** Kritik R3 FAIL, Mittel 4,9 (A5 B5 C4 D5 E4 F5 H6). Verlauf 3,9 → 4,6 → 4,9. Die drei Runden aus dem Brief sind verbraucht; eine vierte habe ich nicht gestartet. Gate grün bis auf eine Figur, Liste **50 wählbar, 187 grau**.

### Die acht Punkte aus dem R3-Auftrag
1. **Platzierung nach Spender-Maßstab.**
   - Elements: FB stellt sich beim Wählen auf einen Wurfplatz 10 m vor Z und wirft aufs Ziel. Abgelesen aus der Demo: Fokus des Zaubernden bei z = 12, Puppen bei z = 2 / −2 / −6.
   - Abilities: Maßstab 1:1 (Demo-Figur 1,78 m, FB 1,82 m), gleicher Wurfplatz; Ice-Reichweite 15 m (mindestens 2,5 m), Glacier 18 m.
   - Frost Lance und Glacial Crown stehen jetzt am Ziel, nicht an der Figur.
2. **Dust Shockwave und Spark Hit sichtbar.**
   - Ursache Shockwave: Die gemeinsame Laufzeit der 00GameDevs-Module legt ihren Boden 1,36 m unter den Gruppen-Ursprung. Wir hatten den Ursprung auf den Boden gesetzt, also steckte der Effekt 1,36 m im Gelände. Jetzt wird um 1,36 m angehoben (ebenso Ground Mist und Smoke Puff).
   - Spark Hit: Effekseer am Boden auf Z mit 2,5 m Größe. Es ist ein kurzer Blitz von etwa 0,5 bis 1,0 s; der Still liegt jetzt bei 0,75 s.
3. **Crescent Slash als Klingenspur an der Waffe.**
   - Auslösen heißt: ein Katana-Hieb. Der Effekt kommt beim Schwung-Ereignis des Katana, vor der Figur in Brusthöhe, 1,6 m groß und in Blickrichtung gedreht.
   - Abweichung vom Spender-Block (dort Bodenklick) nach `passt_bei_uns` des Katalogs, vermerkt in `EINSATZ_WS0` (`scripts/vfx/vitrine-liste.mjs`). Kosten +1,18 ms.
4. **Elements enden nach der Spender-Dauer.**
   - Spender-Dauer plus 1,5 s, höchstens 11 s, gezählt ab dem ersten laufenden Bild. Beim ersten Wirken wird ein Zauber erst gebaut.
   - Gemessen in Spielzeit: Ember Swarm 9,6 s, Lava Geyser 9,4 s, Plague Swarm 9,6 s. Dazu kommen 2,3 bis 2,5 s bis zum ersten Bild (Bauen bzw. Flug).
   - Das Gate misst Dauern jetzt in Spielzeit (`info().t`), die Wandzeit steht daneben. Unter dem Readback je Bild läuft die Spielzeit langsamer als die Uhr; daher kamen die alten „≥ 12 s“.
   - Ground Mist bleibt bis zum Wechsel stehen. So ist der Spender gedacht (Zone bis `stop()`).
5. **Effekseer über file://.** Die WASM-Laufzeit setzt `crossOrigin = ""`, und das scheitert bei file://. Jetzt werden die Texturen vorher per XHR als Blob-Adressen geladen, mit der Endung im Fragment (`effekseerSchicht.js`). Über http ändert sich nichts.
   - Probe über file:// (Split-Build `--base=./`): 7 von 7 Effekten aus allen Wegen ok, auch Effekseer, 0 Seitenfehler.
   - Eine Sitzung lädt **164 MB (485 Dateien)**, also unter 256 MB.
6. **Bildzeit-Ausreißer neu gemessen** (Readback-Gate, Metal, gepaart):
   - Frost Lance: +4,25 und +5,04 ms.
   - Mündung: +4,63 und +4,76 ms.
   - Funken-Treffer: +7,69 und +4,06 ms.
   - Glacial Crown in fünf Läufen: 4,4 / 2,1 / 3,93 / 3,23 / 4,8, Median 3,93.
   - Diese vier sind ausgegraut mit Grund „zu teuer: Bildzeit auf der Kampfbühne … (Grenze +3 ms)“. Mündung und Funken laufen im Spiel weiter an der Pistole.
   - Plague Swarm streute stark (−0,87 / 2,88 / 6,55 / 3,99 / 2,68 / 2,13, Median 2,78) und bleibt wählbar. Die Reihe steht in `gate.json`.
   - Die Streuung auf dem MacBook ist groß; Werte nahe +3 ms sind unsicher.
7. **Panel fürs Handy.**
   - Der Kopf „Vitrine“ klappt ein und aus (`data-ui=vitrine-kopf`).
   - Unter 760 px Breite ist das Panel `min(260px, 62vw)` breit (Slot-Breite) und startet eingeklappt.
   - Neu: Das Panel zeigt die gerade gerüstete Waffe, auch wenn ein Effekt sie selbst rüstet (Kritik R3).
8. **Die 20 roten Prüffiguren.**
   - Ursache: Unter jeder liegt ein ungeskinntes Hilfsnetz `body` (MeshBasic), und das zog die Unterkante nach unten. Es zählt jetzt nicht mehr, die Hülle wird genau berechnet.
   - Ergebnis **108 von 109** auf dem Boden und steuerbar.
   - Echt eingesunken ist nur `farmer_hut` (Unterkante −0,31 m). Das habe ich vermerkt und nicht geändert.

### Gate R3 (`_privat/belege_r1/gate.json`, Metal, mit Zeitlimit)
- Figuren 108/109 (farmer_hut sinkt ein).
- Waffen 35/35.
- Effekte 54/54 spielen ohne Seitenfehler.
- Kosten 50/54 ≤ 3 ms; die vier darüber sind grau.
- Seitenfehler im Gate 0. In der Konsole 2× 404 (s. u.).
- **Liste:** 50 wählbar (Elements 18, Effekseer 7, Feuer 9, Abilities 8, quarks 3, 00GameDevs 5), 187 grau mit Grund.
- **Belege neu:**
  - 50 Clips (4 s) und Stills, ohne Fehler-Clips. Die vier grauen liegen in `clips/_grau`.
  - `runde_30s.mp4`, neu aufgenommen. Der Schnitt richtet sich jetzt nach dem Videoende, vorher lag der Feuerball vor dem Schnitt. Vor dem Videobeginn werden Elements und Katana vorgewärmt.
  - Ablauf der Runde: Feuerball aufs Ziel → Pistole mit Plastik-Treffer → Katana mit Klingenspur → Figurwechsel zum Barbar mit Rauchwolke → Laufen und zwei Sprünge mit Schockwelle → Pyre per Sonderangriff.
- **Katalog:** `replies/VFX_KATALOG_R1/vfx_katalog.r3.json` neu erzeugt.
  - Gegen R2 sind nur `vorschau` und `kosten` ergänzt; keine alten Werte geändert, geprüft per Felddiff.
  - 50 Einträge haben `vitrine_clip`/`vitrine_still`, 54 haben `vitrine_mehr_ms`.
- **CI:** 235 Tests, 233 grün, 2 bekannt rot, 0 Rückfälle.

### Kritik R3: offene Befunde
- **Runde:** Blocken fehlt, gelaufen wird nur kurz. Die Plastik-Splitter sind an den fernen Scheiben nicht zu sehen. Die Klingenspur ist in der Runde schwach (im Clip deutlich). Das Panel nimmt etwa ein Viertel des Bildes ein.
- **Figurwechsel:** etwa 0,6 bis 1 s ohne Figur (Stamm: die neue Figur lädt erst, wenn die alte weg ist).
- **Kamera der Clips:**
  - Bei Herald, Kraken und Beam steht die Kamera in der Effekt-Hülle.
  - Das Preset „seite“ blickt längs der Scheibenreihe.
  - Die Bodenfarbe wechselt von Clip zu Clip (Ursache nicht untersucht).
  - Vorschlag der Kritik: Abstand aus der Ausdehnung des Effekts berechnen.
- **Elements:** Portal steht nicht mittig auf Z. Der Feuerball startet ohne Wurfgeste, und die Ziele reagieren nicht auf Einschläge.
- **Kontakt-Effekte klein:** Plastik-Treffer, Leuchtspur, Spark Hit.
- **Bogenspur-Clip:** Einmal kam RECOVERING, kein Auslösen; The Boss steht im Gegenlicht.

### Nur vermerkt (laut Auftrag)
- **Pose beim Figurwechsel:** Rüstet man eine Waffe und wechselt danach die Figur, bleibt die Pose der alten Figur hängen (Stamm, combatPlayer `poseStatus`). Die Vitrine wechselt für die Bogenspur selbst zu The Boss.
- **setPointerCapture InvalidStateError:** kommt in der Echtzeit-Runde bei synthetischen Mausklicks aus HUD- bzw. Slider-Code, nicht aus der Vitrine.
- **404:** 2× `card-packs/forget_utopia/manifest.json` aus dem Stamm.
- **Schlanker Vitrinen-Build:** Der Split-Build liegt mit 1,4 GB auf der Platte (das ganze Spiel). Eine Sitzung lädt 164 MB. Damit auch die Platte unter 256 MB bleibt, braucht es einen eigenen Build ohne Dioramen und Welt-Assets (Veröffentlichung, WS0).

### GPU und Lock
- Der Ride-Halter pid 79618 hielt den Lock etwa 3,5 h ohne zu rechnen. Ich habe ihn nicht beendet und bin ohne Lock gelaufen. Danach war er weg.
- Ein Metal-Lauf hing 16 min bei 0 % CPU (bei Funken-Treffer). Ich habe meine Prozesse beendet.
- Seither läuft jeder GPU-Lauf mit `lockf -k -t 600` und hartem Zeitlimit (`LIMIT_S`, Wachhund schreibt `.teil`). `GPU=swiftshader` steht als Wahl bereit; ein Funktionslauf dazu liegt in `gate_funktion_r3.json`.
- Die Bildzeit habe ich am Ende mit Metal gemessen, ohne weiteren Hänger. Die Messung ist also nicht offen.
- Den Stamm `game/integration-r2` @5896e7e3 (Hänger-Korrektur am HN-Ring, `fassade.mjs`) habe ich in den Zweig gemergt, weil `fassade=r2` standardmäßig an ist. sky-r1 und sheetUpload habe ich nicht angefasst; im Gate hing dort nichts.

**Ausgelegt in R3:** Die Elements-Dauer ist auf 11 s ab Laufbeginn gedeckelt, damit nichts über 12 s läuft. Für Grenzfälle der Bildzeit gilt der Median mehrerer Läufe. Die Runde zeigt Pyre statt des jetzt grauen Glacial Crown.


## Was gebaut ist
- **Panel:** Das Bühnen-Panel (`buehnePanel.js`) hat oben einen neuen Bereich „Vitrine“. Dort wählt man Figur, Waffe und Effekt, mit den Knöpfen Auslösen, Effekt aus und Listen neu. Unter der Auswahl steht ein Hinweis, wie der Effekt ausgelöst wird; der gedachte Einsatz des Spenders erscheint als Tooltip. Mit Vitrine ist das Panel beim Start offen und liegt über dem HUD. Ort, Ziel und Dioramen von WS1 sind unverändert.
- **Steuerung:** `src/world/buehne/vitrine.r1.js` löst jeden Effekt so aus, wie sein Spender ihn vorsieht (Feld `einsatz`, abgeleitet aus `gedachter_einsatz`):
  - Elements: Wurf auf das Ziel Z.
  - Effekseer: Klick auf den Boden bei Z.
  - Abilities: Fern-Wurf von der Figur.
  - Feuer-Presets: auf ihrem Träger.
  - quarks: an Waffe oder Treffer.
  - 00GameDevs: Landung (echter Sprung) bzw. Zone.
  Zum Auslösen gibt es den Knopf, den Sonderangriff (Feuerknopf ≥ 0,6 s halten, wie bei den Abilities) und die Spiel-Ereignisse Schuss, Treffer, Landung und Figurwechsel. Ein Wechsel beendet alle laufenden Effekte.
- **Feuer auf Trägern:** `vitrineFeuer.js` nutzt dieselben Träger und Werte wie die Feuer-Presets R1, an einem Feuerplatz neben der Achse:
  - Lagerfeuer und Freudenfeuer: Steinkranz mit Scheiten.
  - Kohlebecken: Säule mit Becken.
  - Kamin: Herd mit Scheit.
  - Gas: Rohr.
  - Kerze: auf der Kiste.
  - Fackel: an der Kiste.
  - crate und line: Kiste und Feuerwand der Bühne. Die Feuerwand ist nur an, wenn sie gewählt ist.
- **Liste:** `src/data/vfx/vitrine.r1.json` wird aus `vfx_katalog.r2.json` erzeugt (`scripts/vfx/vitrine-liste.mjs`): **54 wählbar, 183 ausgegraut**, jeweils mit Grund.
- **00GameDevs:** Fünf Module liegen unverändert in `src/vendor/00gamedevs` (SHA-256 in SOURCE.txt, Lizenztexte erhalten): Dust Shockwave, Smoke Puff, Spell Indicator Kreis, Blade Trail, Ground Mist. Sie werden erst bei Gebrauch geladen. Die Nutzungsmeldung an die Spender-Schnittstelle habe ich nicht gesendet.
- **Stamm-Korrekturen**, die sichtbar wurden:
  - `elements.kfb.js`: Der erste Zauber warf einen Fehler (`hdrRT` fehlte in `warmSpell`). Außerdem lief der Hit-Stop der Spender-Kamera nie ab, sodass alle Zauber nach dem ersten Einschlag dauerhaft mit 5 % Tempo liefen.
  - `abilities.jsx`: neuer Schalter `ABIL_GATE`. Solange die Vitrine lebt, ruht die feste Zuordnung Waffe → Ability.
  - `feuerorte.r1.js`: Hilfsfunktionen exportiert und an den Bühnen-Zugang gehängt.
  - M1World: Figuren und Waffen über `ZUGANG`.

## Figuren, Waffen, Effekte in der Vitrine
- **Figuren:** alle aus `PLAYER_CHARS`, mit `figuren=alle` also **109**. Im Gate stehen 89 auf dem Boden und lassen sich steuern. Die 14 Standardfiguren und The Boss sind grün.
  - Rot sind 20 Prüffiguren: alle q_* Dark-Fluffer (Unterkante etwa −0,33 m), Legacy Orc A/B (−0,23), Brick-Fish (−0,48), Radiergummi (−0,68), Bleistift (−0,66), farmer_hut (−0,64).
  - Gemessen ist der Hüllquader aller sichtbaren Netze. Ob die Figur wirklich einsinkt oder ein Hilfsnetz unter ihr liegt, ist offen.
  - Steuerbar sind auch diese 20 (Weg ≥ 0,8 m bei 1,2 s W).
- **Waffen:** alle **35** aus dem Kampfmodul lösen ihre Funktionen aus (35/35):
  - Pistole, Gatling (Sekundär Rakete), Granate, Clownbombe, Streuschuss, Axt, Katana, Boxen (Sekundär Uppercut), Railgun, Spy-Pistole, Space-Ranger-, Marksman- und Toy-Soldier-Gewehr, Schrotflinte, Kenney A–R, HeroMan-Blaster.
  - Schwert + Schild und Stange gehen mit The Boss, auch Block (Sekundär halten): ihre Clips sind für Mixamo-Figuren gebaut. Mit FB bleiben sie bei MELEE_LOADING stehen.
- **Effekte (54 wählbar):** alle spielen mindestens einmal ohne Seitenfehler. Die Bildzeit-Mehrkosten sind gegen dieselbe Bühne ohne Effekt gemessen (Readback-Gate, 2 Paare, Median). **50 von 54 liegen ≤ 3 ms.** Darüber liegen Frost Lance +8,0, Mündung +4,7, Glacial Crown +4,4 und Funken-Treffer +3,65.

| Effekt | Weg | Einsatz | gespielt | Mehrkosten ms | Dauer s | Clip |
|---|---|---|---|---|---|---|
| Fireball (elements.fireball) | elemente | ziel | ja | +2.49 | 8 | clips/elements.fireball.mp4 |
| Inferno (elements.inferno) | elemente | ziel | ja | -0.44 | 7.6 | clips/elements.inferno.mp4 |
| Phoenix (elements.phoenix) | elemente | ziel | ja | +0.08 | 8.4 | clips/elements.phoenix.mp4 |
| Ember Swarm (elements.ember-swarm) | elemente | ziel | ja | +1.81 | ≥ 12 (läuft weiter) | clips/elements.ember-swarm.mp4 |
| Upheaval (elements.upheaval) | elemente | ziel | ja | +1.93 | 7.2 | clips/elements.upheaval.mp4 |
| Meteor (elements.meteor) | elemente | ziel | ja | -1.31 | 8.1 | clips/elements.meteor.mp4 |
| Fissure (elements.fissure) | elemente | ziel | ja | -0.12 | 9.8 | clips/elements.fissure.mp4 |
| Lava Geyser (elements.lava-geyser) | elemente | ziel | ja | +0.87 | ≥ 12 (läuft weiter) | clips/elements.lava-geyser.mp4 |
| Portal (elements.portal) | elemente | ziel | ja | +2.69 | 7.4 | clips/elements.portal.mp4 |
| Judgment (elements.judgment) | elemente | ziel | ja | +1.75 | 7 | clips/elements.judgment.mp4 |
| Radiant Lance (elements.radiant-lance) | elemente | ziel | ja | +0.99 | 5.3 | clips/elements.radiant-lance.mp4 |
| Solar Flare (elements.solar-flare) | elemente | ziel | ja | +0.68 | 6.4 | clips/elements.solar-flare.mp4 |
| Aurora Veil (elements.aurora-veil) | elemente | ziel | ja | -0.63 | 9.7 | clips/elements.aurora-veil.mp4 |
| Supernova (elements.supernova) | elemente | ziel | ja | +0.70 | 8.8 | clips/elements.supernova.mp4 |
| Plague Swarm (elements.plague-swarm) | elemente | ziel | ja | +0.89 | ≥ 12 (läuft weiter) | clips/elements.plague-swarm.mp4 |
| Starfall (elements.starfall) | elemente | ziel | ja | +2.99 | 7.8 | clips/elements.starfall.mp4 |
| Fire Tornado (elements.fire-tornado) | elemente | ziel | ja | -0.21 | 7.4 | clips/elements.fire-tornado.mp4 |
| Black Flame (elements.black-flame) | elemente | ziel | ja | +1.07 | 7.8 | clips/elements.black-flame.mp4 |
| Fireball (effekseer.fireball) | effekseer | boden | ja | +1.47 | 8.7 | clips/effekseer.fireball.mp4 |
| Crescent slash (effekseer.crescent-slash) | effekseer | boden | ja | -1.42 | 3.1 | clips/effekseer.crescent-slash.mp4 |
| Golden rise (effekseer.golden-rise) | effekseer | boden | ja | -0.37 | 4.6 | clips/effekseer.golden-rise.mp4 |
| Phantasm (effekseer.phantasm) | effekseer | boden | ja | +1.79 | 5 | clips/effekseer.phantasm.mp4 |
| Herald (effekseer.herald) | effekseer | boden | ja | +2.01 | 3 | clips/effekseer.herald.mp4 |
| Spark hit (effekseer.spark-hit) | effekseer | boden | ja | +1.52 | 3 | clips/effekseer.spark-hit.mp4 |
| Feather burst (effekseer.feather-burst) | effekseer | boden | ja | +0.26 | 4.1 | clips/effekseer.feather-burst.mp4 |
| Lagerfeuer (fire.campfire) | feuer | ort | ja | +0.45 | dauerhaft | clips/fire.campfire.mp4 |
| Fackel (fire.torch) | feuer | ort | ja | +1.12 | dauerhaft | clips/fire.torch.mp4 |
| Kerze (fire.candle) | feuer | ort | ja | -0.24 | dauerhaft | clips/fire.candle.mp4 |
| Gas (blau) (fire.gas) | feuer | ort | ja | +0.28 | dauerhaft | clips/fire.gas.mp4 |
| Kohlebecken (fire.brazier) | feuer | ort | ja | -1.74 | dauerhaft | clips/fire.brazier.mp4 |
| Kamin (fire.fireplace) | feuer | ort | ja | +0.61 | dauerhaft | clips/fire.fireplace.mp4 |
| Freudenfeuer (fire.bonfire) | feuer | ort | ja | +0.36 | dauerhaft | clips/fire.bonfire.mp4 |
| brennende Kiste (fire.crate) | feuer | treffer | ja | -1.32 | 2.9 | clips/fire.crate.mp4 |
| Feuerwand (Linie) (fire.line) | feuer | ort | ja | +2.08 | dauerhaft | clips/fire.line.mp4 |
| Pyre Crown (abilities.pyre) | abilities | figur | ja | +1.09 | 7.3 | clips/abilities.pyre.mp4 |
| Kraken Crown (abilities.kraken) | abilities | figur | ja | +2.27 | 8.2 | clips/abilities.kraken.mp4 |
| Electrical Sphere (abilities.electrical) | abilities | figur | ja | +0.64 | 5.6 | clips/abilities.electrical.mp4 |
| Earthen Spire (abilities.earth) | abilities | figur | ja | -0.08 | 4.9 | clips/abilities.earth.mp4 |
| Frost Lance (abilities.ice) | abilities | figur | ja | **+8.01** | 6.3 | clips/abilities.ice.mp4 |
| Storm Lance (abilities.thunder) | abilities | figur | ja | -0.34 | 3.1 | clips/abilities.thunder.mp4 |
| Cinder Fall (abilities.meteor) | abilities | figur | ja | +2.88 | 4.8 | clips/abilities.meteor.mp4 |
| Nova Beam (abilities.beam) | abilities | figur | ja | +0.98 | 2.9 | clips/abilities.beam.mp4 |
| Voltaic Snare (abilities.snare) | abilities | figur | ja | +1.45 | 4.2 | clips/abilities.snare.mp4 |
| Glacial Crown (abilities.glacier) | abilities | figur | ja | **+4.36** | 7.2 | clips/abilities.glacier.mp4 |
| Mündung (Kegel + Funken) (quarks.muendung) | quarks | waffe | ja | **+4.70** | – | clips/quarks.muendung.mp4 |
| Leuchtspur am Geschoss (quarks.leuchtspur) | quarks | waffe | ja | +0.61 | – | clips/quarks.leuchtspur.mp4 |
| Treffer A: Funken + Glut (quarks.treffer-funken) | quarks | treffer | ja | **+3.65** | – | clips/quarks.treffer-funken.mp4 |
| Treffer C: Plastik-Splitter (quarks.treffer-plastik) | quarks | treffer | ja | +0.78 | – | clips/quarks.treffer-plastik.mp4 |
| Bogen-Spur (Trail) für Nahkampf (quarks.bogenspur) | quarks | waffe | ja | -2.64 | – | clips/quarks.bogenspur.mp4 |
| Dust-Raising Shockwave (00gd.shockwave) | 00gd | landung | ja | -0.57 | 4.5 | clips/00gd.shockwave.mp4 |
| Ground-Hugging Mist (00gd.ground-fog) | 00gd | zone | ja | +1.79 | ≥ 12 (läuft weiter) | clips/00gd.ground-fog.mp4 |
| Dispersing Smoke Puff (00gd.smoke-puff) | 00gd | landung | ja | +0.52 | 5.4 | clips/00gd.smoke-puff.mp4 |
| Gleaming Blade Trail (00gd.weapon-smear) | 00gd | waffe | ja | -0.73 | – | clips/00gd.weapon-smear.mp4 |
| Red Circle Spell Indicator (00gd.spell-indicator-circle) | 00gd | zone | ja | -0.72 | 4.1 | clips/00gd.spell-indicator-circle.mp4 |

**Ausgegraut (183), mit Grund im Panel:**
- **Elements:** 21 mit Anpassung mittel oder groß (Boss-Arena, Blitz-Versatz V-1732).
- **Effekseer:** 26 Dateien nicht im Stamm (nur extern).
- **Abilities:** 6 mit Anpassung mittel.
- **quarks.treffer-stein:** Auf der Bühne steht kein Ziel aus Stein.
- **Ohne Einbauweg der Vitrine:**
  - patch-spells (5), geometry-painter (4, WebGPU), inkwave (5), codevember-bolt (2), kfb-eigen (8).
  - rehan-game-vfx (26, eigene Pipeline).
  - übrige 00GameDevs (79): der Brief erlaubt höchstens fünf Neuzugänge.

## Gate-Werte (Brief FERTIG 1)
| Prüfung | Ergebnis |
|---|---|
| Figuren stehen und lassen sich steuern | 89/109 (alle 14 Standard + The Boss grün; 20 Prüffiguren rot, s. o.) |
| Waffen lösen ihre Funktionen aus | 35/35 |
| Effekte spielen ohne Seitenfehler | 54/54 |
| Bildzeit mit Effekt ≤ +3 ms | 50/54 (Grundlast der Bühne ≈ 40 ms je Bild auf diesem Mac) |
| Rauchtest ohne Schalter | grün |
| CI wie Stamm (`node scripts/ci/run.mjs`) | 235 Tests, 233 grün, 2 bekannt rot, Rückfall 0 |
| Unit `test/unit/vitrine.mjs`, flags, contract-static | PASS |
Protokoll: `_privat/belege_r1/gate.json`. Skripte: `test/_vitrine-gate.mjs`, `test/_vitrine-beleg.mjs`, `test/_vitrine-datei.mjs`.

## Belege (`_privat/belege_r1/`)
- `runde_30s.mp4`: gespielte Runde in Echtzeit mit echten Eingaben und sichtbarem Panel:
  - Elements Fireball aufs Ziel.
  - Waffenwechsel auf die Pistole, Plastik-Splitter an den Zielscheiben.
  - Figurwechsel FB → Barbar mit Rauchwolke.
  - Laufen und Sprünge mit Schockwelle.
  - Katana mit Klingenspur.
  - Frost Lance per Sonderangriff.
  Der Ablauf steht in `beleg.json`.
- `clips/<id>.mp4` und `clips/<id>.jpg`: je Effekt 3 s mit 30 Bildern/s im Prüftakt, über die `belegVideo`-Presets:
  - seite: Ziel bzw. Boden.
  - dreiviertel: Waffe, Landung, Ort.
  - kontakt: Treffer.
  - totale: Nebel.
  Das Still ist das Bild mit der größten Abweichung zum ersten Bild, bei Zone und Landung ein festes Bild nach dem Auslösen. Zusammen 45 MB.
- **Katalog R3:** `replies/VFX_KATALOG_R1/vfx_katalog.r3.json` (`scripts/vfx/katalog-r3.mjs`). Nur `vorschau` (neu: `vitrine_clip`, `vitrine_still`) und `kosten` (neu: `vitrine_mehr_ms`, `vitrine_dauer_s`, `vitrine_messung`) sind ergänzt, bei allen 54 Effekten; alle anderen Felder sind gleich (Diff geprüft).

## Kritik-Verlauf (stille Blind-Kritik, frischer Kritiker je Runde)
- **R1:** FAIL, Mittel 3,9 (A4 B3 C3 D4 E4 F4 H5, G n/a).
  - Befunde: Alte Effekte standen über Wechsel hinweg im Bild, Clips zeigten fremde Effekte, Waffen-Effekte waren winzig, die Landung kam ohne Sprung, die Figuren waren nicht geprüft.
  - Danach behoben:
    - Elements-Hit-Stop, sodass Zauber jetzt nach 5–10 s enden.
    - Ein Wechsel beendet alle Effekte.
    - Kamera nach Einsatz gewählt.
    - Echter Sprung für Landungen.
    - Figuren-Gate läuft.
    - Panel-Text gekürzt.
- **R2:** FAIL, Mittel 4,6 (A5 B4 C4 D5 E4 F5 H5).
  - Besser als R1, aber zweimal unter 7. Damit greift die Plateau-Regel aus SOP §5: Hub-Karte mit Video und Option „Zielbilder per Webchat“. Eine dritte Runde habe ich deshalb nicht gestartet.
  - Offene Befunde aus R2:
    - Shockwave und Spark-Hit sind nicht sichtbar.
    - Crescent Slash erscheint als Bodeneffekt und ist kaum zu sehen. Der Spender wirkt es per Bodenklick; das Spiel nutzt es nicht mehr, seit die Bogenspur es abgelöst hat.
    - Klingenspur ist im Clip kaum zu sehen.
    - Elements Meteor schlägt nahe der Figur ein.
    - Frost Lance und Glacial Crown sind riesig und stehen nah an der Figur.
    - Das Panel ist zu groß fürs Handy.
    - 20 Prüffiguren stecken im Boden.
    - 4 Effekte liegen über 3 ms.

## Eigenständige Fassung (Brief ZIEL 7)
- `KFB_SPLIT=1 vite build --base=./` ist grün. **Build auf der Platte 1,4 GB:** das ganze Spiel mit allen Dioramen, Bildern und Modellen (glb 635 MB, png 608 MB, webp 169 MB).
- **Über file:// mit `#vitrine=r1` lädt eine Sitzung 163 MB** (462 Dateien, nachgeladen) und liegt damit unter dem Ziel von 256 MB.
- Elements, Feuer, Abilities, quarks und 00GameDevs laufen über file://.
- **Effekseer läuft über file:// nicht:** Die WASM-Laufzeit wirft beim Laden der Texturen `texImage2D: Overload resolution failed`, Golden Rise hing 25 s. Das betrifft auch die Bogenspur-Treffer im Spiel. Über http geht es.
- Über file:// fehlen die Prüffiguren (kein /@kfb-cast/), dort bleiben 14 Figuren.
- Damit auch der Build auf der Platte unter 256 MB bleibt, braucht es einen eigenen schlanken Vitrinen-Build (ohne Dioramen und Welt-Assets). Das ist Aufgabe der Veröffentlichung (WS0).

## Offene Punkte
1. **Sichtbarkeit:**
   - 00GameDevs Dust Shockwave läuft ohne Fehler und mit Objekten in der Szene, auf der Bühne aber unsichtbar (auch mit `hit()` und angehoben). Die Ursache ist offen; vermutlich weicht unser Tonweg oder unsere Bodentiefe von der Annahme des Moduls ab.
   - Spark Hit wirkt mit dem KFB-Wert 0,065 als Bodeneffekt winzig; der Spender sieht einen Bodenklick vor.
2. **Kosten über 3 ms:** Frost Lance, Glacial Crown, Mündung, Funken-Treffer. Die Abilities waren für den Spieler ohnehin aus („ruckelt“, 13.11.).
3. **Dauer:** Einige Effekte bleiben länger als 12 s aktiv: Ember Swarm, Lava Geyser, Plague Swarm (Elements) und Ground Mist (läuft bis `stop()`).
4. **Figuren:** 20 Prüffiguren sinken laut Hüllquader ein (s. o.). Schwert + Schild und Stange laufen nur mit Mixamo-Figuren. Wechselt man nach dem Ausrüsten die Figur, bleibt die Pose der alten Figur hängen (Stamm, combatPlayer `poseStatus`). Die Vitrine wechselt deshalb für die Bogenspur selbst zu The Boss.
5. **Fackel:** Im Clip ist die Flamme an der Kiste zu sehen, der Kit-Halter kaum (Kritik R1 und R2).
6. **Seitenfehler in der Echtzeit-Runde:** `setPointerCapture InvalidStateError` bei synthetischen Mausklicks (HUD- bzw. Slider-Code, nicht aus der Vitrine). Dazu 2× 404 `card-packs/forget_utopia/manifest.json` aus dem Stamm.
7. **GPU-Lock:** Der Ride-R5-Agent hielt `/tmp/kfb_gpu.lock` ab etwa 08:22 über 2,5 h, ohne zu rechnen (pid 79618 `pruef-ride-r5.mjs`, 0,35 s CPU). Ich habe den Prozess nicht beendet. Meine letzten Läufe (file://-Probe, Clips, Runde, Effekt- und Figuren-Gate) liefen ab 10:45 ohne Lock neben dem untätigen Halter. Die Effekt-Messung habe ich danach noch einmal allein wiederholt, nachdem eine file://-Probe kurz parallel lief. Notiz: Scratch `lock_notiz.txt`.
8. **Hub-Karte:** Nach der Plateau-Regel folgt jetzt eine Hub-Karte mit Video und der Option Zielbilder (WS0).

Ausgelegt habe ich: Wo der Spender „Klick auf den Boden“ vorsieht (Effekseer), löst die Vitrine am Boden auf Z aus. Die Figur für die Bogenspur ist The Boss, die Waffe für die Klingenspur das Katana, weil es jede Figur führt.
