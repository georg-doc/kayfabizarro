# Umgebungs-Sitzung → WS0 · Startzone aus einem Guss R1: helle Dioramen, Materialcodes am Fuß, Umgebung im Start · 02.12.2026

Brief: `replies/BRIEF_WS0_STARTZONE_EIN_GUSS_R1.md` (V-2532), Ergänzungen von WS0: V-2539 (Waldrand, Straßen, Echo-Tafeln), Bühne zuerst, V-2543 (Materialcodes Pflicht). Bilder liegen im Ordner `replies/STARTZONE_EIN_GUSS_R1/` (`vorher/`, `nachher/`, `frueh_*`).

```text
FÜR GEORG
1. Was ist jetzt anders: Die Bauten am Start (Bühne, Turm, Weltdioramen) sind heller und tragen die Spiel-Knete; das Kolosseum-Bild steckt jetzt in einem Erdwulst aus Knete statt mit harter Kante im Boden. Am Fuß jedes Baus liegen Steinchen und Knet-Kügelchen in den Bodenfarben, um den Start steht ein Waldrand, und die Bühne steht in einer Lichtung mit freiem Vorplatz.
2. Wo: nur intern, hinter zwei Schaltern, noch nicht veröffentlicht.
3. Veröffentlicht: nein. Erst nach deinem Ja auf der Bildkarte kommt es in den Spielstand, dann veröffentlicht WSA Stage.
4. Wer macht als Nächstes was: WS0 legt dir eine Bildkarte vorher/nachher vor. Offen sind der Fuß des Kolosseum-Bilds, ein gebauter Weg zur Bühne und hellere Texturen der Bühne, die WSB neu backen soll.
5. Was Georg tun muss: auf der Bildkarte von WS0 wählen, ob der Blob-Corp-Turm schwarz wie entworfen bleibt oder heller grau wird.
```

## Für WS0

**Zweig:** `ws0/startzone-r1` @`7ed9be57` (R1c), gepusht, kein Merge in den Stamm.
- Basis: `game/integration-r2` @698c1bc4 + Bühne `ws0/buehne-arches-r1` @fccd2ce2 (nur in diesen Zweig).
- Danach Stamm Runde 5 @4cf74463 nachgemergt (Konflikt nur in `flagsEn.js`).
- `src/private` nie im Commit. Eigene private Sicht `~/kfb-ws0/startzone-private` (APFS-Klon der Umgebungssicht + Kiesel-HUD + `WSB_BUEHNE_ARCHES_R1`); `kfb-mvp/src/private` nicht berührt.

**Schalter**, englisch und aus (in `flags.js`/`flagsEn.js`; `test/unit/flags` und `flagsEn` grün):
- `dioramalight=r1`
- `startenv=r1`

Ohne Schalter läuft jeder neue Weg ins Leere: Die Module geben `null` zurück, die Kreis-Tests der Belegung bleiben, `zusatz` fehlt im Wald. Belege mit `SLICE1_HASH,hosttest,mute,theater=arches` (+ Schalter).

### 1 · Mentalmodell und Messung (Prime Directive)
**Warum die Dioramen dunkel sind:** Meshy hat Licht und Verdeckung in die Albedo gebacken (V-355 Befund 1). Das Spiellicht ist nicht die Ursache: Auf der Prüfbühne `PROOF_STAGE_R1` (Studio-Licht, ACES 1, Knete) ist die Bühnenfassade genauso dunkel wie im Spiel. Beim Turm kommt Metall dazu: Ohne Umgebungsbild rendert Metall schwarz.

WSBs eigene Studio-Bilder (`50_BLENDER/WSB_BUEHNE_ARCHES_R1/belege/*.jpg`) liegen in Dropbox als 0-Byte-Dateien. Gemessen habe ich deshalb auf der Prüfbühne, mit einer Kopie im Scratchpad: FB-Kanon-Wache aus und three lokal statt CDN. Am Hub ist nichts geändert.

