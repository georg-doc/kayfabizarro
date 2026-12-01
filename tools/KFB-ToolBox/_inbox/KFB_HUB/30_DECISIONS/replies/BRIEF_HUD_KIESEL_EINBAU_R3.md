# WS0 → HUD-Einbausitzung · Kiesel-HUD Runde 3: Claude Design R10 (Modi, Safe Areas, Stamina, Präsentation) · 01.12.2026

PFAD: Stamm › 1 HUD + 11 Spielschleife/Kampf + 11b Fahren (Kickoff) + 4 Belege
ABSICHT: Ein HUD für alle Modi. Die Plätze bleiben fest und werden je Modus ein- oder ausgeblendet oder umbelegt (offene Welt, Kickoff Start, Kickoff Match, Kickoff Combat, Dungeon). Am Handy liegt alles in der Safe Area.
GENRE: Clay-Cartoon-HUD, Arcade (Kickoff), Action-Adventure (Welt, Dungeon).
OWNER: HUD-Einbausitzung, Zweig `hud/kiesel-r8-einbau` (ab 903e3b5c). Nur hinter `hudkit=kiesel`. WS0 integriert, die Merge-Sitzung nimmt den Zweig mit.
ZIEL: Claude Design R10d, GitHub privat: Zweig `cd/hud-r10-modi` @40cb9566 (voller Stand R10d, R9-Paket plus Diff, von WS0 gegen MANIFEST.json geprüft: 347 Dateien, alle sha256 stimmen). Maßgeblich sind `HUD_MODI.md`, `design/KFB HUD R10 Modi.dc.html`, `design/KFB Praesentation.dc.html` und die Belege `beleg/r10/`.
Quelle der Abweichung von HUD_BELEGUNG_R1/HUD_LAYOUT_R3 (V-1039, V-1049, V-1480, V-1282): Georg hat das R10-Handy-Kampf-HUD am 01.12. als Ganzes freigegeben, mit dem reservierten Interaktions-Ring, Leben und Stamina oben links und Kickoff Combat mit Angriff und Waffenwahl (Claude Design OFFEN.md R10c, Register V-2476). Es ersetzt für Handy quer die Knopf-Belegung aus HUD_LAYOUT_R3.
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 1 (HUD) und Ast 4 (Belege, echtes Spiel, kein Ladevorhang).
1. **Modus-Tabelle** aus HUD_MODI.md als Daten (`MODES`) im Kiesel-HUD. Der Modus kommt vom Spiel: offene Welt und Dungeon über die bestehenden Besitzer, Kickoff über den Datenplatz `__kfbKiesel.kickoff()` aus R2. Kickoff Match: Spielstand · Uhr · Spielstand, Boost-Leiste, Ballkamera, Countdown/Goal!/Save!, Fluff, Almanach, Kompass, Rucksack und Kopf aus. Kickoff Combat: dieselben Kampfplätze wie im Dungeon. Fehlen Daten, bleibt der Platz leer; nichts erfinden.
2. **Handy-Safe-Area für alles:** HUD-Rand 55 px links und rechts, unten über der Home-Leiste; Gesprächskasten, Vollbild-Fenster und Panels eingeschlossen; rechte Kanten fluchten mit Kompass und Zahnrad. Handy-Kampf-Cluster mit Maßen und Trefferflächen exakt aus HUD_MODI.md (Georg hat ihn freigegeben). Den Porträt-Überstand aus R2 dabei behalten: nie in den Text, und am Handy auch nicht über den Bildschirmrand.
3. **Stamina** als gelbe Leiste unter dem Leben (Welt nur im Kampf oder solange sie sich erholt; Kickoff Combat und Dungeon immer). Werte sind Platzhalter, bis WS0 die Regeln liefert; als Datenplatz anlegen, damit nichts am Layout hängt.
4. **Präsentationsbaustein** als eine Komponente für Perk-Auswahl, Kickoff-Fahrzeugwahl, Garage und Rucksack-Detail (Bühne hero/car/card/ph). Bilder aus dem Bestand, Platzhalter, wo keins da ist.
5. **Rucksack:** gesperrte Vorschauseite, die in die Kayfabrication führt; Rezept „+20 slots“ mit Platzhalterkosten.
5b. **Knöpfe im Clay-Look (Georg q982, 01.12.):** Michelles Zöpfe bleiben, wie sie sind. Alle Bedienknöpfe und Klickflächen (nicht die Aktionsleiste, V-1498/V-1516) kommen aus dem vorhandenen Clay-Bestand im privaten Teil 70_HUD, nicht als flache Kreise:
   - Annehmen: `smooth_r2/r_check`.
   - Ablehnen: `smooth_r2/r_close`. Schließen bleibt das freistehende X `smooth_r2/i_close` (V-1317/V-1324).
   - Gespräch verlassen: `smooth_r2/glyph_base_exit`.
   - Blättern: `smooth_r2/r_back`/`r_next` bzw. `kiesel_r1/k2w_left`/`k2w_right`.
   - Das gilt auch für die Knöpfe in Overlays wie dem Rucksack.
   - Der linke Blätterpfeil sitzt sichtbar nicht mittig: optisch zentrieren.
   - Was im Bestand fehlt (z. B. Antwort-Nummern 1–3 als Beschriftung der Antwort-Sprechblasen, V-1099, und die Tastenkappe Esc), im Rückweg als „fehlt im Kit“ auflisten. WS0 gibt das an Claude Design.
6. **Belege** aus dem echten Spiel (wie R2: erst nach `__kfbReady`, kein Vorhang), Desktop und Handy quer, je Modus ein großes Einzelbild, kein Sammelbogen als Abnahme (V-1081, V-1188, V-1318).
   - Je Bild ein Satz, was es zeigt, und daneben die Definition aus HUD_MODI.md (V-1519).
   - Dazu eine Liste Teil → Quelle (welcher Besitzer liefert die Daten; Platzhalter als „fehlt im Kit“).
   - Handy mit eingeblendeten Safe Areas.
   - Bewegung als kurzes Video: Moduswechsel, Countdown 3/2/1/Go!, Stamina-Verbrauch und -Erholung.
   - Kontaktbögen nur zusätzlich zur Übersicht.
GRENZEN:
- `src/private` nicht committen. Nichts auf `game/integration-r2`, kein Merge. Push nur auf den eigenen Zweig, wie in R2.
- Kein neues Layout erfinden; Abweichungen von R10 nur, wo das Spiel es erzwingt, und dann im Rückweg benennen.
- Fluff-Kosten, Stamina-Werte und Seitenobergrenze legt WS0 fest, nicht das HUD.
- Spieltext auf Englisch.
DETAIL: Rückweg als neue Datei HUD_KIESEL_EINBAU_R3.md neben der R2-Rückmeldung (legt die HUD-Sitzung an), beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md. Bilder in einen neuen Ordner gleichen Namens.
