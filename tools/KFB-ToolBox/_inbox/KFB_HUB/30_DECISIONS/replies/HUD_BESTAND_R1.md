# HUD_BESTAND_R1 · Rückgabe

## FÜR GEORG

**1 · Was ist jetzt anders**
Alle HUD-Bögen und -Teile, die wir haben, stehen in einem einzigen Verzeichnis: 266 Bögen/Teileordner in 50 Sets, 9 717 Teile mit Familie, Status (in Gebrauch / geliefert / nur Referenz / verworfen) und Fundort. Für jede HUD-Aufgabe gibt es eine Tabelle „Bedarf → bestes vorhandenes Teil“ (Knopfbetten, runde/eckige Knöpfe, Wimpel, Pillen, Schalter, Regler, Füllbalken, Racer-HUD, Abzeichen, Rahmen, Porträtrahmen, Tabs, Pfeile, Schließen-X, Sprechblasen, Glocken, Kompass/Karte, Radio). Deine drei Bögen vom 01.12. sind vollständig erfasst und alle 131 Teile sauber ausgeschnitten (Originalgröße, nichts skaliert, nichts nachgezeichnet).

**2 · Wo**
- Verzeichnis: `KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/INDEX.md`
- Bilder zum Durchblättern: `KONTAKT_A … H_*.jpg` (je Familie) und `TEILEKARTE_georg_01/02/03.jpg`, `TEILEKARTE_washi_01…08.jpg` (jedes Teil mit Nummer)
- Lückenliste mit Sammelauftrag: `HUD_BESTAND_R1/LUECKEN.md`
- Maschinenliste für die Stationen: `HUD_BESTAND_R1/katalog_r1.json`
- Ausschnitte deiner Bögen (privat, noch nicht im Spiel): `~/kfb-ws0/hud-bestand-r1-wt/src/private/70_HUD/bestand_r1/`

**3 · Veröffentlicht**
Nichts. Alles bleibt privat (Dropbox und lokaler privater Ordner), kein Push, kein öffentliches GitHub, nichts auf kayfabizarro.

**4 · Wer macht als Nächstes was**
- WS0 übernimmt die 131 Ausschnitte nach `assets/private 70_HUD/bestand_r1/` und nennt HUD-Teile ab jetzt nur noch mit Bogen + ID aus dem Index.
- Jede HUD-Station schaut vor dem Bauen in `INDEX.md` Abschnitt 2; fehlt etwas, kommt es in den Sammelauftrag statt gebastelt zu werden.
- Der Sammelauftrag (LUECKEN.md) geht als eine Hub-Karte an dich.

**5 · Was Georg tun muss**
Nur den Sammelauftrag freigeben, drei Bildfragen:
- Sollen Antwort-Nummern 1–3, Ziffern für Runde/Platz/Countdown und die Tastenkappen (Esc, Leertaste, Y, I) im Filz-Look deines Icon-Bogens kommen? (Gibt es bisher nirgends.)
- Deine vier farbigen Schalter auf dem Washi-Bogen stehen alle auf „an“ (Knopf rechts). Brauchst du sie auch in „aus“, oder reicht das graue/grüne Schalterpaar aus dem Washi-Rohbogen 06?
- Aufklapp-Pfeil und freistehendes Schließen-X gibt es schon im Washi-Look. Reicht das, oder sollen sie zusätzlich im Filz-Look kommen?

---

## Für die Stationen (Technik)

**Erzeugt (alles in `KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/`):**
- `INDEX.md` – Abschnitt 1 Georg-Bögen, 2 Bedarfstabellen (2.1–2.20), 3 Sets, 4 Bögen einzeln, 5 Datentabellen `src/data/hud/*.json`, 6 Hinweise (verworfen, nur Referenz, Duplikate).
- `katalog_r1.json` – Schema `kfb.hud-bestand/1`: `sets` (50), `boegen` (266), `teile` (9 717) mit `sheet`, `bbox` [x,y,w,h] in Bogenpixeln, `category`, `colour`, `state`, `file` (vorhandene Schnittdatei mit Präfix `assets/private:` / `lokal-unversioniert:` / `cd/<branch>:` / `bestand_r1:`).
- `KONTAKT_A_georg_boegen … H_referenz_fremd.jpg` (8 Familien), `TEILEKARTE_georg_0[1-3].jpg`, `TEILEKARTE_washi_0[1-8].jpg`.
- `LUECKEN.md` – L1–L7 geprüft gegen georg_03 und alle Bögen, ein Sammelauftrag (Familie Washi-Filz, Teile, Zustände).

**Ausschnitte:** `~/kfb-ws0/hud-bestand-r1-wt/src/private/70_HUD/bestand_r1/` (kein Git): georg_01 18, georg_02 46, georg_03 67 PNG, `MANIFEST_bestand_r1.json` (Bogen, HB-ID, bbox Kern, Schnittmaß, sha256 – alle 131 nachgeprüft), README.md. 4 px Rand, Bogenmaßstab, Nachbarteile im Rand transparent, Bogen-Schleier alpha ≤ 12 → 0, Schattenhof ≤ 10 px. Alle 131 als sauber geprüft (keine sichtbare Berührung mit Nachbarn). `~/kfb-ws0/kfb-mvp/src/private` nicht angefasst.

**Befunde nebenbei:**
- `assets/private` steht auf dem Remote bei `cfaebc1b` (mit `kiesel_r1`, `washi_r2`); der lokale Verweis `origin/assets/private` in kfb-mvp zeigt noch auf `6a71b1e0` (ohne beide Ordner). `holo_r1` und `radios_r1` liegen nur unversioniert im Arbeitsbaum `src/private/70_HUD/`.
- `washi_r2` hat noch keinen Code-Verweis auf `merge/stamm-kandidat-2026-12-01b`.
- georg_01 Reihe 2 rechts ist dieselbe Vorlage wie `BETT_R11E.json` (Upload grafik-2220e43a.png) → bed_l/m/r schon in Gebrauch.
- Keine Dropbox-Datei war „nur online“; nichts heruntergeladen. Für `cd/hud-r11-clay` nur Bäume nachgeholt (blob:none).
- Washi-Rohbögen: 526 Teile erkannt, 165 benannt (inkl. aller 30 Glyphen aus washi_08 per Bildabgleich, washi_r2- und R11-Ausschnitte per bbox); der Rest steht als `teil_r<Reihe>c<Spalte>` mit bbox im Katalog.

**Skripte:** `HUD_BESTAND_R1/skripte/` (build.py erzeugt Katalog, Ausschnitte, Teilekarten; contact.py Kontaktbögen; gen_index.py INDEX.md). build.py erwartet `hud_tree.txt` = `git ls-tree -r --long cfaebc1b 70_HUD` neben sich (Kopie: hud_tree_cfaebc1b.txt) und schreibt in den Scratch-Pfad – vor erneutem Lauf Pfade prüfen.