**Helligkeit:**
- **Albedo:** flächengewichtetes Mittel der Spieldatei, sRGB-Luma (`test/_startzone-albedo.mjs`, `_startzone-lichtwerte.mjs`).
- **Spiel:** Luma der Fassade, nur über die Pixel des Objekts (Maske mit Tiefentest, `test/_startzone-blick.mjs`), Mittag, Kamera wie im Gebäudebeleg.
- **Studio:** Prüfbühne, Vorderansicht.

| Diorama | Albedo vorher → nachher | Spiel vorher → nachher (Fassade) | Studio | Materialcodes am Fuß vorher / nachher | Kontaktrunde vorher / nachher |
|---|---|---|---|---|---|
| Bühne Whispering Arches (Meshy) | 66 → 125 (Vorhang 73 → 100) | 16 → 45 | 22 | keine / Rand-WFC (Felsen, Steine, Kies, Kügelchen) + Fuß-Saum an Seiten und Rückseite | Bühnenkante (R1b) / unverändert |
| Blob-Corp-Turm (Meshy, Metall) | 61 → 115 (Ziel „dunkel“) | 18 → 32 (bei Ziel 90; mit 115 sichtbar grau, Bild `nachher/03_turm.jpg`) | 25 | keine / Fuß-Saum | keine / `kontaktSaum` an der Basis |
| Kolosseum-Tor (Knet-Pop-up, Bild) | gemalt hell | 144 → 144 | – | keine / Fuß-Saum (Rückseite und Seiten) | Pop-up-Kontakt (Bestand) |
| Garage (Polyfork, Vertex-Farben) | 114–176 | 61 → 61 (Gegenlicht) | – | keine / Fuß-Saum um das Grundstück | Kontaktflecken (R1f) |
| 20 Weltdioramen (Meshy) | 58–161 → 114–161 (Ziel 125, über 125 unverändert) | nicht im Start | – | Steinbänder + Rand-WFC (Bestand) | Einbettung (Bestand) |
| Bezug im selben Licht | KayKit-Atlas 127 | Kit-Teile 49–104, FB ≈ 101 | | | |

### 2 · Ein Helligkeits-Standard (`dioramalight=r1`)
- **Offline-Normierung geht hier nicht:** Neue GLB-Texturen gehören in `assets/private` (WSB-Weg). Deshalb sitzt der Standard an einer Stelle im Code (`src/look/dioramaLicht.js`, Georg V-2532 erlaubt das).
  - Kurve auf die Luminanz: Y' = Y^γ, rgb · Y'/Y, höchster Kanal ≤ 0,95. Farbton und Sättigung bleiben.
  - Metall wird 0, Spiel-Knete kfb-clay v1.1 kommt auf Diorama-Materialien ohne Knete.
  - Die Knete ersetzt die Materialien; die Farbrolle der Weltdioramen wird danach wieder angehängt, der Programm-Schlüssel bleibt eindeutig.
  - Kein Licht, kein Tone-Mapping.
- **Werte als Daten je Diorama:** `src/data/look/kfb-diorama-licht.r1.json` (γ, Albedo vorher/nachher, Zielklasse), erzeugt mit `node test/_startzone-lichtwerte.mjs --schreiben`.
  - Ziele: standard 125 (Band der Kit-Teile), dunkel 115 (MiB-Turm), samt 100 (Vorhang); γ ≥ 0,45.
  - Theaterbühne B9 erreicht wegen satter Farbe nur 114.
- **Eingehängt in:** Bühne (`ArchesWirt.jsx`, Haus und Vorhang), Turm (`Starthub.jsx`), Weltdioramen (`world/dioramen/index.js`).
- **WSB-Punkte (Teamlack-Plan):**
  - 1 (je Diorama) passt.
  - 2 (beide Richtungen): Gelände → Objekt gebaut; Objekt → Gelände ist offen.
  - 4 (einsetzen) als Richtung aufgenommen.
  - 3 (Kiesel in Objektfarbe) nicht übernommen, wegen V-1189/V-1201 (WS0 bestätigt).

