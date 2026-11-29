# KFB-Arena · Vertrag `kfb.arena/1` · R0 (WS0, 27.11.2026, Georg)

**Georg 27.11.:**
- Schach, Kicker, Kickoff, Boxen, Disco, Konzert der Orc-Band und Speakers Corner bekommen eine gemeinsame Arena: Stadionanzeige, große Uhr, HyperNorm-Flächen, Bandenwerbung, Publikum, Ansager, Musik.
- Das Amphitheater wird nicht weitergebaut, weil es zu starr ist. Es dient nur noch als Spender für eine Voxel-Variante.
- Aus unseren 2D-Props entstehen Voxel-Landmarken, Totems und Statuen, zerstörbar und nach einer gemeinsamen Logik konfigurierbar.
- Voxel-Glyphen (rotierende Voxel als Buchstaben mit Übergängen) und die Echtzeit-Umgestaltung der Infinite Rooms lassen die ganze Arena ereignisgesteuert umbauen, bis hin zur Tanzfläche im Musikbett.
- In der Welt statt instanziert, wo es geht.

**Stellung:** Ein Modul im Stamm, ein Vertrag. Spiele und Szenen benutzen die Arena, sie bauen keine eigene. Dieser Vertrag ersetzt nicht den Showbühnen-Plan (`replies/SHOWBUEHNEN_R0/PLAN_SHOWBUEHNEN_R0.md`), er füllt dessen „Bühnen-Vertrag“ aus.

## 1 · Was eine Arena ist
Eine Arena besteht aus sechs Teilen. Ein Spiel steuert nur die letzten zwei.
1. **Ort:** setzbar im Gelände, im Infinite Room oder auf der Kampfbühne (Verteiler-Platz bzw. Sprungziel).
2. **Hülle:** ein Voxel-Rezept auf dem einen Voxel-Feld (WSA Patch): Stadion, Ring, Club, Konzertbühne, Ecke. Zerstörung nach dem Bruch-Modell (`replies/BRUCH_MENTALMODELL_R1.md`).
3. **Flächen:** Tafeln, große Uhr, Laufband bzw. Bande, Leinwand. Inhalt je Fläche: HyperNorm, KFB-Karte, Clip, Spielstand, Uhr, Laufschrift, Voxel-Glyphen.
4. **Tribünen:** Publikum mit Reaktionen (Jubel, Raunen, La Ola), gesteuert über Regie-Ereignisse.
5. **Spielfeld-Platz:** die Fläche, die das Spiel belegt (Schachbrett, Kicker-Karte, Kickoff-Stadion, Ring, Tanzfläche, Brett des Regellabors).
6. **Regie:** Ereignisse des Spiels, die Arena reagiert darauf.

## 2 · Schnittstelle (R0, Namen bindend, Details in R1)
- `createArena({ ort, rezept, felder, flaechen, tribuenen, ton, licht }) → { object3d, flaeche(id), regie(ereignis, daten), modus(name, { dauer }), update(dt), dispose() }`
- `flaeche(id).zeige({ art: 'hn' | 'karte' | 'clip' | 'stand' | 'uhr' | 'laufband' | 'glyphen', … })`
- **Regie-Ereignisse:** `start`, `zug`, `tor`, `replay`, `matt`, `ko`, `ende`, `beat` (Takt aus dem Audio-Host), `durchbruch` (Zerstörung).
- **Spiel-Seite:** Ein Spiel meldet beim Start, welche Flächen es will und wie groß sein Spielfeld ist, dann nur noch Ereignisse. Kamera, Licht und Nebel fasst es nicht an (wie der Kicker heute).
- **Modi:** `modus('stadion' | 'tanzflaeche' | 'konzert' | 'ecke')` baut die Hülle über Voxel-Umgestaltung um, im Takt, ohne Ladebild.

## 3 · Bausteine aus dem Bestand (use what works)
- **Flächen:** die Leinwand des Kickers (WS1, `leinwand.js`, Kanäle Karte, HyperNorm, Clip), HyperNorm-Kern (`src/world/hnKern.js`, Absichten; eine neue Absicht für Werbung bzw. Laufband), Fassaden-Engine für große Flächen.
- **Hülle und Landmarken:** Voxel-Baukasten (WSA Patch, Kanon R4), Bild → Voxel (V-2087) für Totems und Statuen aus 2D-Props, Voxel-Glyphen (Aquarium `ws1/demos/sea-escape/core/voxelGlyphs.js`; die alte Claude-Design-Probe ist laut Georg nicht nötig), Amphitheater als Formspender.
- **Ton:** Audio-Host, Soundbed, Publikum; Bubble FM bleibt getrennt mischbar.
- **Licht:** ein Rig, Figurenlicht-Spot (`charlight=r3`) für den, der gerade dran ist.
- **Europa-Karte (Claude Design, `Dropbox/CLAUDE/KFB StoryMap v1/`, Branch `planning/storytelling-map-animator-v1-2026-09-20`):** Voxel-Welt mit Stufen (`kfb-voxel-world-v1`), KayKit Board Game Bits, animierte KayKit-Figuren (Angler am Atlantik), Landmarken (verformter 3D-Eiffelturm), Länder als Aufsteller, Wasser-Shader. Spender für Spielbrett-Arena, Landmarken und Aufsteller.
- **Szenen:** Disco-Diorama (discoLife), Orc-Band, Speakers Corner, Kampfbühne.

