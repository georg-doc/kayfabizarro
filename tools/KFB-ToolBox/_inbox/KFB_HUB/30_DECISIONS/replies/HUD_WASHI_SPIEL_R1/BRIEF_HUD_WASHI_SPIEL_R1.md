# Brief · HUD Washi ins Spiel R1 (WS0, 24.11.2026, Georg)

**ABSICHT:** Im Spiel erscheint das neue Washi-Papier-HUD aus dem Prototyp (Claybound-Nachbau v53, Leit-Serie Washi-1448, Fensterrahmen Paperart 06) statt des alten Papier-HUD R2. Georg 24.11.: das alte HUD ist „broken legacy“ und soll nirgends mehr zu sehen sein. Das HUD sieht aus einem Guss aus, jedes Teil in Originalgröße, jedes Teil hat eine Funktion im Spiel.

**GENRE:** Cartoon-Action-Abenteuer, Claymation-Vordergrund (V-1171); HUD diegetisch aus den gelieferten Papier-/Knetteilen (TCG/Hearthstone-Lesbarkeit).

**OWNER:** ein Agent im Auftrag von WS0, Arbeitskopie `~/kfb-ws0/stangen-wt`, neuer Zweig `ws0/hud-washi-r1` ab Stamm `game/integration-r2` (aktueller Kopf). Merge macht WS0.

**ZIEL:**
1. **Bestand zuerst:** Prototyp `replies/HUD_CLAYBOUND_R1/hud_claybound_r1.html` (v53) mit Teilen `teile3/` (`_map.json`, `washi_teile.json`) ist die Vorlage. Teile, Maßstab, Lage und Fenster 1:1 übernehmen, nicht neu gestalten. Wo der Prototyp ein Spiel-Element nicht abdeckt, gilt die Lage aus Papier R2 (`hudpapier=r2`, V-2010) und `replies/HUD_BELEGUNG_R1.md`.
2. **Einbau als Schicht im vorhandenen HUD:** neuer Skin im Minimal-HUD (`createHudV6`/`hudmin`-Weg, wie `hudpapier`), Schalter `hudwashi=r1` in `src/flags.js` (owner WS0, status pruefen). Alle Spielbefehle (Waffen-, Wurf-, Reise-Plätze, Fluff-Leiste, Leben, Tempo, Minimap mit Ziel, Radio, Zahnrad/Einstellungen, Almanach, Wegpunkt-Karten) laufen wie heute; nur das Aussehen und die Teile wechseln.
3. **Georgs harte HUD-Regeln (21.11.):** kein Teil über Originalgröße, ein Maßstab für alle Papierteile; immer 1:1, nichts dehnen, Fenster nur aus Ecken + kachelbaren Kanten; kein Teil in fremdem Zusammenhang; nie zwei Fenster zugleich; keine Überlagerung von Rändern/Verzierungen mit Icons, Kugeln, Text; keine Mini-Symbole, keine fremden Outlines/Ringe, kein CSS-Glow auf animierten Teilen; Sätze bleiben Sätze (Wegpunkt-Karten 5er-Satz); Minimap nur im Innenfeld des Kompass-Teils.
4. **Lücken:** Fehlt für ein Element ein Teil der Leit-Serie, bleibt es beim R2-Teil und steht im RETURN mit Verweis auf `AUFTRAG_CHATGPT_HUD_LUECKEN_R1.md`. Nichts improvisieren, nichts zeichnen.
5. **Standard nach Abnahme:** Schalter erst `pruefen`; WS0 setzt ihn nach Georgs PASS in `SLICE1_SCHALTER` statt `hudpapier=r2`. Kampfbühne und Vitrine im Spiel übernehmen dann automatisch dasselbe HUD.

**FERTIG:**
1. Gate: Treffertest (jeder Knopf/Platz löst seinen Befehl aus), Regel-Prüfung 1–7 als Code (Maßstab ≤ 1 px je Bogenpixel, kein Seitenverhältnis-Fehler, keine Überlappung von Rahmen und Inhalt, je Zustand höchstens ein Fenster offen), 1600×900 und Handy 390×844; Bildzeit höchstens +0,5 ms gegenüber `hudpapier=r2`.
2. Belege unter `replies/HUD_WASHI_SPIEL_R1/_privat/belege_r1/`: Stills im Spiel-Look je Zustand wie im Prototyp (Grundzustand, Waffen offen, Reise offen, Einstellungen, Pause, Ziele) neben dem Prototyp-Bild, dazu ein kurzes Video mit Fahren und Kampf.
3. Keine Blind-Kritik-Runden (Georg 24.11.: Design ist freigegeben, keine Token-Schleifen). Stattdessen selbst prüfen: Stills auf Desktop 1600×900, Laptop 1280×800, Tablet 820×1180 und Handy 390×844 hochkant und quer; passt alles ohne Überlappung und Abschneiden, ist es fertig.
4. CI wie Stamm, Rauchtest, `KFB_SPLIT=1`-Build grün; Zweig pushen, nicht mergen. Rückgabe RETURN_R1 (Markdown) im Ordner dieses Briefs: übernommene Teile je Element, Lücken, Gate, Geräte-Prüfung.

**GRENZEN:**
- Positionen bestehender HUD-Teile nicht verschieben, außer der Prototyp legt sie anders (dann wie Prototyp, im RETURN gelistet).
- Keine neuen Texte, keine deutschen Meta-Labels oder Mini-Zahlen im Spiel-HUD, die der Prototyp nicht hat.
- `src/private/` nie committen; kein `npm ci`; GPU-Läufe nur mit `lockf -t 600 /tmp/kfb_gpu.lock` und hartem Zeitlimit; eigene Server mit `srv.stop()`; `df -h ~` vor Builds, ein Build-Ordner.
- Keine Rückfragen-Schleifen: Unklares naheliegend lösen und im RETURN vermerken.

**DETAIL:** Register V-2010 (Papier R2 Standard), V-2032 (HUD Washi v53, q811 TUNE: Motive später variieren), V-1792 (Minimal-HUD). Prototyp-Werkzeug `replies/HUD_CLAYBOUND_R1/werkzeug/`, Referenz `REFERENZ_WASHI_1448/`, Teilesuche `TEILE_SUCHE_R1.md`, Blindkritik R1. HUD-Spezifikationen: `replies/HUD_BELEGUNG_R1.md`, `replies/HUD_LAYOUT_R3.md`, `replies/HUD_UX_STATES_R1.md`.