### 3 · Materialcodes und Kontaktrunde am Fuß (`startenv=r1`)
- **Rand-WFC (V-1954):** Die Start-Dioramen melden ihre Fuß-Ellipsen beim Verteiler (`startFuesse` → `fu`). Die Kaskade setzt nah am Fuß Felsen und Steine, außen Kies und Kügelchen.
- **Fuß-Saum:** Auf dem Hub-Platz ist die Kaskade zu dünn (nur 8 Teile in den Fuß-Zonen). Darum gibt es dort einen Fuß-Saum aus dem Bestand des Dressings (`saumIn` in `placeVeg.js`):
  - Gruppen auf rund 46 % des Umfangs, mit Lücken, tangential.
  - Knet-Kügelchen über `addBall` in Bandphase, Steinchen aus dem Steinkit über den Kontakt-Weg, Gras aus den Vorlagen.
  - Das Vorfeld zur Hub-Mitte bleibt frei.
- **Kontaktrunde:**
  - Turm: neu mit `kontaktSaum`.
  - Bühne: Kontaktlinie an der Bühnenkante (R1b), unverändert.
  - Garage und Pop-up: Bestand.

### 4 · Umgebung im Start (`startenv=r1`)
- **Freiflächen-Karte statt Sperrkreis:** `src/world/startenv/startenv.js` `startFrei`, in `occupancy.vegFixedKeepout` und als `startKeepout` in `KEEPOUT_FNS`. Frei bleiben:
  - der Hub-Platz im Ring, Ring und Ausfahrten mit 3 m Bankett;
  - der Platz links vom Turm (**Annahme:** 52 m bei −130°, r 16; im Code gibt es noch keinen Ort für die Karten-Arena);
  - Bühnenhaus + 0,4 m, der Vorplatz-Fächer (30 m, ±25°) und die Gasse zur Bühne;
  - die Echo-Tafel-Plätze.
- **Pop-ups und Startplan bleiben streng:** Platzwahl und Startplan prüfen weiter gegen den alten Kreis.
- **Waldrand (V-2539):** zusätzliche Waldmasse für Wald R1b, als Ring 46–125 m um die Hub-Mitte, Innenrand gewellt (`forestRule.js` `zusatz`, `placeWorker.js` `waldrandMasse`). Gruppen und Lichtungen kommen aus derselben Regel. Die Bühne bei 108 m steht in einer Lichtung.
- **Echo-Tafeln (V-2539, HN R1d):**
  - Zwei Plätze an der Gasse zur Bühne (`echoPlaetze`, 5,5 m seitlich, gedreht zum Vorplatz), im Bewuchs frei, mit Fuß-Saum an den Pfosten.
  - Übergabe an `EINZEL.echotafel`, sobald das HN-Modul im Zweig ist (Merge-Runde 6).
  - Das Bild mit Tafel im Startblick ist offen: In diesem Zweig fehlt das Modul, und den HN-Zweig habe ich nicht hereingenommen.
- **Weg zur Bühne:** nur als freie Gasse.
  - Ein Straßenband ohne Geländeanschluss lag auf den Hügeln halb eingegraben und las als graue Platten. Ich habe es wieder entfernt.
  - **Offen:** gebauter Weg über das Straßennetz oder den Gelände-Owner.
- **Straßen der Strecken-Welt:** `strassennetz=r1` ist nicht gekoppelt.
  - Gemessen mit `test/_startzone-probe.mjs`: Mit Netz rechnete der Verteiler am Start in 60 s nur **1 Zelle statt 29**; ohne Netz 29, wie ohne Schalter (bekannter Lade-Hänger, V-1911).
  - **Offen**, bis der Hänger behoben ist.
- **Alien-Zonen:** 230 m um den Start, unverändert.

### 5 · Belege (`test/_startzone-beleg.mjs`)
Pflichtwerkzeug `beleg.mjs`, `fbKanonPruefen` vor jedem FB-Bild. FB stand in Ruhehaltung (Armwinkel 49° in allen Bildern). Mittag gehalten, HUD aus, gleiche Kamera vorher/nachher. Ich habe jedes Bild selbst angesehen.

