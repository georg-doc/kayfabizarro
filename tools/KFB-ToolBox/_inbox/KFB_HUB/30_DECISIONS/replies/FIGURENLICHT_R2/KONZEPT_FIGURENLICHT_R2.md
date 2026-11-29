# Figurenlicht R2 · parametrisches Charakter-Licht + Kontakt-AO im Boden (Konzept vor dem Bau)

Stand 25.11.2026, WS0. Anlass: Georg 25.11. FrizzleBob steht am Starthub im Gegenlicht dunkel. Georg will, dass jede Figur in jeder Lage warm und cartoonig ausgeleuchtet ist; Dunkel gibt es nur als bewussten Effekt. Das Licht soll parametrisch sein: Lage, Farbe, Stärke und Spot. Die Vorgaben stehen im Charakter-SSOT, zusammen mit Standard-Kamera und Lichtstimmung.

## Was es schon gibt (Bestand, nicht neu erfinden)
- **LIGHT_MODEL_R2.md Regel 11 (V-386, 17.10.):** jede Figur bekommt ein echtes, warmes Figurenlicht von vorn-oben auf der Kameraseite, schattenlos und weich. Gesicht, Augen, Brauen und Mund liegen nie im Halbschatten. Kein Randlicht, kein Leuchten, keine eigene Tonkurve.
- **LIGHT_MODEL_R2.md Teil B (V-387):**
  - B1: Licht je Story-Modus mit Richtung und Farbe. Comic frontal warm, Heroic 3/4 leicht von unten, Tragic kühl von oben, Absurd harter Farbspot von der Seite, Mystical violett von unten oder seitlich, Forbidden von unten in Weinrot.
  - B2: „Spot on“ mit sichtbarem, weichem Kegel und Follow-Spot; die Discokugel ist dabei Textur, kein echtes Licht.
  - B3: Licht-Spur `lights[]` in `kfb.performance/1`.
- **Abnahme L-9:** Gesicht ≥ 0,9 × Bühnen-Mittel, Clipping im Gesicht < 0,1 %, Mund und Stirn ≥ 0,85, warm.
- **Code `src/look/figureLights.js` (Figurenlicht R1, 23.10.):**
  - vier PointLights für den Spieler und die drei nächsten Figuren, Zahl fest (keine Shader-Neuübersetzung);
  - Lage vorn-oben, 35° zur sonnenabgewandten Seite;
  - Lichtkreis am Boden;
  - Stärke `figI` je Stimmung: Tag 0,3, Gold 0,7, Nacht 1,7.

  **Er liegt nur hinter `figlight=1` und ist nie Standard geworden.**
- **SSOT:** `src/data/characters/<id>.character.json` hat das Feld `lightByStoryMode`. Bei FB steht dort `null`; es gilt die globale Tabelle.

## Befund 25.11. (A/B am Starthub-Auftakt)
Mit `figlight=1` wird das Gesicht bei Tag kaum heller, weil `figI` 0,3 absichtlich schwach ist. Im Gegenlicht bleibt FB oliv-dunkel. **Es fehlt eine Untergrenze, die am Gesicht gemessen wird, nicht an der Tageszeit.**

## Mentalmodell R2
1. **Grundregel:** Die Figur ist immer lesbar warm ausgeleuchtet, das Gesicht erfüllt L-9 in jeder Stimmung und Kamerarichtung. Dunkler wird es nur über einen ausdrücklichen Licht-Zustand (Effekt, Story-Modus, Kaskade).
2. **Untergrenze statt Tageszeit:** Die Stärke folgt einem Soll für die Gesichtshelligkeit relativ zur Umgebung, nicht `figI` allein.
   - Je Bild wird geschätzt, wie viel Sonne und Himmel das Gesicht von der Kamera aus gesehen bekommt (Winkel Kamera–Sonne–Gesichtsnormale), billig, ohne Rendern.
   - Das Figurenlicht füllt bis zum Soll auf. Im Gegenlicht ist es also stärker, im Sonnenlicht schwächer.
   - Die Lage bleibt vorn-oben auf der Kameraseite.
