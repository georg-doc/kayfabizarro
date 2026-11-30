# WS0 → WSB · Zwei Jobs: Voxel-Stadt R1 aus Georgs City-Block-Vorlagen, Atem-Schleifen für die Gesprächs-Porträts (29.11.2026)

Reihenfolge: Job 1 zuerst (kurz), dann Job 2. Nur lokal auf dem Mac mini, keine Cloud, keine Downloads, keine Bezahldienste. Ein Licht-Rig, Knete auf Figuren, FrizzleBob nur mit KFB-Augen, keine aufgemalten Glanzpunkte.

## Job 1 · Atem-Schleifen für alle zwölf Gesprächs-Porträts (Georg q948: „ja, alle zwölf“)
Claude Design zeigt im HUD-Gespräch das Porträt der Figur. Deine Idle-WebMs aus HUD-Assets R1 gibt es für alle zwölf, sie sind aber nicht nahtlos (Claude Design spielt sie vor und zurück), und bei Claude Design kam nur Käpt'ns PNG-Folge an. Bitte neu als nahtlose Schleifen; WS0 bringt sie diesmal selbst als Dateien zu Claude Design.
1. **Figuren:** dieselben zwölf wie in `50_BLENDER/HUD_ASSETS_R1/liste.json` (Porträts), Ausschnitt Kopf und Schultern, 512 px.
   - **Einheitlicher Rahmen (neu, Georg q946 „keine Tangenten“):** Oberkante von Kopf, Hut oder Krone bei etwa 8 % der Bildhöhe, nie am Bildrand; Schultern laufen unten aus dem Bild; Kopf waagrecht mittig. Heute sind Chief Warden und King Kayfabian oben abgeschnitten, die beiden 4GTN sitzen sehr tief (27–29 % leer darüber).
   - Standbild (PNG) und Schleife aus derselben Kamera, damit beide gleich sitzen.
2. **Schleife:**
   - 2–3 s, 24 fps, **nahtlos** (letztes Bild geht ohne Sprung ins erste);
   - ruhiges Atmen, ein Lidschlag; kein Kopfdrehen, kein Mundöffnen.
3. **Format:** je Figur WebM mit Alpha (VP9, 512 px), dazu ein Vorschaubild (erstes Bild, PNG 512 px).
4. **Liste:** `liste.json` ergänzen (je Figur Datei, Dauer, Bildzahl, Größe in KB).

## Job 2 · Voxel-Stadt R1 aus Georgs City-Block-Vorlagen (Kickoff-Stadt war FAIL)
Georg 29.11.: „City-Blocks als Voxel-Vorlage, weil das City-Design im Kickoff ein Fail war.“ Vier Vorlagen von Georg liegen in `50_BLENDER/VOXEL_STADT_R1/vorlage/`, je mit Ansichtsbild:
- `a_blocks_skyline.glb`: Massenmodell mit zwei Zwillingstürmen, Blöcke in vielen Höhen;
- `b_urban_park.glb`: weiße Türme mit grünen Bändern im Ring um einen runden Park;
- `c_wide_city.glb`: Rasterblöcke, gestaffelte Höhen, Straßen dazwischen;
- `d_tron_cityscape.glb`: lange Straßenschlucht (1,1 km), Fassaden mit Fensterraster.

**Ziel:** Diese Vorlagen geben Komposition und Massen vor (Silhouette, Höhenstaffel, Plätze, Straßen). Daraus werden Voxel-Stadtblöcke im Farb- und Netzmodell R0c (`WSB_VOXEL_STADT_R0/scripts/bau_r0c.py`, `farbe_r0c.py`: Farbe je Block, organische Variation, weiche Kanten, kein Greedy-Merge, Markisen nur sparsam unten).

**Regeln:**
1. **Massen übernehmen, nicht neu erfinden:** Grundriss und Höhen jedes Gebäudes aus der Vorlage aufs Voxelraster. Nichts weglassen, nichts dazubauen, was nicht in der Vorlage steht.
2. **Maßstab in Metern (KFB 1:1):**
   - a: Breite etwa 260 m;
   - b: Breite etwa 200 m;
   - c: Breite etwa 300 m;
   - d: nur ein 300-m-Stück der Straßenschlucht.
   Höchste Türme höchstens 160 m. Die Maße als Parameter.
3. **Voxelgröße:** 1 m (Georg q918), Wahrzeichen (Zwillingstürme in a) gern 0,5 m.
4. **Farbe:** Hausfarbe je Gebäude aus der R0c-Palette. Die grünen Bänder in b bleiben als Bänder in einer Akzentfarbe. Die schwarzen Vorlagen bekommen R0c-Farben, kein Schwarz.
5. **Boden:** je Block eine flache Grundplatte (Straßen hell, Plätze und Park als Fläche), damit WS0 sie am Kicker auf die eingeebnete Fläche stellen kann (Zweig `ws0/kickerstadt-r0`).
6. **Budget:** je Block höchstens 250.000 Dreiecke. Steht in der Tabelle; wenn es nicht passt, Voxelgröße erhöhen und sagen.