| Datei (vorher/ und nachher/) | Satz |
|---|---|
| `01_startblick.jpg` | Startblick nach dem Laden (Spielkamera): nachher Wald hinter Turm und Kolosseum, Turm grau statt schwarz |
| `02_kolosseum.jpg` | Kolosseum-Tor von vorn, nachher Palmen und Wald dahinter |
| `03_turm.jpg` | Turm von vorn: nachher Form und Platten lesbar, Wald und Bühne im Hintergrund |
| `04_garage.jpg` | Garage: Wald hinter dem Grundstück |
| `05_buehne.jpg` | Bühne aus der Annäherung: heller, Steine, Kügelchen, Waldgruppen, Vorplatz frei |
| `06–09_fuss_*.jpg` | Fuß-Nahbilder je Diorama (V-2543): Kügelchen in Bandfarbe, Steinchen, Kontaktrunde am Turm |
| `frueh_01/02/03_*.jpg` | frühes Vorher/nachher der Bühne (25 m, 45 m) |
| `nachher/10_start_zur_buehne_intern.mp4` | **intern, nicht für die Bildkarte:** FB klein, kommt spät ins Bild, die Bühne steht am Rand. Für Weg-Videos fehlt in `beleg.mjs` ein Preset (SOP: Preset dort ergänzen); offen |

**Bildzeit am Startpunkt:** 240 Bilder, readPixels, 1600×900, PW_GPU, GPU-Lock, abwechselnd vorher/nachher (`bildzeit_paare_runde1/2.txt`).

| Paar | vorher p50 / p95 ms | nachher p50 / p95 ms |
|---|---|---|
| R1 1 | 29,9 / 36,9 | 46,7 / 61,5 (Ausreißer) |
| R1 2 | 26,6 / 38,1 | 29,7 / 37,5 |
| R1 3 | 27,7 / 35,6 | 29,3 / 38,0 |
| R2 1 | 42,8 / 60,3 | 35,7 / 53,8 |
| R2 2 | 34,9 / 53,3 | 37,5 / 52,5 |

- **Ergebnis:** Die Paarunterschiede im Median liegen zwischen −7 und +3 ms, also im Rauschen der ausgelasteten Maschine; ein Rückschritt ist nicht belegt.
- **Sicher:** Dreiecke 824 k → 922 k (+12 %, Waldring und Steine), Draw-Calls 227 → 230.
- **Empfehlung:** Messung auf dem Mac mini.

**Blinder Kritiker** (`tools/CRITIC_BLIND_PROMPT.md`, Sonnet, nur Stills):

| Runde | Ergebnis | Achsen |
|---|---|---|
| 1 | FAIL, Mittel 4,75 | A 5, B 5, C 3, E 6 |
| 2 | FAIL, Mittel 5,8 | A 6, B 6, C 4, E 7, H 6 |

Nach Runde 1 behoben:
- Turm war zu dunkel (Ziel 90 → 115).
- Wald fehlte im Startblick (Ring ab 46 statt 62 m).

Offen nach Runde 2 (kein schneller Fix, deshalb hier gestoppt):
1. **Fuß des Kolosseum-Pop-ups:** Das 2D-Bild sitzt mit harter Fußlinie im Boden (`popupClayCore` sink), Kügelchen liegen davor. Bestand des Pop-up-Systems.
2. **Kügelchen auf dem Hub-Boden:** Sie lesen halbtransparent und teils fremdfarbig (rosa auf Blau). Der Band-Farbweg der Kügelchen (`groundBandHook`) trifft den Hub-Boden nicht. Prüfen, bevor die Karte an Georg geht.
3. **Rückwand der Bühne:** matschig und gedehnt (Meshy-LOD1-Textur), dazu ein dünner Spalt am Fuß. Gehört an WSB, siehe Liste unten.
4. **Waldrand nicht durchgehend:** Am steilen Hügel hinter dem Kolosseum setzt Wald R1b wegen der Hanggrenze ≤ 28° keine Bäume.

