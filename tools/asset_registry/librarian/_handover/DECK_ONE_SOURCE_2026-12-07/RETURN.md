FÜR GEORG
1. Der alte Befund mit 217 Kartenfällen ist jetzt vollständig aufgeteilt: **36 OCR-bestätigt und am Druckbild geprüft**, **102 Drucktypografie**, **79 weiter offen mit einem Druckbild je Karte**. [Kartenliste](PRINT_217_CLASSIFICATION.md) · [79 Druckbilder](OPEN_PRINT_CASES.md).
2. Die [Liste doppelter Deck-Stellen](DUPLICATE_LOCATIONS.md) nennt Speicherorte, heutige Leser und den Vorschlag „erzeugen oder nach Freigabe entfernen“. Es wurde nichts gelöscht.
3. Gültig sind **alle 131 Decks**. Die frühere 35/41-Zählung ist keine Auswahl. Die Druck-PDFs in `media/kfb` sind die Textwahrheit; Ziel für den einen Katalog ist `registry/assets/v1/decks`. Die noch umgekehrte Generator-Abhängigkeit ist in der Dublettenliste ausdrücklich vermerkt.
4. Rückweg: Zweig `data/decks-eine-quelle-r1`, [PR #489](https://github.com/georg-doc/kayfabizarro/pull/489) bleibt **Entwurf**. Kein Merge, keine Site-Veröffentlichung ohne Georgs Ja über WS0.

# 217er-Befund · Stand 07.12.2026

Die 595 schon zuvor am Druckbild belegten Textkorrekturen bleiben erhalten. Die 36 weiteren OCR-Kandidaten wurden visuell geprüft und übernommen. Bei den 102 Typografiefällen bleibt die Druckschreibweise in `cardNamePrint`; der Spieltext folgt der dokumentierten Regel. Die 79 übrigen Stellen sind mit Kartennummer und Druckbild verlinkt; unlesbare Wörter wurden nicht geraten.

Beim Prüfen der bestehenden Quelle wurde zusätzlich der PDF-Pfad von `medkayfab_pharmacology_02` korrigiert: Er zeigte fälschlich auf `Pharmacology 01`. Die eigenen 54 Kartentexte von Pharmacology 02 sind **nicht** Teil der alten 217er-Zählung und wurden nicht einzeln gegen das nun richtige Druck-PDF geprüft oder textlich umgeschrieben. Sie brauchen eine gesonderte, von WS0 beauftragte Textprüfung.

Die 79 Druckbilder und ihre SHA-256-Werte stehen in [print-crops.index.json](print-crops.index.json). Die Dublettenliste enthält keine Löschung; konkrete Leser und Vorschläge stehen in [DUPLICATE_LOCATIONS.md](DUPLICATE_LOCATIONS.md).
