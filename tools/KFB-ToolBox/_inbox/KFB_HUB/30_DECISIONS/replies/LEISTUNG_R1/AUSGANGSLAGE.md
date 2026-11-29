# Leistung R1 · Ausgangslage

**Leistung R1, Ausgangslage (WS0, 28.11., Stamm @846276bc, Startort, Tag):**
- Stage misst im Mittel etwa 30 Bilder pro Sekunde (p95 58 ms), Ziel sind stabile 60 am Desktop.
- Im Bild sind 963.578 Dreiecke und 187 Zeichenaufrufe. Das ist für ein M1 Max wenig, die Zeit geht in die Rechenarbeit pro Bildpunkt.
- Messung: `test/scenario/perf-gruppen.json` mit dem Aufruf `kostenJeGruppe`. Die Werte streuen; belastbar ist die Reihenfolge, nicht die einzelne Millisekunde.
- **Gate für alle:** Der Look bleibt bildgleich (Vorher/Nachher aus derselben Kamera, Georgs gewählte Looks gelten), dazu 0 Konsolenfehler und alle Programme linken.
