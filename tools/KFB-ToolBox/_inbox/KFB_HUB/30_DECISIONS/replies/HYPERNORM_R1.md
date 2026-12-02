# HyperNorm R1 · Rückweg an WS0 · 02.12.2026

## R1d (Georg 02.12.: Echo-Tafeln statt Slop-Tafeln, Slops und Billboards nach Ladezeit; dazu Raumkanten und Bühnen-Schirm)

```text
FÜR GEORG
1. Was ist jetzt anders: Die Slops laden erst, wenn das Spiel nach dem Start Luft hat, und ohne Ruckler. Die Sekunden nach dem Start laufen ruhiger. Neu (Schalter echoboards=r1): Wo am Start Slops stehen würden, steht jetzt eine schlichte Tafel mit HyperNorm-Bild und einem ganzen Satz aus den Bad-News-Ansagen. Die Bühne bekommt ein ruhiges Laufbild ohne Schrift. Die Linien an den Kanten in den Infinite Rooms sind Lücken im Bauplan der Räume; das behebt WSA Rooms.
2. Wo: nur intern (Zweig ws0/hypernorm-r1d). Bilder: replies/HYPERNORM_R1/belege_r1d.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 prüft R1d. Die Raumkanten-Notiz geht über WS0 an WSA Rooms. Die Bühnen-Absicht gibt WS0 an die Bot- und die Ladebühnen-Sitzung weiter.
5. Was Georg tun muss: nichts. Wenn du magst: belege_r1d/echotafel/2_satz_ausschnitt.jpg ansehen.
```

**Gepusht:** `ws0/hypernorm-r1d` @`0af3d476`, ein Commit auf dem Stamm `game/integration-r2` @`4cf74463` (Runde 5, enthält R1c). Vergleichsstand: `hnc-vorher-wt` @`4cf74463`. Privat-Overlay wie in Runde 5 (`eee3c276`).

### 1. Nachladen nach dem Startfenster, in kleinen Schritten

- **Neues Modul `src/look/stueckTextur.js`:** Es holt eine Datei, dekodiert sie im Hintergrund (`createImageBitmap`, Spiegeln dort) und schneidet sie in Streifen zu je 256 Zeilen.
  - Pro Bild wird höchstens 4 ms lang hochgeladen (`texSubImage2D` in vorher angelegten Speicher, `texStorage2D`), danach kommen die Mipmaps.
  - three bekommt die Textur erst, wenn sie ganz da ist. Man sieht also nie halbe Streifen.
  - Den Renderer meldet `onBeforeRender` der Slop-Meshes; der Modulvertrag bleibt gleich.
- **Was daran hängt:** Slop-Atlanten (4 Seiten, je 3072 × 4032), ihre Distanzfelder, die Anim-Atlanten (`slopanim`) und der Goo (Atlas und Einsickerkarte).
  - Alles startet erst nach dem Startfenster aus R1c.
  - Die Slop-Gruppen erscheinen, wenn alle Seiten da sind.
  - Das gilt ohne Schalter, wie in R1c; Beleg in der Tabelle unten.
  - Gemessen dauert ein Hochlade-Schritt 1–29 ms, ein Atlas zusammen 10–64 ms. Vorher waren es 230–320 ms in einem einzigen Bild.
- **Billboards (`billboards=r1`):** Das Modul hängt erst nach dem Startfenster ein. Die Straßentafeln kamen schon seit R1c mit den Orten.

| Lauf (gebaut, SLICE1, 1280 × 720, Last) | „bereit“ (s) | Median / p95 (ms) | Bilder > 33 ms | max (ms) | Slops da / Orte da (s nach bereit) |
|---|---|---|---|---|---|
| Stamm 1 (5,6) | 12,9 | 16,7 / 27,3 | **8** | 345 | 6,8 / 10,2 |
| Zweig 1 (4,9) | 12,5 | 16,8 / 27,0 | **3** | 62 | 8,2 / 6,1 |
| Zweig 2 (7,7) | 12,8 | 16,9 / 25,0 | **3** | 226 | 9,5 / 7,9 |
| Stamm 2 (5,0) | 12,3 | 16,6 / 27,3 | **2** | 380 | 7,4 / 9,8 |
| Stamm 3 (5,1) | 12,8 | 16,8 / 26,9 | **4** | 360 | 6,5 / 10,2 |
| Zweig 3 (5,1) | 12,6 | 16,8 / 27,2 | **3** | 216 | 8,4 / 6,0 |

- **Fenster:** 300 Frames ab „bereit“ + 10 s, wie in R1c. Im Stamm hat jeder Lauf genau ein Bild von 333–366 ms bei etwa +10,6 s. Im Zweig liegt das längste Bild bei 62–216 ms.
- **Wann was kommt:** Im Zweig kommen die Slops 1,5–2,7 s später. Die Orte (Kuppel, Café, Straßentafeln) kommen sogar 2–4 s früher, weil der Ladeplan ohne die Slop-Atlanten schneller leer ist und das Startfenster eher aufgeht.
- **`billboards=r1`** (je ein Lauf, `billboards_*.json`): Im Stamm hängt das Modul 16 s vor „bereit“ ein, im Zweig 11 s danach.
  - Mit diesem Schalter ist die Bildzeit in beiden Ständen schlecht (Median 37–48 ms). Er ist nicht im SLICE1; das sollte man vor einer Freigabe einzeln ansehen.
- Rohdaten liegen in `belege_r1d/bildzeit/`.

### 2. Echo-Tafeln (`echoboards=r1`)

