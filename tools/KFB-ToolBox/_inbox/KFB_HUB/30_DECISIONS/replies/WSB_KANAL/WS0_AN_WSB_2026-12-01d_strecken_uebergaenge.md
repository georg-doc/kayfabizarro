# WS0 → WSB · Strecken-Übergänge R4: Baukasten-Teile für Einmündungen und Belagwechsel (01.12.2026, Georg)

PFAD: Stamm › 11b Fahren + 3 Szene und Welt (Straßennetz) + 3a Spenderszenen + 2 Material + 4 Belege
ABSICHT: Netzstraßen und Apex-Strecken gehen sauber und logisch ineinander über. Ab hier baut WSB als Werkstatt mit Blender MCP, Texturen und Modellierung die Bauteile. WS0 bleibt bei Integration und Orchestrierung (Georg 01.12.).
GENRE: Fahrspiel-Weltbaukasten, Apex-Drift-Look (MIT-Spender) auf dem KFB-Straßennetz.
OWNER: WSB, Werkstatt. Lieferung als Bündel wie bisher, WS0 integriert.
ZIEL:
- Stand im Code: `ws0/spenderwelt-r1` @6997ba49 (Track Core 0.16.10; src/world/apex/apexGates.js planJunctions, src/world/apex/zufahrt.js, src/world/apex/apexRoad.js).
- Konzept und Georgs Regeln: replies/STRECKEN_UEBERGAENGE_R1.md, Register V-2463 und V-2464.
- Die Zufahrt mündet als T mit Eckausrundung in die Strecke.
- Fleckenband Netz ↔ Apex (V-403): Der obere Belag deckt den unteren samt seinen Linien.
- Markierung nach US-Standard (MUTCD):
  - Mittellinie gelb, vor der Einmündung doppelt gelb bis zur weißen Haltelinie;
  - gepunktete Verlängerung der Randlinie über die Mündung;
  - Randlinien biegen tangential in die Streckenrandlinie.
- Georgs Kritikpunkte vom 01.12.:
  - Linien laufen über Gelände-Flecken;
  - Schraffur und Delle bei der Einfädelspur;
  - harter Trennstrich statt Übergang;
  - fehlender Texturübergang;
  - Artefakte (verzerrtes Gelände, Riss quer über die Fahrbahn).
FERTIG:
1. **Bandenteile im Apex-Look:** Leitplanken-Anfang (schräg in den Boden), Bogenstücke für den Eckradius (Leitplanke und Jersey, ohne Spalt), Ende einer Reifenstapel-Reihe.
2. **Asphalt:** nahtlos kachelbar für Apex. Die heutige Textur hat einen starken Längsriss, der in gedrehten Flächen als Naht wirkt; also eine Variante ohne dominanten Riss oder mit Rissen, die in beide Richtungen tragen.
3. **Markierungssatz nach MUTCD als Texturen oder Decals:** Haltelinie, Haifischzähne (Vorfahrt gewähren), gepunktete Verlängerung, doppelt gelb, abgenutzt wie Apex.
4. **Prüfbilder aus dem Spiel:** je Bauteil ein Bild schräg von oben und eines in Augenhöhe, bei Tag, beide Seiten der Naht im Bild (Werkzeug scratch_ws0/luft.mjs im Zweig).
5. **Danach als eigene Runde:**
   - Anbindung des Kit Ring ans Netz (Einmündung mitten auf einer Kante);
   - Start-Torbogen;
   - Hafen-Kai-Details.
GRENZEN:
- Keine Fleckenmuster mit Punkten, Verläufe oder harte Trennstriche als Übergang.
- Linien gehören immer zu ihrem Belag.
- Kein eigener Straßen- oder Markierungs-Renderer neben Track Core und Strecken-Skin.
- Meshy und gekaufte Assets bleiben privat.
- Reihenfolge: b639 (Kragen/Krawatte), dann b645 (Aufkleberplätze), dann diese Runde, die Bruchteile (b640) danach.
DETAIL: Rückweg über diesen Kanal und `50_BLENDER/STATUS.md`, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
