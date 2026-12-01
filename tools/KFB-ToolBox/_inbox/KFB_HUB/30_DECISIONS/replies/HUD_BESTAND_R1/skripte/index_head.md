# HUD_BESTAND_R1 · Index aller HUD-Bögen und -Teile

Stand 01.12.2026 · WS0-Unterstation · Auftrag Georg (V-2488, SOP Ast 1): „Badges, Racer-HUD-Elemente, Lade-/Füllbalken etc. → bitte alles indexieren … Wenn etwas fehlt: nichts sloppy basteln oder übermäßig/unregelmäßig skalieren, besser nachfragen und als Sammel-Auftrag ins Hub.“

**So benutzen:** Vor jeder HUD-Arbeit hier die Kategorie suchen (Abschnitt 2) und das Teil per ID nennen (`HB-<Set>-<Nr>/<teilname>`). Genaue Pixel-Lage (bbox), Farbe, Zustand und Schnittdatei stehen in `katalog_r1.json` (Schema `kfb.hud-bestand/1`). Bildübersicht: `KONTAKT_*.jpg` je Familie, `TEILEKARTE_*.jpg` mit Nummern je Bogen (Georg-Bögen und Washi-Rohbögen). Fehlt etwas → `LUECKEN.md` (Sammelauftrag), nicht selbst bauen.

**Regeln (gelten für alles hier):** Teile nie über Originalgröße und nie ungleichmäßig skalieren, nie nachzeichnen, kein 9-Slice über verzierte Teile, Fenster nur aus Ecken + kachelbaren Kanten (kfb-hud-hard-rules 21.11., WASHI_VORLAGEN.md). Gleiche Rolle = gleiche Größe. Freigegebene Teile (V-Nummer) haben Vorrang vor Kandidaten. Bilder bleiben privat (Dropbox, privater Zweig) – nie öffentliches GitHub/kayfabizarro.

**Zählung:** 266 Bögen/Teileordner in 50 Sets · 9 717 Teile im Katalog (davon 5 993 Fremd-Icon-Packs nur als Referenz, 536 Aqua-Kit, 131 neue Ausschnitte aus Georgs Bögen, 431 erkannte Teile auf den Washi-Rohbögen). Keine „nur online“-Platzhalter gefunden (alle Dropbox-Dateien lokal vorhanden).

**Wo was liegt:**
- Dropbox: `~/Dropbox/CLAUDE/KFB Claymation Reference/…` (Ordner je Set unten).
- Privater Teil des Spiels: `assets/private` @`cfaebc1b` (= Remote-Stand 01.12.), Ordner `70_HUD/*`. Achtung: der lokale Verweis `origin/assets/private` in `~/kfb-ws0/kfb-mvp` steht noch auf `6a71b1e0` (ohne `kiesel_r1` und `washi_r2`); `holo_r1` und `radios_r1` liegen nur unversioniert im Arbeitsbaum `~/kfb-ws0/kfb-mvp/src/private/70_HUD/`.
- Claude-Design-Pakete: privat `cd/hud-r10-modi` @`40cb9566`, `cd/hud-r11-clay` @`258786c5` (design/hud-washi, hud-r11/a, hud-r6/a, hud-assets-r1, hud-portraet-r1); Dropbox-Kopien in `KFB Clean HUD v2` (R7), `KFB HUD R8/R9/R10/R11`.
- Spiel-Datentabellen: `src/data/hud/*.json` (Stand `merge/stamm-kandidat-2026-12-01b`), Abschnitt 5.
- Neue Ausschnitte dieser Inventur: `~/kfb-ws0/hud-bestand-r1-wt/src/private/70_HUD/bestand_r1/` (georg_01 18 · georg_02 46 · georg_03 67, `MANIFEST_bestand_r1.json` mit Bogen, bbox, Schnittmaß, sha256). WS0 übernimmt sie nach `assets/private`.

---

## 1 · Georgs neue Bögen vom 01.12. auf einen Blick

