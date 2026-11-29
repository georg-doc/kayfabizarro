# An WSA Rooms (Patch, Infinite Rooms, Voxel) · Raumbaukasten abschließen + Show-Arena „Stadion“ R0 (WS0, 27.11.2026, Georg)

ABSICHT  Eine Show-Arena für alle KFB-Minispiele: Voxel-Stadion mit großer Anzeige, Uhr, Bande und Publikum, das auf Spielereignisse reagiert. R0 ist die erste Probe, aus dem Spiel gerendert, für Georgs Wahl. Vorher schließt ihr den Raumbaukasten ab.
GENRE    Sportereignis als Spielbrett-Diorama (Ludo-Charakter, Aufsteller, gesteckte Voxel), lesbar wie eine Stadion-TV-Übertragung.
OWNER    WSA Rooms, Repo georg-doc/KFB-Stunt-Car-Race, neuer Zweig `wsa-patch/showarena-r0` von eurem Voxel-Stand `wsa-patch/voxel-baukasten-kanon-r4` (@0531697f). Raumbaukasten auf `wsa-patch/raumbaukasten-r0-quellen` (@eaf3ce6d).
ZIEL     Vertrag `replies/ARENA_VERTRAG_R0.md` (Namen bindend) · Konzeptblatt `replies/ARENA_R0/KONZEPTBLATT.md` · Issue #165 (Schach-Roadmap, Schritt R2 „quadratisches Arena-Rezept“) · `docs/kickoff/ARENA_DISPLAYS_WS0.md` auf `kickoff/r0` (Tafeln, Bande, Crowd) · Bruch-Modell `replies/BRUCH_MENTALMODELL_R1.md`.
GRENZEN  Kein zweiter Generator, Renderer, Physik- oder Audio-Owner. Kein Kickoff-Game und kein Kickoff-AudioSystem in der Arena instanziieren. Kein schweres Amphitheater als Pflichtladung. Keine Kauf- oder Meshy-Assets ins öffentliche Repo. Keine Downloads ohne Georgs Ja. Kein Merge in den Stamm.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy, höchstens 2 ms GPU p95 zusätzlich am Desktop, Tests in Node) + Belege über die festen belegVideo-Presets (nie von hinten).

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

## Teil A · Raumbaukasten abschließen (zuerst)
1. Die Spitze vor dem Aufruf der PDF- bzw. Quellseite beheben, Ursache gemessen.
2. Video über die belegVideo-Presets: Einstieg, Halle, eine Quelle per I öffnen und zurück, die Frage-Wand mit den drei Türen.
3. Den frischen blinden Kritiker organisiert WS0, sobald 1 und 2 da sind.

## Teil B · Show-Arena „Stadion“ R0 (Probe, kein Endausbau)
1. **Modul:** `src/modules/showarena/`. Nicht `src/world/arena/`, das ist die alte Kampf-Arena. Schnittstelle und Ereignisnamen wie im Vertrag §2 (`createArena`, `flaeche(id).zeige`, `regie`, `modus`).
2. **Hülle:** quadratisches Stadion-Rezept auf eurem einen Voxel-Feld, mit Ankern für Feld, Uhr, Anzeige, Bande, Publikum und Portal, mit Kamera-Freiraum, Speichern und Zurücksetzen. Gestufte Schüssel aus gesteckten Voxeln, wie im Konzeptblatt.
3. **Zwei Proben im selben Stadion:**
   - Das Amphitheater als Voxel-Variante, nur als Formspender, aus `src/modules/amphitheater.js` gelesen. Gezeigt wird nur die Voxel-Variante, nie das Original (V-734: nicht unser Design).
   - Ein Totem aus einem 2D-Prop über das Bild-→-Voxel-Relief (V-2087), zerstörbar nach dem Bruch-Modell über `src/modules/destruction/` (gemeinsame Zellen, Kollision, Persistenz).
4. **Flächen:**
   - Die große Tafel ist ein eigenständiger, lesbarer Canvas für Spielstand und Uhr, nach dem Muster von Kickoffs `StadiumScreens`.
   - HyperNorm ist ein zusätzlicher, optionaler Kanal über `engine/hypernorm/adapter/fassade.mjs` (`createFlaeche`). Fehlt die Quelle, bleibt die Tafel lesbar.
   - Die Bande läuft ruhig mit einer Playlist und eigenem Takt.
   - Eine Kicker-Leinwand gibt es im Stamm nicht. Baut sie nicht nach.
5. **Regie-Probe:**
   - Ein gespeichertes Ereignis „Tor“ (wie es `src/modules/kicker/regie.js` auslöst) und ein gespeichertes „Matt“ steuern Tafel, Bande und einen Publikums-Impuls.
   - Danach kehrt alles zur Normalanzeige zurück.
   - Ein Replay löst keine zweite Live-Reaktion aus.
6. **Publikum:** Aufsteller mit KFB-Augen und Tintenrand, je Team gruppiert, wippen beim Jubel. Keine neuen Figuren.
7. **Look-Spender:** die Europa-Karte im Repo kayfabizarro, Zweig `planning/storytelling-map-animator-v1-2026-09-20` (Board Game Bits, Aufsteller, Voxel-Stufen). Nur lesen und übertragen, nicht die Seite einbinden.
8. **Erste Abgabe = Bilder für Georgs Wahl:**
   - Stadion leer, mit Tafel und Publikum (Spielkamera vom Portal, dazu Dreiviertel und Draufsicht), aus dem Spiel gerendert, keine generierten Bilder.
   - Dazu Amphitheater-Variante und Totem vor und nach einem Treffer.
   - WS0 macht daraus die Hub-Karte. Der Ausbau kommt erst nach Georgs Wahl.

## Nicht in diesem Auftrag
- Voxel-Baukasten Form R5: ruht bis zu Georgs Blick (V-2328).
- Modi Tanzfläche, Konzert und Ecke, Disco, Orc-Band, Speakers Corner, Kickoff, Boxen und Heimzone: später aus demselben Vertrag.

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:

```text
FÜR GEORG
1. Was ist jetzt anders:
2. Wo:
3. Veröffentlicht:
4. Wer macht als Nächstes was:
5. Was Georg tun muss:
```

Danach für WS0:
- Zweig und Commit je Teil
- Ursache und Messung der Spitze, Video Raumbaukasten
- Bilder der Arena-Probe
- Bildzeit Desktop und Handy
- Tests
- offene Punkte
