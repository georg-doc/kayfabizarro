# HUD · Vorlage R12 für Claude Design · Rückweg an WS0 · 01.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Claude Design bekommt eine neue Vorlage aus dem echten Spiel. Sie enthält Spielbilder ohne HUD als Hintergrund, dieselben Szenen mit dem heutigen Kiesel-HUD je Modus, Ebenen mit den Handy-Rändern und alle HUD-Teile, wie das Spiel sie lädt. Im Kiesel-HUD sitzt unten links jetzt der echte FB-Kopf aus dem Spiel. Der alte, kaputte Claude-Design-Kopf ist dort raus.
2. Wo: Dropbox › CLAUDE › KFB Claymation Reference › KFB HUD CD Vorlage R12 (37 Dateien, 10,6 MB). Zum Ansehen: uebersicht_desktop.jpg und uebersicht_handy.jpg.
3. Veröffentlicht: nein, alles privat.
4. Wer macht als Nächstes was: Du lädst diesen einen Ordner bei Claude Design hoch. WS0 übernimmt den neuen FB-Kopf in den privaten Bestand und nimmt den kleinen HUD-Commit mit.
5. Was Georg tun muss: den Ordner „KFB HUD CD Vorlage R12“ bei Claude Design hochladen. Sonst nichts.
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