| ID | Datei | Familie | Inhalt (Teilenamen im Katalog) |
|---|---|---|---|
| HB-GB-01 | georg_01_knopf_betten_blanko.webp (1448×1086) | Clay-Bett, Sand | 18 Blanko-Textbetten `bett_r<Reihe>c<Spalte>`; Reihe 2 rechts (`bett_r2c2`, 858×95) ist schon als `bed_l/m/r` + `bed_on_*` in hud-r11 in Gebrauch (BETT_R11E.json). |
| HB-GB-02 | georg_02_washi_panels_schalter_leisten.webp (1500×1000) | Washi-Papercraft | 46 Teile: 3 Panels, 3 Leisten + Kerbband, 6 Tabs (Bogen/Kerbe × blau/gelb/koralle), Wolkenrand-Panel, 4 große + 2 kleine Pillen, 4 Schalter (alle Knopf rechts), Regler mit Wolkenknopf, 9 Blanko-Knöpfe (rund/Blume/eckig × 3 Farben), 2 Zackensterne, Wolke, Farbpunkt-Leiste, Boost-Blitzbalken, Herz-Lebensbalken, Wimpelkette 5, Seil, 3 große Panels, Porträtring mit Wolke. |
| HB-GB-03 | georg_03_icons_rund_eckig_wimpel_pille_badges_racer.webp (1500×1000) | Washi-Filz | 67 Teile: je 10 rund/eckig (✓ ✗ ↻ ⚙ i ? ★ ♥ 👍 👎), 10 Wimpel (✓ ✗ ! i ? ★ ♥ 💔 👍 👎), 8 Pillen, 5 Füllbalken (grün/rot/gelb/blau/Warnstreifen), 3 Rosetten, Lorbeerkranz, Pokal, Medaille, 3 Schilde (✓ ✗ !), Fahne rot, Zielflagge Karo, 6 eckige Pfeile (← → ▲ ▼ » «), Bogenpfeil, Download, Upload, 2 Sprechblasen (… !), Glocke, Glocke mit Punkt. |

Alle 131 Teile sind sauber freigestellt ausgeschnitten (4 px Rand, Bogenmaßstab, Nachbarn transparent). Nummern-Karten: `TEILEKARTE_georg_01/02/03.jpg`.

---

## 2 · Bedarf → beste vorhandene Teile

Reihenfolge je Zeile: zuerst die Familie des aktuellen Spiel-HUD (Washi/Filz und Kiesel), dann Alternativen. „in Gebrauch“ = im Spielcode verwiesen. IDs ohne Teilname = ganzer Bogen/Ordner.

### 2.1 Text-Knopfbetten (Größen)
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Blanko-Bett für Text, klein | HB-GB-01/bett_r1c1 … r1c6 (Höhe 81–82; Breite 92 · 133 · 191 · 233 · 256 · 329) | HB-GB-02/pille_klein_blau, pille_klein_koralle; washi_06 Pillenreihe (HB-WR-06) |
| Blanko-Bett mittel/lang | HB-GB-01/bett_r2c1 (450×95), bett_r2c2 (858×95, **in Gebrauch** als hud-r11 bed_l/m/r, bed_on gelb), bett_r3c1 (1371×95), bett_r6c1 (1372×115) | HB-GB-02/leiste_rahmen_blau, leiste_wolke_links, leiste_rahmen_gelb_wolke; pille_gross_blau/gelb/koralle/grau |
| Blanko-Bett hoch (2-zeilig / Kachel) | HB-GB-01/bett_r4c1 … r4c4 (153×152 · 236×142 · 336×143 · 533×157), bett_r5c1 … r5c4 (113×132 · 268×133 · 356×154 · 551×151) | HB-GB-02/eckig_blau/koralle/gelb |
| Kiesel-Bett (aktuelles Kiesel-HUD) | HB-CD11-00/bed_l, bed_m, bed_r, bed_on_l/m/r | — |
| Clay glatt | HB-P70-13/pill, pill_on, pill_mid_on, plaque · HB-P70-02/pill, pill_on, pill_down, plaque | HB-MK-00 pill/pill_on |
| Aqua | HB-AK-00 Art `knopf-lang` (121) / `knopf-breit` (116), Glasfeld in kit.json | — |
| Pergament | HB-P70-06/leiste, knopf_normal/hover/active/disabled | HB-PS-00 03_KNOEPFE |

