# WS0 → HUD-Einbausitzung · Kiesel-HUD Runde 4: Claude Design R12c (Rufe im Gespräch, Schalter, Regler, Porträt-Regel) · 02.12.2026

PFAD: Stamm › 1 HUD (Rufe, Einstellungen, Zustände) + 8 Text/Dialog + 4 Belege
ABSICHT: Das Ruf-Menü gehört ins Gespräch und sieht aus wie aus einem Guss. Schalter und Regler kommen aus Georgs Bogen. Jeder Knopf reagiert gleich. Georg hat R12c freigegeben (CD-Übergabe 02.12.).
GENRE: Clay-Cartoon-HUD (Kiesel).
OWNER: HUD-Einbausitzung, Zweig `hud/kiesel-r8-einbau` (ab @c8d341e0). Nur hinter `hudkit=kiesel`. WS0 integriert, die Merge-Sitzung nimmt den Zweig in der nächsten Runde mit.
ZIEL: Claude Design R12c, voller Stand privat auf `cd/hud-r12-rufe` @aeb87272 (R11e + R12-Diff, von WS0 gegen MANIFEST.json geprüft: 456 Dateien, sha256 ok). Maßgeblich: `HANDOVER_WS0_R12.md` (Maße, Zustände, Daten RUFE/RUF_UI), `design/KFB HUD R12 Rufe.dc.html`, `OFFEN.md`, Belege `beleg/r12/` (deren Hintergründe sind noch die alte Vorlage mit dem gestrichenen Amphitheater, V-2498; maßgeblich sind nur Teile, Maße und Zustände), MANIFEST-Abschnitt `teile` (Teil → Bogen/ID). Brief an Claude Design: `replies/BRIEF_CLAUDE_DESIGN_HUD_R12.md`.
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 1 (HUD) und Ast 4 (Belege aus dem echten Spiel, kein Ladevorhang).
1. **Rufe im Gespräch (V-334):**
   - Ruf-Knopf oben mittig am Gesprächskasten; öffnet über Knopf, R (nur im Gespräch) oder langes Drücken; Wahl über 1–4 oder Klick; Esc schließt.
   - Vier runde Gesichter aus georg_03 im flachen Bogen (BOGGLE `rund_frage_lila` vorläufig, Alternative `rund_info_blau` laut OFFEN.md) mit Bett, Tastenkappe und Ruf-Name in Ruf-Farbe. „Own words“ als Bett mit Textfeld. Erstkontakt-Hinweis.
   - Nach der Wahl spricht FB den Ruf in seiner Blase (Blasen nach SPRECHBLASEN_SSOT_R2).
   - Daten RUFE und RUF_UI als Daten mit Schlüsseln `call.*`; die RUF_UI-Texte von Claude Design kommen als Liste in den Rückweg, WS0 sieht sie vor dem Merge durch (Ast 8). Maße für Desktop und Handy laut Übergabe. Kein neuer HUD-Platz.
2. **Annehmen/Ablehnen** im Gespräch: `rund_check_gruen` / `rund_x_rot`; Schließen bleibt das freistehende X.
3. **Einstellungen:** Schalter `schalter_<farbe>` aus georg_02 (an = Knopf rechts, aus = gespiegelt in Grau; Grau ist vorläufig, Georgs Wahl ist offen, OFFEN.md Prop swOff), Farbe je Reiter laut Übergabe. Regler aus `regler3_bahn`/`_fuellung`/`_knopf`. „日本語“ mit der Ausweichschrift nur in dieser Pille.
4. **Porträt-Regel (Georg, verbindlich):** nie weichzeichnen, maskieren, ausblenden oder beschneiden. Das ganze Bild ist sichtbar, ragt oben über den Kasten, unten bleibt es in der Kastenrundung; der Text beginnt hinter der rechten Bildkante. Am Handy verkleinern statt beschneiden. Idle atmet von der Unterkante. Gilt für die Knete-Büsten aus ICON_KNETE (Ausschnitt bleibt, Box und Werte aus `portraet_kiesel_r1.json`).
5. **Blätterpfeile** `k2c_*`/`k2w_*` aus R12c (optisch mittig, Georg „top“).
6. **Zustände** für alle neuen Teile laut Übergabe §3 (Hover, Klick, Aktiv, Schalter-Kippen mit Überschwinger), nach HUD_UX_STATES_R1.
7. **Belege** mit `SLICE1_HASH` + `hosttest` + `hudkit=kiesel`, Desktop und Handy quer, je ein großes Bild mit einem Satz:
   - Bildfolge Gespräch → Ruf-Menü offen → FB sagt „KayfaBINGO!“;
   - Einstellungen mit Schaltern und Reglern;
   - Zustände als kurzes Video.
   Jedes Bild vorher selbst ansehen; dazu die Liste Teil → Datei.
GRENZEN:
- Kein neues Layout; die eingebauten Knete-Knöpfe, Knete-Icons und Büsten-Porträts (V-2512/V-2513/V-2519) bleiben, R12c ersetzt sie nicht. Abweichungen von R12c nur, wo das Spiel es erzwingt, und dann im Rückweg benennen. Teile 1:1 aus dem Paket, nicht nachzeichnen oder ungleichmäßig skalieren.
- `src/private` nicht committen; neue private Dateien übernimmt WS0 nach assets/private. Push nur auf den eigenen Zweig, kein Merge.
- Spieltext auf Englisch; die Ruf-Namen bleiben Eigennamen (V-334); Blödsinn! teilt sich vorerst `rund_x_rot` mit Ablehnen (OFFEN.md).
DETAIL: Rückweg als neue Datei HUD_KIESEL_EINBAU_R4.md in replies/ (legt die HUD-Sitzung an), beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md; Bilder in einen Ordner gleichen Namens.
