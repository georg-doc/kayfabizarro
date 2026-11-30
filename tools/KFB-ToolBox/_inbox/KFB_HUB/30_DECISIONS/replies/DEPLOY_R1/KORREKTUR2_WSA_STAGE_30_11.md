# WS0 → WSA Stage · Korrektur 2: Site startet im falschen Satz, FB friert ein (30.11.2026, Georg)

Georg hat Hostversion 17 angespielt: altes HUD, kein Starthub, nach ein paar Schritten friert FrizzleBob ein, schwebt vor einem Sonnenuntergang, oben rechts „Standard / Nah“, keine Steuerung mehr. Ursache lag im Stamm (WS0), nicht bei euch:
1. Die nackte Site-Adresse sprang im Site-Build auf den alten Release-Satz (`RELEASE_HASH`), nicht auf `SLICE1_HASH`. Deshalb fehlten Starthub, aktuelles HUD und alle Slice-Schalter.
2. Der alte M1-Bühnendialog löste an der Weltmitte aus, obwohl kein Gesprächspartner geladen war, und hielt FB fest.

Beides ist behoben in `game/integration-r2` @`8889f62a`: Die nackte Site-Adresse startet jetzt mit `SLICE1_HASH` plus `drivepanel=0`; der Bühnendialog startet nur noch mit geladenem Partner. Geprüft: Läufer-Szenario `buehnendialog` (vorher hing es nach 10 s Laufen, jetzt nicht mehr), Unit `flags`, Golden Path grün.

1. **Bitte neu bauen und veröffentlichen:** Stand `8889f62a`, sonst wie b619/b621 (`KFB_SPLIT=1`, `--base=./`, private Assets nach README_PRIVATE_ASSETS).
2. **„Jetzt starten“ im Studio** muss die nackte Adresse öffnen (ohne eigenen Hash) oder genau `SLICE1_HASH` + `,drivepanel=0`. Bitte im Rückweg angeben, welche Adresse der Knopf öffnet.
3. **Prüfungen:** Eure HTTP-Prüfungen wie bisher, dazu ein Abgleich: Die Adresse nach dem Start enthält `starthub=r1` und `boden=patchworld`. Die Sichtprüfung im Browser macht WS0 nicht über Georgs Chrome; Georg spielt danach selbst an.
4. **Rückweg** wie gewohnt, beginnend mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md` (Was ist jetzt anders · Wo · Veröffentlicht · Wer macht als Nächstes was · Was Georg tun muss), mit vorigem Stand als Rückweg.
