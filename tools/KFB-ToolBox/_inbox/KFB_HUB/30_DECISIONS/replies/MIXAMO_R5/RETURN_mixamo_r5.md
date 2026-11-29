# Mixamo r5 · Kampf-Nachlade 24.11. (Georg: „ja, alles laden“, Login in Chrome)

**Geladen:** 215 Clips von Mixamo nach WS0-Liste (Fernkampf und Nahkampf). Auf Michelle geladen, FBX 2019 ohne Skin, 30 fps, nicht In Place. Alle 215 Downloads eindeutig zugeordnet, keine Fehler.
- **Rohdateien:**
  - Ablage `MeshyModels/Mixamo Michelle/KFB_Mixamo_r5/<suche>/`, dazu `manifest_r5.json`.
  - Pro Suche: bogen 70, gewehr 89, uppercut 18, stich 15, schwert 10, ueberkopf 5, kopfstoss 3, pistole 2, smash 2, schrot 1.
  - 16 Dateinamen kommen mehrfach vor. Dahinter stehen verschiedene Clips mit gleichem Namen, zum Beispiel acht Richtungen von „Rifle Turn“. Sie sind mit `#n` durchnummeriert.
- **Hüfte:** Michelle hat 1,027 m, die Referenz 1,026 m. Darum ist kein hip_k nötig.

## Prüfung wie r4
Liste: `data/mixamo_r5_liste.r1.json`. Prüfbild je Clip als Strichfigur vorn und von der Seite: `belege/mixamo_r5/svg/`, 215 Stück.
- **Arm im Rumpf:** bei keinem der 215 Clips. Der höchste Wert ist 3 % der Bilder, die Grenze liegt bei 5 %.
- **Hand am Kopf:** 13 Clips.
  - Zehn davon sind Boxen, Ellbogen und Uppercut. Dort ist es die Deckung vor dem Kinn bzw. die Treffer-Reaktion; die Faust ist 17 bis 25 cm vom Kopfknochen entfernt.
  - Dazu kommen Double Dagger Stab, Rockin' Shackle und Zombie Attack.
  - **Anders als in r4 aufgenommen**, der Befund steht im Katalog unter `qa.befunde`. Bitte bei großköpfigen Figuren im Spiel auf Durchschlag der Faust durch den Kopf achten.
  - Für Gewehr, Bogen, Pistole, Schrot und Kopfstoß gilt die Hand an der Wange als Anschlag und nicht als Befund.
- **Ruheschleifen** (Idle im Namen): 11 Stück, davon 6 ohne Befund.
  - Bogen: Standing Aim Idle 01 und 02 haben den Arm über der Schulter, weil der Bogen im Anschlag ist. Crouch Idle 02 und 03 drehen sich je 23°.
  - Gewehr: Crouch Idle hat den Arm über der Schulter, weil die Waffe geduckt hoch gehalten wird.
- **Fortbewegung:** 68 Clips gehen, laufen oder strafen; sie sind als `loop_drift` gebacken (In Place, Tempo im Bake-Log). Angriffe mit Ausfallschritt behalten ihren Wurzelweg.

## Library
Ablage `library_r5/`. Spuren wie r4: Drehungen ohne Endknochen plus Hüft-Position.

| Datei | Clips | Größe | Inhalt |
|---|---|---|---|
| `KFB_Motion_Library_Mixamo_bow_r5.glb` | 70 | 3,1 MB | Longbow-Paket |
| `KFB_Motion_Library_Mixamo_gun_r5.glb` | 92 | 3,8 MB | Gewehr, Schrot, Pistole |
| `KFB_Motion_Library_Mixamo_melee_r5.glb` | 28 | 1,7 MB | Schwert und Schild, Stich, Überkopf, Smash |
| `KFB_Motion_Library_Mixamo_unarmed_r5.glb` | 25 | 1,4 MB | Faust, Tritt, Knie, Kopfstoß, Treffer-Reaktionen |

