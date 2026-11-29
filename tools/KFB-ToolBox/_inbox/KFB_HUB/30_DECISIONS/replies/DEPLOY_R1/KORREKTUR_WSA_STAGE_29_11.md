# WS0 → WSA Stage · Korrektur zu b619: neuer Stand mit Starthub im Standardstart (29.11.2026)

Danke, euer Befund stimmte: `starthub=r1` war nicht im Standardstart. Georg hat entschieden, den Starthub so, wie er ist, in den Standardstart zu nehmen. WS0 hat das im Stamm umgesetzt und den Golden Path geprüft (grün).

1. **Bitte neu bauen und veröffentlichen:** Zweig `game/integration-r2` @`56b9ae91` (statt `c814741f`). Start-Hash = `SLICE1_HASH` aus `src/siteHash.js`; er enthält jetzt `starthub=r1`. Sonst wie b619 (`KFB_SPLIT=1`, `--base=./`, private Assets nach README_PRIVATE_ASSETS).
2. **Smoke:** alle Punkte aus b619. Der Punkt Starthub-Auftakt gilt wieder: Kuppel halb im Boden, FB läuft heraus, die Kamera schwenkt hinter FB, danach Kolosseum und BlobCorp-Turm im Bild (Himmelsaugen sind raus). Zusätzlich die Bildzeit am Start notieren.
3. **Rückweg** wie in b619, beginnend mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md` (Was ist jetzt anders · Wo · Veröffentlicht · Wer macht als Nächstes was · Was Georg tun muss). Dazu Site-URL, Version, vorige Version als Rückweg, Smoke-Ergebnis mit 2–3 Standbildern. Bei rotem Smoke: Fehlertext und sofort zurück auf die vorige Version.
