# N-356 · Rückmeldung WS1 · 08.12.2026

**Kurz:** `registry/assets/v1/decks/source` ist jetzt die eine Quelle. Alle Dateien, die alte Apps per Dateiname lesen, werden daraus erzeugt. Ein Prüfschritt ist rot, sobald eine davon abweicht. Gegen main gibt es **0 Strukturunterschiede**.

| Punkt | Stand |
|---|---|
| 1 Generator umgedreht | `tools/asset_registry/deck_source.py write` erzeugt `media/kfb/*.pdf.json` (131) + `media/kfb/index.json` + die 8 Viewer-Kopien + je ein README („erzeugt aus registry/assets/v1/decks/source, nicht von Hand ändern“, mit sha256 des Quellstands). `build.py`/`generate_decks.py` bauen die Projektion aus derselben Quelle; `build.py` löscht `decks/source` nicht mehr mit. |
| 2 Prüfschritt | `deck_source.py check` und `tests/test_deck_source.py` (7 Tests, laufen in `unittest discover` der CI mit). |
| 3 Gegenprobe | [GEGENPROBE_MAIN.md](GEGENPROBE_MAIN.md) / `.json`: Struktur 0 · 45 Dateien mit geänderten Werten, 849 Karten · 14 nur Format · 81 byte-gleich. |
| 4 Pharmacology 02 | [PHARMACOLOGY_02_CHECK.md](PHARMACOLOGY_02_CHECK.md): 54 Texte nach Druck, 4 offen. |
| 5 Offene Fälle | Die 79 stehen in der Quelle als `printReview.status = "open"` mit Druckbild, dazu 4 aus Pharmacology 02. In der Projektion als `printReview` je Karte und als `qa-report.json` → `openPrintCases` (83). |
| 6 Alte Apps | **Kein Pfad und kein Feld ändert sich.** Die Gegenprobe prüft Schlüssel, Reihenfolge, Typen und Kartenzahl aller erzeugten Dateien. Siehe die Wertänderungen unten. |
| 7 Writers Room | `ws1/writers-room-batches` @e9caaa127: `writers-room/decks/EINGEFROREN.md`, nichts gelöscht. |

## Gut zu wissen

- **Formate:** 116 Dateien sind byte-gleich mit ihrem bisherigen Format: Einrückung 2, 1 oder 0, mit oder ohne Zeilenende am Schluss. 13 Dateien in `media/kfb` und die Viewer-Kopie `medkayfab_emergency.json` waren von Hand formatiert und haben jetzt Standardformat. Der Inhalt ist gleich.
- **Prüffelder nur in der Registry:** `textSource`, `jsonLegacy`, `cardNamePrint`, `printTypo` und `printReview` standen auf diesem Zweig schon in `media/kfb` (733 Karten). Auf main gab es sie nicht, deshalb bleiben sie in den erzeugten Dateien draußen. `cardGrid` (Dungeon Crawler) bleibt aus demselben Grund nur in der Registry. Die Bibliothek liest es dort (`registry/assets/v1/decks/index.json`).
- **Wertänderungen, die alte Apps sehen:**
  - Die korrigierten Kartentexte. 29 Felder waren bisher leer (`null`) und haben jetzt Text.
  - In `index.json`: 28 korrigierte Seitenzahlen. Dazu zwei PDF-Namen: Pharmacology 02 zeigt jetzt auf seine eigene PDF, und Geopolitical Thrillers trägt jetzt den typografischen Apostroph, so wie die Datei im Repo heißt.
  - **Alter Viewer, Cardiology:** Die Kopie war ein älterer Analysestand vom 19.06. Sie bekommt jetzt den Druckstand aus `media/kfb`. Das betrifft alle 56 Karten, Namen wie „Fibby Fitz (Atrial Fibrillation)“ statt „Punk's Not Dead (Fibby Fitz)“ sowie die Analysefelder.
  - **Alter Viewer, Dystopia:** bekommt die 19 Druckkorrekturen.
  - **Alter Viewer, Epistemic Sabotage:** Seine zwei Werbetext-Felder (`marketingText`, `marketingEdition`) gab es nur dort. Sie liegen jetzt in der Quelle und bleiben in der Viewer-Kopie. `media/kfb` bekommt sie nicht, weil sie dort auf main nie standen.
- **Worlds Fair Conspiracy:** Die Viewer-Kopie hat kein Deck im Index und keine Druck-PDF im Repo. Sie liegt jetzt als `decks/worlds_fair_conspiracy.json` in der Quelle (`targets.json` → `viewerOnlyDecks`) und wird nicht in die Projektion übernommen. Ob das Deck in den Index gehört, entscheidet WS0 oder Georg.
- **`media/kfb/kfb-index.json`:** Das ist ein alter Upload der Deckliste, ohne Kartentexte. Die Datei ist nicht in N-356 genannt und bleibt unberührt.

## Für WS0 vor dem Merge

- **CI-Pfadfilter:** `.github/workflows/asset-registry.yml` schließt `registry/assets/v1/**` aus und kennt `deck_source.py` noch nicht. Damit Änderungen an der Quelle auf main den Build auslösen, braucht der Filter `registry/assets/v1/decks/source/**`, `tools/asset_registry/deck_source.py` und `tools/asset_registry/deck_compare.py`. Workflow-Dateien kann ich nicht pushen, deshalb bitte bei WS0.
- **Manifest:** `registry/assets/v1/manifest.json` zählt seit dem Dungeon-Crawler-Nachtrag 130 statt 131 Decks und trägt einen älteren Commit. Das war schon vor dieser Runde so, `validate.py` meldet es. Der volle Build der CI auf main gleicht es an.
- **Tests:** Lokal läuft nur Python 3.9. `test_build` und `test_private_projection` sind mit einem 3.9-Ausgleich grün. `test_ar4` lädt unter 3.9 nicht. `test_librarian_browser` (Kartenzuschnitt, Redirect) und `test_public_domain_registry` scheitern hier am Teil-Checkout bzw. schon vor dieser Runde. Die CI mit 3.12 ist maßgeblich.