- Katalog `data/kfb_motion_catalog.mixamo.r5.json`. Er enthält je Clip die Prüfwerte, das Prüfbild und die Extremposen.
- 9 Clips sind als `beifang` markiert: Suchtreffer, die nicht zum Auftrag passen (Overhead Squat ×3, Bencao, Zombie-Clips, Rockin' Shackle, Getting Smashed).
- Bake-Auftrag: `data/ml_bake_auftrag_r5.r1.json`.

## Extremposen
Werkstattbilder, nur Skelett mit Waffenlinie, keine Figur. Gezeigt wird je Clip das Ausholen bzw. der Anschlag und der Treffer, nie die Schwungmitte.

| Tafel | Clips | Ergebnis |
|---|---|---|
| `belege/mixamo_r5/fernkampf_r5.png` | 162 | Bogen 69 mit Schuss (Vollauszug, Lösen, Nachbewegung). Gewehr 6 mit Schuss, 83 nur Zielhaltung (Fortbewegung und Drehungen). Schrot 1. Pistole 2 nur Haltung. |
| `belege/mixamo_r5/schwert_r5.png` | 28 | Ausholen und Treffer mit Schwert und Schild |
| `belege/mixamo_r5/nahkampf_r5.png` | 19 | Faust 12, Tritt 3, Knie 1, Kopf 3; mit Treffhöhe |

**Vorschlag nach deiner Liste:**

| Punkt der Liste | Clips |
|---|---|
| Bogen | ganzes Paket |
| Gewehr seitlich | `kfb_rifle_strafe_a/_b`, `kfb_rifle_strafe_left/right_a`, Drehen `kfb_rifle_rifle_turn_a…h` und `kfb_rifle_turn_90_left/right_a`, geduckt `kfb_rifle_walk_crouching_*` und `kfb_rifle_rifle_crouch_turn_*`, Schuss `kfb_rifle_firing_rifle_a…e` |
| Pistole dazu | `kfb_pistol_pistol_strafe_a/_b` (nur Strafe-Haltung, sehr kurz) |
| Stich und Ausfall | `kfb_sword_stabbing_b` (Treffer 0,83 s), `kfb_sword_bayonet_stab_a`, `kfb_sword_upward_thrust_a` |
| Hieb vor dem Schild | `kfb_sword_sword_and_shield_slash_c` (0,50 → 0,87 s), `…_slash_d` (0,37 → 0,83 s) |
| Überkopf, der tief landet | `kfb_sword_sword_and_shield_attack_c`: Ausholen im Sprung hoch über dem Kopf (1,03 s), Treffer tief am Boden (1,37 s) |
| Smash | `kfb_sword_smash_a` (0,40 → 1,17 s) |
| Kopfstoß | `kfb_headbutt_headbutt_a` (Treffhöhe 1,07 m), `kfb_headbutt_illegal_headbutt_a` |
| Faust | `kfb_punch_uppercut_a` (1,33 m), `kfb_punch_boxing_a` (Doppelschlag, 0,81 m), `kfb_punch_elbow_uppercut_combo_a` |
| Tritt | `kfb_kick_kicking_a/_b` (Doppeltritt, 1,13 / 1,18 m) |
| Knie | `kfb_punch_knee_jabs_to_uppercut_a` (6 Stöße) |

## Offen
- **Speer-Idle:** Mixamo hatte unter den Suchbegriffen keinen Speer-Ruhe-Clip. Im Bestand r4 gibt es `polearm_r4` (1 Clip) und die Stielwaffen `haft2h_r4`; Vorschlag ist `kfb_haft2h_2hand_idle_a`. Soll ich gezielt weiter suchen?
- **Schrotflinte:** Es gibt nur einen Treffer, „Gunplay“, und der zeigt eher eine Zweihand-Pistole. Vorschlag: Für Schrot die Gewehr-Schüsse mit stärkerem Hochschlag nehmen, die Mündung folgt ohnehin der Waffenlinie.
- **FrizzleBob:** Wie in r4 ist noch nichts auf Rig_Medium übertragen. Welchen Retarget-Weg soll ich nehmen?
- **Abnahme:** Im Spiel ist noch nichts abgenommen. Die Tafeln dienen nur der Auswahl.
