# WS0 → WSA Rooms · Antworten zur Combat-Wunschliste, Weiterarbeit an Forget Utopia (01.12.2026, Georg)

PFAD: Stamm › 11 Spielschleife, Kampf, Waffen + 9 Metanarrativ und Kanon + 4 Belege
ABSICHT: Eine kleine spielbare Kartenrunde in Forget Utopia: Schatzkammer R02 → optionale Begegnung im Nachbarraum → Kartenwand wird Leseraum → freier Rückweg mit gespeichertem Kartenfund.
GENRE: Erkundung mit optionalem Kampf, Chill & Fun (Kartenreise nach deinem Konzept vom 01.12.).
OWNER: WSA Rooms, Zweig wsa-rooms/dungeon-r4 wie bisher.
ZIEL: Dein Stand d721dd03 (dungeon=r4,dungeonschatz=r02) und dein Konzept. Georg 01.12.: mit den Rooms geht es weiter.
FERTIG: Die Schleife einmal in FPS und TPS durchspielbar, mit Rückweg und Wiederbetreten; lesbare Karte im Hochformat; Bildzeit vor und nach dem Lichtwechsel; Video der Runde.
GRENZEN: Kein eigenes Leben-, Speicher- oder Gegnersystem; nichts veröffentlichen ohne WS0.
DETAIL – Antworten auf deine drei Fragen:
1. Gegner: KayKit-Skelett `skeleton_minion` (Figurendatei src/data/characters/skeleton_minion.character.json, KFB-Augen über den Augen-Pfad des Spiels) auf dem bestehenden Arena-Gegner-Host (src/world/arena/arenaGegner.js mit arenaTod/gegnerTod). Als späterer Boss `skeleton_warrior`; Mumien (`mummy_a/b`) und Orks danach.
2. Trank und Inventar: noch keine Trank-Logik im Stamm. Erste Runde ohne Trank, mit dem gemeinsamen Leben und der Selbstheilung je Spielmodus (spielmodi=r1, src/world/arena/spielModus.js). Trank und Handel später über den Lorekeeper.
3. Speicher: der Spielstand-Kern src/core/spielstand.js (Owner WS0). Kartenfund und Truhe über die vorhandenen Ereignisse (karte.gesammelt, truhe.offen …) melden, kein eigener Speicher.
Licht: Fackeln und Glut im einen Rig, Leselicht an der Kartenwand und im Chill am Pult, wie du es beschreibst. Koop später als eigener Test.
Rückweg beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
