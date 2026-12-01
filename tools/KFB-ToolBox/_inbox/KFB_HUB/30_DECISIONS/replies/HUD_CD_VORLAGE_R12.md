# HUD · Vorlage R12 für Claude Design · Rückweg an WS0 · 01.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Claude Design bekommt eine neue Vorlage aus dem echten Spiel. Sie enthält Spielbilder ohne HUD als Hintergrund, dieselben Szenen mit dem heutigen Kiesel-HUD je Modus, Ebenen mit den Handy-Rändern und alle HUD-Teile, wie das Spiel sie lädt. Im Kiesel-HUD sitzt unten links jetzt der echte FB-Kopf aus dem Spiel. Der alte, kaputte Claude-Design-Kopf ist dort raus.
2. Wo: Dropbox › CLAUDE › KFB Claymation Reference › KFB HUD CD Vorlage R12 (37 Dateien, 10,6 MB). Zum Ansehen: uebersicht_desktop.jpg und uebersicht_handy.jpg.
3. Veröffentlicht: nein, alles privat.
4. Wer macht als Nächstes was: Du lädst diesen einen Ordner bei Claude Design hoch. WS0 übernimmt den neuen FB-Kopf in den privaten Bestand und nimmt den kleinen HUD-Commit mit.
5. Was Georg tun muss: den Ordner „KFB HUD CD Vorlage R12“ bei Claude Design hochladen. Sonst nichts.