- **Baustein `src/world/hn/echoTafeln.js`:**
  - Ein schlichtes Rechteck, 3,2 × 1,8 m, rahmenlos, mit dunkler Rückseite und zwei Pfosten aus Grundkörpern. Kein neues Modell.
  - **Bild:** HN aus dem Flächenmodul, gemeinsamer Wirt, Pause außerhalb des Blicks, Handy-Budget. Als Absicht läuft das ruhige `BUEHNE_SCREEN` ohne Schriftlayer; Text kommt nur vom Echo.
  - **Text:** genau ein Satz als Band. Gezeichnet über die Sender-Ebene im Stil `echoband`, ganzer Satz, eingepasst, bei Bedarf zweizeilig, nichts abgeschnitten. Neuer Kanal `tafel` (Slogan, Pirat, Sponsor) aus dem BNWN-Bestand.
- **Am Start:**
  - Slop-Plätze innerhalb von 150 m um den Startplatz werden Tafeln. Den Startplatz setzt der Starthub, sonst gilt die Spielerstelle bei „bereit“.
  - Im Startbild selbst stehen weder Slops noch Tafeln (`echotafel/0_startbild_ohne_slops_und_tafeln.jpg`). Im Startbereich gibt es genau einen Slop-Platz, 99 m östlich (Zelle 7:-7); dort steht jetzt die Tafel.
  - Sollen Tafeln schon im Startbild stehen, braucht es eine Entscheidung zu Ort und Anzahl. Die habe ich nicht erfunden.
- **Gelände:** Jeder Wirt kann über `EINZEL.echotafel.add(key, [{ x, y, z, yaw, seed }])` Tafeln setzen und über `drop(key)` wieder entfernen.
- **Belege:** Aus dem Spiel mit Spielerkamera, ohne Debug-Text.
  - `echotafel/1_satz_zweizeilig_ausschnitt.jpg` („Wake Up and Smell the Revolution“)
  - `2_satz_ausschnitt.jpg` („Save Your Mind.“)
  - `3_spielerkamera.jpg`
  - `4_folge_10s.jpg`, zehn Bilder im Sekundentakt mit drei Sätzen. Dazwischen zeigt die Tafel nur das Bild.
- **Ohne Schalter** ist die Tafel nicht da.

### 3. Raumkanten in den Infinite Rooms

- **Ursache im Paket:** In `canon-geometry.json` haben alle Körper abgerundete Kanten (Radius 6 / 7,5 cm), und `level.mjs` übernimmt mit `make()` nur die flachen Innenflächen als Papier.
  - Wo Wand und Decke bzw. Wand und Boden Kante an Kante stoßen, bleibt entlang jeder Raumkante eine Rille offen. Durch sie sieht man den Himmel.
  - Belegt mit der Kamera aus dem R1b-Bild B, über eine Farb-ID-Aufnahme (an der Linie wird kein Mesh getroffen), eine Vermessung und den Gegenversuch „Stein beidseitig“ (ändert nichts).
- Im Kartenmodus gilt dasselbe.
- Details und drei Lösungswege stehen in `NOTIZ_WSA_ROOMS_RAUMKANTEN.md`, die Bilder in `belege_r1d/raumkanten/`.
- **Kein Eingriff:** Ein Flicken im Adapter hätte nur den HN-Modus behoben; eine erste Hinterlage im Adapter schloss die Rille nicht und ist wieder raus. Ein Nachher-Bild gibt es darum erst, wenn WSA Rooms die Geometrie anpasst.

### 4. Bühnen-Schirm ohne Schrift (für Bot- und Ladebühnen-Sitzung)

- **Name:** Absicht `BUEHNE_SCREEN` (Intent-Id `buehne.screen`) und Flächenart `art: 'buehne'` (16:9).
  - Kein Schriftlayer (`text: null`), also auch kein Teletext wie „NO SIGNAL“.
  - Ruhige Bildbasen (PLATE, SLITSCAN, DROSTE), weiche Übergänge, ruhige Kamera, entsättigt (Farbschlüssel 0,45).
  - Bilder nur aus einer von Hand ausgesuchten, schriftfreien Auswahl von 34 der 64 Pool-Bilder (`HN_SCHRIFTFREI`; eigener Kern-Wirt, nur wenn eine Bühnen-Fläche entsteht).
- **Aufruf:**
  - Im Spiel: `createHnFlaeche({ name: 'buehne-screen', art: 'buehne', seed })` aus `src/world/hn/hnFlaechen.js`, dann `.texture` auf `kfb_screen_slot` und `.update(dt, { sichtbar, abstand })`.
  - Direkt am Kern: `createFlaeche({ ...kernOpts(), art: 'buehne', quellen: hnQuellen({ ohneSchrift: true }) })`, oder nur `intents: BUEHNE_SCREEN` aus `engine/hypernorm/adapter/fassade.mjs`.
- `fassade-ring` bleibt unverändert.
- **Beleg:** `buehne/buehne_screen_kontaktbogen.jpg` (8 Bilder über 48 s) gegen `vergleich_fassade_ring_kontaktbogen.jpg`.

### Nachtrag nach der Annahme (WS0 02.12.)

- **Merge:** Stamm `ab0267e5` (Kiesel als Standard) ist in den Zweig gemergt, ohne Konflikt; `test:static` ist grün. Kopf jetzt `ab86f582`.
- **Fuß der Pfosten (V-2543):**
  - Der Rand-WFC passt dafür nicht. Er rechnet mit Diorama-Füßen (Ellipsen ab etwa 12 m) und nur beim Planen einer Zelle.
  - Stattdessen hängen die Pfosten am Fuß-Dressing des Verteilers, das es für Einzelobjekte schon gibt: Gras, Blumen und Knet-Kügelchen aus dem Bewuchs.
  - Neue Schnittstelle in `placeVeg`: `EINZEL.fussDressing(key, [{ x, z, r, seed, klasse }])`. Steht die Zelle schon, kommt der Ring als Nachtrag dazu.
  - Die Tafel meldet je Pfosten einen Ring an, auch für Tafeln, die die Startzone später setzt.
  - Beleg: `belege_r1d/echotafel/5_pfostenfuss_fussdressing.jpg`; zwei Pfosten, 50 Teile.
