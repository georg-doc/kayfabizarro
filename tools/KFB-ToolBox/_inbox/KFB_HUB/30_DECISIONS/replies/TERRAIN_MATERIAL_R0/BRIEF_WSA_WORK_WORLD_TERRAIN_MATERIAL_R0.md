# Brief an den WSA-Work-World-Chat · Terrain-Material R0: ruhiger, materieller Standardboden neben den Farbbändern (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works.
- **Georg 25.11.:** Die Farbbänder sehen sehr cool aus und bleiben. Sie sind aber laut und bunt, verhindern einen Fokus und konkurrieren mit den 3D-Props. Gewünscht ist ein natürlicher bzw. stilisiert-materieller Standardboden: performant, mit natürlichen Übergängen, als willkommener Materialbruch. Patchworld-Stoff bleibt eine Option, ist aber kein Standard. HyperNorm als Terrain kommt später.
- **Kanon dafür:** V-1171 (Hintergrund realistisch und haptisch, Vordergrund Cartoon), CANON_3D Gebiet 2 (70/20/10: der Boden ist die ruhige Fläche), Gebiet 4 und 17 (Übergänge, Sprenkel, Abschlüsse), Gebiet 5 (Terrain-Look-Stack).
- **Georgs Wort vom 25.11. löst ab** (Register V-2279): V-1544 (ruhigerer Musterboden nicht gewählt) und V-797/V-955 (Bänder Standard) gelten für diesen Vergleich nicht. Fremde Materialtexturen sind für Kandidat B erlaubt (Ausnahme zu Gebiet 15 (3), begründet mit V-1171). Das Konzept unten ersetzt für diesen Materialvergleich das Konzeptblatt.
- **Vorarbeit:** GitHub Issue #162 „KFB Terrain Material R0“ (Recherche aus dem Web-Chat, Stamm @bd91f611).

**CANON_3D §0 (wörtlich):**
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561). → für diesen Auftrag: Abschnitt „Konzept“ unten.
2. **Bauen nur mit den Kanon-Werkzeugen:** Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`); Figuren, Material und Licht: Proof-Stage-Module. Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:** mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7); dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`; Georg sieht nur Bestandenes.

```
ABSICHT  Der Boden der Welt liest sich als echtes Material (Erde, Lehm, Moos, Sand, Fels, Kies) mit natürlichen Übergängen, ruhig genug, dass Figuren, Props und Wege den Fokus haben; die Farbbänder bleiben als wählbarer Look.
GENRE    Stilisiert-naturalistischer Spielboden (Höhen-Blending, Anti-Tiling, Makro/Meso/Mikro), wie in heutigen Third-Person-Abenteuern.
OWNER    WSA Work (World-Chat), Zweig world/terrain-material-r0, als zweite Materialschicht über der Schnittstelle von patchworldSkin.mjs (keine zweite Geländegeometrie).
ZIEL     Issue #162 · src/modules/umgebung/boden/patchworldSkin.mjs · src/world/endlessTerrain.js · biomeField.js · src/look/terrain3.js (Noise) · groundGrade.js · groundAlbedo.js · roadNetwork · Spender patch.gg „soil-and-grass“ (github.com/achrefelouafi/GrassSystemThreeJS: Erde, Moos, Feuchte, Risse, Relief) · Vergleich Aekasha.js · CC0-Materialien Poly Haven/ambientCG.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, zusätzliche GPU-Zeit p95 ≤ 2 ms, 60 FPS wo die Basis es kann, Handy-Stufe) + Belege über die festen belegVideo-Presets (nie von hinten) im Spielstand-Hash `slice`.
GRENZEN  Geländeform, Straßenkern, Physik, Streaming bleiben unverändert; Farbbänder und Patchworld bleiben wählbar.
         Kein Gras in R0 (Boden muss ohne Vegetation überzeugen); kein Einbau in den Standard, kein Deploy; Merges entscheidet WS0 mit Georg.
         Keine Downloads ohne Georgs Ja; Kauf-Assets nicht ins öffentliche Repo.
```

**Konzept (eine Seite statt Blatt):**
- `one_sentence`: Der Boden zeigt, woraus die Welt gemacht ist, damit der Spieler zuerst Figuren, Wege und Props sieht.
- `material_codes` (höchstens 3 je Biom): z. B. Wald = feuchte Erde, Moos, Fels; Canyon = Lehm, Sand, Fels; dieselben Grundmaterialien mit anderen Mischungen.
- `form_dna`: weiche Mulden und Platten, Risse nur in trockenen Zonen; verboten: Rauschteppich, harte Höhenkanten (Gebiet 5).
- `palette_roles`: gebrochen und ruhig, 60/30/10. Der stärkste Kontrast gehört den 10 % (Figuren, Ziel), nicht dem Boden.
- `transitions`: Materialhöhe nur großflächig: Sand sammelt sich in Mulden, Moos in Senken, aus den Höhenkarten der Materialien, nie aus der Geländehöhe als Farbe. Grenzen zwischen Materialien als Sprenkel in beide Richtungen (kfb-speckle-transition, Übergang als eigene Zone), nie Verlauf, Alpha oder Linie (Gebiet 4/17, V-403). Straßenrand nur nach V-577/V-578 Form A (freies Ende durch Verfall) bzw. B (gebautes Ende), Familien nach V-1000 (Bürgersteig-Ring oder Erdlippe), Werkzeug `kfb_edge`. Kein Kieselsaum.

**DETAIL**
1. **Kandidaten auf identischer Geometrie** (gleicher Seed, gleiche Kameras, gleiches Licht):
   - Kontrolle: heutige Farbbänder;
   - A: prozedural modellierte Erde;
   - B: naturalistisches Hybridmaterial aus 2–3 komprimierten Materialsets (512–1024 px, KTX2 wenn möglich) mit prozeduraler Makro-Variation;
   - C: abstrahiert-malerische Materialflächen.

   Testorte: Gras/Lehm-Übergang, Steilhang, Ufer, Straßenkurve, Kampffläche.
2. **Spender:** aus soil-and-grass nur den Erd-, Moos-, Feuchte- und Riss-Teil isolieren, ohne Gras. Er hängt sich an `MeshStandardMaterial` mit Licht und Schatten aus dem einen Rig. LICENSE und CREDITS kommen in den Vendor-Ordner.
3. **Abnahme nach Gebiet 17 (9)–(11), V-568:** je Kandidat die vier Diagnose-Ansichten (Albedo, Grau, Material-ID, Final), der Durchgangs-Vergleich A/B/C/D und die Kalibrierung an einer Musterregion.
4. **Messung:** zusätzliche GPU-Zeit p95 je Kandidat (an/aus im Wechsel, gleicher Weg), Texturspeicher, Ladebytes. Prozedural gegen Hybrid direkt vergleichen.
5. **Schalter** englisch, z. B. `terrainmat=r0a|r0b|r0c`; ohne Schalter bildgleich.
6. **Rückweg an WS0:** Zweig, Commit, Vergleichsbilder je Ort (Kontrolle/A/B/C nebeneinander), Messtabelle, Empfehlung, offene Punkte. Gras-LOD erst in R1.
