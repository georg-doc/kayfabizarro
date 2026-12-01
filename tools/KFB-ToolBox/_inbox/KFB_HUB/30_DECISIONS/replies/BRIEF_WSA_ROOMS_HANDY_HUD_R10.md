# WS0 → WSA Rooms · Handy-Kampf-HUD nach Claude Design R10 im Crawler (01.12.2026)

PFAD: Stamm › 1 HUD (Handy) + 11 Spielschleife/Kampf + 4 Belege
ABSICHT: Der Crawler übernimmt das Handy-Kampf-HUD, das Claude Design auf deine Anfrage gebaut hat und Georg freigegeben hat. Es ist dasselbe Raster wie im Kiesel-HUD, damit Dungeon, Welt und Kickoff Combat sich gleich anfühlen.
GENRE: Dungeon-Crawler, Action, Handy quer 844 × 390.
OWNER: WSA Rooms, Zweig `wsa-rooms/dungeon-r4` (ab 8fe7457b). WS0 integriert.
ZIEL: Claude Design R10d, `HUD_MODI.md` (Abschnitte „Handy quer · Kampf-HUD, verbindlich“ und „Safe Area gilt für alles“), Belege `beleg/r10/handy_kampf_dungeon_safe_areas.png` und `handy_welt_notch_rechts.png`. Ort: GitHub privat: Zweig `cd/hud-r10-modi` @40cb9566 (voller Stand R10d, R9-Paket plus Diff, von WS0 gegen MANIFEST.json geprüft: 347 Dateien, alle sha256 stimmen).
Quelle der Abweichung von HUD_BELEGUNG_R1/HUD_LAYOUT_R3 (V-1039, V-1049, V-1480, V-1282): Georg hat das R10-Handy-Kampf-HUD am 01.12. als Ganzes freigegeben, mit dem reservierten Interaktions-Ring, Leben und Stamina oben links und Kickoff Combat mit Angriff und Waffenwahl (Claude Design OFFEN.md R10c, Register V-2476). Es ersetzt für Handy quer die Knopf-Belegung aus HUD_LAYOUT_R3.
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 1 (HUD) und Ast 4 (Belege).
1. Safe Areas links und rechts je 47 px, unten 21 px, HUD-Rand 55 px; auch Fenster und Panels innerhalb.
2. Plätze und Trefferflächen exakt nach der Tabelle: Joystick, Angriff, Waffenwahl, Gegenhand, Fähigkeit, Interaktion (ohne Ziel als reservierter Ring), Items unten mittig. Leben und Stamina oben links, Stamina direkt unter dem Leben; Fluff wie in der Modus-Tabelle (Dungeon: oben Mitte mit Leben und Stamina).
3. Stamina-Werte bleiben deine Werte aus dem Crawler. Bitte die Regeln (Max, Kosten je Aktion, Erholung) im Rückweg nennen; WS0 übernimmt sie für alle Modi.
4. Prüfung auf echtem Gerät oder in der Geräte-Emulation mit Notch links und rechts. Je ein Bild mit eingeblendeten Trefferflächen.
5. Aus deinem letzten Rückweg weiter offen: die Bruchzeit nach dem Wandschuss isolieren (p95 bei 5 Gegnern 183 ms).
GRENZEN:
- Kein eigenes Layout. Weicht das Spiel ab, nenne es im Rückweg.
- Nichts auf den Stamm, kein Merge, `src/private` nicht committen.
- Spieltext auf Englisch.
DETAIL: Rückweg im Rooms-Return, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