- **Tafeln im Startbild:** Die setzt die Startzonen-Sitzung über `EINZEL.echotafel.add`.
- **Abgeräumt:** `hnc-vorher-wt`, `hnc-private` und das `dist` meines Arbeitsordners.

### Offen

- **Tafeln im Startbild:** erledigt; Startzonen-Sitzung, siehe Nachtrag.
- **Restbilder im Fenster:** Die übrigen Bilder von 200 ms beim Einhängen der Orte kommen aus Shader-Übersetzung und Kulisse (wie in R1c), nicht von HN und nicht von den Slops.

---

## R1c (Merge-Befund Runde 4: Hänger nach dem Start)

```text
FÜR GEORG
1. Was ist jetzt anders: Die ersten Sekunden nach dem Start ruckeln nicht mehr stärker als vor Runde 4. Kuppel, Viertel und das Café im Gelände tauchen dafür ein paar Sekunden nach dem Start auf statt sofort; HyperNorm lädt erst, wenn man in die Nähe kommt oder das Spiel frei ist.
2. Wo: nur intern (Zweig ws0/hypernorm-r1c). Bilder und Videos: replies/HYPERNORM_R1/belege_r1c.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 prüft R1c und nimmt es in Merge-Runde 5.
5. Was Georg tun muss: nichts.
```

**Gepusht:** `ws0/hypernorm-r1c` @`52cf45f1` (ein Commit auf Stamm `game/integration-r2` @`698c1bc4`). Worktree `~/kfb-ws0/hnc-wt`, `node_modules` → `../kfb-mvp/node_modules`, `src/private` als eigenes Overlay (Kopie des Merge-Overlays, Pin `02ee727d`).

### Ursache: nicht das HN-Laden

Gemessen am gebauten Stand (`KFB_SPLIT=1`), gleiche Messung wie die Merge-Sitzung (SLICE1_HASH + `tod=12,drivepanel=0,mute,hosttest`, 1280 × 720, ab „bereit“ 10 s Ruhe, dann 300 Frames, Bilder > 33 ms gezählt). Werkzeug: `test/_hn-r1c-start.mjs`.

- Stamm @698c1bc4 **ohne** `hn=r1`, ohne `hnkern=1,hn=r1` oder ohne `viertel=1`: jedes Mal 17–21 Hänger. HN war also nicht der Treiber.
- Alter Stamm @02fd2bb3: 3–6 Hänger im Fenster. **In den ersten 20 s nach „bereit“ haben beide gleich viele** (77–102). Die Hänger sind im neuen Stamm nur später.
- Das CPU-Profil und eine Zählung der Textur-Uploads zeigen den Schub: vier Slop-Atlanten (`slop_atlas.r1*.webp`, je 3072 × 4032) samt SDF. Das Hochladen kostet etwa 230–320 ms je Bild, zusammen etwa 1,3 s. Im alten Stamm geschieht das bei +6,7 bis +9 s, im neuen bei +10,4 bis +11,6 s.
- Warum später: Der Ladeplan gibt zurückgehaltene Dateien nach „bereit“ alle 120 ms einzeln aus. Im neuen Stamm stehen 18 zusätzliche `PARIS_*`-Bilder vor den Slop-Atlanten (`ladeplan_alt_02fd2bb3.txt` gegen `ladeplan_stamm_698c1bc4.txt`). Sie gehören zur Genius-Locus-Kulisse (`PopupKulisse.jsx`). Diese hängt seit meinem R1b-Neurendern schon beim Start ein.

### Was R1c ändert

1. **Startfenster** (`src/start/startFenster.js`, `nachStartfenster()`): „bereit“, dann den Ladeplan leeren (spätestens nach 20 s), dann `requestIdleCallback`.
   - Das M1World-Neurendern, das Kuppel, Viertel und Genius Loci einhängt, kommt erst danach, ohne Schalter, weil der R1b-Fix ohne Schalter läuft.
   - Die Orte erscheinen gemessen 9,3–10,8 s nach „bereit“.
2. **HN-Kern hinter einer Freigabe** (nur `hn=r1`): Der Adapter hat die neue Option `freigabe` (`fassade.mjs`; ohne die Option bleibt alles wie bisher). `kernOpts` gibt sie allen Flächen mit.
   - Frei wird der Kern bei der ersten Fläche in Reichweite nach „bereit“: Kuppel, Viertel, Dungeon, Plakatwand oder Infinite Rooms.
   - Sonst wird er frei, sobald das Startfenster zu Ende ist.
   - Der Ticker gibt den Kern selbst frei (`sofort`), auch ohne „bereit“. So läuft er in Kickoff weiter; ein Satz dazu steht in `INTEGRATION.md`.
   - Vorher zeigen die Flächen ihre Ersatzhaut. Der Stand steht in `__kfbHn.status().freigabe`.
3. **Atlas in kleinen Schritten** (`material.mjs`): ein Atlas nach dem anderen, die Zellen einzeln mit einer Pause dazwischen, jeder Atlas gleich nach seiner letzten Zelle freigegeben. Vorher liefen 8 Ladevorgänge parallel über alle Atlanten.
   - Im CPU-Profil von „bereit“ bis +15 s ist kein HN-Kern-Code unter den 25 teuersten Dateien im Hauptfaden.

### Beleg: Bildzeit am Start, Stamm gegen Zweig

Drei Runden im Wechsel. Jeder Lauf wartete, bis die Systemlast unter 9 lag. Rohdaten liegen in `belege_r1c/bildzeit/` (dort auch `alt_1/2` = 02fd2bb3).

