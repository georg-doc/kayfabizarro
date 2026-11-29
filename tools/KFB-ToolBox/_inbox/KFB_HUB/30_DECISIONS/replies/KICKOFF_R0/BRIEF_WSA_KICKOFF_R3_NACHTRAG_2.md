# An WSA Kickoff · Nachtrag 2 zu R3: mutigere Diorama-Probe, Kicker-Bausteine (WS0, 27.11.2026, Georg)

Bezug: euer Lieferstand `kickoff/r0` @b1131fcd, Belege `assets/kickoff-r3-belege` @f16c261. Danke, Wagenwahl und gemeinsamer Lauf sind sauber.

1. **Diorama-Probe R2, mutiger:**
   - WS0 und Georg sehen zwischen „heute“ und `look=diorama` kaum einen Unterschied. Geändert haben sich Holzpfosten, eine braune Bande und ein Kulissenplanet. Glasdach, Realstadion, Stadt und Publikumsrauschen sind geblieben.
   - Ziel: Der Ring bleibt, das Stadion drumherum liest sich auf einen Blick als gebasteltes Diorama.
   - Unter demselben Schalter, nur aus Bestand, ohne neue Lichter:
     - **Himmel:** bemalte Kulisse statt Glasdach und Stadt, aus `assets/sky-props-r3` bzw. `assets/sky-planets-r1`. Glasdach und Hochhäuser sind im Diorama aus.
     - **Publikum:** echte Aufsteller bzw. Pop-ups mit KFB-Tintenrand in Teamgruppen, keine Rauschtextur. Weniger, dafür lesbar.
     - **Tribünen und Dachträger:** Pappoptik mit sichtbaren Kanten, Laschen und Klebestreifen, als Materialtausch auf den vorhandenen Meshes.
     - **Bande und Tafeln:** dieselben Flächen, Ton- bzw. Pappmaterial, Schrift lesbar.
   - Abgabe: wieder beide Bilder aus derselben Spielkamera, dazu eine Totale von oben.
2. **Kicker-Bausteine von WS1 übernehmen** (Stamm-Zweig `ws1/kicker-erlebnis-r1` @99bcb2105, Übersicht `docs/kicker/KICKOFF_BAUSTEINE_R1.md`):
   - Kleber-Splash `kleberView.js`;
   - Gotteshand `gotteshand.js` mit `hands_fuchs.glb` (CC BY 3.0, Credit Michael Fuchs sichtbar);
   - Urteil-Ablauf `gottesGericht.js` (auch für Wagen);
   - `bodenHalt.js`.
   - `figurGroesse.js` nur für spätere Fußfiguren, nicht für Wagen.
   - Importiert aus `src/modules/kicker/teile/`, nichts kopieren. Ohne Schalter bleibt Kickoff bildgleich.
3. **Offen aus R3 weiterführen:** VFX-Abnahme nach `replies/SPEC_CARTOON_VFX_SHAPES_R1.md` §4 (Silhouette, Zeitlupe, zerfallende Teilfragmente, Blindurteil). Dazu die Bildzeit auf einem echten Handy.
4. **Rückweg:** Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`. Danach für WS0:
   - Zweig und Commit
   - Bildpaar und Totale (privat in `assets/kickoff-r3-belege`)
   - welche Kicker-Bausteine angeschlossen sind und wie sie sich zeigen
   - VFX-Belege
   - Handy-Bildzeit
   - offene Punkte
