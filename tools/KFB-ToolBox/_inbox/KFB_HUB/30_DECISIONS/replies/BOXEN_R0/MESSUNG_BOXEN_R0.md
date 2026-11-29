# Boxen R0 · Messung (WS0, 26.11.2026)

Branch `ws0/boxen-r0`, Schalter `boxing=r0` (mit `buehne=r1`, `szenen=r1`), Big Vegas (rot) gegen Ortiz (blau), Saat 7. Läufe: Szenario-Läufer `test/scenario/boxen-r0-{seite,dreiviertel,mess}.json`.

| Messgröße | seite (24 s) | dreiviertel (24 s) | Echtzeit 45 s | Soll / Bedeutung |
|---|---|---|---|---|
| Austausche | 10 | 10 | 12 | ≈ 20 je Minute |
| Treffer / Block / Ausweichen | 6 / 2 / 1 | 7 / 2 / 1 | 7 / 4 / 1 | alle drei Antworten kommen vor |
| Treffer-Marke: Clip-Zeit beim Ereignis − hit | ≤ 0,017 s | ≤ 0,017 s | ≤ 0,017 s | ein Bild |
| Reaktion startet bei ihrem Einschlag (Zeitfehler) | 0 | 0 | bis 0,46 s (Block im Echtzeit-Lauf) | 0 |
| Faust-Abstand zur Zieloberfläche beim Treffer (Mittel / Median / max) | 0,071 / 0,112 / 0,118 m | 0,063 / 0,055 / 0,118 m | 0,056 / 0,047 / 0,123 m | ≈ 0 (Oberflächen-Radius grob: Bäuche größer als das Modell) |
| Hüftabstand Soll/Ist beim Schlagbeginn | +0,022 m | +0,022 m | +0,022 m | 0 |
| Körper-Durchdringung (Rumpf, Beine, Kopf; Kapseln) max | −0,028 m (frei) | −0,028 m (frei) | −0,028 m (frei) | ≤ 0 |
| Wiederholung: gleicher Schlag direkt hintereinander | 0 | 0 | 0 | 0 |
| gleiches Paar in 4 Austauschen | 0 | 0 | 1,3 je Minute | klein |
| verschiedene Schläge / Reaktionen | 6 / 8 | 6 / 8 | 6 / 9 | |
| Update des Moduls (Median / p95) | 0,3 / 0,5 ms | 0,3 / 0,5 ms | 0,3 / 0,6 ms | |
| Bildkosten mit/ohne Boxen (render + 1×1-Rücklesen, 1280×720) | | | 36,0 / 36,2 ms, Paar-Median +1,3 ms | |

**Haken-Marken (im Spiel gemessen, Faust am nächsten an der Ziellinie):** hook_a 0,367 → 0,40–0,42 s (2–8 cm, nutzbar); unarmed_hook_punch_a 0,90 → 1,13–1,35 s und unarmed_hook_punch_b 0,833 → 0,967 s erreichen die Kopflinie nie (35–40 cm daneben) → nur noch mit Ausweichen als Antwort.

**Armraum R2 auf den Kämpfern (Probe):** 25 ms (Big Vegas) bzw. 69 ms (Ortiz) je Figur und Bild, Deckung trotzdem nicht frei (20° erreicht, Lücke an 3 von 4 Armen, Eindringen Vegas r 7–8 cm, Ortiz l 14–15 cm, r 8–10 cm) → für die Kämpfer aus.