| Lauf | Last | „bereit“ (s) | Median / p95 (ms) | Bilder > 33 ms | max (ms) |
|---|---|---|---|---|---|
| Stamm 1 | 8,8 | 12,9 | 16,8 / 41,1 | **16** | 334 |
| Zweig 1 | 6,9 | 12,5 | 16,7 / 26,8 | **4** | 352 |
| Zweig 2 | 6,6 | 12,6 | 16,7 / 27,3 | **3** | 337 |
| Stamm 2 | 6,1 | 12,7 | 16,8 / 46,9 | **19** | 367 |
| Stamm 3 | 6,9 | 13,1 | 16,8 / 37,9 | **18** | 349 |
| Zweig 3 | 6,2 | 12,5 | 16,6 / 26,3 | **3** | 357 |

- Im Zweig liegen die Slop-Uploads wieder bei +7,8 bis +9,5 s, so wie im alten Stamm.
- Vier frühere Läufe bei Last 13–16 sind verworfen. Dort sprang auch der alte Stamm auf 86.

### Beleg: Kuppel und HN-Viertel laufen weiter

`belege_r1c/r1b.json`, SLICE1_HASH, mit dem R1b-Läufer:
- Kuppel, Locus „The Existentialist Café“ und Viertel `1:-6` laden.
- Kuppel: `engine: läuft`, Echo „Graffiti the Future You Want.“, 60 fps, 294 HN-Bilder. Bilder: `3_kuppel_spielerkamera_fern.jpg` („Create.“) und `3_kuppel_spielerkamera_nah.jpg` („Paint for Humanity.“); Video: `video_kuppel_weg.webm`.
- HN-Viertel: Fassade 224 Bilder; das Echo steht als Aufkleber an `vault-1` („This Wall Is a Battlefield.“). Bilder: `4_viertel_echo*.jpg`; Video: `video_viertel_echo.webm`.

Jedes Bild habe ich selbst angesehen.

### Offen (nicht R1c)

- **Slop-Atlanten:** Sie sind die eigentliche Hänger-Quelle am Start, in beiden Ständen. Ihr Hochladen kostet 230–320 ms je 3072 × 4032-Bild (`mobs2d`/`cascade/r4/aufkleber.js`). Abhilfe wäre, sie zu verkleinern, zu kacheln oder als KTX2 zu laden. Das gehört zu Slop/Pop-up, nicht zu HyperNorm.
- **Einhängen der Orte:** Es kostet etwa 0,2–0,35 s in einzelnen Bildern, durch Shader-Übersetzung, `scrollWidth`-Layout und Pixel-Lesen der Kulisse (`insertFussV`). Das passiert jetzt nach dem Startfenster bei etwa +9 bis +11 s. Die drei Hänger im Fenster sind großteils das.
- **Viertel kurz nach dem Start:** Wer in den ersten etwa 10 s nach „bereit“ zu einem Viertel springt, sieht es erst, wenn das Startfenster aufgeht.
- **Aufräumen:** Die Vergleichs-Worktrees `hnc-vorher-wt` (698c1bc4) und `hnc-alt-wt` (02fd2bb3) mit je 1,5 GB `dist` und `hnc-private` (34 MB) räume ich ab, wenn WS0 R1c angenommen hat.

---

## R1b (WS0-Prüfung 02.12., sieben Punkte)

```text
FÜR GEORG
1. Was ist jetzt anders: Die Mindscape-Kuppel steht sauber auf ebenem Grund (der schwarze Hang war eine alte Brandspur im Boden und ist weg). Echo-Sätze stehen jetzt genau einmal: auf der Kuppel nur auf der Seite, die du ansiehst, an einem Haus auf einer Seite, in den Infinite Rooms an einer Wand je Raum, nie auf dem Boden, nie abgeschnitten. Außerdem laden HN-Viertel, Kuppel im Gelände, Genius Loci und Straßentafeln wieder – das war ein Fehler im Spiel, unabhängig von HyperNorm.
2. Wo: nur intern (Zweig ws0/hypernorm-r1). Bilder und ein Video: replies/HYPERNORM_R1/belege_r1b.
3. Veröffentlicht: nein. Den Prüflink baut die Prüflink-Sitzung über WS0.
4. Wer macht als Nächstes was: WS0 prüft R1b und nimmt den Zweig mit der Merge-Sitzung in den Stamm (Start ohne Kuppel und HyperNorm sind im Spielstand eingetragen).
5. Was Georg tun muss: nichts. Wenn du magst: video_kuppel_anweg.webm ansehen.
```

**Gepusht:** `ws0/hypernorm-r1` @`88aa7967` (vier R1b-Commits auf @`2a6905ec`). Belege mit SLICE1_HASH (jetzt mit `startdome=0,hn=r1`), nur Prüfzugang `hosttest`, `tod=12`, `mute`; jedes Bild selbst angesehen.