### 2.2 Runde Icon-Knöpfe
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Rund mit Glyphe, Filz | HB-GB-03/rund_check_gruen, rund_x_rot, rund_refresh_blau, rund_zahnrad_blau, rund_info_blau, rund_frage_lila, rund_stern_gelb, rund_herz_rot, rund_daumen_hoch_gruen, rund_daumen_runter_braun | — |
| Rund Washi (Radio/Medien) | HB-P70-16/rb_play, rb_pause, rb_refresh, rb_close, rb_menu, rb_gear, rb_up, rb_down (aus washi_04) | HB-WP Bögen 16_34_* (Mediensteuer-Reihen) |
| Rund Kiesel normal/aktiv (**in Gebrauch**) | HB-P70-04/k2w_* mit Glyphe close · gear · left · right · list · mute · next · pause · play · prev · sound (Salbei = normal, `_a` = aktiv, Lachs) | HB-CD11-00/k2c_left/right(_a) |
| Rund blanko | HB-GB-02/rund_blau, rund_gelb, rund_koralle, blume_blau/koralle/gelb | HB-P70-06/rund_normal/hover/active/disabled; HB-TCP-00/btn_rund_* |
| Clay glatt | HB-P70-13/r_* (22: back backpack cards chat check chest close compass hand help home list lock map …) | Steampunk-Skins: HB-P70-13/sk_<skin>_r* (6 Skins × 22) |
| Aqua | HB-AK-00 Art `rund` (81), HB-GT-22 Bullaugen-Rundknöpfe | — |

### 2.3 Eckige Icon-Knöpfe
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Eckig mit Glyphe, Filz | HB-GB-03/eckig_* (10 wie rund), pfeil_links, pfeil_rechts, pfeil_hoch, pfeil_runter, doppelpfeil_vor, doppelpfeil_zurueck, pfeil_bogen, download, upload | HB-P70-16/sq_check, sq_close |
| Eckig Washi (Steuerung) | HB-WR-06/eckig_chevron_links, eckig_chevron_rechts, eckig_doppelchevron_links/rechts, eckig_x, eckig_check, eckig_plus, eckig_minus, eckig_chevron_hoch, eckig_chevron_runter, eckig_aufklappen, eckig_zuklappen, eckig_menu, eckig_liste | HB-PA-04/05 Bastelpapier-Icons |
| Eckig blanko | HB-GB-02/eckig_blau, eckig_koralle, eckig_gelb | HB-P70-06/knopf_* (4 Zustände); HB-TCP-00/eck_blau/creme/gelb/lachs; HB-P70-15/w_slot_aktiv, w_slot_leer |
| Aqua | HB-AK-00 Art `quadrat` (61) | — |

### 2.4 Wimpel / Bänder
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Wimpel mit Glyphe | HB-GB-03/wimpel_check_gruen, wimpel_x_rot, wimpel_ausruf_gelb, wimpel_info_blau, wimpel_frage_lila, wimpel_stern_gelb, wimpel_herz_rot, wimpel_herz_gebrochen_rot, wimpel_daumen_hoch_gruen, wimpel_daumen_runter_braun | — |
| Wimpelkette / Deko | HB-GB-02/wimpelkette_5, band_kerbe; HB-WR-01/wimpelkette_6 + 6 große, 6 kleine Wimpel, Fahnen am Stab, Bänder | HB-WR-01/anhaenger_koralle/gelb/blau |
| Wegpunkt-Bänder (**in Gebrauch**, 5er-Satz) | HB-P70-15/band_blau, band_gelb, band_gruen, band_koralle, band_rot, band_almanach; wp_* | — |

### 2.5 Pillen
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Pille mit Glyphe | HB-GB-03/pille_check_gruen, pille_x_rot, pille_refresh_blau, pille_zahnrad_braun, pille_info_blau, pille_frage_lila, pille_stern_gelb, pille_herz_rot | — |
| Pille blanko | HB-GB-02/pille_gross_blau/gelb/koralle/grau, pille_klein_blau/koralle | HB-WR-06 Pillenreihe (6), HB-P70-15/mix_knopf, mix_knopf_an |
| Clay glatt an/aus | HB-P70-13/pill, pill_on, pill_mid_on; HB-P70-02/pill, pill_on, pill_down | HB-MK-00 |