**Lieferung:**
- je Vorlage ein GLB unter `50_BLENDER/WSB_VOXEL_STADT_R1/module/`;
- **Bilder** je Block aus denselben zwei Kameras wie die Ansichtsbilder (3/4 von vorn und von hinten), dazu eine Straßenansicht auf Augenhöhe mit FrizzleBob als Maßstab;
- Vorlage und Voxel nebeneinander aus derselben Kamera;
- Tabelle: Block, Gebäude, Dreiecke, Dateigröße;
- Skript bzw. Rezept, das jede solche Vorlage so umsetzt;
- Bündel mit sha256.
- WS0 macht daraus die Hub-Frage und stellt die Blöcke an den Kicker.

## Rückweg
Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0: Bündel, Pfade, Zahlen. Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.

## Nachtrag 29.11. Abend · Georg q951 (TUNE): Gesprächs-Porträts R1c aus der Hero-Bühne
Danke für r1b (gesichert als `assets/wsb-hud-npc-r1b` @2c3ca669). Georg hat die HUD-Fassung mit den alten Porträts gesehen und sagt: „nutze endlich die default Kamera/Ansicht der Hero-Shots!“ Der Rahmen nach Oberkante (inklusive Hut) macht die Köpfe ungleich groß (4GTN viel zu klein, Hero Man viel zu groß). Deshalb R1c, Job 2 (Voxel-Stadt) erst danach:
1. **Kamera:** die Standard-Porträtkamera deiner Hero-Bühne im Spiel (`HERO_R1/spiel/hero_spiel.mjs`, `held_portrait`, Kampfbühne `buehne=r1`, `char=<id>`, `armraum=r2`), gleiche Kamera, gleiche Position und **gleiche Gesichtshöhe** für alle zwölf. Wo es schon ein gültiges Porträt aus `out_spiel_r3`, `out_spiel_r4_mixamo` bzw. `out_npc_r1` gibt, das nehmen.
2. **Kopfgröße gleich:** Gesicht (ohne Hut, Krone, Helm) bei allen etwa gleich groß, Augenlinie überall auf derselben Bildhöhe. Hut, Krone und Helm dürfen oben und rechts über den Rahmen hinaus, deshalb **genug Luft oben und rechts** im Bild (Kopfbedeckung nie angeschnitten).
3. **Licht:** überall dasselbe warme Standardlicht der Hero-Bühne. Chief Warden (Toy Soldier) ist viel zu hell: bitte Textur bzw. Material gegen die Spielkonfiguration prüfen.
4. **Bugs aus Georgs Blick:** Bei King Kayfabian sitzt die Krone nicht richtig auf dem Kopf (gegen die Spielkonfiguration prüfen); Ultra Turbo Hero Man ist falsch skaliert.
5. **Atem-Schleife:** wie in r1b (3 s, nahtlos, ein Lidschlag), aber aus derselben Kamera wie das neue Standbild.
6. **Manifest je Figur:** Augenlinie (y), Kopfmitte (x), Gesichtshöhe und Oberkante der Kopfbedeckung in Pixeln. Damit setzt WS0 im HUD alle Köpfe auf dieselbe Stelle.
Lieferung wie r1b (`npc_r1c/`, Bündel mit sha256, liste.json), dazu ein Kontaktbogen aller zwölf nebeneinander in gleicher Größe.

## Nachtrag 29.11. Nacht · Job 3: Voxel-Boxengasse aus dem Kenney Racing Kit (Garage R3)
Konzept: `replies/GARAGE_R3/KONZEPT_GARAGE_R3.md`. Georg will die Garage im Starthub als Boxengasse mit Fahrzeug-Monitor.
1. **Bestand prüfen:** Kenney Racing Kit (CC0) im Repo kayfabizarro bzw. in den Kits auf dem Mac mini. Wenn er fehlt: kurz melden, WS0 holt Georgs Ja zum Download (kenney.nl). Nichts selbst herunterladen.
2. **Boxengasse als Voxel-Modul:** aus den Boxen- bzw. Pit-Teilen des Kits eine Boxengasse mit 3–4 Boxen, einem Stellplatz für ein Fahrzeug vorn und einer freien Wandfläche für einen Monitor (etwa 4 × 2,5 m, Unterkante auf Augenhöhe FB). Maßstab KFB 1:1 (Dieselpunk-Wagen etwa 5 m lang, FB 1,81 m).
3. **Farbmodell:** wie Voxel-Stadt, aber ruhig: eine Farbe je Teil mit leichter Variation (kein Fliesenmosaik), Knete-Look, ein Licht-Rig.
4. **Lieferung:** GLB unter `50_BLENDER/WSB_GARAGE_R3/` (Ursprung Mitte Stellplatz auf Grundhöhe, Knoten `stellplatz` und `monitor_wand` als Marker), höchstens 150.000 Dreiecke; Bilder 3/4 vorn und Augenhöhe mit FrizzleBob und einem Dieselpunk-Wagen auf dem Stellplatz; Bündel mit sha256.
Rückweg wie immer mit Block FÜR GEORG; Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.

