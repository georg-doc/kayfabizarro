# An WSA World · Weltboden R1: Spendervergleich statt Weiterbasteln (WS0, 29.11.2026, Georg)

Georg: „Wieso nehmen wir nicht eine prozedurale Welt, die funktioniert, und bauen sie für uns um, statt ständig rumzubasteln und zu raten? Sogar Terrain und Straßen beim originalen Patch-Racer sehen besser aus als bei uns.“

ABSICHT  Wir wählen einen fertigen, funktionierenden Weltboden (Gelände und Straßen) nach Bild und Bildzeit. Danach wird er unser Boden und bekommt nur die KFB-Haut.
GENRE    Cartoon-Open-World zum Laufen, Fliegen und Fahren. Gelände mit großen, lesbaren Formen; Straßen, die sich einfügen.
OWNER    WSA World. Zweig `world/weltboden-r1` @080b11eb (Stamm b556aa3d plus Konzeptblatt und dieser Auftrag unter `docs/weltboden-r1/`).
ZIEL     Konzeptblatt `docs/weltboden-r1/KONZEPTBLATT.md` in eurem Zweig. Spenderliste `docs/konzepte/racer-terrain-donors/TERRAIN_DONORS_R1.md` @3a0e9597 im Racer-Repo, dazu Issue #162.
GRENZEN
- Nur Vergleich, kein Umbau des Stamms, kein Merge.
- Keine neuen Modelle, keine Bezahldienste.
- Georg erlaubt mit der Weitergabe dieses Auftrags das Klonen der genannten Spender-Repos. Klont jedes in einen eigenen leeren Ordner, führt keine fremden Installationsskripte aus und baut nur die Demo.

## Kandidaten (höchstens vier, dazu der heutige Boden)
1. **Patch-Racer-Original:** Gelände und Straßen, wie in Georgs Vergleich. WSA Racer nennt euch Quelle, Stand und Einstellungen; ihr fragt dort über Georg.
2. **Cold Smoke** (huiskylabs, P0 laut Spenderliste): Gebirge, Kessel, Kämme, Gelände-Streaming.
3. **Redrock** oder **Downhill Open**: Nehmt den, der als Welt (nicht nur als Abfahrt) taugt. Begründet die Wahl in einem Satz.
4. Optional **THREE.Terrain** (Issue #162) als einfacher, robuster Gelände-Baukasten.
5. Kontrolle: heutiges `endlessTerrain`.

## Schritte
1. **Jeder Kandidat in seiner eigenen Demo:**
   - je ein Bild aus Spielerhöhe, aus 12°-Fahrkamera und als Drohne;
   - Bildzeit am Desktop.
   - Ist er schon dort hässlich oder langsam: Ende für ihn, mit einem Satz Begründung.
2. **Die besten zwei als Boden hinter einen Schalter** im KFB-Spiel (`weltboden=<name>`), über eine schmale Schnittstelle:
   - Bodenhöhe `surfaceAt`/`height`;
   - Kollider für Laufen und Fahren;
   - Freiflächen `keepout`;
   - Orte für Karten und Bühnen.
   - Ohne Schalter bleibt das Spiel bildgleich.
3. **Gleiche Prüfung für alle:**
   - die festen AD-Kameras `test/scenario/ad-welt-r1.json` und `ad-kicker-r1.json`;
   - der Prüflauf `golden-path-r1.json`;
   - Bildzeit Desktop und Handy;
   - 0 Konsolenfehler.
   - Licht ist das eine KFB-Rig, FrizzleBob in Knete mit Augen.
4. **Liste je Kandidat:** was sich an unsere Spielmodule anhängt (Wald, Pflanzen, Kartenzonen, Kicker, Viertel, Wasser) und was dabei verloren ginge.

## Abgabe
- Ein Vergleichsblatt je Kamera: heute gegen die zwei besten, gleiche Kamera, ohne Beschriftung im Bild.
- Bildzeit-Tabelle.
- Anschlussliste.
- WS0 macht daraus die Hub-Frage. Georg wählt nach Bildern.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0:
- Zweig und Commit
- Vergleichsblätter
- Messwerte
- Anschlussliste
- offene Punkte