1. **Kuppel im Gelände – schwarzer Hang, gezackter Schnitt.** Ursache per Strahl im Bild gefunden: die schwarzen Flächen sind Gelände-Kacheln (`endless:*`) im Saum um die Kuppel, eingefärbt von der alten Einschlag-Narbe `look/impactScar.js` (V-843, verkohlter Stern um die Kuppel); den Schnitt machten die Kugel-Mulde im Gelände (Boden folgte dem Kugelboden) plus das Ruß-Sprenkelband der Haut. Mit `hn=r1`: keine Narbe um die Kuppel (`addScar` für andere Einschläge bleibt), ebener Platz auf Höhe der Mitte bis 4 m vor der Haut mit weichem Saum (×3) ins Gelände (`endlessTerrain.domeHeight`, wie die Loci-Plätze), deckender Fuß der Haut wie die Hub-Kuppel, Kontaktsaum (`kontaktSaum.js`). Das Sprungziel `kuppel:*` sucht jetzt die Richtung mit dem freiesten Anweg und stellt FB 40 m vor die Haut, Kamera hinter FB. Beleg: `01_kuppel_anweg_fern.jpg`, `02_kuppel_nah_ein_satz.jpg`, `video_kuppel_anweg.webm` (FB läuft 12 s auf die Kuppel zu, Einzelbilder `video_kuppel_anweg_bilder.jpg`). Hinweis: Die Spielkamera blieb im Prüflauf nach dem Sprung zum Boden geneigt (gemerkte Neigung); die Belege nutzen darum eine Verfolgerkamera an derselben Stelle (5 m hinter FB, 2,2 m hoch) mit waagerechtem Blick.
2. **Echo auf der Kuppel ohne Geister.** Das Echo steht nicht mehr im HN-Bild (das zeigt auch die Innenwand, durch die Haut gespiegelt), sondern auf einer eigenen Tafel (`src/world/hn/hnEchoTafel.js`). Der Haut-Shader (`SKIN_FS_ECHO`, nur `hn=r1`) legt sie nur auf die Außenseite, zur Kamera gedreht, Breite 1,25 rad, im oberen Drittel. Je Blickrichtung genau ein Satz, die Rückseite zeigt keinen Text.
3. **Fassaden: ein Echo je Gebäude.** Das Echo im geteilten Fassadenbild ist raus. Neu: `src/world/hn/hnFassadenEcho.js` (in `ViertelZone`, ein Echo je Viertel und damit höchstens eins je Haus): Aufkleber auf der Seite des nächsten stehenden Kartenhauses, die zur Kamera zeigt, Höhe nach `lage` (0,35) aus `hn-echo.r1.json`, Breite 0,86 × Seite. Per Strahl gegen die sichtbaren Meshes des Viertels vor die echte Fassade gesetzt (in der ersten Fassung verdeckte ein Vorbau den Satzanfang). Beleg: `03_viertel_echo_spielerkamera.jpg` (Spielerkamera, Satz zweizeilig auf einer Hausseite), `04_viertel_echo_nah.jpg` („Paint the Streets.“).
4. **Infinite Rooms: ein Echo je Raum, nie auf dem Boden.** Jede Papierfläche des Pakets ist eine zusammengeführte Geometrie über Wände und Boden des ganzen Prüfaufbaus (Box 42 × 6 × 12 m), einzelne Wände lassen sich daran nicht wählen. Darum: die Papierflächen zeigen nur noch das HN-Bild, das Echo kommt als Aufkleber auf eine Längswand je Raum (A und B wie `spawnPoints('A'|'B')` im Paket, gegenüberliegende Seiten; an der Stirnwand von B liegt der Ausgang). Beleg: `05_infinite_rooms_raum_A.jpg`, `06_infinite_rooms_raum_B.jpg` („Please do not look at it directly.“), `infinite_rooms.json` (2 Räume, 2 Echo-Wände). **Die dunkelgraue Wand rechts** ist `ir3-long_wall`, die Rohbauwand des Prüfaufbaus ohne Bildfläche (Material ohne Karte). Keine fehlende Fläche; die Papierflächen decken dort nur einen Teil ab.
5. **Kein Wort abgeschnitten.** Die Tafel passt den Satz in 84 % × 76 % ein und bricht um (Sender-Ebene `einpassen`). Schriftgröße 0,24 der Tafel, damit zwei Zeilen passen und der ganze Satz auf einmal steht; sehr lange News-Zeilen laufen als nacheinander getippte Einblendungen, ebenfalls ohne Schnitt.
6. **M1World-Neurendern ohne Schalter (Bugfix).** Belegt mit SLICE1_HASH (`laden_slice1.json`): Kuppel im Gelände da, Genius Locus „The Existentialist Café“ da, HN-Viertel `1:-6` lädt nach dem Sprung. Bildzeit am Start (300 Bilder, 10 s nach „bereit“, zweimal; Stamm @02fd2bb3 in eigenem Vergleichs-Worktree gegen diesen Zweig, Rohdaten `bildzeit/`):

   | Lauf | Stamm (vorher) Bild/s · P50/P95 ms | Zweig (nachher) Bild/s · P50/P95 ms |
   |---|---|---|
   | 1, erste Messung | 33,2 · 18,8 / 79,8 | 30,9 · 19,4 / 85,1 |
   | 1, zweite Messung | 39,6 · 23,4 / 37,9 | 43,9 · 20,1 / 35,0 |
   | 2, erste Messung | 23,4 · 23,6 / 95,0 | 36,5 · 16,8 / 86,0 |
   | 2, zweite Messung | 45,5 · 19,0 / 36,5 | 50,3 · 17,3 / 35,0 |

   „bereit“: vorher 28,1 / 29,0 s, nachher 22,7 / 20,6 s (ohne Kuppel-Austritt). Kein Rückschritt messbar; die Maschine war durch andere Sitzungen belastet.
7. **SLICE1_HASH:** `startdome=0` und `hn=r1` stehen in `src/siteHash.js` (SLICE1_SCHALTER). `flags.js`: `startdome` Status standard, `hn` prüfen. Unit `flags`, `flagsEn`, `hnR1` PASS.

