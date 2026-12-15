# Pharmacology 02 · 54 Texte gegen die richtige Druck-PDF (N-356 Punkt 4)

**Quelle:** `media/kfb/MedKayfab_Pharmacology_02 - ADD web.pdf`, 15 Seiten: Titel, 13 Seiten mit je 4 Karten und eine Schlussseite mit den Karten 53 und 54.
**Weg:** Die PDF hat keine Textebene. Ich habe jede Seite mit macOS PDFKit gerendert, die Texterkennung von Vision als Entwurf genommen und jede Karte selbst am Bild gegengelesen. Kleine Schreibmaschinenschrift (Seite 6) habe ich vergrößert gelesen. Lesungen samt Hinweisen stehen in [pharmacology_02_readings.py](pharmacology_02_readings.py).

## Befund

- **Der alte JSON-Stand passte nicht zum Druck.**
  - Bei 27 Karten fehlte LORE ganz (`null`).
  - Bei 28 Karten stand in POWER die Beschriftung oben rechts plus Untertitel, zum Beispiel „Kd (Dissociation Constant) — Receptor Theory“, statt des POWER-Textes.
  - Auch die übrigen Texte wichen von der Druckfassung ab.
- **Übernommen:** Bei allen 54 Karten stehen POWER und LORE jetzt wie gedruckt. Der alte Wert steht je Karte in `jsonLegacy`, der Beleg in `textSource` (Seite und Feld, `visual-check`, 08.12.2026).
- **Name:** Karte 46 heißt im Druck „Opio the Opioid“, nicht „Ozio the Opioid“.
- **Druckschreibweise:** Glyphenfehler der Druckschrift sind im Spieltext richtig geschrieben. Die Druckform steht in `textSource.printSpelling`. Das gilt für die Karten 18, 19, 20, 41, 46, 49, 50 und 52, zum Beispiel „Statios“ → Statins, „Trejan“ → Trojan.
- **Doppelte Textleisten:** Auf 23, 24, 26, 27 und 28 wiederholt eine Leiste am Kartenrand den Text, teils gekürzt oder verstümmelt. Maßgeblich ist das Textfeld. Das ist vermerkt.

## Offen (4 Karten, `printReview.status = "open"`)

| Karte | Grund | Druckbild |
|---:|---|---|
| 8 Second the Messenger | LORE bricht im Druck mitten im Satz ab: „…stopping the degradation of“ | [Seite 3](pharmacology_02_pages/page_03.jpg), unten rechts |
| 35 Suzy Synergy | zwei LORE-Fassungen auf der Karte. Übernommen ist die vollständige aus der Leiste („…folate synthesis, turning two bacteriostatic drugs into a bactericidal synergy.“). | [Seite 10](pharmacology_02_pages/page_10.jpg), unten links |
| 53 Polypharmacy | Karte steht schräg und ist von Karte 54 überdeckt; die Zeilenenden sind nur teilweise lesbar | [Seite 15](pharmacology_02_pages/page_15.jpg) |
| 54 Herb the Herbal | im Druck kein LORE-Feld; LORE ist leer (`""`) | [Seite 15](pharmacology_02_pages/page_15.jpg) |

Nicht geraten wurde nichts: Wo der Druck abbricht oder verdeckt ist, steht genau das, was sichtbar ist.
