# Aqua r1 · Schwimm- und Schwebe-Clips für die Aqua-Bosse (WS0 24.11., Georg: „Ja, laden“)

**Geladen:** 5 Clips von Mixamo, unverändert wie geliefert.
- Auf Michelle geladen; Hüfte 1,027 m, Referenz 1,026, also kein hip_k.
- Die Library-Spuren gelten für die ganze Mixamo-Familie, also auch für Boss, Ortiz und Big Vegas. Die Hüfte skaliert das Spiel je Figur wie bei r5.
- Mehr gibt Mixamo zum Thema nicht her: Gesucht habe ich nach swim, treading, float, flying, fly, hover, levitate und superhero. Der Rest sind Einzelposen oder Fremdtreffer wie Swing-Tanz.
- Rohdateien: `MeshyModels/Mixamo Michelle/KFB_Aqua_r1/`, dazu `manifest_aqua_r1.json`.

| ID | Rolle | Länge | Schleife (Pose Anfang ↔ Ende) | Weg |
|---|---|---|---|---|
| `kfb_aqua_treading_water_a` | Schwimmen **Leerlauf** (Wassertreten) | 3,0 s | 0,1° | steht |
| `kfb_aqua_swim_forward_a` | Schwimmen **vorwärts**, unter Wasser, Kraul-Zug | 4,5 s | 0,1° | In Place gebacken, 1,99 m pro Durchlauf |
| `kfb_aqua_swim_breaststroke_to_edge_a` | Brustschwimmen bis zum Rand, **einmalig** | 5,0 s | keine Schleife | Wurzelweg bleibt |
| `kfb_aqua_fly_forward_a` | Schweben **vorwärts** in Superman-Haltung | 2,6 s | 0,2° | In Place gebacken, 18,8 m pro Durchlauf |
| `kfb_aqua_float_flailing_a` | Schweben **Leerlauf**, rudernd | 3,6 s | 0,3° | steht |

- **Hinweis zum Namen:** Mixamo nennt den Flug-Clip „Flying Idle“, er hat aber deutlich Vorwärtsweg. Darum ist er als Vorwärts-Clip eingeordnet. Ein ruhiger Schwebe-Leerlauf ist `kfb_portal_floating_a` aus `portal_r4`; dort liegt auch `kfb_portal_treading_water_a`, auf Ortiz geladen.
- **Prüfung wie r5:**
  - Kein Arm im Rumpf.
  - Brustschwimmen hat „Hand am Kopf“: Die Hände gehen beim Zug vor dem Gesicht vorbei. Bei großen Köpfen bitte auf Durchschlag achten.
  - Prüfbild je Clip: `belege/aqua_r1/svg/`.
- **Extremposen-Tafel:** `belege/aqua_r1/aqua_r1.png`. Profil, je Clip Reichweite (Hände am weitesten Richtung Kopf) und Zug (am weitesten Richtung Füße), nie die Mitte. Die Werte stehen in `aqua_r1.json`; Werkzeug: `scripts/ml_aqua_extreme.py`.
- **Library:**
  - `library_aqua_r1/KFB_Motion_Library_Mixamo_aqua_r1.glb`, 0,45 MB, Spuren wie r5.
  - Katalog: `data/kfb_motion_catalog.mixamo.aqua_r1.json`.
  - Bake-Auftrag: `data/ml_bake_auftrag_aqua_r1.r1.json`.
- **Nicht geprüft:** im Spiel und auf den Boss-Figuren.
