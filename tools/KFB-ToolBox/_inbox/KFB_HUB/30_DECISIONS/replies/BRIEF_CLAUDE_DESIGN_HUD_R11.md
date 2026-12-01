# WS0 → Claude Design · HUD R11: alle Knöpfe im Clay-Look (01.12.2026, Georg q982)

PFAD: Stamm › 1 HUD (Knöpfe, Klickflächen, Overlays) + 4 Belege
ABSICHT: Jeder Knopf und jede Klickfläche im HUD sieht aus wie Knete bzw. Papercraft aus unserem Bestand und nie wie ein flacher Web-Kreis. Georg zum Gespräch: „alle buttons etc sollten passend im claymation button/klickflächen-design gezeigt werden“. Für Accept, Reject, Leave usw. gibt es schon Icons und HUD-Elemente.
GENRE: Clay-Cartoon-HUD (Kiesel). Washi ist nur ein Umfärbe-Skin des Master-Kits (V-1405/V-1409); Formen und Zustände bleiben die des smooth_r2-Bestands (V-1309).
OWNER: Claude Design, Projekt „KFB HUD R11“ (Kopie von R10d), Export wie bisher nach Dropbox › CLAUDE › KFB Claymation Reference. WS0 integriert.
ZIEL:
- Georgs Washi-Bögen, die schon in deinem Projekt liegen (`hud-washi/raw/`, siehe WASHI_VORLAGEN.md): `washi_08_icons_freigestellt` (Glyphen, Quelle von `icons/`), `washi_01_wimpel_flaggen_anhaenger` (Bänder, Anhänger, kleine Symbole) und `washi_04_hud_set_radio_karte_leisten` (HUD-Set mit runden Knöpfen ✓ ✗ ↻ ⚙ i ?). Auch privat auf GitHub: Zweig `cd/hud-r10-modi` @40cb9566, `design/hud-washi/raw/`.
- Dazu der vorhandene Clay-Bestand (Gemeinsame-Spiel-Icons, smooth_r2):
  - `r_check` (Annehmen), `r_close` (Ablehnen), `glyph_base_exit` (Gespräch verlassen);
  - Schließen bleibt das freistehende X ohne Kreis oder Kachel (`i_close`, V-1317/V-1324);
  - `r_back`/`r_next`/`r_prev`;
  - Pillen `pill`/`pill_on`.
FERTIG: Prüfmatrix §5 bestanden; Gate Ast 1 (HUD).
1. **Gespräch:**
   - Antwort-Nummern 1–3 als Clay-Marken. Sie beschriften nur die Antwort-Sprechblasen (V-1099, SPRECHBLASEN_SSOT_R2) und ersetzen sie nicht.
   - Esc als Clay-Tastenkappe.
   - „Leave“ mit dem Verlassen-Glyph.
   - Der linke Blätterpfeil ist optisch nicht mittig (heute CSS-Scheibe plus gespiegeltes `icons/play.png`): mittig setzen (beide Pfeile gleich), besser mit `chev_l`/`chev_r` bzw. `g_left`/`g_right`.
2. **Overlays:** dieselbe Regel für die Bedienknöpfe in Rucksack, Kayfabrication, Einstellungen, Garage und Perk: Seitenpfeile, „Use“, Schließen (freistehend), Reiter. Die Aktionsleiste bleibt, wie sie ist (V-1498/V-1516).
3. **Rufe (Bingo, Bongo, Boggle, Blödsinn!):** Die runden Knöpfe ✓, ✗ und ? aus dem dritten Bogen werden Gesichter der Rufe im bestehenden Ruf-Kreismenü (HUD_R4 §3.2, Rufe-Farben). Es entstehen keine eigenen Knöpfe. Die Bedeutungen bleiben Daten (V-334). Diese Wiederverwendung hat Georg gewählt (01.12., Notiz zu q982). Welcher Ruf welches Zeichen trägt, ist eine Datenzeile mit Vorschlag von Claude Design. Die Rufe bleiben auch ohne Farbe unterscheidbar, über Form und Beschriftung (HUD_R4 G3). Ein Zeichen für Blödsinn! nur als Vorschlag mit dem Vermerk „fehlt im Kit“.
3b. **Fehlt im Kit (HUD-Einbau R3):** Antwort-Nummern-Kappen, Tasten-Chips Esc/Space/Y/I, Aufklapp-Chevron und rundes ✓/i/?. washi_04 hat runde ▶ ⏸ ↻ ✗ ≡ ⚙ ▲ ▼, aber kein rundes ✓, i oder ?; bitte `washi_05_hud_set_radio_portraetleiste` prüfen. Die geschnittenen Teile liegen im Spiel unter 70_HUD/washi_r2 (Manifest mit Bogen und bbox).
4. **Einstellungen:** In der Sprachzeile ist „日本語“ rechts angeschnitten (offen aus R10d).
5. Jeder neue bedienbare Knopf mit den Zuständen Hover, Klick und Aktiv samt Cartoon-Deformer (V-1519, HUD_UX_STATES_R1).
6. Eine Tabelle Knopf → Quelle (Bogen bzw. Datei). Was im Bestand fehlt, mit „fehlt im Kit“ markieren statt nachzeichnen.
7. Belege: Gespräch, Rucksack, Einstellungen und Ruf-Kreismenü, Desktop und Handy quer, je ein großes Bild mit einem Satz und der Definition daneben.
GRENZEN:
- Keine neuen Icon-Stile erfinden. Nur Bestand und die Washi-Bögen; ausschneiden, nicht nachzeichnen (WASHI_VORLAGEN.md).
- Michelles Zöpfe und der Porträt-Überstand bleiben, wie sie sind (Georg q982: so lassen).
- Export wieder als Diff zu R10d mit MANIFEST.json und GELOESCHT.txt.
DETAIL: Rückmeldung in RUECKMELDUNG_FUER_GEORG_R1.md im Paket, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md, neueste Runde oben.
