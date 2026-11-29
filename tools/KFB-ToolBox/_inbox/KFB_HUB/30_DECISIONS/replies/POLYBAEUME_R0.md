Für den Chat WSA World, bitte so einfügen:

# WS0 → WSA World · Polybäume R0: Generator richtig einsetzen, Tiny-Skies-Abstufung, abgerundet, per Regeln ausspielen (28.11.2026, Georg)

**Georg:**
- Die patch.gg-Low-Poly-Bäume sollen richtig eingesetzt und per WFC passend ausgespielt werden. Heute sehen sie z. B. beim Racer alle gleich aus (nur 12 gebackene Formen).
- Die Farbabstufungen aus Tiny Skies sollen genutzt werden.
- Ecken und Kanten bei KFB möglichst abgerundet.

**Basis (fertig von WS0):** Zweig `world/polytrees-r0-basis` @9518a789 auf dem Stamm @d8b36f1d.
- Generator unverändert unter `src/vendor/lowpoly-tree-generator/` (MIT, Herkunft in `HERKUNFT.md`).
- `three-bvh-csg` 0.0.18 ist installiert. `three-mesh-bvh` bleibt 0.8.3.
- In Node getestet: Vorschau-Geometrie ≈ 1,4 ms, geschweißt ≈ 120 ms je Baum.
- Worker-Vorlage: `patch-tree-worker.js`.
- Sechs Archetypen, rund 130 Parameter.
- Weitere Downloads braucht es nicht.

ABSICHT  Ein Wald, in dem kein Baum dem anderen gleicht, warm abgestuft wie Tiny Skies, mit runden, weichen Kronen, und jeder Baum steht an einem Platz, der zu ihm passt.
GENRE    Stylized-Cartoon-Wald (Tiny Skies, Ghibli-artige Kronen), kein facettierter Low-Poly-Look.
OWNER    WSA World, Zweig `world/polytrees-r0` von der Basis. Ein Baustein für alle Nutzer: Waldverteilung (`forest=r1b`, `src/world/forestRule.js`), Racer-Parcours, später Biome.
GRENZEN  Waldverteilung (Gruppen, Lichtungen, Hang ≤ 28°) bleibt. Kein zweiter Verteiler und kein zweiter Renderer. Instanziert, keine Allokation je Bild, im Worker wachsen. Keine Downloads.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy, Schalter aus = bildgleich) + Belege über belegVideo-Presets (nie von hinten).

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

## Phase 1 · Baum-Aufstellung zur Wahl (Bilder, kein Wald)
1. **Biom-Rezepte:** je Biom 3–4 Rezepte aus den Archetypen (Kronenform, Stamm, Höhe, Asymmetrie, Saat-Spanne).
2. **Farbe:** Tiny-Skies-Abstufung in der Krone, unten dunkler, oben und außen heller, je Baum leichte Tonverschiebung. Quelle: Preset `tiny` über `C.clonePreset('tiny')` in `src/vendor/fernwald/fernwald-core.r3.js`, wie `fernwald.js` mit `fwton=natur` es nutzt. Biom-Töne aus der Biom-Palette.
3. **Rundung, drei Stufen nebeneinander:**
   - (a) wie heute facettiert;
   - (b) weiche Schattierung (gemittelte Normalen);
   - (c) dazu rundere Kronen über die Generator-Parameter bzw. eine Glättung der Kronen-Geometrie.
4. **Abgabe:** eine Aufstellung von 12–16 Bäumen je Rundungsstufe vor neutralem Grund im Spiel-Licht, dazu dieselbe Gruppe in der Startzone. WS0 macht daraus die Hub-Karte. Erst nach Georgs Wahl geht es weiter.

## Phase 2 · Ausspielen im Wald (nach der Wahl)
1. **Typ je Platz nach Nachbarschaftsregeln (WFC-Stil):**
   - große Kronen im Inneren der Gruppen, schlanke am Rand, kleine Vorposten in den Lichtungen;
   - keine zwei gleichen Varianten direkt nebeneinander;
   - Typ passend zu Hang und Höhe.
   - Die Plätze kommen weiter aus `forestRule.js`, WFC wählt nur den Baum.
2. **Varianten-Pool je Biom** im Worker vorab wachsen lassen (z. B. 24–48 Geometrien), instanziert ausspielen. LOD in der Ferne. Fernwald bleibt Ferne.
3. **Racer:** `speedParcours` nutzt denselben Baustein statt `src/vendor/lowpoly-trees/`.
4. **Bewegung:** Wind, Hüpfen beim Erscheinen und Atmen aus dem Racer-Parcours übernehmen, Kontakt über den Hartgummi-Weg (V-1227).
5. **Schalter:** `polytrees=r0`. Ohne Schalter bleibt alles bildgleich.

**Rückweg:** Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md` (1. Was ist jetzt anders, 2. Wo, 3. Veröffentlicht ja/nein/von wem, 4. Wer macht als Nächstes was, 5. Was Georg tun muss), Klartext. Danach für WS0: Zweig und Commit, Aufstellungsbilder privat abgelegt, Bildzeit, offene Punkte.