**Nachtrag R1b (WS0-Rückfrage 02.12.):**
- **03 Fassade, „Spray“ angeschnitten:** Der Satz war auf der Tafel vollständig; die Giebel-/Vordachkante des Hauses stand vor dem oberen linken Teil des Aufklebers. Jetzt sucht `hnFassadenEcho` eine ebene, frei sichtbare Wandstelle: 5 × 3 Strahlen über das ganze Rechteck müssen zuerst eine Wand treffen (kein Dach davor) und in einer Tiefe liegen; zusätzlich 11 × 3 Sichtstrahlen von der Kamera auf den Satz (Ampeln, Laternen, Straßen-Requisiten, Nachbarhäuser). Sonst tiefer, dann schmaler, dann das nächste von vier Häusern; ohne freie Stelle bleibt der Satz unsichtbar statt angeschnitten. Neuer Beleg `03_viertel_echo_spielerkamera.jpg` und Ausschnitt `04_viertel_echo_ausschnitt.jpg`: „Spray First, Ask / Questions Later.“ ganz und frei. Die frühere Nahansicht ist entfernt, weil sie aus anderem Winkel aufgenommen war als dem, für den die Stelle gewählt wurde (dort stand ein Ampelmast davor).
- **01 („Thi“) und 05 („…over any / tro“):** Das sind Zwischenbilder der Schreibmaschinen-Einblendung: Die Sender-Ebene tippt den Satz Zeichen für Zeichen („Think. Resist. Create.“ bzw. eine lange News-Zeile, die umgebrochen weiterläuft). Nichts ist abgeschnitten; die fertigen Sätze zeigen `02_kuppel_nah_ein_satz.jpg` („Paint for Humanity.“) und `06_infinite_rooms_raum_B.jpg`.
- Gepusht `ws0/hypernorm-r1` @`478a6616`.

**Offen:** Spielkamera-Neigung nach Sprüngen (siehe 1, Warteschlange WS0). Die Echo-Tafel auf der Kuppel ist breiter als kurze Sätze (Satz links im Band). Den Prüflink-Pack (524 > 512) macht die Prüflink-Sitzung.

---

## R1 (erste Rückmeldung)

```text
FÜR GEORG
1. Was ist jetzt anders: HyperNorm läuft wieder überall animiert, wo es eingebaut ist – auf der Mindscape-Kuppel, auf den Kartenhaus-Fassaden und dem Boden der HN-Viertel, an der Kicker-Bande, und neu in den Infinite Rooms. Auf Kuppel und Fassaden laufen BNWN-Echo-Sätze als Band über dem Bild. Mit dem neuen Schalter startet FB nicht mehr aus der Kuppel, sondern steht gleich vor Kolosseum und Blob-Corp-Turm; die Mindscape steht als Kuppel im Gelände.
2. Wo: nur intern (Zweig ws0/hypernorm-r1). Bilder und zwei kurze Videos: replies/HYPERNORM_R1/belege.
3. Veröffentlicht: nein. Ein neuer Prüflink braucht noch eine Pack-Anpassung (mehr als 512 Dateien), das macht die Prüflink-Sitzung über WS0.
4. Wer macht als Nächstes was: WS0 prüft und nimmt den Zweig in den Stamm, schaltet dann „Start ohne Kuppel“ in den Spielstand und gibt die Ticker-Schnittstelle an WSA Kickoff. WSR braucht einen kleinen Textauftrag für Kickoff-Reaktionen (Tor, Sieg, Fail, Parade).
5. Was Georg tun muss: nichts. Wenn du magst: die beiden Videos in belege ansehen.
```

## Für WS0

**Zweig** `ws0/hypernorm-r1` von `game/integration-r2 @02fd2bb3`, eigener Worktree `~/kfb-ws0/hn-wt`, private Sicht `~/kfb-ws0/hn-private` (nur Links in `kfb-mvp/src/private`, nichts committet, nichts in `src/private` geändert). Gepusht: `ws0/hypernorm-r1` @`2a6905ec`.

- `2a6905ec1` HyperNorm R1: Beleg Infinite Rooms (infiniterooms=r3,hn=r1)
- `36412bc11` HyperNorm R1: Echo als Band über dem laufenden Bild (echoband, lage, kacheln), Kuppel im Gelände animiert bis 200 m mit Frustum-Pause, Neu-Rendern nach Geländestart (hn=r1), Prüfhake
- `c43c599f1` HyperNorm R1: Kern-Material als gebündeltes Bildpaket (Dev/Split/Site/Pack), startdome=0, hn=r1 (Flächenmodul, Echo, Kuppel im Gelände, Infinite-Rooms-Adapter, Ticker-API)


### 1 · Ursache der Ersatzhaut und Fix (ohne Schalter)

- **Ursache:** `hnKern.kernOpts` lud das Bildmaterial des Kerns aus `h15/hypernorm_r3/pd_pool/manifest.json` (506 Einzelbilder, 23 MB). Das gibt es nur im Site-Build (`site-extra` → `dist/h15`). Der Dev-Server liefert dort `index.html` („Unexpected token '<' … not valid JSON“), der Split-Build und damit das Artefakt-Pack hatten es nie (im Prüflink war `/h15/…/manifest.json` einer der „bekannten 404er“). Damit liefen **alle** Kern-Flächen auf Ersatzhaut, nicht nur die Kuppel: Kartenhaus-Fassade (`fassade=r2`), Viertel-Boden (`viertelboden=r2`), Kicker-Bande, Billboards, Dungeon.
- **Fix:** 64 Bilder aus demselben Pool (gleichmäßig je Gruppe) als 4 WebP-Atlanten + Manifest `kfb.hn-atlas/1` in `src/world/hn/pool` (1,05 MB statt 23 MB, Bauskript `scripts/hypernorm/hnpool-bau.mjs`), eingebunden über `new URL(…, import.meta.url)` (`src/world/hn/hnPool.js`): Dev, Einzeldatei, Split, Site und Pack nehmen sie automatisch mit. `engine/hypernorm/material.mjs` schneidet die Zellen im Worker aus (Atlas danach freigegeben) und behandelt `data:`/`blob:` als eigene Herkunft. Handy: halbe Bildmenge (nur Atlas 0–1), höchstens 12 Bilder/s. `hnpool=h15` holt den alten Weg zurück.
- Mitbereinigt: Dungeon-Sonderpfad nur im Dev weg (ein Wirt für alle), `h15Guard` gilt für `hnkern=1` auch ohne `schlank=r1`, `StartRaum` (HN-Kammer) auf dasselbe Bildpaket.
- **Belegt (SLICE1_HASH, headless Chromium mit GPU):**
  - Dev vorher (`hnpool=h15`): Starthub-Kuppel `Ersatzhaut`, Fehler wie oben → `belege/kern_dev_vorher.json`, Bild links in `01_kuppel_vorher_nachher_dev.jpg`.
  - Dev nachher: Kern `läuft`, Worker, Pool 64 → `kern_dev_nachher.json`, Bild rechts.
  - Split-Build (`KFB_SPLIT=1 … --base=./`, wie der Prüflink): Kern läuft im Worker, keine h15-Anfrage → `kern_split_build.json`.
  - Artefakt-Pack: mit `scripts/pruef/pack.py` + `shim.js` neu gepackt (Bedarf frisch gemessen mit `test/_hn-bedarf.mjs`), über lokalen Server geprüft: Starthub-Kuppel, Kuppel im Gelände, Viertel-Fassade liefern Bilder → `rundgang_pack.json`, `06_artefakt_pack_vier_orte.jpg`.
  - Site-Build nicht eigens gebaut: er kopiert weiter `site-extra/h15`, das Bildpaket kommt zusätzlich über den Modulgraphen wie im Split-Build.

