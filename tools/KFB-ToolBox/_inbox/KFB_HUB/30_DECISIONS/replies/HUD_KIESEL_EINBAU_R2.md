# HUD Kiesel Einbau R2 · Rückweg an WS0 · 01.12.2026 (V-2473)

```text
FÜR GEORG
1. Was ist jetzt anders: Im Kiesel-HUD stehen Michelles Zöpfe, Kronen und Hüte jetzt über den Gesprächskasten hinaus, ohne in den Text zu ragen. Erzähltexte spricht der Lorekeeper. Die Textgeschwindigkeit lässt sich unter Accessibility einstellen (Instant, Normal, Slow). Der Rucksack hat Seiten zu 20 Plätzen und Stapel mit Clay-Zahl. In Kayfabrication macht das Rezept „Paint“ aus 6 Fluff einer Farbe eine Lack-Flasche für den Rucksack.
2. Wo: nur intern, noch nicht veröffentlicht. Bilder aus dem echten Spiel liegen im Ordner HUD_KIESEL_EINBAU_R2 neben dieser Datei, alle auf einen Blick in kontaktbogen_desktop.jpg und kontaktbogen_handy.jpg.
3. Veröffentlicht: nein – WS0 baut es ein und veröffentlicht.
4. Wer macht als Nächstes was: WS0 übernimmt die neuen Porträt-Ausschnitte in den privaten Bestand und gibt den Zweig an die Merge-Sitzung. WSB liefert die Lack-Flasche. Noch offen sind das Lorekeeper-Porträt (Ganzkörperbild fehlt) und das Lackieren selbst am Fahrzeug (dafür gibt es im Spiel noch nichts).
5. Was Georg tun muss: nichts. Eine Frage, wenn du magst: Am Desktop verdecken Michelles Zöpfe im Gespräch den Figur-Knopf unten links, am Handy ragen sie über den Bildschirmrand. So lassen oder soll Claude Design den Kasten verschieben?
```

## Für WS0

**Zweig:** `hud/kiesel-r8-einbau`, neuer Commit `903e3b5c4` (auf `9fdb2f197`), gepusht auf den eigenen Zweig (mit Deploy-Schlüssel). Kein Merge, nichts auf `game/integration-r2`, `src/private` nicht committet.

**Private Teile – bitte übernehmen:** In `src/private/70_HUD/kiesel_r1/` sind die 13 Dateien `por_<id>.webp` neu geschnitten (gleiche Namen, ersetzt; zusammen 336 KB). Sonst nichts Neues im privaten Teil. Im privaten Checkout habe ich nichts committet und nichts gestaget.

### Erledigt
1. **Belege nachgeholt:** Aufnahme erst nach `window.__kfbReady === true`, wenn `[data-ui="clay-curtain"]` und `#kfb-prestage` weg sind; das Skript prüft vor jedem Bild noch einmal auf den Vorhang. 32 Bilder (16 Desktop, 16 Handy), alle selbst angesehen (Kontaktbögen und Ausschnitte in voller Auflösung): keins zeigt den Vorhang. Zusätzlich blendet sich das HUD jetzt aus, solange der Vorhang im DOM ist.
2. **Porträt-Überstand (Georg):** Ausschnitt neu mit Rand (links/rechts 0,6, oben 0,7 × rect.h), leere Ränder abgeschnitten. Anzeige: links und oben nicht beschnitten, rechts endet der Clip 10 px vor dem Text, unten bündig. Gemessen (log.txt):
   - Michelle Desktop: 74 px links und 18 px oben über dem Kasten, Bild endet bei x = 348, Text beginnt bei 396.
   - King Kayfabian: Krone 23 px oben (Handy 17 px).
   - Chief Warden (Tschako, Figur mit Hut): 31 px oben (Handy 23 px).
   - Skript `scripts/hud-kit/kiesel_portraet_r1.py`, Maße `src/data/hud/portraet_kiesel_r1.json` (Schema r2: left, up, w).
3. **Georg q981:**
   - Erzählerseiten zeigen „Lorekeeper“ mit Porträt-Platz statt der Kursivzeile; das Porträt erscheint, sobald `por_lorekeeper.webp` und sein Eintrag in der JSON da sind.
   - Text speed unter Accessibility (Instant / Normal 42 / Slow 25 Zeichen pro Sekunde, im Browser gemerkt). Gemessen nach 1 s: Slow 25, Normal 43, Instant 87/87.
   - HUD-Hintergrund ist fest Soft.
   - Beim Fliegen gibt es nur den Tacho, keinen Höhen- oder Schubanzeiger.
   - Idle und Washi-Skin sind nicht angefasst.
