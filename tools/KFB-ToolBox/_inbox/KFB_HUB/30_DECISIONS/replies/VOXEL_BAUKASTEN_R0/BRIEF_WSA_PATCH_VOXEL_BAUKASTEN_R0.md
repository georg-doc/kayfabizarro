# Brief an den WSA-Patch-Chat (Infinite Rooms, Zerstörung) · Voxel-Baukasten R0: Recherche, Inventur, ein Feld für Ruinen, Landmarken, Zugänge (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg 25.11.: Die Voxel-Ruinen aus dem Aquarium (Steinblöcke mit leicht changierender Marmor-Färbung) sind ein sehr guter Standard-Look. Mit derselben Voxel-Logik sollen sich 3D-Modelle, Landmarken, Tunnel, Zugänge und Eingänge prozedural bauen lassen. Quellen dafür sind Karten, Seeds, Kontexte oder Bildvorlagen, etwa ein Apfel aus einem Bild. Alles soll an die Infinite Rooms anschließen und dieselbe Zerstörungslogik haben, also ein flexibles Bausystem in unserer Welt. Vorbilder: V-2029 (Welt als zerstörbares Spielzeug), V-2087 (Bild → Voxelrelief statt Gaussian Splats), A-225/A-232 (ein Voxel-Feld).

**CANON_3D §0 (wörtlich):**
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561). → Konzeptblatt dieses Auftrags: `replies/VOXEL_BAUKASTEN_R0/KONZEPTBLATT.md` (Geschichte je Objekt: wer, womit, warum).
2. **Bauen nur mit den Kanon-Werkzeugen:** Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`); Figuren, Material und Licht: Proof-Stage-Module. Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:** mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7); dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`; Georg sieht nur Bestandenes.

**Klarstellungen:** Der Aquarium-Code (`ws1/demos/sea-escape/`) ist nur zum Lesen, sein Owner ist WS1. Den Stein-Look (GLYPH_LOOKS) hat Georg am 25.11. als Standard benannt. Er wird wie jede Oberfläche im einen Licht-Rig gezeigt, mit leichter Knete darüber (Material-Mix-Kanon). Form-DNA: abgerundete Blöcke, keine scharfen Prismen. Freie Enden folgen der Abschluss-Grammatik V-577 (Ruinen-Abschluss mit Rubbel). Treffer-Effekte nutzen die vorhandenen Stamm-Rezepte (Treffer-Kette, V-2019). Hier geht es um die Form und das Feld, nicht um neue Kampf-VFX.

```
ABSICHT  Der Spieler stößt in der Welt auf Ruinen, Landmarken, Tunnel und Eingänge aus marmorierten Steinvoxeln, die aus Karten, Seeds oder Bildern entstehen; er kann sie freischießen, sie stürzen ohne Halt ein, und daraus lässt sich Neues bauen. Star: die zerstörbare, schöne Voxel-Form.
GENRE    Zerstörbare Voxel-Sandbox (Teardown, Minecraft-Bausystem), im KFB-Stein-Look des Aquariums.
OWNER    WSA Patch (Infinite-Rooms-Chat), Zweig wsa-patch/voxel-baukasten-r0, Modul auf dem einen Voxel-Feld (src/modules/destruction/ + infiniteRooms/core/volume.mjs).
ZIEL     src/modules/destruction/ (volume-base, volume, voxelize, glyphVolume, remnants, debris) · src/modules/infiniteRooms/core/ (volume.mjs, rubble.mjs, generator.js) · ws1/demos/sea-escape/core/voxelGlyphs.js (Looks GLYPH_LOOKS: a/b-Ton, Marmoradern, Moos – `glow` = 0, keine Emission (V-733, CANON Gebiet 7/11); Halt-Prüfung, Teile-Haken kfb.teile/1) · Kartenwelt-Saaten src/data/kartenwelt/ · Register V-2029, V-2087.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy im Infinite Room) + Beleg als Video über die festen belegVideo-Presets (nie von hinten): Aufbau → Treffer → Einsturz ohne Halt; Zerstörungsbeleg zusätzlich auf der Kampfbühne (V-1887). Einsturz, Trümmer und Staub nach `ETHERINGTON_ZERSTOERUNG_R1.md` und `KRATER_MENTALMODELL_R1.md` (V-1054).
GRENZEN  Ein Voxel-Feld, kein zweites; keine zweite Zerstörungsphysik; keine WebGPU/TSL-Abhängigkeit im Spielweg (wir sind WebGL r180).
         Kein Einbau in den Stamm-Standard, kein Deploy; Merges entscheidet WS0 mit Georg; keine Kauf-Assets ins öffentliche Repo.
         Keine Downloads ohne Georgs Ja; Recherche-Funde nur benennen und lesen.
```

**DETAIL**
1. **Recherche (Tabelle, wie bei den mechanischen Teilen):** offene Repos und Demos, die zu unserem Feld und unserer Zerstörung passen. Je Fund: URL, Lizenz laut LICENSE-Datei, three.js- bzw. WebGL-Tauglichkeit, was wir nehmen würden. Themen:
   - Bild → Voxel (Tiefe aus einem Bild, Silhouette aus mehreren Ansichten);
   - Modell → Voxel (wir haben `voxelize.mjs`, was ist besser?);
   - `.vox`-Import (three.js `VOXLoader`);
   - Greedy Meshing bzw. Instanzen je Chunk;
   - Halt- und Zusammenhangsprüfung beim Einsturz;
   - prozedurale Formgrammatiken (Ruinen, Bögen, Tunnel, Treppen; WFC auf Voxeln).

   Gaussian Splats nur als Vergleich: Sie brauchen Mehrfachansichten, deshalb hat V-2087 sie verworfen.
2. **Inventur (Tabelle):** alle Voxel-Bausteine im Stamm und im Aquarium gegeneinander stellen, je Baustein: was er kann, Doppelungen, Empfehlung.
   - Die Halt-Prüfung, die der Aquarium-Schrift fehlte (Q-225 Punkt 2), ist in `glyphVolume.mjs` angedeutet: prüfen, ob sie für alle Formen gilt.
3. **Mentalmodell (1 Seite):**
   - ein Feld mit Chunks, Bits und Materialcode je Voxel;
   - Quellen, die das Feld füllen: Glyphen, Modell, Bild, Formgrammatik, Kartensaat;
   - Darstellung im Aquarium-Stein-Look als Standard, mit Biom- bzw. Material-Varianten;
   - Zerstörung: `carve`, `hit`, Halt-Prüfung, Trümmer;
   - Bauen: lose Teile tragen und setzen (Teile-Haken);
   - Anschluss an Infinite Rooms: Zugang, Tunnel, Escher-Durchgang als Voxel-Form.
4. **POC hinter dem englischen Schalter `voxelkit=r0`:** in einem Infinite Room
   - (a) eine versunkene Ruine bzw. Landmarke aus einer Kartensaat;
   - (b) ein Bild-Relief nach V-2087 aus dem Kartenbild derselben Karte (`src/data/cards.json`, Kartenkunst aus dem Bestand), der Apfel nur als optionaler zweiter Test;
   - (c) ein Tunnel-Eingang aus derselben Grammatik.

   Alles im Stein-Look, freischießbar, Einsturz ohne Halt, Trümmer bleiben liegen.
5. **Rückweg an WS0:** Zweig, Commit, `RECHERCHE_VOXEL_R0.md`, `INVENTUR_VOXEL_R0.md`, `MENTALMODELL_VOXEL_R0.md`, Vertragstests ohne DOM (Feld, Halt-Prüfung, Quellen), Video, offene Punkte.
