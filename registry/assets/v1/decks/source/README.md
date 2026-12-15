# Deck-Quelle (die eine Stelle für Kartentexte)

Seit N-356 (08.12.2026) liegen **alle Kartentexte und die Deckliste nur hier**. Alles andere wird daraus erzeugt.

| Datei | Inhalt |
|---|---|
| `index.json` | Deckliste (Schema `kfb-deck-registry/v2`): packId, Titel, PDF, Datendatei, Seiten, Sets, Regeln. Inhaltlich wie das frühere `media/kfb/index.json`, dazu `cardGrid` für Decks mit Sonderraster. |
| `decks/<deckId>.json` | Das vollständige Deck-Dokument mit allen Karten. Dazu kommen Prüffelder, die nur hier stehen: `textSource` (Beleg am Druck), `jsonLegacy` (Wert vor der Korrektur), `cardNamePrint`/`printTypo` (Druckschreibweise) und `printReview` (offener Druckfall). |
| `targets.json` | Erzeugungsvertrag: welche Dateien alte Apps per Dateiname lesen, in welchem Format, und welche Felder dort nicht auftauchen. |

**Text ändern:** in `decks/<deckId>.json` ändern, dann

```bash
python3 tools/asset_registry/deck_source.py write
```

Das schreibt neu:
- `media/kfb/*.pdf.json` und `media/kfb/index.json`, mit den bisherigen Dateinamen, Feldern und Strukturen; die Prüffelder bleiben draußen.
- die acht Kopien in `KFB Comic Card Deck Viewer v4 (WS0)/decks`, jede mit ihrem eigenen Feldsatz.
- je ein README neben diesen Dateien.

Die Deck-Projektion (`../index.json`, `../<deckId>.json`, `../cards.jsonl`, `../town.json`, `../qa-report.json`) baut `build.py` beziehungsweise `generate_decks.py` aus derselben Quelle. `qa-report.json` listet die offenen Druckfälle unter `openPrintCases`.

**Prüfschritt:** `python3 tools/asset_registry/deck_source.py check` (auch als Test in `tools/asset_registry/tests/test_deck_source.py`). Er ist rot, sobald eine erzeugte Datei abweicht.

**Gegenprobe gegen main:** `python3 tools/asset_registry/deck_compare.py origin/main`. Erlaubt sind nur geänderte Werte. Rot wird es bei neuen, fehlenden oder umgestellten Schlüsseln, Typwechseln (außer leer → Text) und geänderter Kartenzahl.

**Offene Druckfälle:** Karten mit `printReview.status = "open"` warten auf eine Entscheidung am Druckbild (`printReview.printCrop`). Der Text bleibt bis dahin Kandidat.

Die Druck-PDFs in `media/kfb` bleiben der sichtbare Beleg für jeden Text.
