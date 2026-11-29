# Brief an WSA Work (World-Chat) · Schach-Bühne R0: Patchwork-Brett, gläserne Figuren, berühmte Partien, Tutorial (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg 25.11.: Ein großes Schachbrett als Showbühne bzw. Scenelet:
- Die Felder sind abgegriffene Claymation- und DIY-Textur. Statt Schachbrettmuster aufgenähte Patchwork-Stoffflecken mit Nahtmustern, bunt neben weiß, und es liest sich trotzdem als Schachbrett.
- Figuren: die schönsten frei verfügbaren 3D-Schachfiguren, edel in Glas.
- Berühmte Partien und spektakuläre Züge laufen ab, zufällig, aber für Schachfreunde stimmig. Man kann Partien wählen (Kasparow und historische Partien) und schaut sie zur Musik an.
- Später ein Schach-Tutorial als Spielmodul.

Teil des Showbühnen-Plans: `replies/SHOWBUEHNEN_R0/PLAN_SHOWBUEHNEN_R0.md` (V-2284).

**Bestand (zuerst lesen):**
- V-455: Schach-Diorama mit berühmten Partien nach PGN (Morphys Opernpartie, Unsterbliche Partie, Carroll), Züge cartoonig hüpfend mit Deformern, Springer im Bogen, Schlagen mit Bonk, Bauernumwandlung als Morph; Zuglogik chess.js (BSD-2); Figurenquelle Poly Haven „Chess Set“ (CC0); KayKit Board Game Bits.
- V-471: Kristall-Schachfiguren als leuchtende, morphende Laternen (kfb-gem, Nacht-Leuchten), später Begleiter.
- **Georgs Wort vom 25.11. ersetzt nur zwei Dinge:** das Brett (Patchwork-Stoff statt Stein) und den Figurenlook (Glas bzw. Kristall nach V-471). Alles andere aus V-455 bleibt.

**CANON_3D §0 (wörtlich):**
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561). → für diesen Auftrag: Abschnitt „Konzept“ unten. Kanon-Kopie im Repo: Zweig `docs/kanon-3d-r1`, Ordner `kanon_3d/`.
2. **Bauen nur mit den Kanon-Werkzeugen:** Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`); Figuren, Material und Licht: Proof-Stage-Module. Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:** mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7); dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`; Georg sieht nur Bestandenes.

```
ABSICHT  Der Spieler stößt auf ein riesiges, abgegriffenes Patchwork-Schachbrett, auf dem gläserne Figuren eine berühmte Partie spielen; er kann zuschauen, eine Partie wählen und später selbst lernen. Star: die Partie auf dem Stoffbrett.
GENRE    Schach-Showbühne (Battle-Chess-artige Inszenierung, Schlagen mit Bonk nach V-455), Partie-Wiedergabe nach PGN, Tutorial-Modus.
OWNER    WSA Work (World-Chat), Zweig world/schach-r0, Modul src/modules/schach/ ohne React (Host-Vertrag R1.3: fixedDt + after, after.current Pflicht, V-248), Bühnen-Vertrag nach Showbühnen-Plan.
ZIEL     Showbühnen-Plan · Patchworld-Stoff (src/modules/umgebung/boden/patchworldSkin.mjs) als Material-Vorbild für Stoff und Nähte · Kayfabian-Charaktere (king_kayfabian, lady_kayfabian im SSOT) · Figurenlicht-Spot (FIGURLICHT, charlight=r3) · Radio/Audio-Host · Kampfbühne als Abnahme-Ort (V-1887).
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy) + Belege als Video über die festen belegVideo-Presets (nie von hinten) im Spielstand-Hash `slice`.
GRENZEN  Ein Licht-Rig, kein zweiter Tonweg; Glas/Kristall über das kfb-gem-Profil aus V-471 (Nacht-Leuchten dort registriert), sonst keine Emission.
         Keine Downloads ohne Georgs Ja (Figurensatz: erst Kandidaten mit Lizenz und Bild, dann Georg); keine Kauf-Assets ins öffentliche Repo.
         Kein Einbau in den Standard, kein Deploy; Merges entscheidet WS0 mit Georg.
```

**Konzept (eine Seite statt Blatt):**
- `one_sentence`: Diese Bühne zeigt eine berühmte Schachpartie auf einem riesigen, abgegriffenen Patchwork-Brett, weil Schach in KFB als Show gespielt wird; zuerst sieht man den nächsten Zug.
- `story`: Ein Schachclub hat sein Brett aus alten Stoffresten zusammengenäht und spielt darauf die großen Partien der Geschichte nach.
- `focal`: die Figur, die gerade zieht (Figurenlicht-Spot), dann das Zielfeld.
- `material_codes`: (1) Patchwork-Stoff mit sichtbaren Nähten (bunt), (2) weißer, abgegriffener Stoff, (3) Glas bzw. Kristall der Figuren (kfb-gem, V-471) mit leichter Tönung je Seite.
- `form_dna`: weiche Stoffkanten, Nähte und Säume; verboten: perfekte Kacheln und harte Plastikkanten.
- Gebrauchsspuren: Flicken, Fadenreste, Abrieb an viel betretenen Feldern.
- Abschluss: Brettkante nach V-577 Form B (gebautes Ende, gesäumt).

**DETAIL**
1. **Inventur:**
   - Gibt es im Stamm schon Schachfiguren (Kayfabian-Charaktere, Karten) oder einen Schach-Bezug?
   - Patchworld-Stoff und Nähte wiederverwenden.
   - Recherche freier Figurensätze (CC0 oder CC-BY, mit Bild, Polygonzahl, Lizenz) als Kandidaten für Georg.
   - Recherche offener Schach-Logik: Zuggenerator, PGN-Parser, z. B. `chess.js`.
   - Freie Partiedaten (PGN berühmter Partien, Kasparow und historische).
2. **Mentalmodell (1 Seite):**
   - Partie-Wiedergabe: Zugtakt zur Musik aus dem Radio, Schlagen als kurze Choreografie im Rezept-Format, Matt-Pointe.
   - Kamera-Presets.
   - Tutorial-Gerüst (später).
   - God-Modus über den Aktions-Knopf: Partie wählen, Tempo, Start und Stopp.
3. **POC hinter englischem Schalter `chess=r0`:**
   - Brett mit Patchwork-Stoff und Platzhalter-Figuren aus dem Bestand, bis Georg einen Satz wählt.
   - Eine berühmte Partie läuft ab (Daten aus PGN), Zug für Zug mit Spot und Musik.
4. **Rückweg an WS0:** Zweig, Commit, Inventur, Kandidaten-Bogen der Figurensätze für Georg (Bilder, Lizenz), Mentalmodell, Video, offene Punkte.