### 2 · Kein Start aus der Kuppel (`startdome=0`)

- Neue Schalter nur englisch (N-289), darum `startdome=0` statt `startkuppel=0`. FB steht gleich am Startpunkt (Ende des früheren Austritts), Kamera hinter FB mit Blick zu Turm und Kolosseum; keine Kuppel, kein Austritt, kein Steinring im Hub. Sonst gleich (Kolosseum-Tor, Blob-Corp-Turm, Garage, Lorekeeper) → `02_start_ohne_kuppel.jpg`, `auftritt.phase = fertig`, `kugel = null`.
- Mindscape als Ort: Kuppel im Gelände (`MindSphere.jsx`, DOMES[0]) mit HN animiert, Betreten zu Fuß wie bisher. „Eingang freischießen“ nach V-1917 wartet auf das globale Zerstörungsmodul (b495/b496), nicht Teil von R1.

### 3 · Ein gemeinsames HN-Flächenmodul (`hn=r1`)

- `src/world/hn/hnFlaechen.js`: `createHnFlaeche({ name, art, aspect, palette, seed, echo })` auf dem einen Kern-Wirt (`kernOpts` → derselbe Worker, Material und Schriften einmal), eigene Textur je Fläche, Saat/Palette je Ort, Pause außerhalb des Blicks (kein Tick an den Worker), Budget: höchstens 8 (Handy 4) Flächen gleichzeitig, die nächsten zuerst. Status mit `debug`/`hosttest`: `window.__kfbHn.status()`, `echoJetzt(name)`, `leinwand(name)`.
- **Mindsphere (Kuppel im Gelände):** Saat je Ort, Echo-Kanal `mindsphere`, Pause außerhalb des Frustums, animiert bis 200 m statt Standbild ab 70 m → `03_kuppel_gelaende_echo.jpg`, `video_kuppel_hn_echo.webm`.
- **Gebäude / Viertel / Kartenzonen-Block:** laufen schon über `kernOpts` (Fassade `fassade=r2`, Boden `viertelboden=r2`); mit `hn=r1` Echo-Kanal `fassade` auf der geteilten Fassade (ein Echo je Fläche) → `04_viertel_fassaden.jpg`, `05_viertel_fassaden_echo.jpg`, `video_viertel_fassaden_hn_echo.webm`.
- **Infinite Rooms:** Host-Adapter `src/world/hn/irHypernorm.js` für `setSurfaceMode('hypernorm')` (HOST_CONTRACT „Licht und HyperNorm“, Paket unverändert): eine HN-Fläche auf allen Papierflächen, je Wand ein eigener Ausschnitt (eine Textur, ein Hochladen), Echo-Kanal `kammer`; Rückkehr zu `cards` stellt Material wieder her. Braucht `infiniterooms=r3` (aus). Belegt: Modus `hypernorm`, 12 Papierflächen mit HN-Textur, 133 Bilder in 8 s, Echo-News auf Wand und Boden → `08_infinite_rooms_hn.jpg`, `infinite_rooms.json`. Die R3-Räume sind ein fester Prüfaufbau des Pakets; Lichtprofil der Räume bleibt offen (Vertrag).
- **Aquarium (WS1):** nicht angefasst; Notiz `replies/HYPERNORM_R1/NOTIZ_WS1_AQUARIUM.md` zum Weitergeben.
- **Befund im Stamm (wichtig):** `M1World` rendert die geländeabhängigen Teile (ViertelZone, MindSphere, GeniusLocus, RoadsideBoards), bevor `mods.terrain` da ist, und rendert danach nicht neu. Ergebnis im heutigen Spielstand **ohne** meine Schalter: kein HN-Viertel lädt (Sprung `viertel:naechstes`, 34 m vor dem Ort, `cur false`), keine Kuppel im Gelände (`__kfbMindSphere` fehlt). Mit `hn=r1` rendert `M1World` einmal neu, sobald das Gelände Karten-Orte liefert. WS0 sollte beim Merge entscheiden, ob das Standard wird (betrifft auch Genius Loci und Straßentafeln).

### 4 · Echo-Texte

