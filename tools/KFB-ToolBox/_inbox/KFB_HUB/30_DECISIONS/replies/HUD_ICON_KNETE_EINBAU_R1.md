# HUD · Icons in Spiel-Knete eingebaut (ICON_KNETE_R1 A+B) · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Im HUD sind Fahrzeuge, Jetpacks, Waffen, Aktionsknöpfe und der FB-Kopf unten links jetzt aus derselben Spiel-Knete. Die Gesprächsporträts bleiben vorerst wie bisher: Die neuen Knete-Köpfe zeigen nur den Kopf und stehen im Gesprächskasten klein und schwebend. Dafür braucht es Büsten in Knete.
2. Wo: nur intern, Zweig hud/kiesel-r8-einbau. Belege alt/neu im Ordner HUD_ICON_KNETE_EINBAU_R1 hier.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 übernimmt die privaten Bilder nach assets/private und nimmt den Commit in Merge-Runde 4 mit. Für die Porträts müsste WSB Büsten in Knete liefern (Kopf mit Schultern wie bisher).
5. Was Georg tun muss: nichts. Wenn du die Porträts ansehen willst: verworfen_desktop_portraets_kopf_knete.jpg (links alt, rechts mit Knete-Kopf).

NACHTRAG (Folgepunkte, gleicher Tag)
- Die Gesprächsporträts sind jetzt auch Knete: aus WSBs Büsten ausgeschnitten, Kopf gleich groß und an derselben Stelle wie bisher. Beleg altneu_desktop_folge_portraets_buesten.jpg.
- Die Aktionsknöpfe des Kiesel-HUD (Fäuste, Blaster, Schwert, Rakete, Granate, Gehen, Jetpack, Fahrzeug) sind jetzt Knete, gleich groß wie vorher. Die Knete-Faust ist dunkelbraun und am Handy schwerer zu erkennen als die alte helle Faust (folge_zoom_faust.jpg).
```

## Für WS0

**Commit:** `f9bdfa9b` auf `hud/kiesel-r8-einbau`, auf `3bff4287`, gepusht.

**Quelle:** `wsb/icon-knete-r1b @85bd59a0`.

### Was getauscht ist (Platz → Datei, alt → neu)

| Platz im Spiel | alt | neu |
|---|---|---|
| Kiesel: Garage, Reise-Fächer (Fahrzeugreihe), Kickoff-Fahrzeugwahl (`vehImg`) | `70_HUD/kiesel_r1/veh_<id>.webp` (14, 192 px, Claude Design) | dieselben Namen aus `WSB_ICON_KNETE_R1/kiesel_r1b/veh_<id>.webp` (18, 512 px, farbabgeglichen). Neu dazu: `bathtub_kart`, `cabrio_skyline`, `kart_turbo`, `sub_racer`. |
| Kiesel: Garage Reiter Jetpacks, Reise-Fächer Jetpackreihe (`jetImg`) | `kiesel_r1/jet_{diesel,rocket,twin}.webp` | `WSB_ICON_KNETE_R1/kiesel_r1/jet_<key>.webp` (8). Nur die 3 aus `JET_VARIANTEN` erscheinen, die 5 anderen liegen ohne neue Einträge. |
| Kiesel: Figur-Knopf unten links / am Handy oben links | `kiesel_r1/fb_kopf.webp` (aus `por_frizzlebob`, 3/4) | `kiesel_r1b/kopf_frizzlebob.webp`, nur auf den Bildinhalt zugeschnitten (+6 px Rand, 220×305). Höhe des Knopfs unverändert. |
| Waffen-`.shot` (Rucksack-Fach und -Detail, Waffen-Fächer, Minimal-/Washi-Rucksack, hudV6-Hero) | Modell-Thumbnail (`combat.thumbnail`, live gerendert) | `HERO_R1/out_waffen_knete_r1/hud/512/<id>.png`, sonst `out_waffen_knete_r2/…` (neu `src/hud/knetShot.js`, eingesetzt in `M1World.jsx`) |
| Roboarm-Fächer (`roboarmSlots.js`) | Modell-Thumbnail 96 px | `out_waffen_knete_r2/hud/512/roboarm_<id>.png`, sonst Thumbnail |
| Kiesel-Rucksack, Waffen | Claude-Design-Glyphe (`WIMG`: `hero_blaster`, `w_sword`, `w_rocket`, `hero_granate`), sonst `.shot` | zuerst Knete-Hero (`knetShot`), dann wie bisher |
| `src/assets/hud_v6/icons/` (hudV6/Clay-HUD, Fallback `weaponIcon` im Kiesel) | 13 alte Icons | `core/{gun,sword,punch,donut}`, `weapons/{cartoon_bomb,gatling,grenade,rocket_launcher}`, `travel/{cape,walk_boot,jetpack,drive_car,rocket}`. Gleiche Namen und Pixelgrößen; `gun` von 256 auf 128 verkleinert. Wo r1a und r1b dasselbe liefern (sword, grenade, rocket_launcher), gilt r1b. |

**Waffen-IDs:**
- **Direkt per ID:** pistol, rifle, rocket, katana, crossbow, wand, bow, clownbomb und alle K10-/Kenney-Kits mit gleicher ID.
- **Abweichende IDs:** Spiel und WSB benennen anders; zugeordnet über die Waffenkarte in `combatPlayer.r2.js`, also gleiches Modell:

  | Spiel | Job |
  |---|---|
  | gatling | minigun |
  | grenade | smokebomb |
  | spreadshot | actionfigure_gun |
  | sword | kfb_kit_skeleton_blade |
  | club | orc_club |
  | axe | orc_axe |
  | railgun | sniper |
  | blaster | heroman_blaster |

- **Keine neuen Waffen.** Boss-, Schild- und Stangenwaffen aus r2 liegen bereit und erscheinen nur, wo das Spiel sie als Waffe führt.

### Neue private Dateien (nicht committet, nichts gestaget; bitte übernehmen)
- `src/private/70_HUD/kiesel_r1/`:
  - `veh_*.webp` (18)
  - `jet_*.webp` (8)
  - `kopf_<id>.webp` + `_256` / `_128` (39)
  - `fb_kopf.webp` (neu)
  - eine Zeile in `QUELLE.md`
- `src/private/50_BLENDER/HERO_R1/out_waffen_knete_r1/hud/512/` (39) und `out_waffen_knete_r2/hud/512/` (27): 1:1 aus dem WSB-Zweig, gleiche Pfade.

### Belege (`HUD_ICON_KNETE_EINBAU_R1/`)
- **Aufnahme:** echtes Spiel, `SLICE1_HASH` + `hudkit=kiesel,hosttest,clean`, Starthub-Start nach dem Kuppel-Auftritt und nach dem Laden der vier Startwaffen.
- **Je Bild:** alt links, neu rechts, gleiche Kamera. Desktop 1920×1080, Handy 844×390 @2x. Kein Vorhang, 0 Seitenfehler (alt und neu).

| Datei | Was zu sehen ist |
|---|---|
| `altneu_*_welt_figurknopf` | Figur-Knopf mit dem Knete-FB-Kopf; sonst gleich |
| `altneu_*_waffen_faecher` | Waffen-Fächer: Pistole, Gatling, Gewehr, Axt in Knete statt Modell-Thumbnail |
| `altneu_*_rucksack_waffe` | Rucksack, Reiter Weapons, Gatling im Detail: Knete-Hero |
| `altneu_*_reise_fahrzeuge`, `altneu_*_reise_jetpacks` | Reise-Fächer: Fahrzeug- bzw. Jetpackreihe in Knete |
| `altneu_*_garage` | Garage, alle Fahrzeuge in Knete |
| `altneu_hud_v6_knoepfe` | die 13 Knöpfe oben alt, unten neu. Im Kiesel-HUD sind sie nicht im Bild, weil der Kiesel eigene Glyphen nutzt. |
| `verworfen_*_portraets_kopf_knete` | Gespräch Michelle, King, Boss: links R2-Porträt (bleibt), rechts der Versuch mit Knete-Kopf (verworfen, siehe unten) |

Lack-Gläser im Rucksack sind seit `75021a3d` in Knete (Beleg in `HUD_LACKFLASCHE_R1/`); hier unverändert.

### Nicht getauscht: fehlt im Kit oder bewusst gelassen
1. **Gesprächsporträts `por_<id>`: verworfen, R2 bleibt.**
   - **Problem:** Die Knete-Köpfe sind quadratisch, zeigen nur den Kopf und sind frontal. Der Kasten setzt das Porträt in fester Breite × Höhe und unten bündig (R2-Regel, Platz fest).
   - **Versuch:**
     - Kopf oben auf derselben Höhe und waagrecht mittig wie bisher, Bild quadratisch, ohne Verzerrung.
     - Ergebnis: Der Kopf wird kleiner (0,4 bis 0,8 Kastenhöhen) und schwebt mit 0,1 bis 0,4 Kastenhöhen Luft unter dem Kinn, wo bisher Schultern waren. Das sieht deutlich schlechter aus (Beleg `verworfen_*`).
     - Ohne neuen Zuschnitt oder neues Layout geht es nicht. Beides schließt der Auftrag aus.
   - **Was fehlt im Kit:** Büsten in Knete, Kopf mit Schultern, im Ausschnitt wie `portraet_ausschnitt_r1.json`. WSB nennt Porträt- und Büsten-Masters in `out_spiel_r5_knete/`. Vier davon sind laut WSB zu eng (Agent, MiB, Chief Warden, King). Daraus ließen sich `por_` im alten Rahmen schneiden. Das wäre ein neuer Zuschnitt und braucht dein Ja.
   - **`kopf_*`:** liegen in `kiesel_r1`. Der alte Platz `npc_r1d/npc_<id>_portrait_512.png` hat im Spielcode keinen Leser.
2. **Kiesel-eigene Glyphen** (Claude Design, nicht in der Lieferung): bleiben.
   - Aktionsleiste: `fist.webp`, `hero_blaster`, `w_sword`, `w_rocket`, `hero_granate`.
   - Reise-Fächer oben: `t_walk`, `t_car`, `t_jetpack`.
   - Interaktion: `glyph_talk`, `hand`.
   - Wenn sie auch Knete werden sollen: Die neuen `hud_v6`-Knöpfe passen inhaltlich (punch, walk_boot, drive_car, jetpack, gun …). Das wäre ein Tausch der Quelle in `WIMG`, auf dein Wort.
3. **Fahrzeuge ohne Bild:** `patch_vireo` (erster Wagen in Kickoff und Garage) und ein Platz „Combat Mech“ in der Garage zeigen weiter nur den Namen. Das war schon vorher so; WSB hat für beide nichts geliefert.
4. **`core/interact`, `travel/fly_wings`, `alt/*`, `context/*`, `menu/*`, `radio/*`:** bleiben 2D wie geliefert. Für interact und fly_wings habe ich keine `smooth_r2`-Glyphe eingesetzt, weil sie im Kiesel-HUD nicht im Bild sind.
5. **FB-Outfits** (`outfits_r1b/`): Das Kiesel-HUD zeigt kein Outfitbild, die Washi-Garderobe ist unter `hudkit=kiesel` aus. Nicht eingesetzt. Die Dateien liegen im WSB-Zweig (`HUD_ASSETS_R1/outfits/…` laut Manifest) und kommen mit deiner Übernahme.

### Prüfung
- Nur Bilder und Bildquellen geändert. Keine Platzgröße, kein Layout.
- Kiesel-Bilder laufen weiter über `objectFit: contain` in festen Plätzen. `hud_v6` hat dieselben Pixelmaße.
- Fehlt eine Knete-Datei, bleibt überall das alte Bild (Thumbnail, CD-Glyphe, `head.png`).

## Nachtrag · Folgepunkte (Porträts aus Büsten, Kiesel-Glyphen auf Knete) · 02.12.2026

**Commit:** `22cc4387` auf `hud/kiesel-r8-einbau`, auf `f9bdfa9b`, gepusht.

**Belege:** echtes Spiel, `SLICE1_HASH` + `hudkit=kiesel,hosttest,clean`, gleiche Kamera alt/neu, Desktop und Handy, 0 Seitenfehler.

### 1 · Porträts aus Knete-Büsten
- **Quelle:** `HERO_R1/out_spiel_r5_knete/<id>/<id>__bust.png` (2048², `wsb/icon-knete-r1b @85bd59a0`). Für alle 13 Figuren gibt es eine Büste, also fehlt nichts im Kit.
- **Schnitt:**
  - Nur ausgeschnitten und gleichmäßig skaliert.
  - Bildgröße je Figur wie das R2-`por_`, darum bleibt `portraet_kiesel_r1.json` unverändert: gleiche Box, gleicher Überstand, unten bündig.
- **Maßstab:** Kopfhöhe von Oberkante (Haar, Hut oder Krone) bis Kinn wie in R2. Wo das Kinn verdeckt ist (Chief Warden, Roboter): Oberkante bis Augenlinie.
- **Lage:** Augenlinie und Augenmitte wie in R2.
- **Anker:** von Hand am Raster abgelesen. Die automatische Augenerkennung griff auf Kronenperlen und Hutbänder. Werte in `scripts/hud-kit/por_bueste_knete_r1.anker.json`, Schnitt `por_bueste_knete_r1.py`.
- **Auflösung:** Jede Büste wird verkleinert, Maßstab 0,17 bis 0,98, also kein Hochrechnen.
- **Abweichungen, sichtbar im Beleg:**
  - **Agent:** Die Büste hat eine dunklere Hautfarbe als R2. Die Augenlinie liegt 16 px tiefer, sonst endete die Büste 15 px über dem Bildrand.
  - **FrizzleBob:** Die Büste ist frontal, R2 war 3/4. Das passt zum neuen Figur-Knopf.
  - **Boss:** Maßstab 0,98, weil das Kinn hinter der Zigarre verdeckt ist und deshalb an der Oberkante gemessen wurde.
  - Die Kamera von R2 und Büste ist leicht verschieden, die Köpfe sind deshalb minimal anders gedreht.
- **Dateien:** `altneu_{desktop,handy}_folge_portraets_buesten.jpg`, je Figur links alt, rechts neu.

### 2 · Kiesel-Glyphen auf Knete-Knöpfe (V-2510)

| Kiesel-Platz (alte Glyphe) | neu (Knete aus `hud_v6`) |
|---|---|
| Faust links und rechts, Angriff am Handy (`fist.webp`) | `core/punch` |
| Blaster (`hero_blaster.png`) | `core/gun` |
| Schwert (`w_sword.png`) | `core/sword` |
| Rakete (`w_rocket.png`) | `weapons/rocket_launcher` |
| Granate (`hero_granate.png`) | `weapons/grenade` |
| Reise: Gehen (`t_walk.png`) | `travel/walk_boot` |
| Reise: Jetpack (`t_jetpack.png`) | `travel/jetpack` |
| Reise: Fahrzeug (`t_car.png`) | `travel/drive_car` |

- **Bleiben 2D:** `glyph_talk`, `hand`, interact, fly_wings.
- **Cape und Rakete als Reiseart:** gibt es im Kiesel-HUD nicht (nur Gehen, Jetpack, Fahrzeug).
- **Einpassung:**
  - Die Knete-Bilder haben viel durchsichtigen Rand (Faust etwa 20 % je Seite). Unverändert eingesetzt wirkten sie im selben Platz sichtbar kleiner.
  - Darum hat jedes Knete-Bild Pixelgröße und Inhaltsrahmen der alten Glyphe, gleichmäßig skaliert und mittig (`kiesel_r1/knete_<name>.png`, `scripts/hud-kit/knopf_knete_r1.py`).
  - Plätze, `INS` und Größen sind unverändert. Fehlt eine `knete_`-Datei, bleibt die alte Glyphe.
- **Befund Faust:** WSBs `punch` ist die dunkelbraune Monstrosity-Faust. Sie ist gleich groß wie die alte Faust, auf dem Handy-Angriffsknopf und in der Leiste aber dunkler und weniger lesbar als die helle CD-Faust (`folge_zoom_faust.jpg`). Abhilfe wäre eine helle Faust in Knete von WSB, etwa FBs Hand. Hier nicht geändert.
- **Dateien:** `altneu_{desktop,handy}_folge_{aktionsleiste,waffen_faecher,reise_fahrzeuge,reise_jetpacks}.jpg`.

### Neue private Dateien (nicht committet, nichts gestaget; bitte übernehmen)
- `src/private/70_HUD/kiesel_r1/por_<id>.webp` (13, ersetzt) und `knete_{fist,hero_blaster,w_sword,w_rocket,hero_granate,t_walk,t_jetpack,t_car}.png` (8, neu), dazu eine Zeile in `QUELLE.md`.

## Nachtrag · Rücknahmen Faust und Agent · 02.12.2026

**Commit:** `41f7f859` auf `hud/kiesel-r8-einbau`, auf `22cc4387`, gepusht.
1. **Faust:** Die helle Claude-Design-Faust (`fist.webp`) gilt wieder auf allen Plätzen: Aktionsleiste, Handy-Angriff, Waffenwahl-Knopf und Waffen-Fächer.
   - Die Zuordnung auf `knete_fist` ist raus; `kiesel_r1/knete_fist.png` habe ich entfernt.
   - Unverändert: `src/assets/hud_v6/icons/core/punch.png` bleibt die Knete-Faust aus `f9bdfa9b` (hudV6/Clay-HUD, nicht Kiesel). Soll sie auch zurück, sag Bescheid.
2. **Blob-Corp-Agent:** `por_agent.webp` ist wieder R2. In `por_bueste_knete_r1.anker.json` steht der Agent unter `_ausgenommen` (mit Grund und Werten für eine spätere passende Büste).

**Prüfung:** echtes Spiel, `SLICE1_HASH` + `hudkit=kiesel`, Desktop und Handy, 0 Seitenfehler. Beleg `ruecknahme_faust_agent.jpg`: Leiste, Handy-Angriff, Waffen-Fächer, Agent-Gespräch Desktop und Handy.

**Private Dateien zur Übernahme in einem Schritt** (`src/private/70_HUD/kiesel_r1/`):
- `por_<id>.webp`: 12 aus Büsten. `por_agent.webp` ist wieder die R2-Datei und damit gleich dem bisherigen Bestand.
- `knete_{hero_blaster,w_sword,w_rocket,hero_granate,t_walk,t_jetpack,t_car}.png`: 7, ohne Faust.
- `QUELLE.md`: Zeile angepasst (12 Porträts, 7 Knöpfe).

## Nachtrag · Faust und Agent aus WSB r1c · 02.12.2026

**Commit:** `c8d341e0` auf `hud/kiesel-r8-einbau`, auf `41f7f859`, gepusht. Quelle `wsb/icon-knete-r1c @6bf9d896`.
1. **Faust:**
   - `hud_v6_r1c/core/punch.png` (128 px) liegt jetzt in `src/assets/hud_v6/icons/core/punch.png`, damit auch im hudV6/Clay-HUD.
   - Im Kiesel zeigt `fist.webp` wieder die Knete-Faust, eingepasst wie die anderen Knöpfe (`kiesel_r1/knete_fist.png`: Pixelgröße und Inhaltsrahmen der alten Glyphe).
   - Plätze: Aktionsleiste, Handy-Angriff, Waffenwahl-Knopf, Waffen-Fächer.
   - **Wirkung im Spiel:** hell im Hautton, Knöchel zum Betrachter, liest sich als Faust. Sie ist aber kantiger und lachsfarbener als die alte CD-Faust (`r1c_altneu_handy_faust.jpg`).
2. **Agent:**
   - `por_agent.webp` aus `HERO_R1/out_spiel_r5c_knete/agent/agent__bust.png`, im R2-Ausschnitt wie die anderen 12.
   - Kopfhöhe Oberkante–Kinn R2 237 px, Büste 560 px, Maßstab 0,423. Anker Augenlinie und Augenmitte, neu am Raster abgelesen.
   - Der Eintrag ist zurück in `por_bueste_knete_r1.anker.json`, mit `datei` für den r5c-Satz.
   - **Wirkung:** gleicher Hautton wie die Spielfigur. Im Kasten wirkt er etwas gedeckter als das alte R2-Bild (`r1c_altneu_{d,p}_agent.jpg`).

**Belege:** `SLICE1_HASH` + `hudkit=kiesel`, alt = `41f7f859`, gleiche Kamera, 0 Seitenfehler.
- `r1c_altneu_handy_faust` (Zoom Handy)
- `r1c_altneu_desktop_leiste`
- `r1c_altneu_desktop_waffen` und `r1c_altneu_handy_waffen`
- `r1c_altneu_d_agent` und `r1c_altneu_p_agent`

**Private Dateien zur Übernahme in einem Schritt** (`src/private/70_HUD/kiesel_r1/`):
- `por_<id>.webp` ×13: 12 aus r1b-Büsten, der Agent aus der r5c-Büste.
- `knete_{fist,hero_blaster,w_sword,w_rocket,hero_granate,t_walk,t_jetpack,t_car}.png` ×8.
- `QUELLE.md`: Zeile angepasst.
- Dazu gehört `50_BLENDER/HERO_R1/out_spiel_r5c_knete/agent/agent__bust.png` aus dem WSB-Zweig. Er ist nur Schnittquelle und wird im Spiel nicht geladen.
