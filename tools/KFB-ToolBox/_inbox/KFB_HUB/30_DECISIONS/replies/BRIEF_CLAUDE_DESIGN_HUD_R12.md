# WS0 → Claude Design · HUD R12: Rufe im Kontext, Schalter aus Georgs Bögen, Zustände überall (01.12.2026, Georg q987)

PFAD: Stamm › 1 HUD (Rufe, Einstellungen, Zustände) + 8 Text/Dialog + 4 Belege
ABSICHT: Das Ruf-Menü gehört ins Gespräch und sieht aus wie ein Satz aus einem Guss. Schalter und Regler kommen aus Georgs Washi-Bogen. Jeder Knopf reagiert gleich.
GENRE: Clay-Cartoon-HUD (Kiesel). Washi ist nur ein Umfärbe-Skin des Master-Kits (V-1405/V-1409).
OWNER: Claude Design, Projekt „KFB HUD R12“ (Kopie von R11e). Export als Diff zu R11e mit MANIFEST.json und GELOESCHT.txt. WS0 integriert.
ZIEL:
- Georg q987 (01.12.):
  - Rucksack R11 (Reiter, Use auf den Betten) PASS.
  - Ruf-Kreismenü TUNE: „passt so und ohne Kontext gar nicht, zudem der wilde Stil-Mix“.
  - Schalter und Regler aus seinem Bogen.
- Georgs drei Bögen vom 01.12. (im Vorlage-Paket unter `georg_boegen/`, mit nummerierten Teilekarten; Teile mit Bogen und ID laut HUD_BESTAND_R1, z. B. HB-GB-03/rund_check_gruen):
  - `georg_01_knopf_betten_blanko` (deine Betten aus R11);
  - `georg_02_washi_panels_schalter_leisten` (Schalter gespiegelt für an/aus und farbcodiert, Regler, Leisten, Rahmen);
  - `georg_03_icons_rund_eckig_wimpel_pille_badges_racer` (✓ ✗ ↻ ⚙ i ? ★ ♥ 👍 👎 in rund, eckig, Wimpel und Pille; Badges; Füllbalken).
- Rufe nach HUD R4 (V-334):
  - KayfaBINGO, KayfaBONGO, KayfaBOGGLE, Blödsinn! plus „Eigener Text“.
  - Ruf-Farben: Bingo #4f6029, Bongo #8a6f3e, Boggle #5a6b76, Blödsinn #b8361f.
  - Die eigene Figur spricht die Wahl in ihrer Blase. Bedeutungen sind Daten (Tooltips lesen aus Daten), dazu eine leichte Erstkontakt-Hilfe.
- **Neue Vorlage (Georg 01.12.):** „Claude Design braucht unser aktuelles HUD als Vorlage, mit In-Game-Screens als BG.“ Basis ist ab jetzt das Paket „KFB HUD CD Vorlage R12“ (Dropbox › KFB Claymation Reference, lädt Georg hoch): saubere Spielbilder ohne HUD als Hintergrund, das aktuelle Kiesel-HUD aus dem Spiel je Modus als Referenz, die Teile wie im Spiel (Porträts, echter FB-Kopf, washi_r2) mit Liste Teil → Datei.
FERTIG: Prüfmatrix §5 bestanden; Gate Ast 1 (HUD).
0. **Vorlage tauschen und Vorlagen-Fehler weg:**
   - Hintergründe und Porträts nur aus dem Vorlage-Paket.
   - Der FB-Kopf unten links ist der echte aus dem Spiel; dein eigener FB-Kopf ist seit 30.11. gestrichen.
   - Belege ohne Rahmenfehler: kein schwarzer Balken unten, kein weißes Rechteck rechts unten.
   - Was in deinem Projekt vom Spiel abweicht, gleichst du an das Spiel an, nicht umgekehrt.
   - Annehmen, Ablehnen und die Ruf-Gesichter kommen aus georg_03 (z. B. HB-GB-03/rund_check_gruen, rund_x_rot, rund_frage_lila), nicht aus den runden smooth_r2-Knöpfen der Vorlage. rund_x_rot ist nur Ablehnen; Schließen bleibt das freistehende X (V-1317).
   - Der Kickoff-Hintergrund ist vorerst die Kicker-Bühne aus dem Stamm (die Arena liegt noch im Kickoff-Zweig).
