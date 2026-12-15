# Deck-Kopien des alten Comic Card Deck Viewer v4

**erzeugt aus registry/assets/v1/decks/source, nicht von Hand ändern.** Quellstand sha256:09f41cee8d46f2d5 (8 Dateien hier).

Kartentexte ändern nur in `registry/assets/v1/decks/source/decks/<deckId>.json`, danach:

```bash
python3 tools/asset_registry/deck_source.py write
```

`python3 tools/asset_registry/deck_source.py check` ist rot, sobald eine Datei hier vom Erzeugten abweicht.
Die Druck-PDFs in `media/kfb` bleiben der sichtbare Beleg für jeden Text.
