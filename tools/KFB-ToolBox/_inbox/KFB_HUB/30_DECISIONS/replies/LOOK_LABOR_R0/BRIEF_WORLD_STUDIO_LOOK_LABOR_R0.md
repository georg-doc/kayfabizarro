# Brief an den Chat der Site „KFB World Studio · MVP 1“ · Look-Labor R0 und Navigation (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, Register V-2194):** erst Mentalmodell, dann messen, dann use what works.
1. Auf https://kfb-world-studio-mvp1.frizzlebob.chatgpt.site soll Georg zwischen Darstellungen umschalten können, als **Ansicht-Schalter** über derselben Szene. Vorlagen sind vier patch.gg-Blöcke, alle three.js, Code MIT, Grafik CC0:
   - Painted Valley: https://patch.gg/blendi/painted-valley
   - Watercolour: https://patch.gg/blendi/watercolour
   - Coloured Pencil: https://patch.gg/blendi/coloured-pencil
   - Patchwork Quilt: https://patch.gg/blendi/patchwork-quilt
2. Georg sieht auf der Site heute nur die Feuerstelle und findet sich nicht zurecht. Die Site braucht eine klare Navigation.
3. Nichts selbst erfinden: Die Looks kommen so, wie die Spender sie gebaut haben. Angepasst werden nur Anschluss und Regler.

---

**Schritt 1 · Mentalmodell je Look (vor jedem Code), höchstens 1 Seite je Look:** Wie entsteht der Look wirklich?
- Nachbearbeitung über das fertige Bild, eigenes Material je Fläche, oder Geometrie (Kissen, Nähte, Pinseltupfer)?
- Wo sitzt das Licht? Was passiert mit Figuren und Augen?
- Was kostet es: Draw Calls, Dreiecke, Durchgänge, Speicher?

Dazu je Look eine Einschätzung, ob er als Umschalter über einer bestehenden Szene taugt, nur für kleine Tischszenen, oder gar nicht. Erwartung zum Prüfen: Painted Valley und Coloured Pencil als Umschalter wahrscheinlich gut, Watercolour mit rund 650.000 Pinseltupfern schwer, Patchwork Quilt eher für Tischszenen wie die Schneidematte.

**Schritt 2 · Messen:** jeden Look auf **zwei** Testszenen. Szene A ist die Szene der Site selbst. Szene B ist eine KFB-Szene aus dem Stamm (`game/integration-r2`), am besten der Startraum `startraum=r1` oder die Brettspiel-Szene R24 (Zweig `claude/boardgame-scene-r24`, Seite `table-diorama/stage/boardgame.html`). Gemessen werden Bildzeit (Mittel und p95) und Speicher, auf einem schwachen und einem starken Gerät, wenn möglich. Ergebnis als Tabelle.

**Schritt 3 · Use what works:**
- Ein Schalter `look=` (`clay` = heutiger Standard, `painted`, `pencil`, `aquarell`, `quilt`) mit kleinem Look-Menü auf der Site.
- Nur die Looks, die Schritt 2 bestehen.
- KFB-Augen bleiben immer KFB-Augen. Figuren werden nicht neu modelliert.
- Unser eines Licht-Rig bleibt die Quelle; der Look interpretiert es nur.

**Navigation der Site (gleich mit erledigen):**
- **Startseite** mit Übersicht als Kacheln oder Liste: Szenen (mit Bild und einem Satz), Looks, Kartenwelten.
- **Kartenwelten:** die 9 Saaten aus `src/data/kartenwelt/` (im Stamm), je Saat Titel, Karten und Kurzbeschreibung. Begehbar wird die Saat erst über den Karten-Dungeon der Site „KFB InfiniteRooms“. Hier also nur Ansicht und Link.
- **In jeder Szene** ein sichtbarer Weg zurück zur Übersicht, ein kleiner Kompass oder eine Minikarte und eine Tastenhilfe.
- Unter `look=` und in der Übersicht keine Entwickler-Panels sichtbar, sie hängen hinter einem Klapper.
- **HUD und Navigation: use what works.** Kein generisches Web-Design und keine eigenen Knöpfe. Dafür nimm unser Washi-HUD (das japanische Motiv: Papier, Wellen, Wolkenecken) aus dem Stamm: `src/hud/minimal/washi.js`, `src/hud/minimal/washiTpl.js`, Teile-Liste `src/data/hud/washi_teile.r1.json`, Bilder in `assets/private` unter `70_HUD/washi_r1/`. Fenster mit Paperart-Rahmen, Washi-Knöpfe und Kit-Tafeln. Keine Labels in Großbuchstaben, keine Mini-Zahlen, keine Meta-Labels.

**FERTIG:**
1. Die Site ist veröffentlicht: Startseite mit Übersicht, mindestens eine Szene mit Look-Menü, Rückweg und Orientierung.
2. `LOOK_LABOR_R0.md` mit den vier Mentalmodellen, der Messtabelle und der Empfehlung, im Zweig `wsa/look-labor-r0` ab `game/integration-r2`. Den Merge macht WS0.
3. Je Look ein Vorher-nachher-Bild derselben Kamera, Mittagslicht, Figur mindestens halbe Bildhöhe.
4. Kurze Antwort an Georg: Link, welche Looks laufen, Bildzeit-Kosten, offene Punkte.

**GRENZEN:**
- Keine bezahlten Dienste.
- Gekaufte Modelle nur in Georgs privater Site, nie in einem öffentlichen Repo.
- Kein Umbau der Spielmodule im Stamm. Look-Code als eigenes Modul, das eine Szene über `look=` einschaltet.
- Keine erfundenen Regeln oder Texte.