1. **Rufe im Kontext:**
   - Das Menü öffnet nur dort, wo ein Ruf Sinn hat: im Gespräch mit einer Figur oder nach einer Behauptung bzw. Karte. Es sitzt am Gesprächskasten bzw. bei der eigenen Figur, nicht frei im Bild.
   - Es bleibt ein Kreismenü und öffnet wie bisher über den Ruf-Knopf, die Taste R oder langes Drücken (V-334). Es entsteht kein neuer HUD-Platz.
   - Nach der Wahl spricht die eigene Figur den Ruf in ihrer Blase.
   - Beleg: eine Bildfolge Gespräch → Ruf-Menü offen → Figur sagt „KayfaBINGO!“.
2. **Ein Stil:**
   - Alle vier Ruf-Gesichter aus einer Familie in georg_03 (eine Reihe, gleiche Form), in den Ruf-Farben.
   - Unterscheidbar auch ohne Farbe über Zeichen und Beschriftung (HUD R4 G3). Welches Zeichen welcher Ruf trägt, ist eine Datenzeile mit deinem Vorschlag. Fehlt ein passendes Zeichen, markiere es als „fehlt im Kit“; nicht zeichnen.
   - „Own words“ (eigener Text) als Bett mit Textfeld.
3. **Schalter und Regler in den Einstellungen:** aus georg_02 in Originalfarbe und -form, wie Georg sie farbcodiert hat (an = Knopf rechts wie im Bogen, aus = gespiegelt). Kein Umfärben in den Kiesel-Skin, keine eigenen Formen.
4. **Zustände überall:** Jeder bedienbare Teil hat Hover, Klick und Aktiv mit Cartoon-Deformer (V-1519, HUD_UX_STATES_R1), dazu Hinweise und Rückmeldung nach denselben Regeln. Das gilt auch für die neuen Schalter und Ruf-Gesichter.
5. **Sprachzeile:** „日本語“ zeigt am Handy kaputte Zeichen (die Schrift hat kein Japanisch). Bitte eine passende Ausweichschrift nur für diese Zeile, oder die Sprache als Wort „Japanese“ (wie die anderen Sprachen in ihrer eigenen Schrift bleiben, entscheidest du nach Lesbarkeit; Beleg am Handy).
6. Belege: Gespräch mit Ruf-Menü (Desktop, Handy quer) und Einstellungen mit Schaltern (Handy), je großes Bild mit einem Satz und der Definition daneben. Zustände der neuen Teile (Schalter, Regler, Ruf-Gesichter) als Bewegung: kurzes Video Ruhe → Hover → Klick → Aktiv mit Deformer (V-1519, Stamm §4 D).
GRENZEN:
- Nur Bestand und Georgs Bögen, ausschneiden statt nachzeichnen, im Ruhezustand 1:1, nicht über- oder ungleichmäßig skalieren; ausgenommen sind nur die kurzen Zustands-Deformer (HUD_UX_STATES_R1). Fehlendes als „fehlt im Kit“ sammeln.
- Im MANIFEST je neuem Teil eine Spalte Teil → Bogen/ID (Schalter, Regler, alle vier Ruf-Gesichter, Annehmen/Ablehnen).
- Rucksack und Betten bleiben, wie sie sind (PASS).
- Spieltext auf Englisch. Die Ruf-Namen KayfaBINGO, KayfaBONGO, KayfaBOGGLE und Blödsinn! bleiben als Eigennamen (V-334); „Eigener Text“ heißt im Spiel „Own words“. Beschriftungen, Tooltips und Bedeutungen kommen als Daten mit Schlüsseln, nicht ins Bild gebacken.
DETAIL: Rückmeldung in RUECKMELDUNG_FUER_GEORG_R1.md im Paket, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md, neueste Runde oben.