### R1b (WS0-Auftrag nach dem Kritiker-FAIL, gleiche Fuß-Kameras)
1. **Kügelchen auf dem Hub-Boden:** Die Fremdfarbe kam aus der Biomwahl. Der Saum nahm das Biom der Zellmitte, die Kaskade das stärkste Biom-Gewicht aus dem Worker. Der Boden wählt sein Biom aber je Fleck (`gBioSel`, biomeTerrain).
   - Jetzt nimmt jede Kugel im Startbereich (140 m um den Hub, 60 m um die Bühne) das Biom aus `look/bandColorAt.js`. Das ist der JS-Zwilling des Boden-Shaders, mit denselben Uniforms und Gewichten. Kein Sonderweg.
   - Die Kugeln sind deckend (der Shader verwirft ihre Ränder hart). Der „halbtransparente“ Eindruck kam vom falschen Ton.
   - Bild `nachher/07_fuss_turm.jpg`: violett auf violett. `08`: orange/violett. `06`: blau auf blau.
2. **Turm und Garage, Ecken nackt:** Ja, der Ortskreis hatte die Kaskade gesperrt (V-2542). Das ist seit R1 behoben, auf dem Hub-Platz ist die Kaskade aber dünn. Darum läuft der Fuß-Saum jetzt am echten Umriss:
   - Turm: an der gemessenen Basis-Box (`fussMelden` aus `Starthub.jsx`), Tür ±1,2 m frei.
   - Garage: an den Grundrissen der Stücke (`garageEcken`) und um die Drehbühne.
   - Abstand der Kugeln zum Umriss 0,05–0,95 m.
   - In den Fuß-Zonen darf die Kaskade jetzt auch innerhalb der Ellipse Steine setzen, im Startblick liegen Felsen am Fuß von Turm und Kolosseum.
3. **Kolosseum-Fuß:** Mit dem Bestand gebrochen. Kügelchen und Steinchen liegen jetzt auch vor der Bildkante, Toröffnung ±1,6 m frei.
   - Die harte Kante bleibt. **Ursache:** `src/world/popupClayCore.js`, `make()`: Das Pop-up ist ein flaches Bild, die Fußlinie sitzt per `insertFussY` und `t.sink` (Anteil der Bildhöhe) im Gelände. Wo die Ebene das Gelände schneidet, entsteht eine gerade, aus der Nähe schräge Kante.
   - Der Kontaktfleck `popupSchatten` liest aus der Nähe kaum.
   - Der Fix gehört ins Pop-up-System (Fuß-Wulst aus Knete bzw. Fußstreifen nach V-1701 am Bildrand). Zur Vergabe bei WS0.
4. Bühnen-Rückwand: Warteliste WS0/WSB. Hang ohne Wald: ok.

**Blinder Kritiker Runde 3:** FAIL, Mittel 6,25 (A 7, B 6, C 5, E 7; vorher 4,75 → 5,8). Restmängel:
- Kolosseum-Kante (siehe 3).
- Turm noch dunkelgrau: Ziel 115. Weiter aufhellen macht aus dem MiB-Schwarz ein Grau, das ist eine Gestaltungsfrage, Vorschlag Bildoption für Georg.
- Bühnen-Seitenwand unscharf, dazu Bäume am Bildrand von `05_buehne.jpg`. Der Vorplatz-Fächer selbst ist frei; die Bäume stehen seitlich vor der Kamera bei 20°.

### R1c (WS0: Kolosseum-Kante selbst, Turm-Fuß, Turm-Bildwahl)
1. **Fuß-Wulst am Kolosseum-Bild:** `src/world/startenv/fussWulst.js`, eingehängt in `popupClayCore.js` `make()`/`tick()`/`kill()`.
   - Nur mit `startenv=r1` und nur für `TUER_ROEMISCH_01`; die anderen Pop-ups bleiben unberührt, ohne Schalter bitgleich.
   - Bau: zwei Reihen Knet-Klumpen (InstancedMesh, Spiel-Knete) über der Schnittlinie, vor und hinter dem Bild.
   - Jeder Klumpen sitzt auf der Geländehöhe an seiner Stelle und dreht mit dem Bild.
   - Farbe im Shader wie die Kügelchen (`groundBandHook`/`kfbGroundBand`, Biom aus der Fleckenwahl). Der erste Versuch rechnete die Farbe mit `bandColorAt` vor und traf den sichtbaren Boden nicht (orange auf Blau, eigene Bildprüfung).
   - Das Gelände reicht `PopupClay` jetzt als Prop `terrain` durch (`M1World.jsx`), ungenutzt ohne Schalter.
