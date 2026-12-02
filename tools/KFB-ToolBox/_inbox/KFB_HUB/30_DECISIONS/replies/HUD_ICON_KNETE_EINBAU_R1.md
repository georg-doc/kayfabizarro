# HUD · Icons in Spiel-Knete eingebaut (ICON_KNETE_R1 A+B) · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Im HUD sind Fahrzeuge, Jetpacks, Waffen, Aktionsknöpfe und der FB-Kopf unten links jetzt aus derselben Spiel-Knete. Die Gesprächsporträts bleiben vorerst wie bisher: Die neuen Knete-Köpfe zeigen nur den Kopf und stehen im Gesprächskasten klein und schwebend. Dafür braucht es Büsten in Knete.
2. Wo: nur intern, Zweig hud/kiesel-r8-einbau. Belege alt/neu im Ordner HUD_ICON_KNETE_EINBAU_R1 hier.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 übernimmt die privaten Bilder nach assets/private und nimmt den Commit in Merge-Runde 4 mit. Für die Porträts müsste WSB Büsten in Knete liefern (Kopf mit Schultern wie bisher).
5. Was Georg tun muss: nichts. Wenn du die Porträts ansehen willst: verworfen_desktop_portraets_kopf_knete.jpg (links alt, rechts mit Knete-Kopf).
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
