# WS0 → HUD-Einbausitzung · Icons in Spiel-Knete einbauen (ICON_KNETE_R1 A+B) · 02.12.2026

PFAD: Stamm › 1 HUD + 2 3D/Material (Knete) + 4 Belege
ABSICHT: Alle Spiel-Icons, Hero-Shots, Aktionsknöpfe und Köpfe sehen aus einem Guss aus: Spiel-Knete, ein Licht, fester Winkel je Art (Georg 02.12., V-2509/V-2510). WSB hat sie neu gerendert. Du tauschst sie in einem Durchgang. Layout und Plätze bleiben gleich.
GENRE: Clay-Cartoon-HUD (Kiesel).
OWNER: HUD-Einbausitzung, Zweig `hud/kiesel-r8-einbau` (ab @3bff4287). Nur hinter `hudkit=kiesel` bzw. die vorhandenen Besitzer der Bilder. WS0 integriert, die Merge-Sitzung nimmt den Zweig in Runde 4 mit.
ZIEL: WSB-Lieferung, privat: Zweig `wsb/icon-knete-r1b` @85bd59a0 (enthält Teil A @77f5e476). Maßgeblich sind die Rückwege `50_BLENDER/WSB_ICON_KNETE_R1/RETURN_icon_knete_r1a.md` und `…_r1b.md`, die Manifeste dort (Datei, Quelle, HUD-Platz, Rolle, Größe, sha256) und der Standard `50_BLENDER/HERO_R1/STANDARD_ICON_KNETE_R1.md`. WS0 hat alle Belege angesehen und gibt frei (V-2512, V-2513).
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 1 (HUD) und Ast 4 (Belege, echtes Spiel, kein Ladevorhang).
1. **Kiesel-WebP** in den privaten Teil `70_HUD/kiesel_r1/`, gleiche Platznamen wie `kieselAssets.js`. Quellen: `veh_*` und `kopf_*` aus `WSB_ICON_KNETE_R1/kiesel_r1b/`, `jet_*` aus `WSB_ICON_KNETE_R1/kiesel_r1/` (Teil A, im selben Zweig):
   - `veh_<id>.webp` (18, farbabgeglichen; ersetzen die alten `veh_*`);
   - `jet_<key>.webp` (8; nur `diesel`, `rocket`, `twin` stehen heute in `JET_VARIANTEN`, die anderen kommen mit, ohne neue Einträge);
   - `kopf_<id>.webp` + `_256`/`_128` (13 Köpfe aus dem Spiel, ersetzen `HUD_ASSETS_R1/npc_r1d/npc_<id>_portrait_512.png`). Für die Porträts `por_<id>` nur den Ausschnitt in `portraet_kiesel_r1.json` auf das neue Kopfbild nachziehen, sodass der Kopf wie bisher sitzt. Platzgröße und Seitenverhältnis bleiben fest, kein neuer Zuschnitt (Porträt-Überstand aus R2 bleibt).
2. **Waffen-Hero (`.shot`):** gleiche IDs, Ordner `HERO_R1/out_waffen` → `out_waffen_knete_r1`; die 27 neuen Spieler-, Boss- und Roboarm-Waffen aus `out_waffen_knete_r2` dort eintragen, wo das Spiel sie schon als Waffe führt. Keine neuen Waffen ins Spiel bringen.
3. **Jetpacks und Fahrzeuge (Hero):** `out_jetpacks_knete_r1`, `out_fahrzeuge_knete_r1b` an den Stellen, die heute die alten Hero-Shots zeigen (Präsentationsbaustein, Reise-Fächer, Rucksack-Detail).
4. **Aktionsknöpfe (`hud_v6`):** aus `hud_v6/` (gun, cartoon_bomb, gatling) und `hud_v6_r1b/` (sword, punch, donut, grenade, rocket_launcher, cape, walk_boot, jetpack, drive_car, rocket), gleiche Dateinamen und Größen. 2D bleiben: alt, context, interact, fly_wings.
5. **FB-Outfits** (`outfits_r1b/`: MiB, Hemd, Spy, frontal und 3/4): dort einsetzen, wo das HUD heute ein FB-Outfitbild zeigt; sonst nur ablegen und im Rückweg nennen.
6. **Belege** aus dem echten Spiel mit `SLICE1_HASH` (+ `hosttest`), Desktop und Handy quer, je ein großes Bild mit einem Satz: Kampf-HUD mit den neuen Knöpfen, Rucksack-Detail mit Waffe und Lack, Reise-Fächer mit Fahrzeugen und Jetpacks, Gespräch mit neuem Kopf. Jedes Bild vorher selbst ansehen. Dazu je Ansicht ein Bildpaar alt/neu (gleiche Kamera) und die Liste Platz → Datei (alt → neu).
GRENZEN:
- Nur Bilder tauschen. Kein neues Layout, keine Größenänderung der Plätze, nicht über- oder ungleichmäßig skalieren (Ast 1).
- `src/private` nicht committen; die Bilder kommen über `assets/private` (WS0 übernimmt sie nach deinem Rückweg, wie bei der Lack-Flasche). Push nur auf den eigenen Zweig, kein Merge.
- Fehlt für einen Platz ein Bild, bleibt das alte; im Rückweg als „fehlt im Kit“ nennen, nichts basteln.
- Spieltext auf Englisch.
DETAIL: Rückweg als neue Datei HUD_ICON_KNETE_EINBAU_R1.md in replies/ (legt die HUD-Sitzung an), beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md; Bilder in einen Ordner gleichen Namens.
