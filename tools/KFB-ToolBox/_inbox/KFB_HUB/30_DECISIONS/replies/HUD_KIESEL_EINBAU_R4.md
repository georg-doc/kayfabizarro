# HUD · Kiesel-HUD Runde 4: Claude Design R12c eingebaut · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Im Gespräch gibt es oben am Kasten einen Ruf-Knopf. Er öffnet die vier Rufe als runde Gesichter. Nach der Wahl sagt FB den Ruf in seiner Sprechblase, zum Beispiel „KayfaBINGO!“. Annehmen und Ablehnen zeigen Haken und X. In den Einstellungen sind Schalter und Regler aus deinem Bogen. Die Porträts werden nie mehr beschnitten.
2. Wo: nur intern, Zweig hud/kiesel-r8-einbau. Belege im Ordner HUD_KIESEL_EINBAU_R4 hier, Video 7_zustaende_desktop.webm.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 sieht die Texte der Rufe durch (Liste unten), übernimmt die neuen privaten Teile und nimmt den Zweig in die nächste Merge-Runde.
5. Was Georg tun muss: nichts. Offen bleiben deine drei Wahlen aus OFFEN.md:
   - BOGGLE lila „?“ oder blau „i“;
   - Schalter aus in Grau oder in derselben Farbe;
   - Blödsinn! teilt sich das rote X mit Ablehnen.