- Nur per id aus dem BNWN-Bestand `src/data/audio/bnwn-clips.r1.json` (englisch). Zuordnung `src/data/hn/hn-echo.r1.json`: Kanäle `mindsphere` (Pirat + Slogan), `fassade` (Sponsor + Slogan), `kammer` (News + Sponsor), `ticker` (Slogan + Sponsor); Takt, Standzeit, Lage auf der Fläche. Treiber `src/world/hn/hnEcho.js` (Daten erst beim ersten Echo geladen).
- Darstellung über die Sender-Ebene der Fläche. Neu: Stil `echoband` (Bernstein auf einem dunklen Band über dem laufenden Bild; Vollschwarz wie bei den Monitoren fraß auf Kuppel und Fassaden das ganze HN-Bild), Optionen `lage` und `kacheln` (Kuppel: Satz dreimal rundum, im oberen Drittel). Stil `echo` bleibt bitgleich (isoliert geprüft → `07_echo_stile_isoliert.jpg`).

### 5 · Kickoff-Banden-Ticker (nur API)

- `src/modules/hnTicker/hnTicker.js`: `createHnTicker({ name, aspect, seed, palette, auto })` → `inject(text)`, `seedCard({ deckId, num, title })`, `reagiere('goal'|'win'|'fail'|'save'|'demolition'|'card')`, `kontext({ farbe, phase })`, `update(dt, { sichtbar })`, `status()`, `dispose()`. Integrationsnotiz für WSA Kickoff: `src/modules/hnTicker/INTEGRATION.md`. Kickoff-Zweig nicht angefasst; WS0 übergibt nach dem Merge.
- Offen: Für Tor/Sieg/Fail/Parade gibt es keine BNWN-Zeilen; bis WSR liefert, Platzhalter aus dem Bestand (`platzhalter: true`). Abriss und Karte haben echte Zeilen.

### Leistung

Headless Chromium mit GPU (Metal) auf dem MacBook, Dev-Server, je Lauf 240 Bilder nach „bereit“. **Die Maschine war durch andere Sitzungen stark belastet** (gleiche Konfiguration schwankte zwischen 6 und 25 Bildern/s, „bereit“ zwischen 19 und 47 s); die Zahlen zeigen keine Verschlechterung durch R1, eine saubere Messung gehört auf den Mac mini (WSB). Rohdaten: `belege/leistung/*/rundgang.json`.

| Gerät | Stand | Ort | Bild/s | P50 / P95 ms | JS-Heap MB |
|---|---|---|---|---|---|
| Desktop 1280×720 | vorher (Ersatzhaut) | Start | 18,8 | 26,7 / 170,6 | 750 |
| Desktop | Fix (Kern läuft, Kuppel im Hub) | Start | 18,5 | 21,7 / 203,8 | 741 |
| Desktop | `hn=r1,startdome=0` | Start | 25,1 | 19,2 / 124,3 | 741 |
| Desktop | `hn=r1` | Kuppel im Gelände | 16–60 (3 Läufe) | 16,7–51,6 / 18,4–137 | 772–856 |
| Desktop | `hn=r1` | HN-Viertel | 16,5–33 (4 Läufe) | 30–61 / 44–81 | 723–837 |
| Handy-Emulation 390×844 ×2 | vorher | Start | 24,5 | 18,6 / 132,1 | 838 |
| Handy | Fix | Start | 11,6 (Lauf unter Last, „bereit“ 47 s) | 52 / 237 | 759 |
| Handy | `hn=r1,startdome=0` | Start | 34,6 | 17,5 / 79,1 | 798 |
| Handy | `hn=r1` | Kuppel / Viertel | 29 / 23,3 | 20,1 / 112,9 · 45,5 / 63,2 | 737 / 796 |

- Speicher: das Bildpaket hält im Worker 64 (Handy 32) Bilder ≤ 512 px statt 506 Originale; der JS-Heap des Hauptfadens bleibt im Rauschen (741 vs 750 MB am Start).
- Kosten am Start ohne Kuppel (`startdome=0`): keine Kern-Fläche aktiv (Status zeigt nur die vorbereitete Fassade mit 0 Bildern), also kein Worker-Rechnen bis zum ersten HN-Ort.
- Handy-Budget greift: `HN_BUDGET` = 32 Bilder, 12 Bilder/s, höchstens 4 Flächen (Status im JSON).

### Prüfungen

- `node test/unit/hnR1.mjs` PASS (Bildpaket, Echo-Zuordnung, Schalter), `test/unit/flags.mjs` PASS, `test/unit/flagsEn.mjs` PASS.
- Belegläufe: `test/_hn-r1.mjs` (Kern-Zustand, BASE= für Builds), `test/_hn-r1-rundgang.mjs` (Start, Kuppel, Viertel, Bilder, Video, Bildzeiten), `test/_hn-ir.mjs` (Infinite Rooms), `test/_hn-videobilder.mjs` (Einzelbilder aus Videos ohne ffmpeg). Alle Bilder und Videos selbst angesehen.
- Konsolenfehler: nur die bekannten 404er (`card-packs/*/manifest.json`, `/@kfb-audio/…`); im Pack zusätzlich Dateien, die erst nach der Bedarfsmessung laden (Pop-up-Atlas fern, ein BNWN-Ton) – Sache der Pack-Bedarfsliste, nicht HN.

### Offen / Hinweise

- Prüflink: der neue Pack hat 524 Dateien (Kuppel im Gelände und Viertel laden jetzt wirklich). Für eine Artefakt-Version (≤ 512) muss `pack.py` mehr bündeln (z. B. `.m4a`/`.webp` der Pop-ups). Lokal mit Shim geprüft, nicht veröffentlicht.
- Schriften: Der Kern holt das volle Schrift-Manifest von der öffentlichen Medien-Adresse; scheitert das (Artefakt-CSP), nimmt er Systemschriften. Bild läuft trotzdem.
- `test/_hn-dbg.tmp.mjs` ist ein lokales Prüfwerkzeug, nicht committet.
- Eine andere Sitzung hat während der Arbeit `~/kfb-ws0/mergecheck-wt` entfernt; `node_modules` der Worktree zeigt jetzt auf `kfb-mvp/node_modules`.
