# HUD_BESTAND_R1 · Index aller HUD-Bögen und -Teile

Stand 01.12.2026 · WS0-Unterstation · Auftrag Georg (V-2488, SOP Ast 1): „Badges, Racer-HUD-Elemente, Lade-/Füllbalken etc. → bitte alles indexieren … Wenn etwas fehlt: nichts sloppy basteln oder übermäßig/unregelmäßig skalieren, besser nachfragen und als Sammel-Auftrag ins Hub.“

**So benutzen:** Vor jeder HUD-Arbeit hier die Kategorie suchen (Abschnitt 2) und das Teil per ID nennen (`HB-<Set>-<Nr>/<teilname>`). Genaue Pixel-Lage (bbox), Farbe, Zustand und Schnittdatei stehen in `katalog_r1.json` (Schema `kfb.hud-bestand/1`). Bildübersicht: `KONTAKT_*.jpg` je Familie, `TEILEKARTE_*.jpg` mit Nummern je Bogen (Georg-Bögen und Washi-Rohbögen). Fehlt etwas → `LUECKEN.md` (Sammelauftrag), nicht selbst bauen.

**Regeln (gelten für alles hier):** Teile nie über Originalgröße und nie ungleichmäßig skalieren, nie nachzeichnen, kein 9-Slice über verzierte Teile, Fenster nur aus Ecken + kachelbaren Kanten (kfb-hud-hard-rules 21.11., WASHI_VORLAGEN.md). Gleiche Rolle = gleiche Größe. Freigegebene Teile (V-Nummer) haben Vorrang vor Kandidaten. Bilder bleiben privat (Dropbox, privater Zweig) – nie öffentliches GitHub/kayfabizarro.

**Zählung:** 266 Bögen/Teileordner in 50 Sets · 9 717 Teile im Katalog (davon 5 993 Fremd-Icon-Packs nur als Referenz, 536 Aqua-Kit, 131 neue Ausschnitte aus Georgs Bögen, 526 erkannte Teile auf den Washi-Rohbögen (davon 165 benannt)). Keine „nur online“-Platzhalter gefunden (alle Dropbox-Dateien lokal vorhanden).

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

## 3 · Sets (Familie, Status, Ort)

