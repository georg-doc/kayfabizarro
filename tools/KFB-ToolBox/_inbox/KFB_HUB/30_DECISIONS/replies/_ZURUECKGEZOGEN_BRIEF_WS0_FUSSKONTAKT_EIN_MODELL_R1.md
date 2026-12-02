# WS0 → Kontakt-Sitzung · Fußkontakt R1: ein Kontaktmodell für alles mit Fuß, dazu eine automatische Saum-Prüfung · 02.12.2026

PFAD: Stamm › 2 Licht/Material (Kontaktschatten) + 3 Szene (Einbettung, jedes Objekt mit Fuß) + 4 Belege + 15 Technik (Test)
ABSICHT: Georg (02.12., V-2577/V-2579): Der Schattensaum wurde über ein Dutzend Mal behoben und kam immer wieder. In q1001 war er „krasser geworden“. „Fang mit dem Schattensaum an.“ Ziel ist ein Ende des Fehlers an der Wurzel. Jedes Objekt mit Fuß (Gebäude, Diorama, Bühne, Pop-up, Baum, Stein, Prop, Figur) bekommt seinen Kontakt aus einem Modul, und eine Prüfung im Spiel findet jeden hellen Streifen, bevor ein Bild an Georg geht.
GENRE: KFB-Diorama-Welt, Clay im Vordergrund, ein Licht-Rig, ein Look.
OWNER: neue WS0-Kontakt-Sitzung, Zweig `ws0/fusskontakt-r1` von `game/integration-r2` (Stamm @ab0267e5). WS0 integriert. Kein Merge in den Stamm (Stammvorrücken nur mit Georgs Ja).
ZIEL: Bestand zuerst lesen, nichts neu erfinden:
- Dossier `replies/SCHATTENSAUM_MENTALMODELL_R1.md` (Ursachen U1–U9, rund 14 Kontakt-Umsetzungen im Stamm, fünf Antworten auf „wo ist der Fuß“) – Pflichtlektüre.
- Fix R1c der Bühne: Commit `2abeea8d` auf dem lokalen Zweig `ws0/buehne-arches-r1` im Klon `~/kfb-ws0/kfb-mvp` (Strahlmessung gegen das sichtbare Netz statt `COL_boden`, Test `test/_buehne-arches-saum.mjs`). Nicht auf dem Server; per `git cherry-pick` bzw. als Vorlage übernehmen.
- Kontaktschicht `kontaktMaterial` (multiplikativ, V-1701, `schatten=r1`), `src/look/bodenkontakt.js`, `src/look/footContact.js`, `src/world/starthub/kontaktSaum.js`, `kontaktObjekt`, `fussRadien`, `popupClayCore.js`, `src/world/dioramen/einbettung.js`; Licht `kfb-stage-light.v1.1` (V-440, Bias aus Texelgröße).
- Regeln: V-440, V-1701, V-2259 (AO-Kontaktschatten am Fuß aus dem Bestand, nicht der geparkte `kontakt=r1`), V-2541 (Kontaktlinie an der sichtbaren Fußkante, heller Streifen = FAIL), V-1189/V-1201 (Materialcode-Steinchen in Bandphase, etwas heller als der Boden – bleibt so; sie liegen über der Kontaktschicht, nicht als heller Ring an der Kante).
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 2 (Licht/Material), Ast 3 (Szene), Ast 4 (Belege aus dem Spiel, ohne Debug-Text, groß, ein Bild pro Aussage) und Ast 15 (Test läuft in CI bzw. als `npm`-Skript).
1. **Mentalmodell zuerst** (eine halbe Seite oben im Rückweg): warum entsteht ein heller Streifen (ungedunkelter Bodenstreifen zwischen zwei dunklen Flächen; Kontaktlinie an Daten statt am sichtbaren Netz; Schatten-Versatz; Schicht heller als der Boden) und warum das eine Modell ihn ausschließt.
2. **Ein Modul** `src/look/fussKontakt.js`:
   - Fußumriss immer gemessen: Strahlen 2–4 cm über dem Boden gegen das sichtbare Netz (Verfahren aus R1c/`fussRadien`), nie aus Kollisionsquadern, Bounding-Box, Radius oder Hand-Footprints. Das Ergebnis wird je Modell gespeichert, damit Düne, Steinchen und Rand-WFC denselben Umriss lesen können.
   - Eine multiplikative Kontaktschicht im Schattenton des Bioms. Ihre innere Kante liegt immer innerhalb des Umrisses, so dass zwischen Objekt und Schicht kein Boden frei bleibt. Kein eigener Farbwert mit Alpha.
   - Schalter `fusskontakt=r1` (englisch, aus). Ohne Schalter bleibt das Spiel bitgleich.
