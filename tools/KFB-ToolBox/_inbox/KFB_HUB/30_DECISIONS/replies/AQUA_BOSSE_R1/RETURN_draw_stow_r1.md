# Marken draw/stow r1 · Aqua-Bosse (WS0 24.11.)

**Datei:** `data/kfb_motion_markers.mixamo.draw_stow.r1.json`
- Format `kfb.motion-markers/1`, Zeitbasis wie r3: erstes Bild bei 1/30 s.
- Gerechnet aus der Library r3, also mit denselben Daten, die das Spiel abspielt.
- Werkzeug: `scripts/ml_draw_stow.py`.

**Regel:**
- `draw` ist das letzte ruhige Bild der Waffenhand vor dem ersten Anheben zur Aktion. Ruhig heißt: Tempo unter 0,5 Hüfthöhen pro Sekunde.
- `stow` ist das erste Bild nach der letzten Aktion, ab dem die Hand 0,2 s ruhig bleibt.

| Clip | Waffe | draw | Aktion(en) | stow | Länge |
|---|---|---|---|---|---|
| `kfb_combat_ranged_gunplay_shotgun_a` | Schrot, rechte Hand | 0,433 s | shot 0,467 / 1,600 | 2,367 s | 2,60 s |
| `kfb_combat_melee_heavy_weapon_swing_a` | Hammer, linke Hand | 1,200 s | hit 2,500 | 4,733 s | 5,23 s |
| `kfb_magic_standing_1h_magic_attack_01_a` | Zauber, linke Hand | 0,133 s | cast 0,733 / 1,567 | 2,000 s | 2,33 s |

**Hinweise:**
- Schrot: Der erste `shot` bei 0,467 s ist laut Bildprüfung aus r3 das Heben der Waffe, kein Schuss. `draw` liegt direkt davor, die Waffe ist also beim Heben schon in der Hand.
- Hammer: Bis 1,2 s steht die Figur ruhig. Wer die Waffe schon vorher zeigen will, nimmt `draw` = 0.
- Im Spiel ist nichts abgenommen.

**Schwimm- und Schwebe-Clips:** folgen getrennt.
- Im Bestand `portal_r4` gibt es für den Leerlauf schon `kfb_portal_treading_water_a` (Wassertreten) und `kfb_portal_floating_a` (Schweben).
- Vorwärts schwimmen und schweben fehlt noch und kommt von Mixamo.