```

## Für WS0

**Commit:** `31060abb` auf `hud/kiesel-r8-einbau`, auf `c8d341e0`, gepusht.

**Quelle:** `cd/hud-r12-rufe @aeb87272` (Übergabe `HANDOVER_WS0_R12.md`, Logik aus `design/KFB HUD R12 Rufe.dc.html`).

**Unverändert, wie gefordert:** Knete-Knöpfe, Knete-Icons und Büsten-Porträts (V-2512/V-2513/V-2519). R12c ersetzt sie nicht. Die CD-Porträts und -Hintergründe aus `hud-r12/v/` sind nicht übernommen.

### Was eingebaut ist
1. **Rufe im Gespräch (V-334)**
   - **Ruf-Knopf:** `sprechblase_ausruf` oben mittig am Gesprächskasten, Desktop 50 px, Handy 40 px. Tooltip „Call R“ am Desktop.
   - **Öffnen:** Klick, Taste R (nur im Gespräch) oder langes Drücken 450 ms auf den Kasten. Wählen mit 1–4 oder Klick. Esc schließt nur die Rufe; ein zweites Esc verlässt das Gespräch.
   - **Gesichter:** vier runde Gesichter (HB-GB-03) im flachen Bogen, Desktop 60 px / Abstand 170, Handy 42 px / Abstand 124. Darunter Bett (`bed_*`) mit Tastenkappe und Ruf-Name in Ruf-Farbe. Beim Darüberfahren die Erklärung.
   - **Own words:** Bett mit Textfeld über dem Ruf-Knopf, Senden mit `sprechblase_punkte` oder Enter.
   - **Erstkontakt-Hinweis:** bis zur ersten Wahl, gemerkt in `localStorage kfb.hud.rufSeen.v1`.
   - **Nach der Wahl:** 420 ms Aktiv-Zustand (Schein in Ruf-Farbe, Bett gelb). Dann spricht FB den Ruf über die Blasen-Ebene des Spiels: `useGame.say('player', rufLine(id), 'speech', –, 3,4 s)`, eigene Worte über `playerLine` (≤ 8 Wörter, wie die Spielerwahl).
   - **Daten:** `src/data/hud/rufe_r12.json` (RUFE mit `call.*`-Schlüsseln, RUF_UI). Neu im `poolReader`: `rufLine(id)` (Quelle ZURUF, Sprecher player).
2. **Annehmen/Ablehnen:**
   - Antworten mit dritter Angabe `accept`/`decline` zeigen `rund_check_gruen`/`rund_x_rot` statt der Ziffer. Schließen bleibt das freistehende X.
   - Im Prüfgespräch hat der Knoten `void` jetzt die R12c-Antworten mit Arten, dazu Knoten `take`. Der Text ist 1:1 aus CDs TALK, kein Spieltext.
3. **Einstellungen:**
   - **Schalter:** `schalter_<farbe>` 30/28 px hoch. An = Knopf rechts, aus = gespiegelt in `schalter_grau`. Kippen 0,32 s mit Überschwinger.
   - **Farbe je Reiter:** Game und Accessibility blau, Sound (Spiel-ID `audio`) koralle. Character, World und Controls: blau, wie CDs Standard; Graphics gibt es im Spiel nicht.
   - **Regler:** `regler3_bahn/_fuellung/_knopf`, feste Breite 220/170 px, nicht gedehnt, Füllung endet unter der Knopfmitte.
   - **Radio-Mixer:** behält den alten Clay-Regler, wie in R12c (OFFEN.md).
4. **Porträt-Regel (Georg):**
   - Kein Beschnitt mehr: kein `clipPath`, ganzes Bild sichtbar, unten bündig in der Kastenrundung.
   - Links höchstens bis zur Kastenkante (Desktop) bzw. zum Bildschirmrand (Handy). Der Text beginnt hinter der rechten Bildkante. Am Handy wird zu Breites verkleinert.
   - Atem `kfbBreath` von der Unterkante statt `kfbIdle`.
   - Kanten `pb` je Figur aus den eingebauten Knete-Büsten gemessen (`portraet_kiesel_r1.json`, CDs Definition: links unten in den unteren 25 %, links gesamt, rechts gesamt).
5. **Blätterpfeile:** `k2w_*` (Fenster, Fächer) und `k2c_*` (Gespräch) aus R12c, optisch mittig. Die alte +0,9-%-Verschiebung bleibt nur als Ausweich, wenn `kiesel_r12` fehlt.
6. **Zustände:**
   - Ruf-Knopf und Gesichter: Hover −3 px 1,06/1,12, Klick 1,12/0,86, Aktiv +5 px 1,14 mit Schein.
   - Own-words-Senden: Hover −2 px 1,06/1,1.
   - Schalter: Hover −2 px 1,04/1,08, Kippen mit Überschwinger. Alles per CSS-Klassen `kzh-ruf`, `kzh-rufs`, `kzh-sw`.

### Abweichungen von R12c, die das Spiel erzwingt
1. **FBs Blase:** R12c zeichnet eine eigene Blase an fester Stelle über der Bildmitte. Im Spiel steht FB nicht immer mittig. Darum spricht er über die Blasen-Ebene des Spiels (am Kopf, SPRECHBLASEN_SSOT_R2), 3,4 s wie in R12c.
2. **Rufnamen gegen V-699:**
   - Kanon im Spiel (`ssotLines.CALLS`, V-699 „genau so“): `Bingo!`, `Boggle...?`, `Bongo.`, `Blödsinn!`.
   - R12c und der Brief verlangen `KayfaBINGO!` usw. (V-334 „Eigennamen“).
   - Eingebaut wie Brief und R12c. Den Kanon habe ich nicht angefasst. **Bitte entscheiden**, welche Schreibweise gilt.
3. **日本語:** Das Spiel hat keine Sprachwahl, es gibt also keine Pille dafür. Die Regel steckt bereit: Jede Pille mit CJK-Zeichen bekommt `'Fredoka', 'Noto Sans JP', 'Hiragino Sans'`, nur diese Pille.
4. **Einstellungsreiter:** Das Spiel hat andere Reiter als R12c, Layout unverändert. Siehe Farben oben.
5. **Michelles Zöpfe:** ragen am Desktop nicht mehr links über den Kasten hinaus, weil die R12c-Regel links an der Kastenkante begrenzt. So steht es in R12c.
6. **Erstkontakt-Hinweis am Handy:** liegt wie in CDs Beleg `2_rufmenue_handy` links neben Own words und damit über dem Rucksack-Zähler.

### Texte zur Durchsicht (Ast 8, Entwurf Claude Design, alle Englisch)

| Schlüssel | Text |
|---|---|
| `call.button` | Call |
| `call.own` | Own words |
| `call.own.ph` | Say it your way… |
| `call.first` | Pick a call. Point at one to see what it means. |
| `call.bingo` Name / Ruf / Erklärung | KayfaBINGO / „KayfaBINGO!“ / That landed. No explanation needed. |
| `call.bongo` | KayfaBONGO / „KayfaBONGO! Tell it as a story, please.“ / Sounded like a rule. Retell it as a story. |
| `call.boggle` | KayfaBOGGLE / „KayfaBOGGLE! Who carries the second load?“ / One concrete question, not a verdict. |
| `call.bloedsinn` | Blödsinn! / „Blödsinn! The scene card is missing.“ / A rule was broken. The majority decides. |

Der Nachsatz in FBs Blase (zum Beispiel „Tell it as a story, please.“) kommt aus RUFE `line[1]`. Soll FB nur den Ruf sagen, reicht es, `line[1]` in `rufe_r12.json` zu leeren.

### Teil → Datei (alle 1:1 nach `src/private/70_HUD/kiesel_r12/`, neu, nicht committet; bitte übernehmen)

| Teil | Datei (Paket) | Platz im Spiel |
|---|---|---|
| Ruf-Knopf | `design/hud-r12/a/sprechblase_ausruf.png` | oben mittig am Gesprächskasten |
| Own words senden | `design/hud-r12/a/sprechblase_punkte.png` | im Own-words-Bett |
| KayfaBINGO | `design/hud-r12/a/rund_daumen_hoch_gruen.png` | Ruf 1 |
| KayfaBONGO | `design/hud-r12/a/rund_daumen_runter_braun.png` | Ruf 2 |
| KayfaBOGGLE | `design/hud-r12/a/rund_frage_lila.png` (Alternative `rund_info_blau.png`) | Ruf 3 |
| Blödsinn! / Ablehnen | `design/hud-r12/a/rund_x_rot.png` | Ruf 4, Antwort decline |
| Annehmen | `design/hud-r12/a/rund_check_gruen.png` | Antwort accept |
| Schalter | `design/hud-r12/a/schalter_{blau,gelb,koralle,grau}.png` | Einstellungen |
| Regler | `design/hud-r12/a/regler3_{bahn,fuellung,knopf}.png` | Einstellungen |
| Bett | `design/hud-r11/a/bed_{l,m,r}.png`, `bed_on_{l,m,r}.png` | Ruf-Namen, Own words |
| Blätterpfeile | `design/hud-r11/a/k2c_*`, `k2w_*` (+`_a`) | Gespräch, Fenster, Fächer |
| (bereit) | `design/hud-r11/a/leave_arrow.png` | nicht verwendet; „Leave“ bleibt `glyph_base_exit` |

Dazu `kiesel_r12/QUELLE.md`. Übersicht: `teile_kiesel_r12.jpg`.

### Belege (`HUD_KIESEL_EINBAU_R4/`)
- **Aufnahme:** echtes Spiel, `SLICE1_HASH` + `hosttest,clean` + `hudkit=kiesel`, Starthub nach dem Kuppel-Auftritt und nach dem Laden der Startwaffen.
- **Formate:** Desktop 1920×1080, Handy 844×390 @2x. Kein Vorhang, 0 Seitenfehler.
- **Selbst angesehen:** jedes Bild.

| Datei | Ein Satz |
|---|---|
| `*_1_gespraech` | Gespräch mit Michelle: Ruf-Knopf oben mittig, Porträt ganz und unten in der Rundung, Text hinter der Bildkante. |
| `*_2_rufmenue_offen` | R öffnet die vier Ruf-Gesichter im Bogen mit Namen, Own words und dem Erstkontakt-Hinweis. |
| `*_2b_ruf_erklaerung` | Darüberfahren über KayfaBOGGLE zeigt die Erklärung. |
| `*_3a_wahl_aktiv` | Nach Taste 1 ist KayfaBINGO aktiv (Bett gelb, Schein). |
| `*_3_fb_sagt_kayfabingo` | FB sagt „KayfaBINGO!“ in seiner Sprechblase. |
| `*_4_annehmen_ablehnen` | Antworten mit grünem Haken (Annehmen) und rotem X (Ablehnen). |
| `*_5_einstellungen_game` | Reiter Game: blaue Schalter (an/aus) und Regler aus regler3. |
| `*_6_einstellungen_sound` | Reiter Sound: korallfarbener Schalter, vier Regler. |
| `*_6_einstellungen_accessibility` | Reiter Accessibility. |
| `7_zustaende_desktop.webm` | Zustände in Bewegung, Desktop 1280×720, etwa 26 s: Hover Ruf-Knopf, Öffnen, Hover und Wahl, Blase, Antworten, Schalter kippen. |
| `teile_kiesel_r12.jpg` | Alle neuen Teile mit Dateinamen. |

## Nachtrag · Entscheide und Fixes WS0 · 02.12.2026

**Commit:** `1de36071` auf `hud/kiesel-r8-einbau`, auf `31060abb`, gepusht.
1. **Schreibweise:**
   - Im Menü bleiben die Namen KayfaBINGO / KayfaBONGO / KayfaBOGGLE / Blödsinn! (V-334).
   - In FBs Blase steht der Ruf fett aus `ssotLines.CALLS` (V-699): **Bingo!** · **Boggle...?** · **Bongo.** · **Blödsinn!**. `rufLine(id)` = `zurufLine(CALLS[id])`; CALLS unverändert.
   - Beleg `fix1_desktop_blase_bingo.jpg`.
2. **Texte:**
   - Die Nachsätze (`line`) sind aus `rufe_r12.json` entfernt (V-2098); FB sagt nur den Ruf.
   - Erklärungen aus dem Bestand: BINGO „Yes.“, BOGGLE „Open question.“, BONGO „Soft no.“, Blödsinn! „Hard no.“.
   - `call.button`, `call.own`, `call.own.ph` und `call.first` sind unverändert.
   - Beleg `fix2_desktop_erklaerung_open_question.jpg`.
3. **Handy-Hinweis:** mittig zwischen Ruf-Reihe und Own-words-Feld, kleiner gesetzt (11 px), in der Safe Area; der Rucksack-Zähler bleibt frei. Beleg `fix3_handy_hinweis_unter_rufreihe.jpg`.
4. **Travel speed:**
   - Die Zahl steht nur rechts. Das Kiesel-HUD entfernt einen angehängten „NN %“-Wert aus Regler-Labels.
   - Ursache: `HudClay` hängt den Wert außerhalb von `hudkit=clay` ans Label.
   - Beleg `fix4_desktop_travel_speed.jpg`.

**Prüfung:** `SLICE1_HASH` + `hosttest` + `hudkit=kiesel`, Desktop und Handy, 0 Seitenfehler.

**Nachtrag fix3b · Handy-Hinweis mit Abstand** (Commit `3d344ed3`, gepusht):
- **Lage:** Zwischen Ruf-Reihe (Unterkante der inneren Betten 132 px) und Own-words-Feld (150 px) sind am Handy nur 18 px frei; dort passt der Hinweis mit Abstand nicht. Er steht jetzt zweizeilig und schmaler (168 px) rechts neben dem Own-words-Feld. Schriftgröße unverändert 11 px.
- **Gemessen** (CSS-px, Handy 844×390):
  - Hinweis 525–693 × 159–195
  - 10 px zum Own-words-Feld
  - 15 px zum Bett Blödsinn!
  - 27 px zum BOGGLE-Bett
  - 20 px zum Gesprächskasten
  - 4 px unter „Next card · 200 m“ (seitlich daneben)
  - Rucksack-Zähler frei
- **Beleg:** `fix5_handy_hinweis_abstand.jpg`.