### 2.6 An/Aus-Schalter (Farbpaare, gespiegelt)
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Echtes Paar aus/an, Washi | HB-WR-06/schalter_aus_grau (Knopf links) + schalter_an_gruen (Knopf rechts) | HB-P70-15/w_schalter_aus, w_schalter_an (**in Gebrauch**) |
| Häkchen-Kästchen | HB-WR-06/kaestchen_leer, kaestchen_check | HB-P70-02/toggle_off, toggle_on (Clay, Kästchen) |
| Farbige Schalter Washi | HB-GB-02/schalter_blau, schalter_koralle, schalter_gelb, schalter_grau — **alle vier Knopf rechts, keine gespiegelte Aus-Stellung auf dem Bogen** → LUECKEN L3 | — |
| Clay glatt | HB-MK-00/toggle_off, toggle_on | Aqua: HB-AQ-04, HB-AQ-10 (Schalter, Hebel) |

### 2.7 Regler
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Schieberegler waagrecht | HB-GB-02/regler_wolkenknopf; HB-WR-06/regler_blumenknopf, regler_rautenknopf, regler_punkte | HB-P70-02/track + fill + knob; HB-MK-00/track, fill, knob |
| Schieberegler senkrecht | HB-WR-06/regler_senkrecht_1, regler_senkrecht_2 | HB-P70-02/scroll |
| Drehregler | HB-WR-07/drehregler_wolke, drehregler_sonne, drehregler_rund, drehregler_sechseck | — |
| Holo | HB-P70-03/regler, balken_bg/fg | — |

