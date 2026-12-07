FÜR GEORG
1. Was ist jetzt anders: Dungeon Crawler ist mit 56 Karten im Register; Seite 9 hat ein eigenes 1×4-Raster. Zusätzlich sind 595 am unveränderten Druck-PDF belegte Textkorrekturen in 35 Deckdateien als Kandidat übernommen. Alte Werte und Quellenverweise bleiben je Karte erhalten.
2. Wo: Zweig `data/decks-eine-quelle-r1`, [Entwurfs-PR #489](https://github.com/georg-doc/kayfabizarro/pull/489), [kartenweise Prüfliste](print-audit.r1.json).
3. Veröffentlicht: nein; kein Merge und keine neue Site-Veröffentlichung.
4. Wer macht als Nächstes was: WSA/WS0 klären 181 weiterhin ungesicherte Kartenfälle gegen die Druckseiten. 36 weitere Karten passen im OCR exakt zum früheren Druckstand, sind aber zur manuellen Kontrolle noch nicht übernommen. Die alte Bestandsliste zählt 41 Decks, WS0s neue Angabe lautet 35; die genaue 07.12.-Auswahl fehlt weiterhin.
5. Was Georg tun muss: nichts; die Nachfrage nach der 35er-Liste läuft.

# Eine Quelle für Decktexte · Prüfstand 07.12.2026

## Methode und Grenzen

- Ausgang: `media/kfb/index.json` und die dort genannten Web-PDFs und Karten-JSONs. Außer dem neuen Dungeon-PDF sind die PDFs seit dem dokumentierten Druckabgleich @0c20db91 bytegleich. Die 595 Änderungen stammen ausschließlich aus Karten mit individuellem `textSource.method=visual-check` und ohne `printTypo` oder offenen `print`-Block. `cardNamePrint` erhält die Druckschreibweise statt der späteren Titel-Kapitalisierung. Vorwerte stehen in `jsonLegacy`.
- Dungeon Crawler: PDF ohne Textebene; Karten 1–56 per Bild-OCR verglichen, Seite 9 und die OCR-Störfälle #15/#28 zusätzlich visuell. Das Register enthält 131 Decks und 7.041 Karten; Karten 29–32 nutzen Seite 9 als waagerechte Viererreihe.
- Noch offen: 106 Karten ohne individuellen visuellen Altbeleg (davon 36 per OCR sehr gut bestätigt, aber nicht eingetragen), 102 Karten mit Drucktypografie, die nicht stillschweigend geglättet wird, und 9 Karten ohne passende Nummer im alten Druck-Pin. Das ergibt 217 offene Kartenfälle. Nicht lesbare oder unklare Schrift bleibt offen; es wurde nichts erfunden.
- Tests: AR3-Unit-Tests und `deck-grid.test.mjs` grün; `git diff --check` grün; JSON-Index und Kartenanzahl geprüft. Der vollständige Asset-Registry-Bau ist lokal wegen des absichtlich nur teilweise ausgecheckten 3D-Bestands nicht gelaufen. Die PR bleibt Entwurf.

## Befund je Deck

Die Spalte „alter Befund“ stammt aus [WS0s Bestandsliste vom 03.12.](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/ws0/verfuegbarkeit-r1/docs/verfuegbarkeit-r1/decks_main.csv) und bezeichnet damals abweichende Karten gegen den Spiel-Druckstand. „Übernommen“ zählt jetzt einzeln am Druckbild belegte Korrekturen. Die verbleibenden Fälle stehen mit Kartennummer und Grund im [Prüfbogen](print-audit.r1.json).

| Deck | Alter Befund | Übernommen | OCR-Kandidaten | Weiter offen |
|---|---:|---:|---:|---:|
| `1001_kayfabe_nights` | 3 | 4 | 0 | 0 |
| `ai_kayfabe` | 50 | 41 | 0 | 10 |
| `anti_rules_toolkit` | 6 | 0 | 1 | 6 |
| `big_bad_brain_wrestling` | 6 | 4 | 1 | 1 |
| `brain_flipper_image_spots` | 40 | 42 | 0 | 1 |
| `cinematic_kayfabizarro_2` | 32 | 34 | 0 | 1 |
| `cosmic_grift_dark_journalism` | 5 | 0 | 0 | 5 |
| `ignore_dystopia` | 6 | 6 | 0 | 0 |
| `dream_wrestling_with_kayfabe_freud` | 2 | 1 | 0 | 1 |
| `frizzlebob_s_ego_mania_narcissist` | 34 | 0 | 19 | 30 |
| `frizzlebob_s_kayfabizarro_kompendium_elender_wic` | 11 | 8 | 0 | 3 |
| `frizzlebob_s_mission_control` | 46 | 0 | 14 | 42 |
| `help_i_am_a_human` | 1 | 0 | 0 | 1 |
| `human_nature_uncut_hilfe_ich_bin_ein_mensch` | 8 | 10 | 0 | 0 |
| `kosmik_kayfabizarro_sci_fi_space_opera` | 5 | 2 | 0 | 3 |
| `kayfabizarro_monomyth_mayhem` | 36 | 31 | 0 | 5 |
| `kayfabizarro_philosophy` | 49 | 49 | 0 | 1 |
| `kayfabizarro_pulitzer_punk` | 19 | 15 | 0 | 4 |
| `reality_redrawn` | 8 | 1 | 0 | 7 |
| `kayfabizarro_siege_tower_wall_siege_kampaigns` | 2 | 2 | 0 | 0 |
| `kreative_kayfab_creative_hero_journey` | 52 | 52 | 0 | 0 |
| `museum_of_modern_mess` | 1 | 1 | 0 | 0 |
| `nibelungen_booster_pack_design` | 16 | 14 | 0 | 3 |
| `pharaoh_piledriver` | 10 | 3 | 0 | 7 |
| `romantic_kayfabe` | 16 | 18 | 0 | 1 |
| `sonic_warfare_music_history_01` | 1 | 2 | 0 | 0 |
| `saboteur_sketchbook_medicine_history_psyops_add_` | 49 | 32 | 0 | 17 |
| `secret_spy_suplexes` | 4 | 3 | 0 | 1 |
| `suppressed_book_deck` | 3 | 4 | 0 | 0 |
| `symphonic_savagery` | 24 | 24 | 0 | 3 |
| `the_bards_barnyard_beatdown` | 4 | 4 | 0 | 0 |
| `the_biology_of_rebellion_hilfe_ich_bin_ein_mensc` | 7 | 9 | 0 | 0 |
| `the_carnival_of_unsolved_problems_therapy` | 48 | 30 | 0 | 18 |
| `the_kayfabe_crucible_coming_of_age` | 2 | 1 | 0 | 1 |
| `the_kayfabe_money_trail_9_11` | 6 | 5 | 0 | 1 |
| `the_kayfabizarro_manifesto_cover_up` | 4 | 5 | 0 | 0 |
| `the_move_id` | 7 | 6 | 0 | 1 |
| `uncle_frizzlebob_s_tragic_flaws_shakespeare` | 56 | 49 | 0 | 7 |
| `trust_and_betrayal` | 54 | 54 | 0 | 0 |
| `unspoken_systems_kayfabizarro_meta_deck_01` | 1 | 0 | 1 | 0 |
| `woad_and_warriors` | 26 | 29 | 0 | 0 |
