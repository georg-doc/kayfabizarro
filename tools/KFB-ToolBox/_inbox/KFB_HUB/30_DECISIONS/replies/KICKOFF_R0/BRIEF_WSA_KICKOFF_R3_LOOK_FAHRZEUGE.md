# An WSA Kickoff · R3: Diorama-Look, Fahrzeugwahl, Effekte für alle Wagen (WS0, 27.11.2026, Georg)

ABSICHT  Kickoff behält Ring, Spielfeld, Tore und die Fahrphysik der Vorlage. Es verliert den cleanen Vorlagen-Look und bekommt KFB-Diorama-Charakter (selbst gebaut, gebastelt). Auf demselben Feld lassen sich alle unsere Fahrzeugklassen ausprobieren, und jeder Wagen raucht, staubt und funkt.
GENRE    Car-Ball (Rocket League) als Bastel-Diorama: Pappe, Ton, bemalte Himmelskulissen, Publikum als Aufsteller.
OWNER    WSA Kickoff, Zweig kickoff/r0 bzw. Folgezweig, Repo georg-doc/KFB-Stunt-Car-Race. Unabhängig von der Voxel-Arena (`replies/ARENA_VERTRAG_R0.md`).
ZIEL     Eure Liste `docs/kickoff/MISSING_ASSETS.md` (Abschnitt „Nächster Build“) zuerst fertig · KFB-Himmel (`assets/sky-props-r3`, `assets/sky-planets-r1`) · Wagen-Profile `src/data/vehicles/profiles/` · Kart-Bestand `assets/wsb-kart-r1c` und `assets/wsb-kart-fahrer-r1` · Rauchfahne, Staubstoß, Speedlines aus dem Stamm (`src/m2/M2Car.jsx` Signale Tempo/Drift/Landung, `src/vendor/vfx/kfb-flight-vfx.js`).
GRENZEN  Fahrphysik, Hitbox und Ballwerte der Vorlage bleiben unverändert. Keine Kauf- oder Meshy-Assets ins öffentliche Repo: Dragster, Rust Runner und Kart sind Meshy-Wagen und laden nur aus den privaten Assets. Keine Downloads ohne Georgs Ja. Kein Patch-Release.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy) + VFX-Abnahme nach SPEC_CARTOON_VFX_SHAPES_R1 §4 + Belege über die festen belegVideo-Presets (nie von hinten).

## Pflicht für jeden 3D-Job (CANON_3D_R1 §0, wörtlich)
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561).
2. **Bauen nur mit den Kanon-Werkzeugen:**
   - Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`);
   - Figuren, Material und Licht: Proof-Stage-Module.
   - Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:**
   - mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7);
   - dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`;
   - Georg sieht nur Bestandenes.

## Reihenfolge
1. **Erst eure Liste:** laufendes Startbild, Sport-HUD, volle Torsequenz (`Effects`, `StadiumScreens`, Replay) und die drei Wagen bei gleicher Kamera, wie in `MISSING_ASSETS.md` beschrieben. Das ist die Grundlage für alles Weitere.
2. **Look-Plan vor dem Bau (Bilder, kein Code):**
   - Inventur: was sich am bestehenden Stadion tauschen lässt (Materialien, Farben, Grafiken, einzelne Meshes, Himmel).
   - Zwei Stilbilder derselben Szene, gerendert aus dem Spiel (keine generierten Bilder): heute gegen Diorama. Himmel aus unseren bemalten Kulissen, Ränge und Publikum als Aufsteller oder Pop-ups, Ring und Bande in Ton- oder Pappoptik.
   - Rückweg an WS0, der daraus eine Hub-Karte für Georg macht. Nach seiner Wahl schreibt WS0 das Konzeptblatt, erst dann wird gebaut.
   - Ränge, Anzeigen und Bande tragen die Flächenarten aus `kfb.arena/1` (`stand`, `uhr`, `laufband`, `hn`), damit sie später in die Arena wandern können.
3. **Fahrzeugwahl zum Ausprobieren** (Schalter oder Testmenü, gleiche Hitbox der Vorlage, nur die Optik wechselt):
   - Patch Hatch (Referenz)
   - Patch Vireo (CC0, „Realistic car“)
   - Flammen-Dragster
   - Rust Runner
   - Kart aus dem letzten Racer-Slice (`assets/wsb-kart-r1c` mit Fahrer `assets/wsb-kart-fahrer-r1`)
   - Je Wagen Dreiecke und Bildzeit messen.
   - Wagen, die für schnelles Arena-Spiel zu schwer sind, meldet ihr an WS0. WS0 bestellt LODs bei WSB.
4. **Effekte für alle Wagen:**
   - Zuerst die Effekte der Vorlage (Auspuff, Flammen, Rauch, Speed-Streaks, Staub, Funken).
   - Dann unsere Rauchfahne und Partikel bei Aufprall und Bodenkontakt, nach Ursache und Richtung: nur wo etwas berührt, sie fliegen mit der Kraft.
   - Rauch und Staubwolken nach `replies/SPEC_CARTOON_VFX_SHAPES_R1.md` (V-499); Funken nach V-357 und der Vorlage. Für die Wolken gilt: eine gelappte Masse statt gestapelter Kugeln, Lebenslauf mit Rauschen. Abnahme mit der 15-Punkte-Liste §4, gemeinsames VFX-Budget (V-357).
   - Gilt für jeden wählbaren Wagen, auch für den Standardwagen.
5. **Nur Ausblick, nicht bauen:**
   - KayKit- bzw. Mixamo-Figur als „Fahrzeug“ (Fußball-Clips, Roadrunner-Turbo) auf derselben Hitbox.
   - Leichte Cartoon-Wagen aus neuen Quellen; die sucht WS0.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:

```text
FÜR GEORG
1. Was ist jetzt anders:
2. Wo:
3. Veröffentlicht:
4. Wer macht als Nächstes was:
5. Was Georg tun muss:
```

Danach für WS0:
- Zweig und Commit
- Look-Inventur und die zwei Stilbilder
- Tabelle der Wagen (Dreiecke, Bildzeit)
- Video eines Tors mit Effekten aus Seiten- oder Dreiviertelsicht
- offene Punkte