| Set | Titel | Familie | Status | Anzahl | MB | Ort | Inhalt |
|---|---|---|---|---|---|---|---|
| GB | Georg-Bögen 01.12.2026 | je Bogen (s. u.) | geliefert | 3 | 1.3 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01` | Drei neue Bögen von Georg: 01 Blanko-Knopfbetten (Sand, 18 Größen), 02 Washi-Panels/Tabs/Pillen/Schalter/Regler/Leisten/Wimpel/Porträtring, 03 Filz-Icons rund/eckig/Wimpel/Pille, Füllbalken inkl. Warnstreifen, Abzeichen, Fahnen inkl. Karo, Pfeile, Sprechblasen, Glocken. Teilekarten + Ausschnitte in diesem Ordner. |
| WR | Washi-Rohvorlagen washi_01–08 (Claude Design) | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | 8 | 21.9 | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw · privat: cd/hud-r10-modi @40cb9566 und cd/hud-r11-clay @258786c5 design/hud-washi/raw/ (blob-identisch geprüft); Dropbox-Kopien auch in KFB HUD R8 Kiesel Portraet/…/hud-washi/raw` | WASHI_VORLAGEN.md: 01 Wimpel/Fahnen/Anhänger/Symbole · 02 Kompass/Porträtrahmen/Marker · 03 Panels/Listen/Sprechblasen · 04 HUD-Set Funkgerät/Kompass/Minikarte/Leben-Fluff-Boost-Leisten · 05 Variante Blau/Rot mit Porträt-Dialogleiste · 06 Slotleisten 1–8, Tabs, Pillen, Formen, Quadrat-Knöpfe, Schalter an/aus, Regler · 07 Fortschritts-/Signalleisten, Drehregler, Laternen aus/an/leuchtend, Stern-Abzeichen 3 Stufen, Tacho, Ringanzeigen, Fadenkreuz · 08 Glyphen-Satz. |
| WI | Washi-Glyphen icons/ (aus washi_08) | Washi-Papercraft | in Gebrauch (hud-r6 k2w_*-Glyphen) | 30 | 1.1 | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/icons · privat: cd/hud-r11-clay design/hud-washi/icons/` | 30 Glyphen je 4 px Rand, Bogenmaßstab: play pause stop rewind forward menu gear volume mute shuffle repeat plus minus check close chev_l chev_r tri_up tri_down, grüne g_*, ring ring_dot ring_gold signal. |
| WP | KFB Washi Panels (25.11.) | Washi-Papercraft | geliefert | 18 | 46.6 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` | 18 Bögen Washi-Rahmen/Panels/Leisten in Creme mit Seigaiha/Wolken/Sonne; 16_26_* bunte Rahmen, Pillen, Knöpfe, Schalter, Regler, Laternen; 16_34_* inkl. Mediensteuer-Knopfreihen (Play/Pause/…), Listen, Chevrons, Ecken; 16_40_* große Fenster, Leisten, Ecken, Buch. |
| PA | KFB Paperart 06 HUD | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | 28 | 81.0 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` | 28 Bögen: 01 Washi-Basisteile, 02 Washi-Chat-Flyouts, Scrapbook-Rahmen, 2× Bastelpapier-Icon-Sheets (Haus ? Buch Pin Werkzeug Truhe Faust Stiefel Karte Stern Kompass Schloss Play Pause), Rahmen-/Leisten-/Wimpel-/Kompass-Bögen 20.11./21.11., Washi-UI-Elemente, Rahmen im Raster. |
| P5 | KFB Paper HUD 05 (PSD + Ebenen) | Washi-Papercraft (Leit-Serie) | in Gebrauch als Leit-Serie (HUD_CLAYBOUND_R1, REFERENZ_WASHI_1448) | 3 | 93.6 | `KFB Claymation Reference/KFB HUD Skins + UI` | Georgs Papier-HUD-PSD (versteckte Ebenen 38/40/23 = Leit-Serie), GvW-Gesamtbild, Papier-Vorlage R2. 30 Ebenen-Exporte im Ordner „KFB Paper HUD 05 GvW“ (Teil-Ebenen, je volle Bildfläche). |
| P5E | KFB Paper HUD 05 GvW – Ebenen-Exporte | Washi-Papercraft (Leit-Serie) | in Gebrauch (Leit-Serie) | 30 | 4.4 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paper HUD 05 GvW` | 30 Einzel-Ebenen auf voller Bildfläche (Lage = Position im HUD). |
| V5 | KFB HUD v5 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | 16 | 51.3 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` | 13 Papier-/Washi-Schnipsel- und Texturbögen (20.11.) + 3 Abenteuer-Spieloberflächen-Bögen in warmem Clay (Knöpfe, Leisten, Kompass, Pins, Icons, Fortschritt). |
| AQ | KFB Aqua Buttons + Ornamente | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | 10 | 19.4 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` | 10 Bögen (24.11.): Rahmen-Ringe, lange/breite Knöpfe in Cyan/Dunkel/Gold, Rundknöpfe, Schalter, Hebel, Ornamente (Wellen, Rohre, Anker), Stege. Zerlegt in hud_kit K1–K10. |
| AH | KFB Aqua HUD (Fensterrahmen) | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | 6 | 8.9 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` | 6 Glasfenster-Rahmen breit/lang/hoch/quadratisch mit Lampenkopf. |
| AK | AQUA_10 hud_kit (536 Teile) | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium) | 536 | 4.3 | `KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/teile` | kit.json: 536 Ausschnitte (IDs K1-01 … K10-31, T1–T6) mit Größe, Seitenverhältnis, Art (knopf-lang/-breit, rund, quadrat, ring, rahmen-*, leiste-schmal, steg, teil-hoch), Farbe (dunkel/gold/cyan), Glasfeld. Übersichtsbögen uebersicht_K*.png. |
| GT | GTA Aquarium Escape HUD + Startscreen | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | 47 | 82.3 | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` | Logos, Startscreen-Szenen, Neon-Panel-/Knopf-Bögen, Schleusen-/Bullaugen-Ringe mit Tastenfeld, Neon-Alphabet A–Z/a–z/ÄÖÜß, Neon-Ziffern 0–9 @ © # ! , ., Mediensteuer-Glyphen, Herz/Muschel/Warnschild-Icons, Bullaugen-Rundknöpfe. |
| GTP | AquaCareII Modular HUD PNG Pack (Einzelteile) | Aqua-Neon (flach) | geliefert | 101 | 1.6 | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` | 69 flache Sprites (Balken leer/Füllung aqua/koralle/gold, Blips, Klammer-Ecken, Knopf-Blanks rund/eckig/klein/primär/Alarm/Gold, Chip, Karte, Outline-Icons) + 32 Aquarium-Ausschnitte. |
| RS | Steampunk-Radio-Skin-Bögen (Reactor/Schleim/Hazard) | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | 17 | 33.0 | `KFB Claymation Reference/KFB HUD Skins + UI` | 18 Bögen im Ordner-Stamm: Rahmen + Leisten je Skin (05.11.), Radio-Leisten mit Lampenkopf, Zahnrad-Knöpfe, Steampunk-Pipeline-Baukasten, Gadget-Sticker-Set, Hazard-/Reaktor-/Schleim-Sprite-Sheets RGBA, Retro-Clay-Komponenten. |
| SI | KFB HUD skin + icons | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | 9 | 13.2 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` | 9 Bögen: Rund-/Rechteckrahmen je Skin, Anzeigen/Manometer/Kippschalter/Lampen/Rohre je Skin, Pfeil-/Medien-/Lautstärke-/Häkchen-/X-Glyphen je Skin. |
| RA | KFB HUD Radios | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | 6 | 10.3 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` | Radio-Leisten blau/schleim/hazard mit Rundknöpfen (Play Pause Skip Liste Ton Stumm X), Icon-State-Übersicht, Originale freigestellt (1×/2×). |
| RG | KFB Radio Standalone Glyphs R2 | Radio-Glyphen | in Gebrauch (V-1539/N-198 freigegeben, = 70_HUD/radio_glyphs_fixed_r2) | 202 | 12.1 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_Radio_Standalone_Glyphs_R2` | Freistehende Radio-Glyphen je Skin (hazard_yellow, reactor_blue, slime_green), fixed_cells, Gesamtbögen, Checker-QA, MANIFEST.json. |
| OR | KFB HUD Skin Ornaments R1 | Steampunk-Clay | in skins_r1 übernommen (in Gebrauch) | 113 | 4.9 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_HUD_Skin_Ornaments_R1` | Ornamente je Skin (Nieten, Rohre, Lampen, Schleimtropfen, Warnstreifen) als Einzelteile. |
| SB | KFB HUD Skins R1 Board (Paket) | Steampunk-Clay + Pergament | Paket-Kopie von 70_HUD/skins_r1/hud-skins (in Gebrauch) | 262 | 46.1 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Skins R1 Board/KFB_HUD_Skins_R1/hud-skins` | Segmente je Skin blue/slime/hazard/pergament: panel/, kit/, parts/, bar/, icons/, faces/; src/ src2/ mk/ Quellbögen, icons/v6. |
| PS | KFB Pergament/Stoff R1 | Pergament/Stoff | in Gebrauch (= 70_HUD/pergament_r1) | 38 | 6.2 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_PERGAMENT_STOFF_R1 · Duplikat: KFB_PERGAMENT_STOFF_R1 2/ und 2 ZIPs` | Bögen 01 Paletten 9-Slice (hell/mittel/dunkel), 02 Dialog-Unterdrittel, 03 Knöpfe eckig/rund (normal/hover/active/disabled), 04 Nähte/Leisten, 05 Stoff-Straße; parts/, previews/. |
| CH | KFB CleanHUD | Schiefer/Clean | geliefert | 2 | 3.0 | `KFB Claymation Reference/KFB HUD Skins + UI/KFB CleanHUD` | Minimalistisches Schiefer-HUD (Mediensteuer-Leiste, Leisten, Kacheln) und Radio-HUD mit Einstell-Zahnrad. |
| MK | MasterKit-Referenzen | Clay glatt (Orange/Kupfer) | Referenz für Master-Kit | 12 | 1.4 | `KFB Claymation Reference/KFB HUD Skins + UI/MasterKit-Referenzen` | fill, X, knob, panel, pill, pill_mid_on, pill_on, tab, tab_off, toggle_off, toggle_on, track. |
| GI | Gemeinsame Spiel-Icons | Clay glatt (Creme/Orange, braune Kontur) | in Gebrauch (= smooth_r2 i_* / glyph_base_*) | 40 | 1.4 | `KFB Claymation Reference/KFB HUD Skins + UI/Gemeinsame-Spiel-Icons` | 40 Icons: glyph_base_* (Boost, Tür rein/raus, Faust, Granate, Hand, Heilen, Sprung, Landen, Aufheben, Reden, Reisen), hero_* (Blaster, Bombe, Faust, Granate), i_* (back, backpack, cards, chat, check, chest, close, compass, hand, help, home, list, lock, map, mute, next, pause, play, prev, restart, settings, sound, vol_down, vol_up). |
| TC | HUD System R4 Toon Clay / R3 Pastel Clay (Sitzung 19.11.) | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | 13 | 31.6 | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19` | Toon-Bögen a1–c3: Rahmen, Funkgerät-Säulen, Sprechblasen, TACHO (148 km/h) + Temperatur-Säulen, Flügel-Embleme, Karo-Kappen, Kompass, Karte, Notizbuch, Rundknöpfe in 4 Farben; Pastel-Atlanten. |
| TCP | Toon/Pastel-Clay Einzelteile (hud-toon, hud-pastel, Mix-Icons) | Toon-Clay / Pastel-Clay | geliefert (Kandidaten) | 144 | 10.7 | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design` | hud-toon (77: Achteck, Eck-Knöpfe 4 Farben, Ecken, Embleme Blitz/Stern, Flügel, Funkhebel, Kappen, Karte, Kompass, Leisten, Papierstreifen, Plaketten …), hud-pastel (Rund-/Eckknöpfe, HP leer/Verlauf/voll, Tempo-Balken, Kompass, Radio-Kopf, Tags 3-teilig, Ring), Mix-Icons. |
| CS | Claymation-Scenes + HUD: Knet-UI-Bögen (03.11.) | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | 8 | 21.0 | `KFB Claymation Reference/KFB Claymation Scenes + HUD` | Knet-UI-Bögen mit FLUFFY!-Plakette: Leisten, Tabs, Pillen, Regler mit Knopf, Häkchen/X-Kästchen, Radio, Vorhang; 3D-Clay-Designsystem (Slots, Kacheln, Karten). Übrige Bilder im Ordner = Szenen/Dioramen (kein HUD). |
| CB | Claybound HUD+UI (Bildschirmfotos) | fremdes Spiel (playclaybound.com) | nur Referenz | 9 | 26.7 | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` | 9 Bildschirmfotos: Pause-Menü, Kapitelwahl, Einstellungen mit Reglern/Schaltern, Steuerung, Startbild. Nur Stil-/UX-Referenz, keine Teile. |
| CF | Claymation HUD+Fluffer: HUD-Anteil | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | 15 | 22.9 | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` | Knet-Icon-Bögen 03.11. (X ← ✓ ? Zahnrad Liste, Medien, Lautstärke, Karte, Kompass, Karten, Rucksack, Truhe, Schloss, Chat, Hand, Haus, Neustart; FLUFFY-Leisten), Clay-Zielerfassungs-Icons, Teal-Mini-Radio, Radios, Fluff-24-Zustände, MixedBag-HUD-Skins, Teal-/Reactor-9-Slice-Atlanten. |
| CFP | Teal-/Reactor-9-Slice-Skins + Fluff-Zustände (Einzelteile) | Steampunk-Clay (Teal/Reactor) | geliefert | 75 | 13.5 | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets · Duplikat: KFB_Teal_Vacuum_Tube_9Slice_Skin_R1 2/` | 9-Slice-Kacheln (Ecken, Kanten, Mitte), Panels 277×402 … 600×900, Radio-Säule, Kompositionen; 24 Fluff-Zustände. |
| MB | MixedBag HUD FAILS? | MixedBag-HUD (verworfen) | verworfen | 16 | 594.8 | `KFB Claymation Reference/MixedBag HUD FAILS?` | 16 ZIP-Stände R4–R14 + Three Skins R1 (04./05.11.). Von Georg als Fehlversuche markiert – nicht verwenden, nicht entpackt. |
| CD6 | Claude Design hud-r6/a (Kiesel-Knöpfe, Glyphen, Karten) | Kiesel (Pastel-Clay Salbei/Lachs) | in Gebrauch (= 70_HUD/kiesel_r1) | 96 | 4.2 | `KFB Claymation Reference/KFB Clean HUD v2/KFB_HUD_R7_SESSION_2026-11-29/design/hud-r6/a · privat: cd/hud-r10-modi + cd/hud-r11-clay design/hud-r6/a (153 Dateien); Dropbox R8/R9 je 135` | k2-Rundknöpfe Salbei (normal) / Lachs (_a aktiv): close gear left right list mute next pause play prev sound; g_*-Glyphen, Kompassrose, Richtungspfeil, Faust, Fuß, Herz, Held-Assets, i_bolt/cards/chest/jetpack/map/rocket/shield/sword, Almanach-Karten. |
| CD11 | Claude Design hud-r11/a (Betten, k2c/k2w, Ruf-Marker) | Kiesel + Clay-Bett + Washi | geliefert (R11 Diff 01.12.) | 38 | 1.7 | `KFB Claymation Reference/KFB HUD R11 Clay/KFB_HUD_R11_DIFF_2026-12-01/design/hud-r11/a · privat: cd/hud-r11-clay @258786c5 design/hud-r11/a (AUSSCHNITTE_R11.json, BETT_R11E.json)` | bed_l/m/r + bed_on_l/m/r (3-Teilung aus georg_01 Reihe 2 rechts, bed_on = Gelb #F6C654), k2c_left/right(_a), k2w_* (Glyphe 0,72 auf k2-Scheibe), i_close, leave_arrow, ruf_bang/check/close/q (aus washi_04/05). |
| CDA | Claude Design hud-assets-r1 / hud-portraet-r1 / Belege | Porträts/Fahrzeuge (3D-Renders) | in Gebrauch (portraets_r1, kiesel_r1 por_*/veh_*) | 82 | 30.8 | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design · privat: cd/hud-r10-modi design/hud-assets-r1, design/hud-portraet-r1; Dropbox R7/R8/R9-Pakete; Belege R10/R11 beleg/` | Fahrzeug-, NPC-, Outfit-, Jetpack-Renders für HUD-Porträts, Ganzkörper, Krone R1e. |
| X3 | Fremd-Icon-Packs (Wenrexa, skymon, Retro-Dungeon) | fremd (flach/Hologramm/ASCII) | nur Referenz | 5993 | 57.3 | `KFB Claymation Reference/KFB Claymation Scenes + HUD` | Wenrexa Hologramm-Interface + Skill-/Potion-/RPG-Icons (viele Größen/Farben), skymon weiße Icons (230+), Retro-Dungeon-ASCII. Nicht im KFB-Stil; holo_r1-Icons stammen teils hieraus. |
| P70-01 | 70_HUD/clay_kit_r1 | Clay glatt (Knet-Kit R1) | geliefert (ohne Code-Verweis) | 29 | 23.5 | `assets/private @cfaebc1b 70_HUD/clay_kit_r1/ · 28 Dateien versioniert` | Knet-Kit R1 aus 03.11.-Bögen: Panel, Tab, Pille, Regler, Schalter … |
| P70-02 | 70_HUD/clay_kit_r2 | Clay glatt (Knet-Kit R2, braune Kontur) | in Gebrauch (kfb-clay-kit.r2.json) | 21 | 2.9 | `assets/private @cfaebc1b 70_HUD/clay_kit_r2/ · 21 Dateien versioniert` | back, close (rund), Vorhang zu/auf, fill, FLUFFY, knob, panel, pill/_down/_on, plaque, radio/_glow, scroll, tab/_off, toggle_off/_on (Kästchen), track |
| P70-03 | 70_HUD/holo_r1 | Holo (Glas/Cyan) | nur lokal, unversioniert (src/private Arbeitsbaum, nicht in @cfaebc1b) | 33 | 0.1 | `nur ~/kfb-ws0/kfb-mvp/src/private/70_HUD/holo_r1/ (unversioniert)` | Glas-Kacheln/-Leisten, Balken bg/fg, Ring/_hover, Regler, 24 weiße Waffen-/Fähigkeits-Silhouetten |
| P70-04 | 70_HUD/kiesel_r1 | Kiesel (Pastel-Clay Salbei/Lachs) + Porträts/Fahrzeuge | in Gebrauch (HudKiesel, kieselAssets.js) | 73 | 2.5 | `assets/private @cfaebc1b 70_HUD/kiesel_r1/ · 73 Dateien versioniert` | k2w_* Rundknöpfe normal/_a, Glyphen, por_* (12 Porträts), veh_* (14 Fahrzeuge), jet_*, t_*, w_* |
| P70-05 | 70_HUD/papier_r1 | Papier (gerissenes Büttenpapier) | in Gebrauch (hud/minimal/papier.js) | 22 | 0.6 | `assets/private @cfaebc1b 70_HUD/papier_r1/ · 23 Dateien versioniert` | Almanach-Stapel, Betten Aktion/links/oben, Flicken, Flyouts, Karte/rund, Leiste, Nadeln, Porträt rund, Radio, Streifen, Tag, Wegpunkt |
| P70-06 | 70_HUD/pergament_r1 | Pergament/Stoff | in Gebrauch (pergament.css) | 12 | 0.1 | `assets/private @cfaebc1b 70_HUD/pergament_r1/ · 12 Dateien versioniert` | knopf_* und rund_* je normal/hover/active/disabled, leiste, palette dark/light/medium |
| P70-07 | 70_HUD/portraets_r1 | Porträts (3D) | in Gebrauch | 5 | 0.1 | `assets/private @cfaebc1b 70_HUD/portraets_r1/ · 6 Dateien versioniert` | Porträt-Renders (QUELLE.md) |
| P70-08 | 70_HUD/radio_glyphs_fixed_r2 | Radio-Glyphen | in Gebrauch (V-1539 freigegeben) | 99 | 9.7 | `assets/private @cfaebc1b 70_HUD/radio_glyphs_fixed_r2/ · 100 Dateien versioniert` | Glyphen je Skin hazard_yellow/reactor_blue/slime_green + sheets/, MANIFEST_FIXED.json |
| P70-09 | 70_HUD/radios_r1 | Radio (Steampunk-Clay) | nur lokal, unversioniert | 4 | 2.5 | `nur ~/kfb-ws0/kfb-mvp/src/private/70_HUD/radios_r1/ (unversioniert)` | radio_blue/hazard/slime.png + felder.json |
| P70-10 | 70_HUD/radios_r2 | Radio (Steampunk-Clay) | in Gebrauch (dc-radio) | 3 | 2.5 | `assets/private @cfaebc1b 70_HUD/radios_r2/ · 4 Dateien versioniert` | Radios + felder.json |
| P70-11 | 70_HUD/skins_r1 | Steampunk-Clay + Pergament (Skins R1) | in Gebrauch (hudSkinR1.js) | 313 | 52.1 | `assets/private @cfaebc1b 70_HUD/skins_r1/ · 343 Dateien versioniert` | hud-skins/ segments je Skin, src, src2, icons, 3d, lib, build |
| P70-12 | 70_HUD/skins_r1_kopfradio | Radio mit Lampenkopf | Kandidat – NICHT freigegeben (Georg 10.11.: „falsches Radio mit Lampe“) | 13 | 2.1 | `assets/private @cfaebc1b 70_HUD/skins_r1_kopfradio/ · 20 Dateien versioniert` | Kopfradio-Kandidat blue/slime/hazard; nie als Quelle nehmen |
| P70-13 | 70_HUD/smooth_r2 | Clay glatt (smooth R2) | in Gebrauch (kfb-hud-smooth.r2.json, hud-skins.r2.json) | 503 | 35.2 | `assets/private @cfaebc1b 70_HUD/smooth_r2/ · 505 Dateien versioniert` | i_* 24 Icons, r_* 22 Rundknöpfe, glyph_base_*, hero_*, fluff_* 6 Arten × ball/droplets/melt/splash/splat/squash, hudbar_* je Skin (bar/knob/open/panel), sk_*_r* Skin-Rundknöpfe (6 Skins × 22), sk_*_ui_bar, t_* Zielerfassung, title, panel/pill/plaque/radio |
| P70-14 | 70_HUD/washi_papercraft_r2 | Washi-Papercraft | nur Doku (keine Bilder: CHANGELOG, FAILURE_RECOVERY, SOURCE, TEST_REPORT) | 0 | 0.0 | `assets/private @cfaebc1b 70_HUD/washi_papercraft_r2/ · 4 Dateien versioniert` | — |
| P70-15 | 70_HUD/washi_r1 | Washi-Papercraft (Leit-Serie 1448) | in Gebrauch (hud/minimal/washi.js, washi_teile.r1.json) | 110 | 4.5 | `assets/private @cfaebc1b 70_HUD/washi_r1/ · 111 Dateien versioniert` | band_* Wegpunkt-Bänder 5 Farben, bar_track, Karten, chev2, fl0–5 Fluff-Kugeln, g_* Gesprächsköpfe, hp_*, mix_* (knopf/_an, lampe an/aus, pfeil, stern an/leer, tafel), pap_* (fluff, fuji, hp, kompass, okt, radiobar, rahmen, streifen, tempo, wp), pa06_fenster, tempo_leer0–6, w_* (pfeil auf/ab, portraitring, schalter an/aus, slot aktiv/leer, x, zahnrad), wp_*, x_* Held-Assets |
| P70-16 | 70_HUD/washi_r2 | Washi-Filz (Ausschnitte R3) | geliefert (WS0 R3, noch ohne Code-Verweis; @cfaebc1b) | 28 | 0.4 | `assets/private @cfaebc1b 70_HUD/washi_r2/ · 29 Dateien versioniert` | rb_* 8 Rundknöpfe (close down gear menu pause play refresh up), s_* Symbole (Bogenpfeil, Gürtel, Blitz, Chevron 2/3, Krone, Zyklus, Punkt(e), Herz, Lorbeer l/r, Rosette, Schild, Funkeln, Sterne, Flügelstern), sq_check/sq_close |

## 4 · Bögen einzeln (ID, Datei, Größe, Ort)

Teileordner stehen als `-00` mit Dateianzahl. Pfade relativ zu `~/Dropbox/CLAUDE/` bzw. privater Zweig.

| ID | Datei | Pixel | KB | Familie | Status | Ort |
|---|---|---|---|---|---|---|
| HB-GB-01 | georg_01_knopf_betten_blanko.webp | 1448×1086 | 347 | je Bogen (s. u.) | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01` |
| HB-GB-02 | georg_02_washi_panels_schalter_leisten.webp | 1500×1000 | 466 | je Bogen (s. u.) | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01` |
| HB-GB-03 | georg_03_icons_rund_eckig_wimpel_pille_badges_racer.webp | 1500×1000 | 491 | je Bogen (s. u.) | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Georg Boegen 2026-12-01` |
| HB-WR-01 | washi_01_wimpel_flaggen_anhaenger.png | 1448×1086 | 2863 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-02 | washi_02_kompass_rahmen_marker.png | 1448×1086 | 2625 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-03 | washi_03_panels_listen_sprechblasen.png | 1448×1086 | 2953 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-04 | washi_04_hud_set_radio_karte_leisten.png | 1536×1024 | 3773 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-05 | washi_05_hud_set_radio_portraetleiste.png | 1536×1024 | 2910 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-06 | washi_06_slotleisten_knoepfe_regler.png | 1448×1086 | 2863 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-07 | washi_07_anzeigen_drehregler_laternen.png | 1536×1024 | 2507 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WR-08 | washi_08_icons_freigestellt.png | 1448×1086 | 1451 | Washi-Papercraft | geliefert (Rohvorlage, Teile daraus in Gebrauch) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/raw` |
| HB-WI-00 | (Teileordner) | 30 Dateien | 1076 | Washi-Papercraft | in Gebrauch (hud-r6 k2w_*-Glyphen) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design/hud-washi/icons` |
| HB-WP-01 | ChatGPT-Bild 25. Nov. 2026, 16_26_25-1.png | 1536×1024 | 2328 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-02 | ChatGPT-Bild 25. Nov. 2026, 16_26_26-2.png | 1536×1024 | 2388 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-03 | ChatGPT-Bild 25. Nov. 2026, 16_26_27-3.png | 1536×1024 | 2560 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-04 | ChatGPT-Bild 25. Nov. 2026, 16_26_27-4.png | 1536×1024 | 2528 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-05 | ChatGPT-Bild 25. Nov. 2026, 16_26_28-5.png | 1536×1024 | 2707 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-06 | ChatGPT-Bild 25. Nov. 2026, 16_26_30-6.png | 1536×1024 | 2446 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-07 | ChatGPT-Bild 25. Nov. 2026, 16_34_42-1.png | 1448×1086 | 2333 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-08 | ChatGPT-Bild 25. Nov. 2026, 16_34_42-2.png | 1448×1086 | 2658 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-09 | ChatGPT-Bild 25. Nov. 2026, 16_34_43-3.png | 1448×1086 | 2338 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-10 | ChatGPT-Bild 25. Nov. 2026, 16_34_44-4.png | 1448×1086 | 2828 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-11 | ChatGPT-Bild 25. Nov. 2026, 16_34_45-5.png | 1448×1086 | 2599 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-12 | ChatGPT-Bild 25. Nov. 2026, 16_34_46-6.png | 1448×1086 | 2638 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-13 | ChatGPT-Bild 25. Nov. 2026, 16_40_04-1.png | 1448×1086 | 2572 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-14 | ChatGPT-Bild 25. Nov. 2026, 16_40_05-2.png | 1448×1086 | 3009 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-15 | ChatGPT-Bild 25. Nov. 2026, 16_40_06-3.png | 1448×1086 | 2191 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-16 | ChatGPT-Bild 25. Nov. 2026, 16_40_07-4.png | 1448×1086 | 2840 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-17 | ChatGPT-Bild 25. Nov. 2026, 16_40_07-5.png | 1448×1086 | 2808 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-WP-18 | ChatGPT-Bild 25. Nov. 2026, 16_40_08-6.png | 1448×1086 | 2810 | Washi-Papercraft | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Washi Panels` |
| HB-PA-01 | 01_WASHI_BASISTEILE.png | 2048×1536 | 1469 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-02 | 02_WASHI_CHAT_FLYOUTS.png | 2048×1536 | 1578 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-03 | Bunte Papier-UI-Rahmen im Scrapbook-Stil-3.png | 1536×1024 | 3098 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-04 | Buntes Bastelpapier-Icon-Sprite-Sheet-5 (1).png | 1536×1024 | 2565 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-05 | Buntes Bastelpapier-Icon-Sprite-Sheet-5.png | 1536×1024 | 2565 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-06 | ChatGPT-Bild 20. Nov. 2026, 06_33_08-1.png | 1448×1086 | 3408 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-07 | ChatGPT-Bild 20. Nov. 2026, 06_33_09-2.png | 1448×1086 | 3237 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-08 | ChatGPT-Bild 20. Nov. 2026, 06_33_09-3.png | 1448×1086 | 3330 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-09 | ChatGPT-Bild 20. Nov. 2026, 06_33_10-4.png | 1448×1086 | 3860 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-10 | ChatGPT-Bild 20. Nov. 2026, 06_33_11-5.png | 1448×1086 | 2921 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-11 | ChatGPT-Bild 20. Nov. 2026, 06_33_12-6.png | 1448×1086 | 2786 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-12 | ChatGPT-Bild 21. Nov. 2026, 17_20_31-1.png | 1448×1086 | 1988 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-13 | ChatGPT-Bild 21. Nov. 2026, 17_20_32-2.png | 1448×1086 | 2527 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-14 | Handgefertigte UI-Papieretiketten und Plaketten-4.png | 1536×1024 | 3170 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-15 | Handgemachte Papier-HUD-Panels-1.png | 1536×1024 | 3158 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-16 | Handgemachte Papier-UI-Elemente fürs HUD-2.png | 1536×1024 | 3137 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-17 | Handgemachte Washi-Papier-UI-Elemente-2 (1).png | 1536×1024 | 3074 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-18 | Handgemachte Washi-Papier-UI-Elemente-2.png | 1536×1024 | 3074 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-19 | Japanisch inspirierte Washi-Papier-UI-Panels-1 (1).png | 1536×1024 | 3051 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-20 | Japanisch inspirierte Washi-Papier-UI-Panels-1.png | 1536×1024 | 3051 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-21 | Japanische Washi-Papier-UI-Elemente-6 (1).png | 1536×1024 | 2971 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-22 | Japanische Washi-Papier-UI-Elemente-6.png | 1536×1024 | 2971 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-23 | Sechs dekorative Papierrahmen im Collage-Stil-3 (1).png | 1536×1024 | 3055 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-24 | Sechs dekorative Papierrahmen im Collage-Stil-3.png | 1536×1024 | 3055 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-25 | Washi-Papier-Collage UI-Elemente-6.png | 1536×1024 | 3018 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-26 | Washi-Papier-Rahmen im Raster-4 (1).png | 1536×1024 | 2947 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-27 | Washi-Papier-Rahmen im Raster-4.png | 1536×1024 | 2947 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-PA-28 | Washi-Papier-UI-Overlay-Sammlung-5.png | 1536×1024 | 3021 | Washi-Papercraft | teilweise in Gebrauch (Fensterrahmen Leit-Serie, washi_r1 pa06_fenster) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paperart 06 HUD` |
| HB-P5-01 | HUD_Papier_Vorlage_R2.psd | 3200×1800 | 26518 | Washi-Papercraft (Leit-Serie) | in Gebrauch als Leit-Serie (HUD_CLAYBOUND_R1, REFERENZ_WASHI_1448) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-P5-02 | KFB Paper HUD 05 GvW.png | 3508×2480 | 2949 | Washi-Papercraft (Leit-Serie) | in Gebrauch als Leit-Serie (HUD_CLAYBOUND_R1, REFERENZ_WASHI_1448) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-P5-03 | KFB Paper HUD 05.psd | 3508×2480 | 64098 | Washi-Papercraft (Leit-Serie) | in Gebrauch als Leit-Serie (HUD_CLAYBOUND_R1, REFERENZ_WASHI_1448) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-P5E-00 | (Teileordner) | 30 Dateien | 4378 | Washi-Papercraft (Leit-Serie) | in Gebrauch (Leit-Serie) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Paper HUD 05 GvW` |
| HB-V5-01 | ChatGPT-Bild 20. Nov. 2026, 03_17_31-1.png | 1536×1024 | 3002 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-02 | ChatGPT-Bild 20. Nov. 2026, 03_17_32-2.png | 1536×1024 | 2902 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-03 | ChatGPT-Bild 20. Nov. 2026, 03_17_34-3.png | 1536×1024 | 2969 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-04 | ChatGPT-Bild 20. Nov. 2026, 03_17_35-4.png | 1536×1024 | 2956 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-05 | ChatGPT-Bild 20. Nov. 2026, 03_17_36-5.png | 1536×1024 | 2782 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-06 | ChatGPT-Bild 20. Nov. 2026, 03_17_38-6.png | 1536×1024 | 2857 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-07 | Clay-Abenteuer-Spieloberflächen-Sprite-Sheet-2 (1).png | 1536×1024 | 3023 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-08 | Dreiteiliges Spiel-HUD-Iconset-3 (1).png | 1536×1024 | 3435 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-09 | Handgefertigte Spiel-UI-Symbolsammlung-1 (1).png | 1536×1024 | 3635 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-10 | Handgemachte Papierschnipsel auf Transparentem Hintergrund-1.png | 1536×1024 | 3353 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-11 | Handgemachte Papiertexturen-Atlas collage-5.png | 1536×1024 | 3500 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-12 | Handgemachtes Papiertexturen-Assetpaket-4.png | 1536×1024 | 3397 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-13 | Japanische Waschipapier-Sammlung-2.png | 1536×1024 | 3183 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-14 | Japanische Washi-Papiertexturen als Sprite-Atlas-3.png | 1536×1024 | 3394 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-15 | Sechs handgemachte Papier-Asset-Sammlungen-7.png | 1536×1024 | 3481 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-V5-16 | Vintage Washi-Papierlemente auf Transparentfolie-6.png | 1536×1024 | 3422 | Washi-/Papier-Texturen + Abenteuer-Clay-Icons | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD v5` |
| HB-AQ-01 | ChatGPT-Bild 24. Nov. 2026, 03_10_23-1.png | 1254×1254 | 1474 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-02 | ChatGPT-Bild 24. Nov. 2026, 03_10_24-2.png | 1254×1254 | 1604 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-03 | ChatGPT-Bild 24. Nov. 2026, 03_10_24-3.png | 1254×1254 | 1955 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-04 | ChatGPT-Bild 24. Nov. 2026, 03_10_25-4.png | 1254×1254 | 2208 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-05 | ChatGPT-Bild 24. Nov. 2026, 03_10_26-5.png | 1254×1254 | 1808 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-06 | ChatGPT-Bild 24. Nov. 2026, 05_46_53-1.png | 1254×1254 | 2118 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-07 | ChatGPT-Bild 24. Nov. 2026, 05_46_54-2.png | 1254×1254 | 1810 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-08 | ChatGPT-Bild 24. Nov. 2026, 05_46_55-3.png | 1254×1254 | 2054 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-09 | ChatGPT-Bild 24. Nov. 2026, 05_46_55-4.png | 1254×1254 | 2152 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AQ-10 | ChatGPT-Bild 24. Nov. 2026, 05_46_56-5.png | 1254×1254 | 2245 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium über AQUA_10 hud_kit) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua Buttons + Ornamente` |
| HB-AH-01 | ChatGPT-Bild 24. Nov. 2026, 03_00_56-1.png | 1672×941 | 1510 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AH-02 | ChatGPT-Bild 24. Nov. 2026, 03_00_58-2.png | 1672×941 | 1509 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AH-03 | ChatGPT-Bild 24. Nov. 2026, 03_00_59-3.png | 1916×821 | 1063 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AH-04 | ChatGPT-Bild 24. Nov. 2026, 03_01_01-4.png | 1448×1086 | 1393 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AH-05 | ChatGPT-Bild 24. Nov. 2026, 03_01_02-5.png | 1254×1254 | 1702 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AH-06 | ChatGPT-Bild 24. Nov. 2026, 03_01_04-6.png | 941×1672 | 1745 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (hud_kit T1–T6) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB Aqua HUD` |
| HB-AK-00 | (Teileordner) | 536 Dateien | 4348 | Aqua (Teal/Gold/Dunkel) | in Gebrauch (DC-Aquarium) | `KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/teile` |
| HB-GT-01 | 01_aquacity_bright.png | 1672×941 | 2634 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-02 | 01_blank_panels_buttons_bars.png | 1800×2870 | 376 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-03 | 01_logo_aquacare_ii_grand_theft_aqua.png | 471×347 | 233 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-04 | 02_icons_radar_layers_ornaments.png | 1560×2340 | 787 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-05 | 02_vice_nightlife.png | 1672×941 | 2631 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-06 | 03_manta_police_chase.png | 1672×941 | 2649 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-07 | 04_beta_build_paper_poster.png | 171×126 | 45 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-08 | 04_deepsea_industrial_heist.png | 1672×941 | 2677 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-09 | 05_luxury_casino_harbor.png | 1672×941 | 2818 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-10 | 33_kfb_beta_v09_aquarium_note.png | 98×111 | 23 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-11 | AquaCare II_ Grand Theft Aqua Assets-4.png | 1672×941 | 2878 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-12 | AquaCare II_ Unterwasser-Neonstadt-1.png | 1672×941 | 2851 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-13 | AquaCareII_Aquarium_plus_SeaCity_16x9.png | 1672×941 | 2510 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-14 | ChatGPT-Bild 21. Nov. 2026, 04_30_43-1.png | 1448×1086 | 1788 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-15 | ChatGPT-Bild 21. Nov. 2026, 04_30_44-2.png | 1254×1254 | 1854 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-16 | ChatGPT-Bild 21. Nov. 2026, 04_30_44-3.png | 1672×941 | 1300 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-17 | ChatGPT-Bild 21. Nov. 2026, 04_30_45-4.png | 1254×1254 | 1040 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-18 | ChatGPT-Bild 21. Nov. 2026, 04_30_46-5.png | 1254×1254 | 1022 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-19 | ChatGPT-Bild 21. Nov. 2026, 04_48_47-1.png | 1672×941 | 986 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-20 | ChatGPT-Bild 21. Nov. 2026, 04_48_48-2.png | 1254×1254 | 1805 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-21 | ChatGPT-Bild 21. Nov. 2026, 04_48_48-3.png | 1254×1254 | 1240 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-22 | ChatGPT-Bild 21. Nov. 2026, 04_48_49-4.png | 1254×1254 | 2257 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-23 | ChatGPT-Bild 21. Nov. 2026, 04_48_50-5.png | 1672×941 | 2333 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/MissingParts` |
| HB-GT-24 | 01_blank_panels_buttons_bars.png | 1800×2870 | 376 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/sprite_sheets` |
| HB-GT-25 | 02_icons_radar_layers_ornaments.png | 1560×2340 | 787 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/AquaCareII_Modular_HUD_PNG_Pack/sprite_sheets` |
| HB-GT-26 | AquaCare_ Neon-Unterwasserwelt 马会-2.png | 1672×941 | 3039 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-27 | ChatGPT-Bild 21. Nov. 2026, 03_52_56-1.png | 1448×1086 | 1625 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-28 | ChatGPT-Bild 21. Nov. 2026, 03_52_56-2.png | 1448×1086 | 1992 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-29 | ChatGPT-Bild 21. Nov. 2026, 03_52_57-3.png | 1448×1086 | 2338 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-30 | ChatGPT-Bild 21. Nov. 2026, 03_52_58-4.png | 1448×1086 | 2395 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-31 | ChatGPT-Bild 21. Nov. 2026, 03_53_09-1.png | 1672×941 | 2091 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-32 | ChatGPT-Bild 21. Nov. 2026, 03_53_10-2.png | 941×1672 | 2072 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-33 | ChatGPT-Bild 21. Nov. 2026, 03_53_11-3.png | 1448×1086 | 1304 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-34 | ChatGPT-Bild 21. Nov. 2026, 03_53_12-4.png | 1448×1086 | 2055 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-35 | AquaCare II HUD-Panelle im Unterwasserstil.png | 1254×1254 | 1562 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-36 | AquaCare II_ Unterwasser-Schleusenring-4.png | 1536×1024 | 2224 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-37 | AquaCare-Steampunk-Schleusentor-6.png | 1536×1024 | 2226 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-38 | ChatGPT-Bild 21. Nov. 2026, 08_08_06-1.png | 1254×1254 | 2118 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-39 | ChatGPT-Bild 21. Nov. 2026, 08_08_07-2.png | 1254×1254 | 1435 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-40 | ChatGPT-Bild 21. Nov. 2026, 08_08_08-3.png | 1254×1254 | 1890 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-41 | ChatGPT-Bild 21. Nov. 2026, 08_08_09-4.png | 1254×1254 | 1121 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-42 | Futuristisches U-Boot-Hatch mit Bedienfeld-2.png | 1536×1024 | 2212 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-43 | Glänzender Aqua-U-Boot-Kontrollring-3.png | 1312×1199 | 1750 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-44 | Glänzendes AquaCare-Tauchlukenmodul-1.png | 1312×1199 | 1583 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-45 | Steampunk-Cockpit mit Leuchtring-5.png | 1536×1024 | 2250 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen/DC KFB GTA HUD icons + schleusen` |
| HB-GT-46 | DocCheck im Unterwasserlabor-3.png | 1672×941 | 2565 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GT-47 | sprite_index.jpg | 1120×1800 | 543 | Aqua-Neon (GTA) | geliefert (DC-Aquarium Startscreen/HUD) | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-GTP-00 | (Teileordner) | 101 Dateien | 1587 | Aqua-Neon (flach) | geliefert | `KFB Claymation Reference/KFB Claymation Scenes + HUD/GTA aquarium escape HUD + Startscreen` |
| HB-RS-01 | ChatGPT-Bild 5. Nov. 2026, 14_57_02-1.png | 1254×1254 | 1406 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-02 | ChatGPT-Bild 5. Nov. 2026, 14_57_03-2.png | 1254×1254 | 1521 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-03 | ChatGPT-Bild 5. Nov. 2026, 14_57_04-3.png | 1254×1254 | 1383 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-04 | ChatGPT-Bild 5. Nov. 2026, 14_58_19-1.png | 1254×1254 | 1575 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-05 | ChatGPT-Bild 5. Nov. 2026, 14_58_22-2.png | 1254×1254 | 1743 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-06 | ChatGPT-Bild 5. Nov. 2026, 14_58_23-3.png | 1254×1254 | 1605 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-07 | Clay-Steampunk Pipeline HUD-Baukasten.png | 2172×724 | 2562 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-08 | Dreifaches Gadget-Sticker-Set-2.png | 1536×1024 | 2634 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-09 | Dreifaches Sci-Fi-UI im Clay-Stil-2.png | 1536×1024 | 2817 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-10 | Dreifaches Steampunk-Asset-Sheet_ Hazard, Reaktor und Schleim-1.png | 2172×724 | 3217 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-11 | Hazardgelbes 3D-Radio-UI-Sprite-Sheet.png | 1536×1024 | 2464 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-12 | Industrielles Hazard-Yellow HUD-Sprite-Set.png | 1254×1254 | 2177 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-13 | Reactor, Schleim und Gefahren-UI-Assets-1.png | 1536×1024 | 2803 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-14 | Retro Clay HUD UI Komponenten.png | 2172×724 | 2429 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-15 | hazard_yellow_SHEET_RGBA.png | 1536×1024 | 801 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-16 | reactor_blue_SHEET_RGBA.png | 1536×1024 | 939 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-RS-17 | slime_green_SHEET_RGBA.png | 1536×1024 | 912 | Steampunk-Clay (Reactor blau · Schleim grün · Hazard gelb) | Quelle von 70_HUD/skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI` |
| HB-SI-01 | ChatGPT-Bild 5. Nov. 2026, 19_22_16-1.png | 1254×1254 | 727 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-02 | ChatGPT-Bild 5. Nov. 2026, 19_22_18-2.png | 1254×1254 | 1101 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-03 | ChatGPT-Bild 5. Nov. 2026, 19_22_19-3.png | 1254×1254 | 768 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-04 | ChatGPT-Bild 5. Nov. 2026, 19_29_20-1.png | 1254×1254 | 1425 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-05 | ChatGPT-Bild 5. Nov. 2026, 19_29_22-2.png | 1254×1254 | 1309 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-06 | ChatGPT-Bild 5. Nov. 2026, 19_29_24-3.png | 1254×1254 | 1636 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-07 | ChatGPT-Bild 5. Nov. 2026, 19_35_37-1.png | 1254×1254 | 1513 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-08 | ChatGPT-Bild 5. Nov. 2026, 19_35_39-2.png | 1254×1254 | 1749 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-SI-09 | ChatGPT-Bild 5. Nov. 2026, 19_35_40-3.png | 1254×1254 | 2963 | Steampunk-Clay (Reactor/Schleim/Hazard) | Quelle von skins_r1 (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD skin + icons` |
| HB-RA-01 | ChatGPT-Bild 6. Nov. 2026, 00_09_04-1.png | 1448×1086 | 1782 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RA-02 | ChatGPT-Bild 6. Nov. 2026, 00_09_06-2.png | 1448×1086 | 1707 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RA-03 | ChatGPT-Bild 6. Nov. 2026, 00_09_07-3.png | 1448×1086 | 1218 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RA-04 | Drei Sci-Fi-Radio-Skins mit Icon-States.png | 2172×724 | 2355 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RA-05 | KFB_Radios_Original_Exakt_Transparent.png | 850×736 | 821 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RA-06 | KFB_Radios_Original_Exakt_Transparent_2x.png | 1700×1472 | 2432 | Radio (Steampunk-Clay) | Quelle von radios_r1/radios_r2 (radios_r2 in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Radios` |
| HB-RG-00 | (Teileordner) | 202 Dateien | 12124 | Radio-Glyphen | in Gebrauch (V-1539/N-198 freigegeben, = 70_HUD/radio_glyphs_fixed_r2) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_Radio_Standalone_Glyphs_R2` |
| HB-OR-00 | (Teileordner) | 113 Dateien | 4904 | Steampunk-Clay | in skins_r1 übernommen (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_HUD_Skin_Ornaments_R1` |
| HB-SB-00 | (Teileordner) | 262 Dateien | 46123 | Steampunk-Clay + Pergament | Paket-Kopie von 70_HUD/skins_r1/hud-skins (in Gebrauch) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB HUD Skins R1 Board/KFB_HUD_Skins_R1/hud-skins` |
| HB-PS-00 | (Teileordner) | 38 Dateien | 6151 | Pergament/Stoff | in Gebrauch (= 70_HUD/pergament_r1) | `KFB Claymation Reference/KFB HUD Skins + UI/KFB_PERGAMENT_STOFF_R1` |
| HB-CH-01 | Minimalistisches Spiel-HUD in Schieferblau und Cyan.png | 1536×1024 | 1174 | Schiefer/Clean | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB CleanHUD` |
| HB-CH-02 | Radio-HUD mit integriertem Einstellungsrad.png | 1536×1024 | 1793 | Schiefer/Clean | geliefert | `KFB Claymation Reference/KFB HUD Skins + UI/KFB CleanHUD` |
| HB-MK-00 | (Teileordner) | 12 Dateien | 1425 | Clay glatt (Orange/Kupfer) | Referenz für Master-Kit | `KFB Claymation Reference/KFB HUD Skins + UI/MasterKit-Referenzen` |
| HB-GI-00 | (Teileordner) | 40 Dateien | 1399 | Clay glatt (Creme/Orange, braune Kontur) | in Gebrauch (= smooth_r2 i_* / glyph_base_*) | `KFB Claymation Reference/KFB HUD Skins + UI/Gemeinsame-Spiel-Icons` |
| HB-TC-01 | 01_panels_container.png | 1536×1024 | 3008 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design/uploads/KFB_PASTEL_CLAY_HUD_MIX_R1/atlases` |
| HB-TC-02 | 02_alternative_panels.png | 1536×1024 | 2738 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design/uploads/KFB_PASTEL_CLAY_HUD_MIX_R1/atlases` |
| HB-TC-03 | 03_navigation_radio_almanac.png | 1536×1024 | 2801 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design/uploads/KFB_PASTEL_CLAY_HUD_MIX_R1/atlases` |
| HB-TC-04 | 04_radio_controls_icons.png | 1774×887 | 1445 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design/uploads/KFB_PASTEL_CLAY_HUD_MIX_R1/atlases` |
| HB-TC-05 | a1.png | 1448×1086 | 2519 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-06 | a2.png | 1448×1086 | 1999 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-07 | a3.png | 1448×1086 | 2645 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-08 | b1.png | 1448×1086 | 1915 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-09 | b2.png | 1448×1086 | 2114 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-10 | b3.png | 1448×1086 | 2254 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-11 | c1.png | 1448×1086 | 2590 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-12 | c2.png | 1448×1086 | 2647 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TC-13 | c3.png | 1448×1086 | 2898 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten R2–R4) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/quellen/toon-sheets` |
| HB-TCP-00 | (Teileordner) | 144 Dateien | 10733 | Toon-Clay / Pastel-Clay | geliefert (Kandidaten) | `KFB Claymation Reference/KFB HUD Skins + UI/HUD System R4 Toon Clay R3 Pastel Clay/KFB_HUD_R2-R4_SESSION_2026-11-19/design` |
| HB-CS-01 | 3D-Clay-Spiel-HUD-Designsystem.png | 1536×1024 | 2266 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-02 | Fluffige Claymation-UI-Elemente.png | 1536×1024 | 2695 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-03 | Fluffy-Knete-UI-Asset-Sammlung.png | 1536×1024 | 2523 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-04 | Handgefertigtes Clay-UI-Elemente-Set (1).png | 1536×1024 | 3056 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-05 | Handgefertigtes Clay-UI-Elemente-Set.png | 1536×1024 | 3056 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-06 | Handgeformtes Claymation-UI-Asset-Sheet.png | 1536×1024 | 2769 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-07 | KFB Clay-HUD-Elemente auf Transparenzraster-3.png | 2048×768 | 2055 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CS-08 | KFB Clay-UI-Atlas mit FLUFFY!-2.png | 1536×1024 | 2563 | Clay glatt (FLUFFY-Serie) | Quelle von smooth_r2 / clay_kit (in Gebrauch) | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-CB-01 | Bildschirmfoto 2026-11-14 um 06.11.41.png | 2624×1696 | 2937 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-02 | Bildschirmfoto 2026-11-14 um 06.13.05.png | 2624×1696 | 3408 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-03 | Bildschirmfoto 2026-11-14 um 06.19.29.png | 2622×1566 | 2390 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-04 | Bildschirmfoto 2026-11-14 um 06.19.57.png | 2618×1562 | 3807 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-05 | Bildschirmfoto 2026-11-14 um 06.20.36.png | 2616×1564 | 2355 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-06 | Bildschirmfoto 2026-11-14 um 06.20.53.png | 2624×1566 | 2429 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-07 | Bildschirmfoto 2026-11-14 um 06.21.16.png | 2616×1564 | 2657 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-08 | Bildschirmfoto 2026-11-14 um 06.22.30.png | 2610×1554 | 4040 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CB-09 | Bildschirmfoto 2026-11-14 um 06.22.43.png | 2622×1556 | 2623 | fremdes Spiel (playclaybound.com) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD/Claybound HUD+UI` |
| HB-CF-01 | ChatGPT-Bild 3. Nov. 2026, 15_41_51-1.png | 1448×1086 | 1653 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CF-02 | ChatGPT-Bild 3. Nov. 2026, 15_41_52-2.png | 1448×1086 | 1574 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CF-03 | ChatGPT-Bild 3. Nov. 2026, 15_42_12-1.png | 1448×1086 | 1972 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CF-04 | ChatGPT-Bild 3. Nov. 2026, 15_42_14-2.png | 1448×1086 | 1435 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CF-05 | Clay Targeting HUD Icon Set.png | 1536×1024 | 2163 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CF-06 | ChatGPT-Bild 4. Nov. 2026, 14_37_07-1.png | 1254×1254 | 1575 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB MixedBag Assets 05/KFB HUD skins` |
| HB-CF-07 | ChatGPT-Bild 4. Nov. 2026, 14_37_09-2.png | 1254×1254 | 1743 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB MixedBag Assets 05/KFB HUD skins` |
| HB-CF-08 | ChatGPT-Bild 4. Nov. 2026, 14_37_10-3.png | 1254×1254 | 1605 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB MixedBag Assets 05/KFB HUD skins` |
| HB-CF-09 | NINE_PIECE_ATLAS_RGBA.png | 343×471 | 205 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB MixedBag Assets 05/KFB_Reactor_Blue_9Slice_Skin_R1` |
| HB-CF-10 | Bunte 3D-Radio-UI-Sprite-Sammlung-2.png | 1536×1024 | 2340 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB Radios` |
| HB-CF-11 | Clay-Radio-UI-Sprite-Sheet-1.png | 1536×1024 | 2402 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB Radios` |
| HB-CF-12 | KFB_Fluff_States_Sheet_01.png | 1600×1128 | 1363 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB_Fluff_24_States_Game_Sprites` |
| HB-CF-13 | KFB_Fluff_States_Sheet_02.png | 1600×1128 | 1397 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB_Fluff_24_States_Game_Sprites` |
| HB-CF-14 | NINE_PIECE_ATLAS_RGBA.png | 333×458 | 184 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets/KFB_Teal_Vacuum_Tube_9Slice_Skin_R1` |
| HB-CF-15 | Teal-farbener Miniatur-Radioapparat FIXED.png | 724×2172 | 1301 | Clay glatt / Steampunk-Clay | geliefert (teils Quelle clay_kit_r2, Teal-Skin) | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-CFP-00 | (Teileordner) | 75 Dateien | 13501 | Steampunk-Clay (Teal/Reactor) | geliefert | `KFB Claymation Reference/KFB Claymation HUD+Fluffer+Doors+Scenelets` |
| HB-MB-01 | KFB_Claude_Design_Three_Skins_R1_2026-11-05.zip | — | 23887 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-02 | KFB_MixedBag_HUD_Action_Faces_R12_2026-11-05.zip | — | 6131 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-03 | KFB_MixedBag_HUD_Base_Glyphs_R5_2026-11-04.zip | — | 20626 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-04 | KFB_MixedBag_HUD_Base_Only_R8_2026-11-04.zip | — | 5580 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-05 | KFB_MixedBag_HUD_Complete_R14_2026-11-05.zip | — | 86573 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-06 | KFB_MixedBag_HUD_Contract_R4_2026-11-04.zip | — | 168993 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-07 | KFB_MixedBag_HUD_Cutter_Fix_R10_2026-11-05.zip | — | 39694 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-08 | KFB_MixedBag_HUD_Cutter_Fix_R11_2026-11-05.zip | — | 23295 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-09 | KFB_MixedBag_HUD_Retro_Pair_R3_1536_2026-11-04.zip | — | 12559 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-10 | KFB_MixedBag_HUD_Retro_Pilot_R1_2026-11-04.zip | — | 3895 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-11 | KFB_MixedBag_HUD_Retro_Pilot_R2_2048_2026-11-04.zip | — | 23786 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-12 | KFB_MixedBag_HUD_Retro_R15_Design_Review_2026-11-05.zip | — | 28614 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-13 | KFB_MixedBag_HUD_Retro_R16_Design_Review_2026-11-05.zip | — | 21576 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-14 | KFB_MixedBag_HUD_Slot_Bases_R7_288_2026-11-04.zip | — | 11213 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-15 | KFB_MixedBag_HUD_Slot_Faces_R13_2026-11-05.zip | — | 21270 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-MB-16 | KFB_MixedBag_HUD_Surfaces_R9_2026-11-04.zip | — | 97063 | MixedBag-HUD (verworfen) | verworfen | `KFB Claymation Reference/MixedBag HUD FAILS?` |
| HB-CD6-00 | (Teileordner) | 96 Dateien | 4205 | Kiesel (Pastel-Clay Salbei/Lachs) | in Gebrauch (= 70_HUD/kiesel_r1) | `KFB Claymation Reference/KFB Clean HUD v2/KFB_HUD_R7_SESSION_2026-11-29/design/hud-r6/a` |
| HB-CD11-00 | (Teileordner) | 38 Dateien | 1662 | Kiesel + Clay-Bett + Washi | geliefert (R11 Diff 01.12.) | `KFB Claymation Reference/KFB HUD R11 Clay/KFB_HUD_R11_DIFF_2026-12-01/design/hud-r11/a` |
| HB-CDA-00 | (Teileordner) | 82 Dateien | 30802 | Porträts/Fahrzeuge (3D-Renders) | in Gebrauch (portraets_r1, kiesel_r1 por_*/veh_*) | `KFB Claymation Reference/KFB HUD R9 Kiesel Backpack/KFB_HUD_R9_SESSION_2026-12-01/design` |
| HB-X3-00 | (Teileordner) | 5993 Dateien | 57291 | fremd (flach/Hologramm/ASCII) | nur Referenz | `KFB Claymation Reference/KFB Claymation Scenes + HUD` |
| HB-P70-01-00 | (Teileordner) | 29 Dateien | 23501 | Clay glatt (Knet-Kit R1) | geliefert (ohne Code-Verweis) | `assets/private @cfaebc1b 70_HUD/clay_kit_r1/` |
| HB-P70-02-00 | (Teileordner) | 21 Dateien | 2928 | Clay glatt (Knet-Kit R2, braune Kontur) | in Gebrauch (kfb-clay-kit.r2.json) | `assets/private @cfaebc1b 70_HUD/clay_kit_r2/` |
| HB-P70-03-00 | (Teileordner) | 33 Dateien | 89 | Holo (Glas/Cyan) | nur lokal, unversioniert (src/private Arbeitsbaum, nicht in @cfaebc1b) | `nur ~/kfb-ws0/kfb-mvp/src/private/70_HUD/holo_r1/ (unversioniert)` |
| HB-P70-04-00 | (Teileordner) | 73 Dateien | 2495 | Kiesel (Pastel-Clay Salbei/Lachs) + Porträts/Fahrzeuge | in Gebrauch (HudKiesel, kieselAssets.js) | `assets/private @cfaebc1b 70_HUD/kiesel_r1/` |
| HB-P70-05-00 | (Teileordner) | 22 Dateien | 629 | Papier (gerissenes Büttenpapier) | in Gebrauch (hud/minimal/papier.js) | `assets/private @cfaebc1b 70_HUD/papier_r1/` |
| HB-P70-06-00 | (Teileordner) | 12 Dateien | 55 | Pergament/Stoff | in Gebrauch (pergament.css) | `assets/private @cfaebc1b 70_HUD/pergament_r1/` |
| HB-P70-07-00 | (Teileordner) | 5 Dateien | 56 | Porträts (3D) | in Gebrauch | `assets/private @cfaebc1b 70_HUD/portraets_r1/` |
| HB-P70-08-00 | (Teileordner) | 99 Dateien | 9698 | Radio-Glyphen | in Gebrauch (V-1539 freigegeben) | `assets/private @cfaebc1b 70_HUD/radio_glyphs_fixed_r2/` |
| HB-P70-09-00 | (Teileordner) | 4 Dateien | 2546 | Radio (Steampunk-Clay) | nur lokal, unversioniert | `nur ~/kfb-ws0/kfb-mvp/src/private/70_HUD/radios_r1/ (unversioniert)` |
| HB-P70-10-00 | (Teileordner) | 3 Dateien | 2481 | Radio (Steampunk-Clay) | in Gebrauch (dc-radio) | `assets/private @cfaebc1b 70_HUD/radios_r2/` |
| HB-P70-11-00 | (Teileordner) | 313 Dateien | 52062 | Steampunk-Clay + Pergament (Skins R1) | in Gebrauch (hudSkinR1.js) | `assets/private @cfaebc1b 70_HUD/skins_r1/` |
| HB-P70-12-00 | (Teileordner) | 13 Dateien | 2116 | Radio mit Lampenkopf | Kandidat – NICHT freigegeben (Georg 10.11.: „falsches Radio mit Lampe“) | `assets/private @cfaebc1b 70_HUD/skins_r1_kopfradio/` |
| HB-P70-13-00 | (Teileordner) | 503 Dateien | 35211 | Clay glatt (smooth R2) | in Gebrauch (kfb-hud-smooth.r2.json, hud-skins.r2.json) | `assets/private @cfaebc1b 70_HUD/smooth_r2/` |
| HB-P70-14-00 | (Teileordner) | 0 Dateien | 6 | Washi-Papercraft | nur Doku (keine Bilder: CHANGELOG, FAILURE_RECOVERY, SOURCE, TEST_REPORT) | `assets/private @cfaebc1b 70_HUD/washi_papercraft_r2/` |
| HB-P70-15-00 | (Teileordner) | 110 Dateien | 4539 | Washi-Papercraft (Leit-Serie 1448) | in Gebrauch (hud/minimal/washi.js, washi_teile.r1.json) | `assets/private @cfaebc1b 70_HUD/washi_r1/` |
| HB-P70-16-00 | (Teileordner) | 28 Dateien | 372 | Washi-Filz (Ausschnitte R3) | geliefert (WS0 R3, noch ohne Code-Verweis; @cfaebc1b) | `assets/private @cfaebc1b 70_HUD/washi_r2/` |

## 5 · Spiel-Datentabellen `src/data/hud/*.json` (Stand merge/stamm-kandidat-2026-12-01b)

| Datei | Schema | Inhalt | verweist auf |
|---|---|---|---|
| dc-radio.r1.json | dc.radio-skin/1 | Radio-Skin: Bild, Glasfelder, Tastenfelder play/skip/liste/ton, Display-Schrift | radios_r2, icons/leiste.png |
| hud-motion.r1.json | kfb.hud-motion/1 | Cartoon-Deformer: Posen lift/icon/spin, Übergänge hover/press/release/out | alle HUD-Knöpfe |
| hud-runde.r1.json | kfb.hud-runde/1 | HUD-Runde r1: Leben (Kappe, Mulde, Bett, Füllung), Fluff, Laden | Washi/Papier-Teile |
| hud-screen.r1.json | kfb.hud-screen/1 | Bildschirm-Layout je Gruppe (Kartenhalter, Wegpunkt, Fluff, Zahnrad, Radio, Tempo, Aktion, Reise, Rucksack) | 70_HUD/* |
| hud-skins.r2.json | — | Skins retro/steam/teal/hazard, 48 Dateien, hudbar, Kontrast, Warnstreifen | smooth_r2 sk_*/hudbar_* |
| kfb-clay-kit.r2.json | kfb.clay-kit/1 | Knet-Kit r2 (V-1283/V-1286): panel tab pill track fill knob scroll toggle | 70_HUD/clay_kit_r2 |
| kfb-hud-smooth.r2.json | kfb.clay-kit/2 | Glatter HUD-Stil aus Georgs Bögen 03.11.: Teile, Ziel-Teile (cross, bull, scope, radar …) | 70_HUD/smooth_r2 |
| kiesel_talk_probe.r1.json | — | Prüfgespräch Gesprächskasten HudKiesel | kiesel_r1 |
| ladetexte.r1.json | kfb.ladetexte/1 | Ladetexte (EN) je Lade-Abschnitt | — |
| portraet_kiesel_r1.json | kfb-portraet-kiesel-r2 | Porträt-Ausschnitte für 12 Figuren | kiesel_r1 por_* |
| washi_teile.r1.json | kfb.hud-washi-teile/1 | Washi-Teile aus HUD_CLAYBOUND_R1 (ps 0,72), Teile mit Maßen, ohne_funktion-Liste | 70_HUD/washi_r1 |

Weitere HUD-Daten: `src/hud/hudFit.r14.json`, Aqua-Kit `KFB_HUB/30_DECISIONS/replies/AQUA_10/hud_kit/kit.json` (536 Teile), Washi-Schnittlisten `70_HUD/washi_r2/MANIFEST_washi_r2.json`, `cd/hud-r11-clay:design/hud-r11/a/AUSSCHNITTE_R11.json` + `BETT_R11E.json`.

## 6 · Hinweise

- **Verworfen:** HB-MB-* (MixedBag HUD FAILS?, 16 ZIPs) – nicht verwenden. **Nicht freigegeben:** HB-P70-12 skins_r1_kopfradio.
- **Nur Referenz:** HB-CB-* (Claybound-Bildschirmfotos, fremdes Spiel), HB-X3-00 (Fremd-Icon-Packs Wenrexa/skymon/Retro-Dungeon).
- **Duplikate:** KFB_PERGAMENT_STOFF_R1 2/ = KFB_PERGAMENT_STOFF_R1/; KFB_Teal_Vacuum_Tube_9Slice_Skin_R1 2/ = …R1/; HB-SB-00 = Paket-Kopie von 70_HUD/skins_r1/hud-skins; HB-GT-24/25 = HB-GT-02/04 (sprite_sheets-Kopie); Washi-Rohbögen in Dropbox R8 und R9 blob-gleich mit cd/hud-r10-modi/cd/hud-r11-clay; Paperart-Dateien mit „(1)“ sind Doppel.
- **Szenen ohne HUD** in „KFB Claymation Scenes + HUD“ und „KFB Claymation HUD+Fluffer+Doors+Scenelets“ (Dioramen, Tintenmonster, Truhen, Türen, Bühnen) sind nicht indexiert.
- **Neu erkannt, nicht geschnitten:** Teile `teil_r<Reihe>c<Spalte>` auf den Washi-Rohbögen haben bbox, aber noch keinen Namen/Ausschnitt; Nummern in `TEILEKARTE_washi_0X.jpg`.
- Kategorien im Katalog sind bei Dateiteilen aus dem Dateinamen abgeleitet (Feld `category`), bei Georgs Bögen und Washi-Handbenennung von Hand.