NACHTRAG R12b (Georg 01.12.: Hintergründe neu mit dem Starthub-Start)
- Die ersten Bilder zeigten das gestrichene Amphitheater aus einem alten Teststand. Alle Hintergründe und HUD-Bilder sind jetzt aus dem echten Spielstart neu: Starthub-Start, FB beim Lorekeeper, Starthub-Garage, Strecke am Hafen, Dungeon.
- Gleicher Ordner, alte Bilder ersetzt. Die Terrain-Sitzung prüft die Bilder und packt das ZIP neu. Danach den Ordner bei Claude Design noch einmal hochladen.
```

## Für WS0

**Ablage**
- Dropbox `KFB Claymation Reference/KFB HUD CD Vorlage R12/`: 37 Dateien, 10,6 MB, kein ZIP über 30 MB (`teile_r12.zip` hat 2,9 MB).
- Privater Zweig `cd/hud-vorlage-r12` @`eb4c1c2e`: eigener Zweig ohne Spielcode, wie `cd/hud-r10-modi`. Er enthält dieselben 37 Dateien plus `werkzeug/` (Aufnahme-, Ebenen-, Paket- und Kopfskript). `MANIFEST.json` hat sha256 je Datei.

**Quelle der Bilder:** Stamm `game/integration-r2 @02fd2bb3` mit `hudkit=kiesel`, dazu ein Commit (siehe unten).
- Aufgenommen erst nach `__kfbReady`, ohne Ladevorhang.
- `debug` ist nur für die Sprung-APIs gesetzt, `clean` und `drivepanel=0` halten Entwicklertexte und die Licht-Palette aus dem Bild.
- Mittag fest (`hour=12`, `tagmin=100000`, `weather=klar`).
- „Ohne HUD“ heißt: Alle DOM-Elemente außer der Spiel-Leinwand sind unsichtbar. Szene und Kamera bleiben wie im Spiel.
- Ich habe jedes Bild selbst angesehen. Keins zeigt einen Vorhang.
- Konsole: nur die bekannten 404 auf `card-packs/*/manifest.json` (Dev-Server ohne Kartenpakete).

### Inhalt (Auftrag 1–4)
1. **Hintergründe ohne HUD**, Desktop 1920×1080 und Handy 844×390 @2x:
   - `welt_tag` (Startplatz am Amphitheater)
   - `welt_figur_gespraech` (FB auf der Bühne, das Spielgespräch mit der Startfigur läuft)
   - `garage_rucksack` (FB im gerufenen Wagen auf freier Wiese)
   - `kickoff_kicker_buehne`
   - `dungeon_raum` (erster Raum im Karten-Dungeon)
2. **Referenzen mit Kiesel-HUD R3**, je Gerät 9 Bilder: Welt, Gespräch (Michelle), Rucksack, Kayfabrication (+20 slots mit Ökonomie-Kosten), Settings, Kickoff Start, Kickoff Match, Kickoff Combat, Dungeon.
   - Safe Areas als eigene durchsichtige Ebene in Bildgröße: `safe_desktop_1920x1080.png` und `safe_handy_844x390@2x.png`.
   - Darin: HUD-Rand, Handy-Geräterand l47 r47 b21, HUD-Plätze im Modus Welt.
3. **Teile** in `teile_r12.zip`, 109 Dateien:
   - `por_*.webp` (R2-Schnitte) mit `portraet_kiesel_r1.json`
   - Avatar `fb_kopf.webp`
   - Clay-Knöpfe (`k2w_*`, `smooth_r2`: `i_close`, `glyph_base_exit`, `r_check`, `r_close`, `r_back`, `r_next`)
   - HUD-Symbole, Fahrzeuge, Jetpacks, `washi_r2` mit Manifest
   - Liste Teil → Datei → wo im Spiel: `TEILE.md`. Übersicht: `teile_uebersicht.jpg`.
4. **README** für Claude Design: Diese Bilder und Teile sind die Grundlage. Der eigene FB-Kopf, alte Porträts, alte Hintergründe und Rahmen-Artefakte sind nicht mehr zu verwenden.

### Abweichungen, die das Spiel erzwingt
1. **FB-Kopf im Kiesel-HUD:** Das HUD R3 zeigte unten links noch `kiesel_r1/head.png`, also den gesperrten Claude-Design-Kopf aus `hud-r6/a` (V-2432).
   - Neuer Commit `bc713108` auf `hud/kiesel-r8-einbau` (auf `cf9d09dc`, gepusht): Der Figur-Knopf zeigt `fb_kopf.webp`, geschnitten aus `por_frizzlebob.webp` (Hero-Bühne, Schnitt am Hals, `scripts/hud-kit/fb_kopf_r1.py`).
   - Fehlt die Datei im privaten Bestand, fällt der Knopf auf `head.png` zurück.
   - Die Referenzbilder sind mit diesem Stand aufgenommen (02fd2bb3 plus diese eine Zeile).
   - **Neue private Datei, bitte übernehmen:** `src/private/70_HUD/kiesel_r1/fb_kopf.webp` (252×331, 16 KB). Dazu eine Zeile in `kiesel_r1/QUELLE.md`. Im privaten Checkout ist nichts committet und nichts gestaget.
2. **Kickoff-Arena:** Sie ist nicht im Stamm. Sie liegt auf `kickoff/arena-rezept-r1`, und die Seite `kfb-kickoff…chatgpt.site` ist privat (401).
   - Der Hintergrund `kickoff_kicker_buehne` zeigt deshalb die Kicker-Bühne aus dem Stamm (`kicker=r1`, Spielfeld mit Banden und Bots). Im README steht das so.
   - Ein echtes Arena-Bild kann WSA Kickoff aus seinem Zweig nachliefern.
3. **Kickoff- und Dungeon-HUD:** Den Modus setzt weiter der Datenplatz `__kfbKiesel.kickoff()` bzw. `.mode('dungeon')`, die Werte sind Platzhalter. Der Dungeon-Raum selbst ist echt (`dungeon=r4`, `dungeonBetreten`).
4. **Gesprächssituation:** Kein Sprungziel brachte FB nah genug an eine sichtbare Figur.
   - Die Szenen-Sprünge stellen FB vor verdeckte Figuren oder in die Nacht.
   - Darum geht FB vom Start auf die Bühne. Dort beginnt das Spielgespräch mit der Startfigur.
   - Das Kiesel-Referenzbild zeigt Michelle im Kasten (Café-Testskript), weil die Startfigur kein Kiesel-Porträt hat.

### Offen
- Lorekeeper-Porträt fehlt weiter.
- `washi_r2` ist nur geschnitten, im Spiel nicht verdrahtet (R11).
- Die R1d-Kopfbilder von WSB in `KFB_HUB/50_BLENDER/HUD_ASSETS_R1/npc_r1d/` sind lokal 0 Byte (nur online in Dropbox). Der FB-Kopf kommt deshalb aus dem vorhandenen `por_frizzlebob.webp`.

## Nachtrag R12b · Hintergründe aus dem Spielstart (01.12.2026)

Auslöser: Georg hat die R12-Hintergründe abgelehnt (Amphitheater, Platzhalter). Ursache: Die Aufnahmen liefen auf dem alten langen m1-Hash (`start=wfc` …), nicht auf `SLICE1_HASH`. Ab jetzt gilt für alle Aufnahmen dieser Sitzung: Basis `SLICE1_HASH` aus `src/siteHash.js`, nur Bild-Schalter dazu.

**Hash:** `SLICE1_HASH` mit `hudkit=clay → hudkit=kiesel`, dazu `hosttest,clean,drivepanel=0,hour=12,tagmin=100000,weather=klar,mute`, je Szene `dungeon=r4` bzw. `apex=harbor,strassennetz=r1`.
- `hosttest` statt `debug`: Er gibt die Prüf-APIs frei (`debug.js` prüft `/debug|hosttest/`). Er setzt aber nicht den Starthub-eigenen `debug`, der die Bodenschilder „Console: missing“, „Speaker Corner: missing“ und „Portal to HN chamber: not wired“ in die 3D-Szene zeichnet.
- Skript: `werkzeug/vorlage_r12b.mjs` im Zweig.

**Neue Bilder** (Ordner `KFB HUD CD Vorlage R12`, Zweig `cd/hud-vorlage-r12` @`36bca8a0`):
- `bg_*`: `starthub_start`, `starthub_gespraech_lorekeeper`, `starthub_garage`, `strecke_tag_hafen`, `dungeon_raum`
- `hud_*` 01–10: 10 ist neu, Welt in der Strecken-Welt.
- `uebersicht_*`, `README.md` und `MANIFEST.json` sind neu, `teile_r12.zip` und `TEILE.md` sind unverändert.
- 39 Dateien, 11,0 MB. Die alten 30 Bilder liegen außerhalb von Dropbox im Scratchpad dieser Sitzung.

**So entstanden die Szenen:**
1. **Start:** Erst nach dem Kuppel-Auftritt (`__kfbStarthub.status().auftritt.phase === 'fertig'`), Kamera wie im Spiel.
2. **Gespräch:** FB per `__kfbM1.spielerTeleport` 3,4 m vor den Lorekeeper am Pult, Kamera unverändert in Startrichtung.
   - Der Kiesel-Kasten zeigt „Lorekeeper“ mit leerem Porträtfeld (kein Porträt vorhanden), Text = Prüfgespräch.
3. **Garage:** `__kfbStarthub.vorGarage()`, Drehbühne mit Crimson Flame Dragster (3/17), Hebebühne mit Patch Vireo.
   - Rucksack-Referenz vor der Garage.
4. **Strecke:** `springe('zufahrt:harbor:0')`. FB auf der Zufahrt mit Mittellinie, dahinter die Einmündung in die Strecke, Kai, Container, Kräne.
5. **Kickoff Start, Match und Combat:** vor dem Kolosseum-Tor (`vorTor('arena')`), dem Eingang zur Arena. Die Arena selbst ist nicht im Stamm.
6. **Dungeon:** `dungeonBetreten()`, Raum 1.

**Selbst geprüft, auffällig:**
- **Kickoff „Choose your car“:** Erster Wagen ist „Patch Vireo“, im Kiesel-HUD ohne Bild (leere Karte, nur Name). Für das Bild ist der zweite Wagen gewählt (Brasswing Roadster). Lücke: `veh_patch_vireo.webp` fehlt in `kiesel_r1`.
- **Starthub-Garage:** Am Himmel schwebt ein großes rot-blaues Blob-Objekt. Ob es gewollt ist, kann ich nicht sagen.
- **Mindscape-Kugel:** `status().kugel` meldet `engine: 'Ersatzhaut'`, Fehler `Unexpected token '<' … not valid JSON`. Eine JSON-Anfrage bekommt auf dem Dev-Server HTML zurück. Am Handy steht die Kugel am rechten Rand des Garagenbilds.
- **Strecke Hafen:** Hinter dem Kai liegt am Horizont ein dünner rot-violett gesprenkelter Streifen (fernes Gelände oder Meer).
  - Fahrbahn, Linien, Leitplanken und Container sind ohne Fehler.
- **Dungeon:** Wandkarten mit Text, oben rechts angeschnittenes „Shine Test“, wie in R12.
- **Konsole:** nur die bekannten 404 auf `card-packs/*/manifest.json`. Kein Vorhang, keine Entwicklertexte.
- **Safe-Ebenen** unverändert (HUD-Lage gleich).

**Korrektur R12b (Prüfung der Terrain-Sitzung), Zweig @`6f5bb7fc`:**
- **Garage neu, Desktop und Handy, mit und ohne HUD:** Die Mindscape-Kugel mit Ersatzhaut schwebte im Bild.
  - Ursache: Der Kugel fehlt auf dem Dev-Server `h15/`, die H15-Seite liegt nur im Site-Build. Das ist kein Zwei-Minuten-Fix.
  - Lösung: Kamera nach `vorGarage` auf Polar 1,0 statt 1,3, am Handy zusätzlich +0,14 rad Azimut (sonst Kuppel am rechten Rand). Skript `werkzeug/vorlage_r12b_garage.mjs`.
- **Alle `hud_*` neu:** Ohne den Prüfknopf „Bühne (J)“ (`[data-ui="buehne-panel-knopf"]` per CSS nur im Aufnahmeskript). Sonst gleiche Szenen.
- **README:** Neue Zeile „Stage target will be dropped; don't design it.“
- **Offen für die HUD-Runde:** `veh_patch_vireo.webp` fehlt in `kiesel_r1`.