3. **Parameter je Figur (ein Zustand, weich überblendet in 0,3–0,6 s):**
   - `lage`: `vorn_oben` (Standard), `unten` (Horror), `seite_l`/`seite_r`, `drei_viertel_unten` (Heroic), `oben` (Tragic);
   - `farbe`: warm 3200–4000 K als Standard; Fluff-Farben oder V-292-Farben je Story-Modus;
   - `staerke`: Faktor auf das Soll, mit Untergrenze 1,0 im Normalbetrieb. Effekte dürfen bis 0 abdunkeln oder kurz aufblitzen;
   - `art`: `punkt` (Standard) oder `spot` mit Kegelwinkel, weicher Kante und sichtbarem Kegel als additives Mesh (B2). Höchstens ein echter Spot zusätzlich, wie im Budget B2.
4. **Wer steuert:**
   - Charakter-SSOT `licht` (neu): `standard` mit Lage, Farbe, Stärke, dazu `storyModus` mit Überschreibungen je Modus und `kamera` mit Standard-Kamera (Abstand, Höhe, Winkel) für Belege und Auftritte.
   - Ort und Szene: Disco, Speaker Corner und Bühne setzen `spot` und Farbe.
   - Kaskaden und VFX im Rezept-Format (`core/rezept.js`, `data/choreo`): Schritt `licht` mit `{ziel, lage, farbe, staerke, dauer}` (Treffer-Blitz, Horror-Moment, Tod). Später kommt die Spur `lights[]` aus B3 für Musik und Auftritte dazu.
   - Leerlauf-Choreografie: Beim Hinwenden zum Spieler darf das Licht leicht wärmer oder voller werden (optional).
5. **Technik:**
   - weiterhin genau vier Figurenlichter plus ein Spot-Platz, unbenutzte auf 0;
   - kein Schatten aus dem Figurenlicht;
   - Lichtkreis am Boden bleibt (Erdung, kein Blob);
   - Kosten im eigenen Slot messen (F6 aus R1: ≤ 1 ms GPU).

## Kontakt-AO im Boden (Georg 25.11., V-2259)
- **Regel:** Alles, was im Boden steckt (Mindscape-Kuppel, Dioramen, Pop-up-Fuß, Türme), bekommt am Fuß einen weichen Kontaktschatten, der Form und Volumen zeigt. Kein Blob, keine Scheibe, keine dunklen Ringe (V-564, V-587).
- **Bestand:** `src/vendor/fb/kfb-lib-p08/contact-ao.v1.js` (generisch, Kugeln analytisch, Prop zu Boden, „ohne dunkle Ringe“) und `createContactAO` in `kfb-stage-light.v1.1.js`. Im Spiel wurde es 26.10. für Figuren entfernt (V-587). Für Objekte im Boden nehmen wir es gezielt wieder: die Kuppel als analytische Kugel, Dioramen über ihre Fußkontur.
- **Messung:** Abdunklung direkt an der Kontaktlinie 15–30 %, auf 0 bis etwa 0,25 × Objektradius. Kein sichtbarer Ring; Prüfung am Bild von vorn und dreiviertel.
- Der globale `kontakt=r1` (Bäume, geparkt) bleibt geparkt.

## Prüfkriterien (vor dem Zeigen, gemessen)
- **P1:** Gesicht FB L-9 in Tag, Gold, Nacht, jeweils mit und gegen die Sonne (6 Bilder, gleiche Kamera, feste Belichtung).
- **P2:** `lage=unten` liest als Horror: Licht unter dem Kinn, Augenhöhlen hell, Stirn dunkler.
- **P3:** Farbe Lila und Rot aus den Fluff-Farben. Der Mund bleibt lesbar.
- **P4:** Spot mit Kegel auf FB an der Speaker Corner, Kegel sichtbar, kein Nebelvolumen.
- **P5:** Kein Saum, kein Licht von hinten im Standard, keine Shader-Neuübersetzung beim Wechsel.
- **P6:** Kosten ≤ 1 ms GPU.
- **P7:** Kontakt-AO an der Kuppel: Form lesbar, kein Ring.

## Bau-Reihenfolge
1. Kontakt-AO an der Mindscape-Kuppel (klein, nach dem Garagen-Umbau, gleiche Dateien).
2. Figurenlicht R2 in `figureLights.js`: Untergrenze, Parameter, Zustand. Danach im Spielstand als Standard (statt `figlight=1`).
3. SSOT-Feld `licht` für FB, dann für die Mixamo-Familie. Rezept-Schritt `licht`.
4. Spot und Story-Modus an Speaker Corner und Disco-Diorama (mit WSB).
