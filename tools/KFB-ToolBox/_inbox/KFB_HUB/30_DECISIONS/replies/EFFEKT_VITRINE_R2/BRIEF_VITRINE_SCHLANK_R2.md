# Brief · Effekt-Vitrine R2: schlanke eigenständige Fassung (WS0, 24.11.2026, Georg)

**ABSICHT:** Die Effekt-Vitrine läuft als eigene kleine Seite: Kampfbühne, Figur, Waffe, Effekt wählen und ausprobieren, sonst nichts. Kein Spiel-HUD (Georg 24.11.: das alte HUD hat in der Vitrine nichts zu suchen), keine Welt außerhalb der Bühne, schnell geladen. Georg kann sie als Seite öffnen und später zeigen.

**GENRE:** Cartoon-Action-Abenteuer, Claymation-Vordergrund (V-1171). Werkstatt-Bühne, keine Abnahme-Bühne (V-760).

**OWNER:** ein Agent im Auftrag von WS0, Arbeitskopie `~/kfb-ws0/mount-wt`, neuer Zweig `ws0/vitrine-schlank-r2` ab Stamm `game/integration-r2` (aktueller Kopf, enthält Vitrine R1 V-2169). Merge macht WS0.

**ZIEL:**
1. **Eigener Einstieg:** ein zweiter Build-Eintrag (z. B. `vitrine.html` + `src/start/vitrineSeite.jsx`), der nur Kampfbühne (`src/world/buehne/`), Figurenlader, Waffen, Vitrinen-Panel und die Effekt-Wege lädt. Gleicher Look wie im Spiel (Licht, Knete, Augen, Boden der Bühne), kein eigenes Licht.
2. **Kein Spiel-HUD:** kein HUD v6/Papier, kein Radio, keine Minimap, keine Fluff-Leiste, kein Tacho, keine Karten-Ziele. Einzige Oberfläche ist das Vitrinen-Panel (einklappbar, Handy wie R1).
3. **Nur nötige Assets:** Figuren, Waffen und Effekt-Dateien nachladen, wenn gewählt; keine Welt-, Viertel-, Diorama-, Himmel- oder Musik-Assets. Ziel: Build auf der Platte ≤ 300 MB, Erstladung ≤ 25 MB, eine typische Sitzung ≤ 120 MB.
4. **file:// und http:** `KFB_SPLIT=1 --base=./` läuft über file:// und über einen einfachen statischen Server, Effekseer-Texturen wie R1 über Blob-Adressen.
5. Gekaufte Assets nur im privaten Build; Liste der enthaltenen gekauften Assets im RETURN (für Georgs Entscheid öffentlich/privat).
6. Spiel unverändert: Der normale Build und `#vitrine=r1` im Spiel bleiben wie heute.

**FERTIG:**
1. Gate: Seite startet ohne Konsolenfehler über file:// und http; alle in R1 wählbaren Figuren, Waffen und Effekte gehen auch hier (gleiche Prüfung wie `test/_vitrine-gate.mjs`); kein HUD-Element im DOM außer dem Panel; Größen aus Ziel 3 gemessen.
2. Belege unter `replies/EFFEKT_VITRINE_R2/_privat/belege_r1/`: 30-s-Video wie R1 und ein Still der leeren Seite beim Start.
3. Keine Blind-Kritik-Runden (Georg 24.11.: Design ist freigegeben, keine Token-Schleifen). Stattdessen selbst prüfen: Stills auf Desktop 1600×900, Laptop 1280×800, Tablet 820×1180 und Handy 390×844 hochkant und quer; passt alles ohne Überlappung und Abschneiden, ist es fertig.
4. CI wie Stamm, Rauchtest, beide Builds grün; Zweig pushen, nicht mergen. Rückgabe RETURN_R2 (Markdown) im Ordner dieses Briefs: Größen, Asset-Liste, Gate, offene Punkte.

**GRENZEN:**
- Bestand zuerst: Vitrine, Bühne und Effekt-Wege aus R1 wiederverwenden, nichts neu bauen; keine Effekte umgestalten.
- `src/private/` nie committen; kein `npm ci`; GPU-Läufe nur mit `lockf -t 600 /tmp/kfb_gpu.lock` und hartem Zeitlimit, Funktionsprüfung gern über SwiftShader; eigene Server mit `srv.stop()`; `df -h ~` vor Builds, ein Build-Ordner, danach aufräumen.
- Keine Rückfragen-Schleifen: Unklares naheliegend lösen und im RETURN vermerken.

**DETAIL:** Stand R1: `replies/EFFEKT_VITRINE_R1/RETURN_R1.md` (Abschnitt „Stand nach Runde 3“), Einstieg `src/start/vitrineEinstieg.js`, Panel `src/world/buehne/buehnePanel.js`. Register V-2153, V-2169.
