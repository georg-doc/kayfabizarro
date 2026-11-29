# B40 r8 · MiB-Turm Polish: Tür neu + HyperNorm-Zonen (WS0 24.11., Georg)

**Datei:** `_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r8.glb`, sha256 `279e88f3b181138ad1df5a900725c203a7ee0ff09a57cea343c1928ee7a78752`.
- Bericht `data/b40_tower_Eye.r8.json`, Skript `scripts/b40_tower_r8.py`. Ausgang ist r7f.
- Gleich geblieben: Ursprung, Anker (`KFB_Spawn_*`, `KFB_DoorStep`, `KFB_Light_Interior`, Auge), Clip-Namen `door_open` / `door_close` und die Materialnamen, an denen das Spiel hängt (`kfb_portal_light`, `kfb_door_rim`, `kfb_orb_pulse`, `kfb_sign_glow`).
- Die meshopt-Fassung (`.mo.glb`) wie bei r7f bitte bei dir erzeugen.

## Ursache der weißen Artefakte
Die r7f-Tür war ein Stück Meshy-Haut: in der Tiefe auf 35 % gestaucht, mit gespiegelter Rückseite und 3454 offenen Kanten. Ihre Hinterkante stak 2,7 cm in den Schachtwänden: Das Blatt ist 4,30 u breit, der Schacht an der Rückseite nur 4,25 u.

## 1 Tür neu
- **Zwei geschlossene Flügel:** Quader mit Fase, offene Kanten 0, Normalen außen. Geteilt wird an der vorhandenen Paneelkante (z 2,40).
- **Warum zwei Flügel:** Ein einteiliges Blatt passt offen nicht in den Turm. Lichte Höhe für den Türsteher (4,535 u) plus Blatthöhe (4,8 u) ergibt über 9 u, und darüber ist der Turmkopf schmaler. Das war die Ursache für den Streifen, der in r7e oben herausragte.
  - `KFB_Door` = oberer Flügel; das Objekt bleibt, mit gleicher Lage und gleichem Pivot. Er fährt senkrecht hoch.
  - `KFB_Door_Unten` = unterer Flügel, Kind von `KFB_Door`. Er fährt erst 0,20 u nach hinten in eine zweite Spur, dann hinter dem oberen hoch.
- **Offen:** Beide Unterkanten stehen bei z 4,65 u, das sind 2,87 m lichte Höhe; der Türsteher braucht 2,80 m.
- **Führung `KFB_Door_Fuehrung`:** Zwei Seitenschienen laufen vom Boden bis über die Schachtdecke. Darüber ist ein geschlossenes Gehäuse (Blende vorn, Rückwand, Deckel) bis z 7,30 u. Im Turm sitzt dafür ein Schlitz, entlang der Führungsebenen sauber geschnitten (517 Flächen entfernt).
  - Von außen sieht man nur die Schienen in der Laibung und die Blende unter dem Sturz.
  - Die Führung berührt Boden, Schachtdecke und Sturz. Keine Fläche liegt deckungsgleich, also gibt es kein Z-Fighting.
- **Spalt geschlossen:**
  - Flügel ↔ Schiene 0,020 u, links und rechts gleich.
  - Oben zur Blende 0,037 u, unten zum Boden 0,043 u.
  - Fuge zwischen den Flügeln 0,020 u.
- **Look:** Die Vorderseite ist aus der alten Tür gebacken, also gleiches Paneel-Bild: Farbe, Rauheit und Normalen, je 1024². Die Rückseite zeigt dieselben Bilder gespiegelt (WS0 r6b, Punkt 8). Die Kanten tragen `kfb_door_trim`.
  - Den Leuchtrand trägt nur noch die Laibung, nicht mehr das Blatt: Die hellen Randflächen am Blatt waren Teil des schlampigen Eindrucks.
- **Clips, 30 fps, je 24 Bilder:**
  - `door_open`:
    - Anlauf: kurz einsacken, 1 cm.
    - Unterer Flügel nach hinten (Bild 2–6).
    - Oberer hoch (Bild 3–12), unterer hoch (Bild 6–15).
    - Beide federn je 4 cm nach.
    - Bei Bild 14 (0,43 s) ist die Unterkante unten schon über 4,3 u.
  - `door_close`:
    - Anlauf: kurz anheben, 3 cm.
    - Beide runter mit kurzem Federn beim Aufsetzen.
    - Unterer Flügel nach vorn in die Nische (Bild 15–20), dann 6 mm Nachfedern.
