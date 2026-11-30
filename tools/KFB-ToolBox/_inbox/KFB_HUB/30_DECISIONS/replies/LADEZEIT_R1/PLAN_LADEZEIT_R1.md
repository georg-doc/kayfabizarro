# Ladezeit R1 · Befund und Plan (WS0, 30.11.2026, Georg Stage-Test 2)

Georg: 15–16 s bis zur Kuppel, danach dauert es lange, bis man sich flüssig bewegt.

## Messung (Stamm @6b9744a9, Build wie Stage: KFB_SPLIT=1, --base=./, Start-Hash SLICE1_HASH)
Werkzeuge: `scripts/perf/ladezeit.mjs` (Dateien, Bildzeiten, frisches Profil je Lauf), `scripts/perf/ladeprofil.mjs` (CPU-Profil bis Start). Rohdaten: `_mess/`.

| Lauf | Bis Start | Vor dem Start geladen | Nach dem Start nachgeladen | Ruckeln danach |
|---|---|---|---|---|
| lokal, ohne Netz | 12,6 s | 86 MB, 506 Dateien | 68 MB | 0–15 s nach Start, schlimmste Bilder 0,3–0,45 s, zwischen 5 und 10 s rund 20 Bilder/s; ab 15 s glatt |
| Netz 50 Mbit/s | 21,1 s | 80 MB | 67 MB | ebenso |

Startphasen (lokal, debug): Figur bereit 9,8 s → Vegetations-Wartezeit bis 12,4 s → Shader-Vorwärmen 0,3 s → Start 12,8 s. Shader-Programme: 291 beim Start, 321 nach 15 s (30 werden erst im Spiel übersetzt).

## Ursachen (gemessen, nicht vermutet)
1. **Zu viel vor dem ersten Bild:** 86 MB. Davon Autos 14 MB (Flame Dragster, Vireo Rally, M2Car-Code), Figuren/NPC 31 MB, doppelt geladene Dateien 8 MB (FB_R8_probe 2×, AG2_armed 3×, FB_TEMPLATE_LOOK_v5b 2×, forest_texture 7× …), PDF-Worker vom fremden CDN, 5 fehlende Manifeste (404).
2. **Augen-Einpassung auf dem Hauptfaden: rund 1,9 s.** `kfb-proof-eyes` tastet für jede Figur den Kopf per CPU-Skinning ab (`_probeSkin`, Raycasts, `_shrinkwrap`) und baut bei `set` noch einmal neu.
3. **Shader-Übersetzung blockiert: rund 2,2 s** in den ersten Bildern hinter dem Vorhang (WebGLUniforms wartet auf den Treiber), plus 30 Programme nach dem Start.
4. **Nachladen nach dem Start:** 68 MB (Slop-Atlanten mit SDF, je 2–5 MB, und mehr) kommen in den ersten 10 s, das heißt Texturen hochladen und neue Shader übersetzen. Daher kommt das lange Ruckeln.
5. **Rechenarbeit vor dem Start:** Auto-Physik (M2Car rund 0,6 s) und Ball (0,4 s) laufen schon, bevor man spielt.

## Plan (Owner WS0, Reihenfolge nach Gewinn; jeder Schritt hinter einem Schalter, A/B gemessen mit denselben Skripten, frisches Profil, schlimmste Bilder)
1. **Doppelte Ladungen beseitigen** (ein gemeinsamer Lade-Cache je Datei); 404-Manifeste und den PDF-Worker aus dem Start nehmen.
2. **Autos erst beim Reise-Knopf laden** (Modell, Code, Physik); vor dem Start keine Auto- und Ballphysik.
3. **Augen-Einpassung einmal je Modell** zwischenspeichern statt je Figur und je `set`; ändert nichts am Aussehen (Beleg: Augen-Stills vorher und nachher gleich).
4. **Vorwärmen vollständig:** alle Materialien, die in den ersten 15 s erscheinen (auch nachgeladene), mit compileAsync hinter dem Vorhang; danach nachladen mit Zeitbudget je Bild statt alles auf einmal.
5. **Slop-Atlanten erst laden, wenn ein Slop erscheint** (Bestand: Slop-Fenster und Begegnungstaktung).

Ziel: deutlich kürzerer Start und kein Ruckeln nach dem Vorhang. Beleg für Georg: dieselben drei Läufe vorher und nachher plus ein kurzes Video vom Start.