3. **Umstellen** hinter `fusskontakt=r1`: alle Objekte mit Fuß im Startbereich und in der Welt (Bühne, Ladebühne, Garage, Blob-Corp-Turm, Kolosseum-Pop-up, Lorekeeper, Echo-Tafeln, Katalog-Dioramen, Bäume, Felsen, Pop-ups, Kicker, FB-Fußfleck). Die alten Einzel-Füße (`kontaktSaum`, `contactBlob`, `kontaktObjekt`-Box, Garage-`GARAGE_FUSS` u. a.) werden unter dem Schalter abgeschaltet, nicht zusätzlich gelegt. Liste vorher/nachher: Objekt → alte Lösung → neue.
4. **Automatische Prüfung** `test/kontakt-saum.mjs` auf `SLICE1_HASH` + `fusskontakt=r1`, je Objekt eine feste Kamera nah an der Fußkante (frontal und schräg, Tag und Abendlicht), jeweils drei Renderings (normal / ohne Kontaktschicht / ohne Sonnenschatten). FAIL, wenn:
   - ein Pixel 0–15 px außerhalb der Fußkante heller ist als der Bodenmedian 30–40 px draußen;
   - die Kontaktschicht irgendwo aufhellt (normal heller als ohne Schicht);
   - zwischen Objekt und Schatten mehr als 1 px Lücke ist.
   Die Prüfung läuft als Skript (`npm run test:kontakt`) und schreibt eine Tabelle Objekt → PASS/FAIL mit Pixelwerten. Der Licht-Selbsttest aus V-440 läuft dabei auch in der Spielwelt, nicht nur in `#stage`.
5. **Belege** über `test/lib/beleg.mjs` (feste Presets, `fbKanonPruefen` vor jedem Bild mit FB): je Objekt Nahbild der Fußkante vorher/nachher bei gleicher Kamera, dazu die Tabelle aus Punkt 4 und die Bildzeit am Start (kein Rückschritt). Jedes Bild selbst ansehen; auch jede einzelne Pixelspalte an der Kante.
GRENZEN:
- Kein neues AO-Modul, nicht der geparkte `kontakt=r1`, keine zusätzlichen Lichter, kein eigenes Tone-Mapping, keine Änderung der Materialcode-Regel V-1189/V-1201.
- `src/private` nicht committen und nicht beschreiben; kein Merge in den Stamm; Push nur auf den eigenen Zweig (privater Remote mit `GIT_SSH_COMMAND="ssh -i $HOME/.ssh/kfb_private_assets_deploy -o IdentitiesOnly=yes"`); kein `npm install` in den gemeinsamen `node_modules`; keine Prozesse anderer Sitzungen beenden.
- Keine Bildkarte an Georg durch die Sitzung; WS0 legt sie erst vor, wenn die Prüfung für alle Objekte PASS ist.
DETAIL: Rückweg als neue Datei FUSSKONTAKT_R1.md in replies/ (legt die Sitzung an), beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md; Bilder in einen Ordner gleichen Namens. Spieltext gibt es hier nicht.