2. **Turm-Fuß:** Jede Sockelecke bekommt immer eine Gruppe; das gilt auch für die Garagen-Stücke. Die Saum-Kugeln sind etwas größer und dunkler (`hg` 0,84–0,90 statt 0,97–1,03), damit sie deckend lesen, Bandfarbe bleibt. Bild `nachher/07_fuss_turm.jpg`.
3. **Turm-Bildwahl:** `turmwahl/A_turm_schwarz_wie_entworfen.jpg` und `turmwahl/B_turm_heller_grau.jpg`, aus derselben Kamera wie `03_turm`.
   - A nutzt den Prüfparameter `dioramalightskip=blobcorp_turm`: Turm wie entworfen, ohne Kurve und Knete.
   - B ist der Standard mit Ziel 115.

**Blinder Kritiker Runde 4:** FAIL knapp, Mittel 6,8 (A 7, B 7, C 6, E 7, H 7). Verlauf 4,75 → 5,8 → 6,25 → 6,8.
- **Restmängel:**
  - Kolosseum: Kontaktschatten liest aus der Nähe kaum, Kügelchen „blau auf Blau kaum sichtbar“.
  - Bühne: Seitenwand matschig, helle Naht am Fuß (Meshy-Textur, Warteliste WSB).
  - Waldrand auf der Kolosseum-Seite dünn (steiler Hang, Hanggrenze Wald R1b).
- **Regelkonflikt, kein Mangel:** Der Kritiker fordert Kügelchen „mit Kontrast zum Band“. Georg V-1189/V-1201 verlangt die Bandfarbe; die Kügelchen bleiben deshalb in Bandfarbe.

### Texturen für WSB (neu entlichtet backen, gleiche Farben)
Albedo unter 100, die Zahl ist die gemessene Albedo-Luma:
- **Bühne:** `WSB_BUEHNE_ARCHES_R1/_privat_meshy/KFB_Buehne_WhisperingArches_lod0/lod1.r1.glb` (M_Arches_1024, 66; Rückwand auch schärfer).
- **Turm:** `B40/_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r10b.glb` (61, Flächen KFB_HN_Flaeche/KFB_Profile mit Metall 0,4).
- **B9 (je `.lod60k.glb` und Original):**

| Diorama | Albedo |
|---|---|
| dystopia_alley | 58 |
| prison_panopticon | 67 |
| retro_arcade_casino | 76 |
| theater_stage | 78 |
| portal_ruin_a/b | 85 |
| verdant_ruins | 87 |
| comic_broadcast | 88 |
| goblin_bank | 91 |
| akashic_library | 94 |
| atlantis | 96 |
| alien_workshop | 98 |

Sind sie neu gebacken, wird ihr γ in der Datendatei 1, und der Laufzeit-Patch entfällt.

### Dateien
- **Neu:**
  - `src/look/dioramaLicht.js`, `src/data/look/kfb-diorama-licht.r1.json`, `src/world/startenv/startenv.js`
  - `docs/starthub/KONZEPTBLATT_STARTZONE_R1.md` (Kopie im Bildordner)
  - `test/_startzone-{albedo,lichtwerte,blick,buehne,probe,beleg}.mjs`
- **Geändert:** `flags.js`, `flagsEn.js`, `occupancy.js`, `placeVeg.js`, `placeWorker.js`, `forestRule.js`, `world/dioramen/index.js`, `buehne/ArchesWirt.jsx`, `starthub/Starthub.jsx`.
- **Platte:** `test/out` und `dist` nach den Läufen abgeräumt. Worktree `~/kfb-ws0/startzone-wt` und private Sicht bleiben bis nach dem Merge.