### 2.8 Füll- und Ladebalken
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Füllbalken Filz (Füllung fest eingemalt) | HB-GB-03/balken_gruen, balken_rot, balken_gelb, balken_blau, balken_warnstreifen | — |
| Leben / Boost / Fluff Washi | HB-GB-02/balken_herz_leben, balken_blitz_boost, leiste_farbpunkte; HB-WR-04/balken_herz_leben, balken_blitz_boost, leiste_fluffkugeln_6 | HB-P70-15/pap_hp, pap_tempo, pap_fluff (**in Gebrauch**) |
| Balken leer + voll (für echte Füllung) | HB-P70-15/hp_leer + hp_gelb/hp_gruen, tempo_leer0–6, bar_track/bar_track_h (**in Gebrauch**) | HB-TCP-00/hp_leer, hp_verlauf, hp_voll, tempo_verlauf, tempo_voll; HB-GTP-00/bar_blank_short/wide + bar_fill_aqua/coral/gold |
| Lade-/Signal-/Segmentbalken | HB-WR-07/balken_signal_stufen, balken_segmente_12, balken_schraffur, balken_4_segmente, balken_verlauf, balken_pillen_8 | Ringanzeigen HB-WR-07/ringanzeige_1, ringanzeige_2 |
| Skin-Leisten Steampunk | HB-P70-13/hudbar_<skin>_bar/knob/open/panel (retro steam teal hazard blue slime) | HB-P70-11 segments/*/bar |

### 2.9 Racer-HUD
| Bedarf | Beste Teile | Alternativen / Lücke |
|---|---|---|
| Tacho | HB-WR-07/tacho (Washi, Nadel), HB-WR-07/signal_panel | HB-TC-08 (toon b1.png: 2 Tachos „148 km/h“ + Temperatur-Säulen, Toon-Clay) |
| Boost | HB-GB-02/balken_blitz_boost, HB-WR-04/balken_blitz_boost | HB-GI-00/glyph_base_boost (Glyphe) |
| Runde (Lap) | — | **Lücke L1/L4** (keine Ziffern/Zähler im Washi-/Filz-Stil) |
| Platz (Position) | — | **Lücke L4** |
| Countdown 3-2-1-Los | — | **Lücke L1/L4**; nur Aqua-Neon-Ziffern 0–9 (HB-GT-40) in fremder Familie |
| Ziel / Start | HB-GB-03/fahne_karo, fahne_rot | HB-TCP-00/kappe_schach (Karo-Kappe) |
| Fortschritt Strecke | HB-WR-07/ringanzeige_1/2, balken_* | — |

### 2.10 Abzeichen / Erfolge
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Rosette, Medaille, Pokal, Lorbeer | HB-GB-03/rosette_stern_gelb, rosette_stern_blau, rosette_stern_rot, medaille_stern, pokal, lorbeerkranz | HB-P70-16/s_rosette, s_laurel_l, s_laurel_r |
| Schilde | HB-GB-03/schild_check_gruen, schild_x_rot, schild_ausruf_gelb | HB-P70-16/s_shield (blanko) |
| Stern-Abzeichen in Stufen | HB-WR-07/stern_abzeichen_leer, stern_abzeichen_an, stern_abzeichen_leuchtend | HB-P70-15/mix_star_leer, mix_star_an (**in Gebrauch**) |
| Gürtel, Krone, Flügelstern | HB-P70-16/s_belt, s_crown, s_wings_star | HB-TCP-00/emblem_blitz, emblem_stern, kappe_stern |
| Zackenstern blanko | HB-GB-02/stern_zacken_koralle, stern_zacken_gelb | — |

### 2.11 Rahmen, Panels, Dialogboxen
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Panel/Fenster Washi | HB-GB-02/panel_wolke_seigaiha, panel_sonnenstrahl, panel_wolke_rechts, panel_wolkenrand, panel_gross_wolke_seigaiha, panel_rahmen_ecken, panel_wolke_sonne | HB-WR-07/panel_wolke_sonne, panel_gross_kerben; HB-WR-04/panel_gross_sonne, checkliste, karte_fuji; HB-WP-01…18; HB-PA-* |
| Fensterrahmen Leit-Serie (**in Gebrauch**) | HB-P70-15/pa06_fenster, pap_rahmen (Paperart 06) | HB-P5-03 PSD-Ebenen (KFB Paper HUD 05.psd) |
| Dialog-/Gesprächsleiste | HB-WR-05 (Porträt-Dialogleiste, Blau/Rot) | HB-PS-00 02_DIALOG_UNTERDRITTEL; HB-PA-02 Chat-Flyouts; HB-P70-05/flyout, flyout2 |
| Fenster aus Ecken + Kanten (9-Teile) | HB-CFP-00 Teal tile_11…33, Reactor 9-Slice; HB-PS-00 01_PALETTEN_9SLICE | HB-WR-06 Ecken (rechts oben), HB-TCP-00/ecke_* |
| Aqua | HB-AH-01…06, HB-AK-00 `rahmen-*` | HB-GT-35 |

### 2.12 Porträtrahmen
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Rund Washi | HB-GB-02/ring_portraet_wolke; HB-P70-15/w_portraitring (**in Gebrauch**) | HB-WR-02 (runde + eckige Porträtrahmen) |
| Papier | HB-P70-05/portrait_rund, rund_klein | HB-TCP-00/ring_frei |
| Aqua | HB-AK-00 `ring` (14), HB-GT-36/43/44 Schleusenringe | — |
| Porträt-Bilder selbst | HB-P70-04/por_* (12), HB-P70-07 (5) | HB-CDA-00 |

### 2.13 Tabs (Reiter)
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Washi | HB-GB-02/tab_bogen_blau, tab_bogen_gelb, tab_bogen_koralle, tab_kerbe_blau, tab_kerbe_gelb, tab_kerbe_koralle | HB-WR-06/tab_reihe_3, tab_reihe_3b |
| Clay | HB-P70-02/tab, tab_off; HB-P70-13 (tab in kfb-hud-smooth.r2.json) | HB-MK-00/tab, tab_off; HB-TCP-00/tab_creme |

### 2.14 Chevrons / Pfeile
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Aufklapp-Chevron (Expand) | HB-WR-06/rund_chevron_runter, rund_chevron_hoch, rund_doppelchevron_runter/hoch, eckig_chevron_runter, eckig_aufklappen, eckig_zuklappen | HB-P70-16/rb_down, rb_up; HB-P70-15/w_pfeil_ab, w_pfeil_auf |
| Freie Glyphen Washi | HB-WR-08/chev_l, chev_r, tri_up, tri_down, g_* (grün) (**in Gebrauch** als k2w-Glyphen) | HB-WR-01/s_tri_hoch, s_tri_runter, s_tri_links, s_tri_rechts, s_pfeil_rechts, leave_arrow |
| Eckig Filz | HB-GB-03/pfeil_links, pfeil_rechts, pfeil_hoch, pfeil_runter, doppelpfeil_vor, doppelpfeil_zurueck, pfeil_bogen | HB-WR-06/eckig_chevron_* |
| Mehrfach-Chevron / Bogenpfeil | HB-P70-16/s_chev2, s_chev3, s_arrow_curved, s_cycle | HB-WR-04/chevron_1–3, bogenpfeil_blau, bogenpfeil_rot, pfeil_zurueck |

### 2.15 Schließen-X (freistehend, V-1317/V-1324)
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| X freistehend Washi | HB-WR-08/close (Washi-Glyphe) | HB-WR-01/s_x_frei (rotes Filz-X, freistehend, noch kein Ausschnitt) |
| X freistehend Clay | HB-P70-13/i_close (**in Gebrauch**), HB-CD11-00/i_close | HB-MK-00/icons_menu_close |
| Nicht nehmen | X im Kreis/Kachel/Wimpel/Pille/Schild (HB-GB-03/rund_x_rot usw.) widerspricht V-1317 für Schließen – nur als Bewertungs-/Fehler-Symbol verwenden | — |

### 2.16 Sprechblasen
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Filz | HB-GB-03/sprechblase_punkte, sprechblase_ausruf | — |
| Washi | HB-WR-04/sprechblase_zacken, sprechblase_wolke, sprechblase_rund; HB-WR-03 (Sprechblasen-Bogen) | HB-PA-02 Chat-Flyouts |
| Toon/Clay | HB-TC-07 (a3), HB-TC-10 (b3) | HB-GI-00/i_chat, glyph_base_talk |

### 2.17 Benachrichtigungen
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Glocke / neu | HB-GB-03/glocke, glocke_punkt | — |
| Hinweis-Marker | HB-CD11-00/ruf_bang, ruf_q, ruf_check, ruf_close; HB-WR-04/pin_* (6) | HB-GB-03/wimpel_ausruf_gelb, schild_ausruf_gelb |
| Lampe aus/an/leuchtend | HB-WR-07/laterne_aus, laterne_an, laterne_leuchtend | HB-P70-15/mix_lampe_an, mix_lampe_aus |

### 2.18 Kompass / Karte
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Kompass | HB-WR-04/kompass; HB-P70-15/pap_kompass (**in Gebrauch**) | HB-WR-02 Kompassrosen; HB-CD6-00/compass_rose, direction_arrow |
| Minikarte | HB-WR-04/minikarte (Minimap nur im Innenfeld, kein CSS-Ring) | HB-TCP-00/karte, kompass |
| Kartenpins | HB-WR-04/pin_stern, ruf_bang, ruf_q, pin_totenkopf, pin_fahne, pin_haus | HB-P70-15/pap_wp |

### 2.19 Radio
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Freigegebenes Kopf-Radio (V-1539/N-198) | HB-P70-08 radio_glyphs_fixed_r2 (freistehende Glyphen oben rechts) | HB-RG-00 (Dropbox-Quelle) |
| Radio-Leiste | HB-P70-10 radios_r2 (dc-radio.r1.json) | HB-RA-01…06; HB-P70-15/pap_radiobar, pap_radiobar_v |
| Washi-Funkgerät | HB-WR-04/funkgeraet; HB-WR-05 | HB-TCP-00/radio_kopf, radio_leiste_ohne_kopf |
| Nicht nehmen | HB-P70-12 skins_r1_kopfradio (Kandidat mit Lampe, von Georg 10.11. abgelehnt) | — |

### 2.20 Aktionsleisten (Slots) – Zusatz
| Bedarf | Beste Teile | Alternativen |
|---|---|---|
| Slotleiste 1–n | HB-WR-06/slotleiste_1 … slotleiste_6, slotleiste_lang | HB-WR-04/slotleiste_8_pfeile, slotleiste_3_eckig, slotleiste_3_sechseck, slotleiste_3_rund |

---
