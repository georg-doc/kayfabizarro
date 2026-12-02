# HUD · Lack-Flasche im Kiesel-HUD · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Im Rucksack und in der Kayfabrication ist der gestrichelte Platzhalter „paint“ weg. Dort steht jetzt das Farbglas aus Knete von WSB, in der jeweiligen Fluff-Farbe.
2. Wo: nur intern, Zweig hud/kiesel-r8-einbau. Beleg: beleg_rucksack_lack_desktop.jpg und beleg_lack_uebersicht.jpg in diesem Ordner.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 übernimmt die sechs Bilder in den privaten Bestand und nimmt den Commit mit.
5. Was Georg tun muss: nichts.
```

## Für WS0

**Commit:** `75021a3d` auf `hud/kiesel-r8-einbau`, auf `bc713108`, gepusht.

**Bilder:**
- Quelle: `hero_knete/hud/512` aus `assets/private @cd4fbacd`. Die Knete-Fassung ersetzt `hero/` R1.
- Ablage: `src/private/70_HUD/kiesel_r1/paint_{tragic,comic,absurd,heroic,mystical,forbidden}.png`, 512×512 RGBA, je etwa 120 KB, 1:1 kopiert, dazu eine Zeile in `kiesel_r1/QUELLE.md`.
- **Neu und nicht committet, bitte übernehmen.** Im privaten Checkout ist nichts gestaget.

**Stellen im HUD** (`PAINT_IMG(i)` = `kz('paint_' + FLUFF_IDS[i] + '.png')`):
1. **Rucksack-Fach:** Das Lack-Item bekommt beim Aufbau der Liste `src` = Glas in seiner Farbe. Fach und Stapelzahl wie bei den anderen Items.
2. **Rucksack-Detail:** `Pres` zeigt das Glas groß statt des Platzhalters (vierte Stelle, gleicher Weg wie das Fach).
3. **Kayfabrication, Rezept „Paint“:** kleines Glas in der Standardfarbe Heroic (`kfb.standardFarbe` des Props).
4. **Kayfabrication, Ergebnis:** Glas in der gewählten Farbe, ohne Farbe Heroic.

Fehlt eine Datei (öffentliche Vorschau), bleibt überall der bisherige gestrichelte Platzhalter.

**Beleg** (Starthub-Start aus `SLICE1_HASH`, `hudkit=kiesel`):
- Inhalt: Rucksack, Reiter Items, mit Stapeln Heroic ×3, Tragic ×2, Forbidden ×2 und je 1 Mystical, Comic, Absurd. Dazu die Kayfabrication mit Rezept „Paint“. Desktop und Handy.
- Die Gläser kamen über `addItem` wie aus der Kayfabrication in den Rucksack. Dafür habe ich `inner` von HudClay nur für die Aufnahme kurz über `__kfbClayHud` freigegeben. Das ist nicht im Commit.
- Prüfknopf „Bühne (J)“ ausgeblendet.
- Keine Seitenfehler in der Konsole.

**Aufgefallen, nicht von dieser Änderung:** Mit denselben Items zeigt der Rucksack-Kopf am Desktop „10 / 20 slots“, am Handy „14 / 20 slots“.

## Nachtrag · Rucksack-Zählung Desktop = Handy (02.12.2026)

**Commit:** `3bff4287` auf `hud/kiesel-r8-einbau`, gepusht.

**Ursache:** Das war kein Unterschied im Gerät.
- `readBag` zählte `used = pagesE != null ? nW + stacks.size : list.length`.
- `host.backpackPages` liefert noch niemand, also lief es immer auf `list.length`: jedes Item ein Platz.
- Desktop „10 / 20“ und Handy „14 / 20“ kamen daher, dass am Handy die vier Startwaffen schon geladen waren, am Desktop noch nicht.

**Fix:** `used = nW + stacks.size`, immer. Das ist die R3-Regel: belegt = Waffen + Stapel, gleicher key = ein Platz.

**Beleg:** `beleg_zaehlung_desktop.jpg` und `beleg_zaehlung_handy.jpg`. Beide wurden erst nach dem Laden der vier Waffen aufgenommen, mit 10 Lack-Gläsern in 6 Stapeln. Beide zeigen „10 / 20 slots“, `snapshot().bag` = `{ used: 10, cap: 20 }`.

**Offen, nicht geändert:** Der innere Rucksack (`HudR5f.addItem`) sperrt weiter bei 20 einzelnen Items, nicht bei 20 Plätzen. Mit vielen Stapeln meldet er „voll“, obwohl das HUD noch freie Plätze zeigt. Gehört zum Besitzer der Rucksack-Ökonomie.