## 4 · In der Welt oder instanziert
- **Standard ist in der Welt:** Man fährt oder läuft hin; der Übergang erfolgt über Fahrzeit oder eine Portal-Animation, ohne Vorhang.
- **Instanziert** nur, wenn das Budget es verlangt; dann mit Voxel-Eingang bzw. Portal.
- **Budget:** höchstens 2 ms GPU p95 am Desktop zusätzlich, Instanzen und LOD, nur sichtbare Flächen werden bespielt.

## 5 · Später, aus demselben Vertrag
- **Aquarium:** zuerst ein Voxel-Eingang in der Welt. Später ein Aquarium als Ort in der Welt oder eine Unterwasser-Kelp-Zone, in die man hineinläuft oder mit dem Dieselpunk-Wagen hineinfährt.
- **Regellabor (Invisible Handshake):** als Arena-Platz wie das Schachbrett.
- **Heimzone (Georg 27.11., später):** Die Startzone wird je Spieler anpassbar, als einfache Form des Warband-Gedankens aus World of Warcraft. Lieblings-Minispiele liegen in der Nähe oder werden freigespielt. Der Spieler baut mit demselben Voxel-Feld (Minecraft-Gedanke) sein Heimatland, ein surreales Landmark oder einen Turm bis zum Mond, auch aus einem eigenen Foto oder einer Zeichnung (Bild → Voxel). Gleiche Hülle und Regeln wie die Arena, keine eigene Bau-Engine.

## 6 · Reihenfolge
1. **WS0:** dieser Vertrag R0 → R1 nach Abgleich mit den drei Entwürfen (Issue #165 World, `docs/kickoff/ARENA_DISPLAYS_WS0.md` Kickoff, Abstimmungsnotiz Patch) und der Kicker-Leinwand.
2. **WSA Patch:** Arena-Rezept R0 „Stadion“ auf dem Voxel-Feld, dazu zwei Proben: Amphitheater als Voxel-Variante und ein Totem aus einem 2D-Prop (Bild → Voxel), beide zerstörbar.
3. **Erste Nutzer:** Schach (World) und Kicker (WS1) melden nur Ereignisse und Flächen.
4. Danach Disco, Orc-Band und Speakers Corner als Modi; Kickoff und Boxen.
5. Später der Aquarium-Eingang bzw. die Kelp-Zone.

**Rollen:**
- **WS0:** Vertrag und Stamm-Modul.
- **WSA Patch:** Hülle und Voxel.
- **WS1:** Flächen aus der Leinwand.
- **Spiel-Owner:** nur Ereignisse.
- **Georg:** wählt Looks per Hub-Karte.

## 7 · R1-Abgleich (WS0, 27.11.)
Abgeglichen mit Issue #165 (World), `docs/kickoff/ARENA_DISPLAYS_WS0.md` (Kickoff) und dem Stamm @94c87df1.
- **Modulpfad:** `src/modules/showarena/`. Der Pfad `src/world/arena/` ist die alte Kampf-Arena (Zweig arena/r1, Gegnertaktik).
- **Kicker-Leinwand gibt es nicht:** `leinwand.js` fehlt im Stamm und am WS1-Stand. Ersatz für die Flächen:
  - eigenständige, lesbare Canvas-Tafel nach Kickoffs `StadiumScreens`;
  - HyperNorm optional über `engine/hypernorm/adapter/fassade.mjs` (`createFlaeche`);
  - Kicker-Ereignisse aus `src/modules/kicker/regie.js`.
- **Ereignisse** tragen ID, Matchzeit, Kontext live oder Replay und optional Team (Kickoff-Entwurf). Ein Replay löst keine zweite Live-Reaktion aus.
- **Hülle:** quadratisches Rezept mit Ankern für Feld, Uhr, Anzeige, Bande, Publikum und Portal, mit Kamera-Freiraum, Speichern und Zurücksetzen (World R2). Kein Amphitheater als Pflichtladung.
- **Zerstörung** über den bestehenden Owner `src/modules/destruction/` (Zellen, Kollision, Persistenz). Säulen- und Feld-Umbau ist noch keine API und kommt mit dem Modus-Umbau.
- **Auftrag** an WSA Rooms: `replies/ARENA_R0/BRIEF_WSA_ROOMS_ARENA_R0.md`, Konzeptblatt `replies/ARENA_R0/KONZEPTBLATT.md`.
