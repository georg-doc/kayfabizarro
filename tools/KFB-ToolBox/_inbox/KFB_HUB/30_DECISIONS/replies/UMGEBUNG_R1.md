# Umgebung R1 (Stand R1c) · Alien-Biom im Spiel, Hersteller-Nachbarn, Kontaktschatten (WS0-Untersitzung, 02.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: In der Endlos-Welt gibt es Alien-Zonen. Dort stehen an den Plätzen der bisherigen Bäume, Büsche, Felsen und Blumen die 34 Alien-Pflanzen und -Felsen von WSB, in einer Farbpalette je Karte, mit weichem Kontaktschatten am Boden.
2. Wo: nur intern, noch nicht veröffentlicht (eigener Zweig, Schalter aus).
3. Veröffentlicht: nein, weil der Schalter erst nach deiner Bildwahl in den Spielstand soll; danach baut WS0 ihn ein und WSA Stage veröffentlicht.
4. Wer macht als Nächstes was: WS0 übernimmt den Zweig in den Stamm (Schalter bleibt aus) und legt dir die zwei Bildfragen in den Hub. WSB baut danach das nächste Biom mit denselben Regeln.
5. Was Georg tun muss: nichts sofort. Später im Hub zwei Bilder wählen: welche Alien-Paletten bleiben (Tafel A–F) und welches Biom als Nächstes kommt.
```

## Bilder (Stand R1b, alle selbst angesehen)

- `UMGEBUNG_R1/TAFEL_vorher_nachher.jpg`: derselbe Ort, dasselbe Mittagslicht, FB in Ruhehaltung von vorn bzw. seitlich. Links der KayKit-Wald wie heute, rechts dieselben Plätze mit Alien-Bäumen. Erhöht, Augenhöhe, seitlich, dazu ein zweiter Ort.
- `UMGEBUNG_R1/TAFEL_paletten.jpg`: dieselbe Stelle und dieselbe Karte in allen sechs Alien-Paletten von WSB (A nebula, B gift, C koralle, D eismond, E lava, F tiefsee). Oben erhöht, unten Augenhöhe, Kamera auf der Sonnenseite, die Pflanzen füllen das Bild. **Bildfrage für Georg:** welche bleiben?
- `UMGEBUNG_R1/TAFEL_kontakt_stamm.jpg`: (1) Nahbild der Kontaktrunde im normalen Spielbild: weiche dunkle Runde am Fuß eines frei stehenden Alien-Baums. (2) Stamm vorher/nachher bei gleichem Licht und Ort: R1 fast schwarz, R1b dunkelviolett und lesbar, weiter dunkler als die Krone. (3) Prüfbild `schattendbg=1`: Runden rot unter jedem Alien-Modell.
- `UMGEBUNG_R1/einzel/`: alle Einzelbilder. `alt_r1/` enthält die verworfenen R1-Bilder (FB in T-Pose, Paletten im Gegenlicht).

Aufnahme nach SOP Ast 4: nur `SLICE1_HASH` + `umgebung=r1` (Paletten zusätzlich `umgebungpal=…`, Prüfbild `schattendbg=1`, Stamm-Vergleich `umgebungstamm=alt`), dazu die Prüfschalter `debug,mute,tod=11,drivepanel=0`.
- Mittag über die Spieluhr, dieselbe Stelle wie der Tageszeit-Regler im HUD (`__kfbDrive.atmos.hour = 12`). Ohne das setzt die Biom-Voreinstellung an Ort 1 Abendlicht.
- Vor jedem Bild wird FBs Oberarm gemessen: In allen 40 Bildern liegt er 49° unter der Waagrechten, das ist die Ruhehaltung.
- Kein Schweben, kein Steckenbleiben und keine Geländefehler gesehen.

### R1b (WS0-Bitte 02.12.)
1. **T-Pose:** `face()` war nicht die Ursache. Gemessen kommt FB in allen Varianten (mit oder ohne Schalter, mit oder ohne festen Blick) nach dem Laden in die Ruhehaltung. Zwei Dinge erzeugten die T-Pose:
   - Meine private Sicht verlinkte auf den älteren Stand in `kfb-mvp/src/private` (b2e3e567). Jetzt sind 1.603 neuere Dateien aus @7febd23c in der eigenen Sicht ergänzt, nur Pfade, die der Code lädt (494 MB). `kfb-mvp/src/private` ist nicht angefasst.
   - Das Belegskript teleportierte FB vor jeder Kameraeinstellung neu, jeder Teleport startet Fall und Landung mit waagrechten Armen. Jetzt gibt es einen Teleport je Ort, und vor jedem Bild wartet das Skript, bis die Arme unten sind (Winkel in `werte.json` → `arme`).
2. **Stämme:** Der Fuß-Verlauf an den Alien-Modellen ist entfernt; das AO kommt nur noch einmal, aus COLOR_0. Das allein reichte nicht: WSBs Stammfarben haben Helligkeit 0,08–0,25, COLOR_0 an den Stämmen liegt im Mittel bei 0,61–0,77, und die Stämme stehen im Schatten ihrer Krone. Darum gilt jetzt eine Untergrenze: Stamm-Helligkeit mindestens 0,45, aber immer mindestens 0,12 unter der Krone (WSB-Regel bleibt). Eine Untergrenze von 0,30 brachte messbar nichts (Pixelwert 25 → 26). Für WSB: Die Stammtöne in `kfb-biom-farben.r1.json` heller anlegen, dann kann die Untergrenze wieder weg.
3. **Palettentafel:** FB steht 9 m vor der Baumgruppe auf ihrer Sonnenseite, die Kamera sieht die Gruppe mit der Sonne im Rücken. Gleicher Ort, gleiche Karte, erhöht (12 m) und Augenhöhe (7 m).
4. **Kontaktrunde im normalen Spielbild:** frei stehender Alien-Baum (kein zweiter Baum in 7 m), FB 3 m davor auf der Sonnenseite.
- **Seitenansicht:** FB dreht sich um 54°, die Kamera bleibt vorn. Dreht sich dagegen die Kamera, nimmt die Spielkamera FB mit, und man sieht ihn von hinten.
- **Ladewartezeit:** Vor dem ersten Bild je Ort wartet das Skript, bis die Zahl der Kontaktrunden 6 s gleich bleibt. In einem Lauf fehlte sonst an Ort 1 der Bewuchs, weil der Rechner langsamer lud.

### R1c (Georg q990: alle sechs Paletten bleiben; „bitte möglichst immer mit Claymation-Textur in der Nähe, wie alles!“)
- **Knete:** Die Alien-Modelle bekommen dieselbe Knete wie der übrige Bewuchs. Aufruf über `look/kfbClay.js` `applyClay`, Profil `midground` wie in `placeVeg`; die Bezugsgröße steht in Metern (Bäume, Büsche, Felsen 3 m, Gras und Pflanzen 0,8 m). Es gibt kein neues Material.
- **Farben:** Ohne Palette zieht die Knete keine Farben (`uClayPull` = 0). Instanzfarbe und COLOR_0 bleiben. Sichtbar werden die Flächen matter und etwas heller.
- **Ferne:** Die Knete richtet sich wie beim übrigen Bewuchs nach der Bildschirmgröße und wird in der Ferne flach.
- **Beleg:** `UMGEBUNG_R1/TAFEL_knete.jpg` zeigt Alien-Baum und Alien-Busch auf Augenhöhe von der Sonnenseite, ohne (R1b) und mit Knete (R1c). Am Busch sind die Daumendrücke deutlich, an Stamm und Krone kleiner. FB steht in allen vier Bildern in Ruhehaltung (49°), alle selbst angesehen.
- **Prüfparameter:** `umgebungknete=0` zeigt den Stand ohne Knete, nur für den Vergleich.
- **Bildzeit am Prüfort** (Metal, 1600×900, Rechner von anderen Sitzungen stark belegt, Grundlinie 6–20 fps statt 60): Aufrufe und Dreiecke sind gleich (785 / 902 k).
  - Je ein Seitenaufruf ohne und mit Knete im Wechsel: 16,7 → 9,6 fps und 6,7 → 5,4 fps.
  - In derselben Seite Knete an und aus im Wechsel (`setEnabled`), Median je 120 Bilder: an 160 / 90 / 82 / 57 ms, aus 91 / 94 / 49 / 48 ms.
  - Die Knete kostet also messbar etwas: in drei von vier Paaren, im Median ungefähr +16 ms. Die genaue Zahl lässt sich auf diesem belegten Rechner nicht sauber bestimmen.
  - Zum Vergleich: Der KayKit-Wald, den die Alien-Modelle ersetzen, trägt dieselbe Knete schon. R1c bringt die Zone also auf die Kosten des übrigen Bewuchses zurück; R1 und R1b waren dort billiger, weil die Alien-Modelle ohne Knete liefen.
  - Empfehlung: einmal auf dem ruhigen Mac mini messen, wie bei b658.

## Für WS0

**Zweig:** `ws0/umgebung-r1` @7fd6f2a5 auf `game/integration-r2` @02fd2bb3, gepusht. Fünf Commits (R1 zwei, R1b zwei, R1c einer), nur Code (kein `src/private`, `diff-tree` geprüft). Worktree `~/kfb-ws0/umgebung-wt` mit eigener privater Sicht `~/kfb-ws0/umgebung-private`: Symlinks auf `kfb-mvp/src/private`, die WSB-Ordner und (R1b) alle neueren Dateien aus `assets/private` @7febd23c, die der Code lädt, per `git archive` in echte Ordner der Sicht. Symlink-Ordner, die betroffen waren, sind in Ordner mit Einzel-Links aufgelöst. `node_modules` zeigt auf `kfb-mvp/node_modules`, weil `mergecheck-wt` während des Laufs verschwand.

**Schalter:** `umgebung=r1`, englisch `environment`, in `flags.js` als `pruefen` eingetragen. Standard unverändert. `test:static` grün, darin auch `flags` und `flagsEn`.
Nur für Belege: `umgebungpal=<name>` legt die Palette fest. Der Parameter ist nicht in `flags.js` eingetragen; flagsEn verlangt für jeden Alias einen Eintrag.
Hinweis: Laut SOP Ast 15 sollen neue Schalter englisch heißen. Ich habe den Namen aus Chip und Register V-2500 genommen. Der englische Alias deckt die Anzeige ab.

### Was gebaut ist (Bestand zuerst)
1. **Alien-Zone** (`src/world/umgebungR1.js`). Es gibt keine eigene Streuung. Der Verteiler setzt seine Plätze wie bisher: Kaskade, Wald R1b, Belegungsreihenfolge, Freiflächen, Gruppen und Hang-Wache. In einer Zone nimmt `placeVeg` am selben Platz das Alien-Modell derselben Rolle: Baum → Alien-Baum (eine Familie je Gruppe wie im Wald R1), Busch → Busch, `stone_L` → großer Fels, Gras → Alien-Gras (jedes zweite Büschel), Blume/Pilz → Alien-Pflanze. Strünke fallen weg, Kiesel, kleine Steine und Materialcodes bleiben.
   - Zonen liegen auf einem weltfesten 640-m-Raster, belegt sind 45 % der Felder. Radius 110–170 m, der Rand ist gewellt, ein Saum von 14 m wird gemischt. Um den Start bleiben 230 m frei.
   - Farben: `biomFarben` (WSB-Referenz, unverändert nach `src/vendor/umgebung/`) je Exemplar, Palette je Karten-Seed (`SEED_HASH` bzw. Biom-Saat). Ohne `seed=` zieht die Standardkarte **eismond**.
   - COLOR_0 (AO × Höhe) dient als Vertex-Farbe, die Instanzfarbe wird damit multipliziert. Jedes Material eines Modells ist eine eigene Instanz in einem BatchedMesh, so bekommen Stamm und Krone eigene Farben.
   - Zwei BatchedMeshes: `gross` für Baum, Busch und Fels mit Schatten, `klein` für Gras und Pflanzen ohne Schattenwurf. Dazu Wind (`sway`), Tagesordnung (`applyGroundGrade`) und Kontakt-Material.
2. **Kontaktschatten aus dem Bestand.** Die eine Kontaktrunde (`look/kontaktSchatten.js`, Werte q659, Schalter `schatten=r1` aus dem Slice) läuft über den Kontakt-Haken mit `fuss_r_m × Skala`. Bäume nutzen Art `baum` mit Stammradius, Felsen `stein`, Büsche und Kleinpflanzen die flache Runde `busch` als Klecks. Ein Fuß-Verlauf am Modell entfällt seit R1b, denn COLOR_0 trägt AO × Höhe. Am Prüfort zählt das Spiel nachher 2.468 Runden, vorher 1.576.
3. **Hersteller-Nachbarn** (`src/world/kreatorNachbarn.js`, Worker nach der Kaskade). Gewichte 1,0 für gleiche Hersteller, 0,35 für fremde, laut WSB-Katalog.
   - **Befund:** Der Katalog kennt bisher nur die 354 neuen Quaternius-Modelle, und davon ist noch keines spielfertig. Die Kits im Spiel deckt er nicht ab. Ihre Hersteller stehen deshalb in `kreatorVon` (KayKit, Tiny Treats, Kenney, Quaternius, eigene Steine).
   - Gemischt wird heute nur an einer Stelle: bei den Blumen der Kaskade (weiß/blau von Tiny Treats, stern/rot/pfirsich von Quaternius). Bäume, Büsche, Felsen und Gras sind je Biom alle von KayKit, dort ändert die Regel nichts.
   - Ablauf als WFC-Schritt: Zuerst wird der Hersteller gezogen, und zwar nur aus Arten, die das Artfeld dort schon zeigt. Die Art wechselt nur, wenn der Hersteller wechselt. Die Größe kommt aus demselben Radius der Kaskade.
   - Ergebnis (Lauf R1b): 4.019 Blumen, 432 getauscht. Fremde Nachbarpaare (≤ 6 m) sinken von 16,1 % auf 11,7 %; in R1 waren es 16,4 % → 11,8 %. Eine erste Fassung erhöhte die Mischung, weil sie neue Arten zuließ; das ist behoben.

### Maßstab der Alien-Bäume (offener Punkt WSB)
Gemessen im Spiel (Prüfort, 195 Bäume im Lauf R1b): Die ersetzten KayKit-Bäume sind im Mittel 4,6 m hoch, die Alien-Bäume 4,25 m (2,4 bis 6,8 m). FB misst 1,812 m (`FB_HEIGHT_M`). Alien-Bäume sind also 1,3- bis 3,8-mal so hoch wie FB, im Mittel 2,3-mal.
Entscheid: Die Höhe übernimmt das ersetzte Modell, geklemmt auf 70–115 % der Space-Kit-Höhe; das ergibt die 3–7 m des Kits. Zu sehen im Bild auf Augenhöhe: FB steht 18 m vor der Gruppe.
Weitere Gruppen: Busch 1,35 m (KayKit 1,07 m), Fels 1,85 m (1,42 m), Gras 0,56 m (0,24 m), Pflanze 0,73 m (0,28 m). Die Alien-Kleinpflanzen werden nur bis auf 30–35 % ihrer Kit-Höhe verkleinert, sonst würden sie zu Krümeln.

### Leistung (GPU-Lock, Metal, 1600×900, Testbrowser; gleicher Ort und gleicher Weg in beiden Läufen)
| | Aufrufe | Dreiecke | Bildzeit p50 / p95 |
|---|---|---|---|
| vorher | 368 | 592 k | 74 / 132 ms |
| nachher | 369 | 628 k | 62 / 114 ms |

Stand R1b. In fünf Läufen waren es immer +1 bis +2 Aufrufe und +6 bis +9 % Dreiecke am Waldort. Die Bildzeit schwankte von Lauf zu Lauf stark (6–21 fps, der Rechner war von anderen Sitzungen belegt), mal war vorher schneller, mal nachher; ein Mehraufwand ist nicht messbar. In einem früheren Lauf am selben Ort waren es +34 % Dreiecke bei gleicher Bildzeit, weil dort mehr Alien-Bäume mit bis zu 6.100 Dreiecken nah standen. Ein Fernmodell für Alien-Bäume gibt es nicht; vielleicht eine Aufgabe für WSB.

### Befunde und Grenzen
- **Belegung hängt vom Ladeweg ab.** Derselbe Ort zeigt je nach Anreise 2 oder 33 Bäume. Das liegt im Verteiler, nicht in Umgebung R1. Belege sind nur vergleichbar, wenn jeder Lauf denselben Weg nimmt. Das Skript macht es so: erst die Zonenmitte, 30 s warten, dann der Belegort. Das ist ein eigener Prüfpunkt für den Verteiler.
- **Spielkamera dreht FB in ihre Blickrichtung.** Belege von vorn klappen nur mit festem FB-Blick (`player().face` alle 30 ms), seitliche nur, wenn sich FB dreht statt der Kamera. Das Skript macht beides.
- **Stämme:** in R1b behoben (siehe oben). Die Ursache liegt aber in den WSB-Stammtönen; besser wäre, dass WSB sie heller anlegt.
- **Boden der Alien-Zone** bleibt der Biom-Boden; die `boden`-Farbe der Palette ist noch nicht verdrahtet. Das wäre der nächste Schritt in `biomeTerrain`.
- Fernwald-Ersatz (prozedurale Fernbäume) gilt nicht für Alien-Bäume; sie stehen in Stufe 0 als echte Modelle.
- Zonen über Zellgrenzen: Die Hersteller-Nachbarn sehen nur ihre eigene Zelle.

### Dateien
- Code: `src/world/umgebungR1.js`, `src/world/kreatorNachbarn.js`, `src/vendor/umgebung/kfb_biom_farbe.r1.mjs`, Einbau in `src/world/placeVeg.js` (+9) und `src/world/placeWorker.js` (+5), Schalter in `src/flags.js` und `src/flagsEn.js`.
- Beleg: `test/_umgebung-r1-beleg.mjs`. Aufruf mit `PW_GPU=1 PERF=1 PAL=nebula,gift,koralle,eismond,lava,tiefsee` (optional `SCHATTENDBG=1`, `STAMM=1`), unter dem GPU-Lock `/tmp/kfb_gpu.lock`. Messwerte in `UMGEBUNG_R1/werte.json`.
