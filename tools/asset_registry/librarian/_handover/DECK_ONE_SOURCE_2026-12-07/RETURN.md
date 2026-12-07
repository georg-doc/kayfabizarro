FÜR GEORG
1. Was ist jetzt anders: Dungeon Crawler mit 56 Karten ist im Katalogentwurf; Seite 9 ist als waagerechte Viererreihe erfasst und wird in der Karten-Vorschau entsprechend zugeschnitten.
2. Wo: Zweig `data/decks-eine-quelle-r1`, Entwurfs-PR #489.
3. Veröffentlicht: nein; keine Site-Veröffentlichung und kein Merge.
4. Wer macht als Nächstes was: WSA klärt die von WS0 genannten 35 Decks gegen die Druck-PDFs. Die verfügbare Bestandsliste vom 03.12. nennt noch 41 Decks; genaue 07.12.-Auswahl ist nicht in dieser Liste enthalten.
5. Was Georg tun muss: nichts; die Nachfrage nach dem Pfad der 35er-Liste läuft.

# Decks: Druckabgleich R1 · Arbeitsstand 07.12.2026

## Belege und Grenzen

- Quelle Dungeon: `media/kfb/PLATO_S_KAYFABE_DUNGEON_CRAWLER_-_ADD_web.pdf.json` und das gleichnamige Web-PDF auf `kayfabizarro/main` @4060fd3. Die 56 Nummern wurden mit den PDF-Seitenbildern per OCR abgeglichen; Seite 9 (Karten 29–32) zusätzlich visuell. Karte 15 und 28 wurden wegen gestörter OCR-Titel getrennt gelesen. Es wurde kein Kartentext geändert.
- Register: `registry/assets/v1/decks` enthält nun 131 Decks und 7.041 Karten. Das deckeigene `cardGrid` legt für Seite 9 4 Spalten und 1 Zeile fest; die übrigen Seiten bleiben 2×2.
- Prüfung: AR3-Unit-Tests und `deck-grid.test.mjs` grün; `git diff --check` grün. Der volle Asset-Registry-Bau wurde lokal wegen des großen, absichtlich nur teilweise ausgecheckten 3D-Archivs nicht erneut ausgeführt.
- Der frühere WS0-Bericht `docs/verfuegbarkeit-r1/decks_main.csv` auf `ws0/verfuegbarkeit-r1` zählt 41 Decks / 760 Textabweichungen gegen den damaligen Druckstand. Das ist ein Befund vom 03.12., **keine bestätigte 35er-Liste für den Auftrag vom 07.12.** Weder dieser Vergleich noch der alte Korrekturzweig wurden als neuer Druckwortlaut übernommen.

## Vorläufige Deck-Liste aus dem älteren Befund

Die Zahl ist die damalige Anzahl abweichender Karten. Für jeden Eintrag ist die erneute Sichtung gegen das Druck-PDF offen.

| Deck | Alter Befund: Karten | Status 07.12. |
|---|---:|---|
| `1001_kayfabe_nights` | 3 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `ai_kayfabe` | 50 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `anti_rules_toolkit` | 6 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `big_bad_brain_wrestling` | 6 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `brain_flipper_image_spots` | 40 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `cinematic_kayfabizarro_2` | 32 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `cosmic_grift_dark_journalism` | 5 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `ignore_dystopia` | 6 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `dream_wrestling_with_kayfabe_freud` | 2 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `frizzlebob_s_ego_mania_narcissist` | 34 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `frizzlebob_s_kayfabizarro_kompendium_elender_wic` | 11 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `frizzlebob_s_mission_control` | 46 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `help_i_am_a_human` | 1 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `human_nature_uncut_hilfe_ich_bin_ein_mensch` | 8 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kosmik_kayfabizarro_sci_fi_space_opera` | 5 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kayfabizarro_monomyth_mayhem` | 36 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kayfabizarro_philosophy` | 49 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kayfabizarro_pulitzer_punk` | 19 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `reality_redrawn` | 8 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kayfabizarro_siege_tower_wall_siege_kampaigns` | 2 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `kreative_kayfab_creative_hero_journey` | 52 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `museum_of_modern_mess` | 1 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `nibelungen_booster_pack_design` | 16 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `pharaoh_piledriver` | 10 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `romantic_kayfabe` | 16 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `sonic_warfare_music_history_01` | 1 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `saboteur_sketchbook_medicine_history_psyops_add_` | 49 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `secret_spy_suplexes` | 4 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `suppressed_book_deck` | 3 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `symphonic_savagery` | 24 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_bards_barnyard_beatdown` | 4 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_biology_of_rebellion_hilfe_ich_bin_ein_mensc` | 7 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_carnival_of_unsolved_problems_therapy` | 48 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_kayfabe_crucible_coming_of_age` | 2 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_kayfabe_money_trail_9_11` | 6 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_kayfabizarro_manifesto_cover_up` | 4 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `the_move_id` | 7 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `uncle_frizzlebob_s_tragic_flaws_shakespeare` | 56 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `trust_and_betrayal` | 54 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `unspoken_systems_kayfabizarro_meta_deck_01` | 1 | Noch offen: 07.12.-Auswahl und Drucksichtung |
| `woad_and_warriors` | 26 | Noch offen: 07.12.-Auswahl und Drucksichtung |
