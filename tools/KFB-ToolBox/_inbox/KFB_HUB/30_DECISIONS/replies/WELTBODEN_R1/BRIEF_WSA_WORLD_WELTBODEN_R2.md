# An WSA World · Weltboden R2: Patch als Boden einbauen, Look als austauschbare Haut (WS0, 29.11.2026, Georg)

Georg hat gewählt (q915, V-2413): **Patch als Boden, Look danach.** Die heutigen Farbbänder bleiben als Option erhalten.

ABSICHT  Das Patch-Car-3.0.3-Gelände mit Straßen trägt die Spielwelt. Wie es aussieht, regelt eine austauschbare Haut auf derselben Geometrie.
OWNER    WSA World, Zweig `world/weltboden-r1` weiterführen. Konzeptblatt `docs/weltboden-r1/KONZEPTBLATT.md` gilt.
GRENZEN
- Kein Merge, WS0 integriert.
- Ohne Schalter `weltboden=patch` bleibt das Spiel bildgleich.
- Ein Licht-Rig.
- Keine neuen Modelle, keine Downloads.

## Schritte
1. **Offene Punkte aus R1 schließen:**
   - Platzierungswarnung `Kachel fehlt -1:-4`;
   - Wasser, Flüsse und Freiflächen (`keepout`) angeschlossen;
   - Bildzeit auf echtem Handy oder, falls nicht möglich, in der Handy-Ansicht mit Hinweis.
2. **Anschlussliste abarbeiten:** Wald, Pflanzen-Verteiler, Kartenzonen, Kicker, Viertel, Luke bzw. Dungeon (`infiniterooms`), Startzone. Was sich nicht anhängen lässt, kommt mit einem Satz Begründung auf eine Liste. Nicht nachbauen.
3. **Haut-Schalter `bodenlook=`:**
   - `baender`: die heutigen Farbbänder auf der Patch-Geometrie;
   - `patch`: Patch-Original;
   - später `stil`: Rezept aus dem WSB-Zielbild (b595, Hang und Höhe in Biom-Farben, kantig, Verteilung nach Hang und Höhe).
   - Alle Häute nutzen dieselben Biom-Gewichte; keine zweite Bodenfläche.
4. **Höhenausschnitt für WSB** (falls noch nicht geliefert): etwa 400 × 400 m am Startort mit Straße, Höhenfeld 16-Bit-PNG plus JSON plus Straßenmaske, unter `docs/weltboden-r1/fuer-wsb/`.
5. **Prüfung:**
   - Feste Kameras `ad-welt-r1`, `ad-kicker-r1` und Prüflauf `golden-path-r1`, je mit `bodenlook=baender` und `bodenlook=patch`.
   - 0 Konsolenfehler, alle Programme linken.
   - Bodenkontakt von Figur und Wagen.
   - Bildzeit Desktop und Handy.
   - Danach der blinde Kritiker nach Prüfmatrix §5.

6. **Danach, wenn der Patch-Boden steht: Probebilder HyperNorm-Boden** (Georg q916). Die HN-Bildmaschine aus dem Stamm (`src/world/hnKern.js`, wie auf den Kicker-Banden) kommt auf drei Wegen auf den Boden. Je Weg ein Bild aus derselben Kamera (w3 Spielkamera und w2 Drohne), nur in einer Zone, im Racer aus:
   - **Fenster:** Der HN-Film steht fest im Bild, der Boden zeigt ihn wie ausgeschnitten.
   - **Flächenformel:** wirbelnde Farbströme aus einer Formel, ohne HN-Film.
   - **Teppich:** Der HN-Film liegt in Weltkoordinaten auf dem Boden, Wiederholung durch versetztes Mischen versteckt, keine sichtbaren Kacheln (q601).
   - Bäume und Requisiten bleiben in Knete davor. Dazu die Bildzeit je Weg.
   - Nur Probe hinter `bodenlook=hn1|hn2|hn3`, kein Ausbau.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0:
- Zweig und Commit
- Vergleichsblätter je Haut
- Messwerte
- Anschlussliste mit Status
- offene Punkte