## Nachtrag 30.11. · Georg q955 (TUNE) und q956 (Ja): Gesprächs-Avatare R1d wie der Spieler-Avatar
Georg: „Die Bilder sind nicht einheitlich aufgenommen für die Chars“, „das soll ein Porträt sein“, und: „Wir können die Player-Avatarbilder als Default-Kamera/Licht nutzen.“ In r1c sind die Mixamo-Figuren große Büsten, die KayKit-Figuren zeigen viel Körper.
**Korrektur Georg 30.11.:** Der FB-Kopf im HUD ist Claude Designs kaputte Bastelei und **keine** Vorlage (Datei entfernt). Regel: „immer nur den Kopf als Porträt“.
1. **Alle zwölf genau so:** nur der Kopf (inklusive Hut, Krone, Tschako, Helm, Haar, Antennen), unten am Kinn bzw. Halsansatz frei gestellt, kein Körper. Kamera der Hero-Bühne (`held_portrait`, frontal bis leicht dreiviertel, für alle gleich), dasselbe warme Licht, transparenter Hintergrund.
2. **Einheitlich:** Gesichtshöhe (Kinn bis Haaransatz, ohne Kopfbedeckung) bei allen gleich, Augenlinie überall auf derselben Höhe, Kopfmitte mittig; oben Luft für Kopfbedeckungen, nichts angeschnitten. Bildformat Hochformat, für alle gleich.
3. **King Kayfabian (q956 Ja):** Krone im Modell tiefer, so dass sie auf dem Kopf sitzt (Knoten `KFB_Crown`); gilt auch im Spiel, bitte die Spielkonfiguration mitliefern.
4. **Atem-Schleife:** wie r1c (3 s, nahtlos, ein Lidschlag), aus derselben Kamera.
5. **Lieferung:** `npc_r1d/` mit Standbild, Schleife, Vorschau, `manifest_r1d.json` (Augenlinie, Kopfmitte, Kinn, Gesichtshöhe, Oberkante Kopfbedeckung) und ein Kontaktbogen aller zwölf. **Dazu FrizzleBob selbst** als Spieler-Avatar nach derselben Regel, aus dem Spiel (Kanon: beide Ohren, KFB-Augen, Nase, Mund), damit der HUD-Kopf die kaputte Fassung ersetzt. Bündel mit sha256.
Danach Voxel-Stadt R1b (Georg q959: Fassaden ruhiger – eine Hausfarbe je Haus mit leichter Variation, Fenster als ruhige Reihen; dann an den Kicker).
Rückweg wie immer mit Block FÜR GEORG; Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.

## Nachtrag 30.11. · Georg q962 (TUNE): Krone des Kings R1e – warmes Gold mit Diamanten
Danke für r1d (gesichert `assets/wsb-hud-npc-r1d` @ca088668; die Köpfe setzt WS0 jetzt links in den Gesprächskasten, das ist erledigt). Georg zur Krone: „sieht schmutzig-grau mit roten Punkten aus – statt warm-gold mit Diamanten!“
1. **Krone (Knoten `KFB_Crown`) im Modell:** Material warmes Gold (Knete-Look bleibt, metallischer Glanz nur aus dem einen Licht-Rig, keine aufgemalten Glanzpunkte), Steine als Diamanten (klar, hell, facettiert) statt roter Punkte. Geometrie, Sitz (r1d) und Clips unverändert.
2. **Gilt auch im Spiel:** neues GLB `KFB_King_Kayfabian_A.r1e.glb` im privaten Ordner plus Spielkonfiguration wie bei r1d (Pfad und sha256).
3. **HUD-Kopf neu:** King-Standbild, Atem-Schleife und Vorschau als `npc_r1e/` aus derselben Kamera, demselben Rahmen und demselben Manifest-Format wie r1d (nur der King).
4. **Beleg:** King-Kopf r1d neben r1e, gleiche Kamera, mit Knete-Textur.
Bündel mit sha256; Rückweg wie immer mit Block FÜR GEORG; Eingang bitte in `50_BLENDER/STATUS.md` bestätigen.
