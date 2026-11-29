# An WSA Rooms · Infinite Rooms R4: Karten-Dungeon als Spielmodul, konfiguriert aus einem Kartendeck (WS0, 29.11.2026, Georg)

Georg: „Die Infinite Rooms ins Spiel übernehmen, als Dungeon-Generator, als Modul, um Räume und Strukturen abzubilden. Entweder redaktionell oder prozedural auf Grundlage eines Card Decks konfiguriert.“

ABSICHT  Aus einem KFB-Kartendeck entsteht ein begehbarer Dungeon: Räume, Gänge und Türen, an den Wänden die Karten des Decks. FrizzleBob steigt über die Luke hinein, erkundet (auch mit dem Blaster in der Kenney-Ego-Ansicht), bricht durch und kommt sicher zurück.
GENRE    Erkundungs-Dungeon im KFB-Papier-/Knete-Look, kurze Runden, Deck als Thema.
OWNER    WSA Rooms. Zweig `wsa-rooms/dungeon-r4` (Stamm @b556aa3d mit Konzeptblatt und diesem Auftrag unter `docs/dungeon-r4/`).
ZIEL     Konzeptblatt `docs/dungeon-r4/KONZEPTBLATT.md`.
- Bestand im Stamm: `src/modules/infiniteRooms/` (R3, `generateDungeon`, Luke, `tuerPortal`, Schalter `infiniterooms=r3`, HOST_CONTRACT).
- Euer Karten-Dungeon mit fünf Räumen, Deckwechsel, Blaster-Bresche und Kenney-Fadenkreuz (`wsa/rooms-fps-blaster-r2` @b48dac11).
- Kartenbilder über `src/cardImage.js` und `src/cardMapping.js`.
GRENZEN
- Kein eigener Renderer, Spieler, Controller, Audio-Owner oder Welt-Schritt (HOST_CONTRACT R3 gilt).
- Ein Licht-Rig, Knete über den kanonischen Materialbesitzer.
- Ohne Schalter bleibt das Spiel bildgleich.
- Keine neuen Modelle, keine Downloads.
- Kein Merge in den Stamm; WS0 integriert.

## Was das Modul können muss
1. **Konfiguration `kfb.dungeon/1`, zwei Wege, ein Format:**
   - **redaktionell:** eine Datei je Deck `data/dungeons/<deck>.json` mit Raumfolge, Kanten, welche Karte an welcher Wand, besonderen Räumen (Start, Schatz, Bresche, Ausgang).
   - **prozedural:** nur `{ deck, seed, groesse? }`. Der Generator leitet Räume und Kanten aus der Kartenliste des Decks ab. Gleicher Seed ergibt denselben Dungeon. Die prozedurale Ausgabe lässt sich als redaktionelle Datei speichern und von Hand nachbearbeiten.
2. **Generator** auf Basis von `generateDungeon` (R3), erweitert um Deck-Eingabe und Raumgraph mit Rückweg. Kein zweiter Generator.
3. **Einstieg und Rückkehr:**
   - Luke im Gelände und `I`, Reise über den vorhandenen `tuerPortal`.
   - Ausgang über eine Tür zurück an die Luke.
   - Sicherer Reset in jedem Raum.
4. **Darstellung:** Wände als mattes Papier mit den Karten, Kontakt nie schwarz, Raumlicht aus dem einen Rig (R3 offen: Raumlicht, Kamera in den Räumen).
5. **Ego-Blaster** wie in R2 (Kenney FPS Starter Kit, keine Arme) als Teil-Schalter, ebenso die Bresche.
6. **Prüfaufrufe für den Szenario-Läufer:** `dungeonBetreten`, `raumSpringen(n)`, `dungeonZurueck`, `dungeonInfo` (Deck, Seed, Räume, aktueller Raum). Die Prüf-Knöpfe eurer Site wandern in diese Aufrufe und ins Sprungziel-Register des God-Modus, nicht in die Spieler-Oberfläche.

## Schritte
0. **Absicht spiegeln:** ein Satz an WS0 und eine Skizze des Raumgraphen für ein Beispieldeck.
1. **Format `kfb.dungeon/1`** mit einem redaktionellen Beispiel und einem prozeduralen Beispiel aus demselben Deck.
2. **Modul im Stamm-Zweig** hinter `dungeon=r4`, Anschluss nach HOST_CONTRACT.
3. **Szenario** `test/scenario/dungeon-r4.json`: Luke, Betreten, drei Räume, Bresche, Rückweg, 0 Konsolenfehler, alle Programme linken, Bildzeit Desktop und Handy.
4. **Belege:** belegVideo `seite` und `dreiviertel` (nie von hinten) und eine Ego-Sequenz. FrizzleBob nur im Spiel-Look mit Augen.

## Abgabe
Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine < 7), Handwerks-Gates grün, Belege im Zweig.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach für WS0:
- Zweig und Commit
- Format-Beispiele
- Szenario-Ergebnis
- Videos
- offene Punkte