4. **Claude Design R9:**
   - Rucksack: 20 Plätze je Seite, Seitenzahl aus der Belegung, Seitenpunkte erst ab 2 Seiten. Blättern wählt den ersten Platz der Seite. Kopfzeile „N slots used · page x of n“. Gleiche Items liegen als Stapel auf einem Platz, mit Clay-Zahl rechts unten (15 px Desktop, 13 px Handy). Die Auswahl zeigt „· N in stack“. Kapazität bleibt 20 (Georg).
   - Lack-Flasche: R9-Platzhalter `PHS` in der Lackfarbe, Name „<Farbe> paint“, Aktion „Paint vehicle“.
   - Kayfabrication-Fenster mit Rezept „Paint“: die erste Sorte in der Schale legt die Farbe fest, Sorten unter 6 sind gesperrt, „Fill from recipe“ nimmt die Sorte mit dem meisten Fluff. Kneten dauert 1,4 s, die Flasche kommt in den Rucksack, „Open backpack“ springt auf ihren Platz. Erreichbar über Fluff › Kayfabrication.
   - Beleg: 14 Heroic gutgeschrieben, zweimal Paint → 2 Heroic übrig, ein Platz mit Stapel „2“.
   - Tippen auf den Kasten zeigt laufenden Text sofort ganz. Fahrzeugbilder im Fächer 94 % breit.
5. **Kickoff:** nur der Datenplatz `__kfbKiesel.kickoff({ boost, boostActive, score, clock, phase })` und `kickoffState()`. Noch keine Anzeige, das Aussehen kommt aus b651.

**Nebenbei behoben:** Wurde dieselbe Figur zweimal angesprochen, lief der Text kein zweites Mal ein (Stream-Schlüssel ohne Gesprächsnummer).

### Prüfungen
- Ablauf in beiden Größen: Stream startet (≈ 30/87 nach 0,7 s), Space zeigt 87/87 ohne Antworten, Space blättert, Tippen auf den Kasten zeigt 88/88 mit Antworten, Esc schließt.
- Nichts außerhalb des Bildes. Ausnahme ist das Porträt, das jetzt absichtlich übersteht; siehe offene Punkte.
- Konsole: keine Fehler aus dem HUD. Übrig bleiben 404 auf `card-packs/…/manifest.json` (Dev-Server ohne Kartenpakete), genauso mit `hudkit=clay`.
- `test/unit/kieselStream.mjs` (jetzt mit Geschwindigkeit) und `test/unit/flags.mjs` grün; `KFB_SPLIT=1 node node_modules/vite/bin/vite.js build --base=./` grün.

### Geänderte Dateien (Commit 903e3b5c4)
`src/hud/kiesel/HudKiesel.jsx`, `src/hud/kiesel/kieselStream.js`, `src/hud/kiesel/kieselAssets.js`, `src/data/hud/portraet_kiesel_r1.json`, `scripts/hud-kit/kiesel_portraet_r1.py`, `test/unit/kieselStream.mjs`. Außerhalb von `src/hud/kiesel` ist nichts geändert.

### Offene Punkte
1. **Lackieren hat keinen Besitzer.** „Paint vehicle“ ruft `host.paintVehicle({ color, name, consume })`. Fehlt der Haken, bleibt die Flasche im Rucksack und das Fenster sagt „Painting the vehicle comes with the paint system“. Am Fahrzeug gibt es heute nur die Heldenfarbe (an/aus), keine Lackwahl je Farbe.
2. **Kayfabrication speichert nichts.** Der Fluff wird nur im HUD-Zähler abgezogen (`inner.land(i, −6)`), die Flasche liegt im Rucksack der Sitzung. Beides ist nach dem Neuladen zurückgesetzt, es geht also nichts verloren. Zum dauerhaften Verbrauch braucht der Ernte-Stand (`src/world/harvest.js`) einen Abzug je Sorte und der Rucksack eine Speicherung. Das gehört dem Spielstand-Besitzer, nicht dem HUD.
3. **Lorekeeper-Porträt fehlt:** Es gibt kein Ganzkörperbild aus der Hero-Bühne und keinen Ausschnitt dafür. Die vorhandenen Lorekeeper-Bilder im Hub sind lokal leer (nur online in Dropbox). Bitte rendern und den Ausschnitt nach der R8-Regel bestimmen lassen; dann ist es ein Eintrag in der JSON plus `por_lorekeeper.webp`.
4. **Überstand gegen HUD-Plätze:** Am Desktop verdecken Michelles Zöpfe im Gespräch den Figur-Knopf (Kasten bei x = 150, Zöpfe bis x = 76). Am Handy (Kasten bei x = 14) ragen sie 42 px über den Bildschirmrand. Entscheidung für Georg oder Claude Design: lassen, Figur-Knopf und Rucksack im Gespräch ausblenden oder den Kasten verschieben.
5. **Lack-Flasche:** Der Platzhalter `PHS` bleibt, bis das Flaschenbild von WSB kommt. Danach wird `PHS` an drei Stellen gegen das Bild getauscht.
6. Weitere Kayfabrication-Rezepte und neue Rucksack-Seiten per Kayfabrication folgen (Georg).
7. Aus R1 weiter offen: Spiel-Gespräch (Wissen) läuft noch über Sprechblasen · VO-Wortzeiten · Gesprächstexte und Rollen je Figur · HUD-Größe-Regler wirkt nicht auf Kiesel.