- **Hinweis Spiel:** `mibEvent` setzt beim Zurücksetzen `KFB_Door.position` zurück. Bitte dort auch `KFB_Door_Unten.position` auf (0, 0, 0) setzen.

## 2 HyperNorm-Zonen
| Zone | Wo | Umfang |
|---|---|---|
| `KFB_HN_Flaeche` | Material am Turm: von außen sichtbare Fassadenflächen, Blick ±x/±y, frei bis zum Himmel | 8468 Flächen, 135 u² |
| `KFB_Profile` | Material am Turm: Gesimse, Kanten, Fasen, Ecken, Dach | 9880 Flächen, 101 u² |
| `KFB_Kopf_weiss` | Material der Halterung um die Glühkugel (`KFB_Eye_Mount`); `KFB_Orb` gehört zum Kopf | |
| `KFB_Schrift` | bleibt Material `kfb_sign_glow` (`KFB_Sign_Text`, `KFB_Sign_Text_Back`) | |
| `KFB_Tuer_Anzeige` | Material der Tür-Vorderseite, beide Flügel; zählt auch zur HN-Fläche | |

- Alle neuen Materialien sind Kopien von `Material_0` mit denselben Bildern. Ohne Schalter sieht der Turm also aus wie vorher.
- `KFB_Schrift` behält den Namen `kfb_sign_glow`, weil M1World (Clay-Ausnahme) und mibEvent am Namen hängen.
- Die Zuordnung steht auch im Wurzelknoten unter `extras.kfb_hn_zonen`.
- **Zweite UV-Ebene `HN_UV`** (glTF `TEXCOORD_1`, in three `uv1`). Je Fassadenseite eine planare Insel in einer eigenen Viertelzelle, gleiche Texeldichte:

| Seite | UV-Rechteck (u0, v0, u1, v1) | Welt B × H (u) | Seitenverhältnis B/H |
|---|---|---|---|
| vorn | 0,086 / 0,516 / 0,414 / 0,984 | 6,59 × 9,38 | 0,702 |
| rechts | 0,580 / 0,520 / 0,920 / 0,980 | 6,84 × 9,25 | 0,739 |
| hinten | 0,086 / 0,010 / 0,414 / 0,490 | 6,59 × 9,64 | 0,684 |
| links | 0,579 / 0,020 / 0,921 / 0,480 | 6,88 × 9,24 | 0,745 |
| Tür (`KFB_Tuer_Anzeige`) | 0 / 0 / 1 / 1 (beide Flügel zusammen) | 4,06 × 4,84 | 0,839 |

- Überlappung in `HN_UV`: 0,2 % der belegten Pixel, nur an Reliefstufen.
- Die Fassade „vorn“ enthält die Schildplatte nicht, die Türfläche ebenfalls nicht; beides hat eigene Materialien.

## Gate (Selbstprüfung im Skript)
- **Offene Kanten:** `KFB_Door` 0, `KFB_Door_Unten` 0, `KFB_Door_Fuehrung` 0. Normalen außen, Volumen positiv.
- **Durchdringung in jedem Bild beider Clips:** Flügel ↔ Turm, Flügel ↔ Führung und Flügel ↔ Flügel ergeben zusammen 0 Paare.
- **Prüfbilder** in `renders/r8/`:
  - `b40_r8_tuer_oeffnen_front.png`: zu, Anlauf (Bild 4), Mitte (Bild 9), offen (Bild 24).
  - `b40_r8_tuer_oeffnen_schnitt.png` und `b40_r8_tuer_schliessen_schnitt.png`: Schnitt von der Seite, Objekte farbig.
  - `b40_r8_schliessen_anlauf_front.png`.
  - `b40_r8_tuer_nah.png`: Kante zu, Sturz von unten, offen.
  - `b40_r8_hn_zonen.png`: Zonen farbig, Fassade rosa, Profile grau, Kopf weiß, Tür türkis, Schrift gelb.
- **Nicht geprüft:** im Spiel mit Clay-Pass und Türlicht.

## Offen
- Ist das Kopfteil richtig verstanden? Ich habe die Halterung der Glühkugel genommen.
- Die Schildplatte (`kfb_sign_plate`) zeigt die Engine derzeit nicht; ich habe sie zur Schrift gerechnet. Bei Bedarf schlage ich sie der HN-Fläche zu.
