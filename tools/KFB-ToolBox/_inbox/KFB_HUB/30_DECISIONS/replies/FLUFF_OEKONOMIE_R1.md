# Fluff-Ökonomie R1 und Spielstand · Rückgabe (WS0-Untersitzung, 01.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Was du in der Kayfabrication herstellst, bleibt nach dem Neuladen erhalten. Der verbrauchte Fluff bleibt weg, die Lack-Flaschen liegen weiter im Rucksack, gekaufte Rucksack-Seiten bleiben. Fluff aus Ruinen und Truhen wird jetzt auch gespeichert. Alle Preise und Mengen hat WS0 festgelegt.
2. Wo: nur intern, noch nicht veröffentlicht (eigener Zweig, kommt mit der nächsten Zusammenführung ins Spiel)
3. Veröffentlicht: nein, weil der Zweig erst in den Spielstamm muss; danach veröffentlicht WSA Stage
4. Wer macht als Nächstes was: Die Merge-Sitzung nimmt den Zweig mit. Die HUD-Einbausitzung liest die Seitenpreise künftig aus der neuen Datei, statt eigene Platzhalter zu nutzen. WSA Kickoff baut das Lackieren am Fahrzeug (Hub b646) und meldet sich mit Bild.
5. Was Georg tun muss: nichts
```

PFAD: Stamm › 1 HUD und Interface + 11 Spielschleife · Ast 15 Technik (Spielstand)

## Für WS0
- **Zweig:** `ws0/fluff-oekonomie-r1` @`209159f6` auf `game/integration-r2` @`8ce76037` (eigener Worktree `~/kfb-ws0/fluff-oeko-wt`, `src/private` nur als Symlink, nicht committet).
- **Prüfungen:** `npm run test:static` grün (contract-static, neu `test/unit/fluffOekonomie.mjs` mit 15 Prüfungen, flags, flagsEn, forestRule, radioModule, eyeActorDatei, kickerKern). `test/unit/harvest.mjs` und `test/unit/save.mjs` grün.
- **Beleg im echten Spiel** (`hudkit=kiesel`, Headless-Chromium, Vite der Worktree, frischer Speicher; `FLUFF_OEKONOMIE_R1/log.txt`, Skript `beleg_fluff_r1.mjs`): 14 Heroic plus je 3 aus vier Sorten gutgeschrieben → 2× Paint über die Kiesel-Kayfabrication → Heroic 2, zwei Flaschen `paint:heroic` im Spielstand → „+20 slots“ über `host.addBackpackPage()` → Seite 2 gespeichert → **Neuladen:** Fluff 0,0,0,2,0,0, Rucksack mit Stapel „2“ (`03_nach_neuladen_rucksack.png`), Seiten 2, Gesamt-Score 26 unverändert, 0 Konsolenfehler.
- **Daten:** `src/data/economy/kfb-fluff-economy.r1.json` (Schema `kfb.fluff-economy/1`), Kopie in `FLUFF_OEKONOMIE_R1/`.

### Schnittstellen (für HUD-Einbausitzung und WSA Kickoff)
| Haken | Signatur | Verhalten |
| --- | --- | --- |
| Verbrauch aus dem HUD | `inner.land(i, -n)` (unverändert) | HudR5f meldet negative Werte über `onSpend(i, n)`; M1World bucht sie im Ernte-Stand (`createHarvestState().spend`) und sichert `kfb.save` sofort, das Profil (mit Rucksack) einmal nach dem Klick. Das Kiesel-HUD muss nichts ändern. |
| Rucksack-Seite | `host.addBackpackPage() → boolean` | +1 Seite zu 20 Plätzen, höchstens 5 Seiten, gespeichert im Spielstand. `false` bei 5 Seiten oder schreibgeschütztem Spielstand. Prüft den Fluff **nicht** (das HUD prüft vorher und bucht danach über `land(i, -n)`). |
| Seitenzahl | `host.backpackPages() → number` | 1–5 |
| Fluff-Konto | `host.fluff.counts()`, `host.fluff.kosten(id, { sorte?, seiten? })`, `host.fluff.kann(id, o)`, `host.fluff.spend(sorte, n) → { ok, left }`, `host.fluff.economy` | Kosten als Liste in HUD-Zellen-Reihenfolge (tragic, comic, absurd, heroic, mystical, forbidden). `spend` bucht nur, ohne Zähler-Animation (für Hexenkessel, Prüfungen). |
| Ernte-Stand | `createHarvestState(save).spend(sorte, n)`, `.credit(sorte, n)` | Kein Abzug unter 0; `fluffTotal` sinkt nie. |
| Debug | `window.__kfbFluffKonto` (nur `#debug`) | `host`, `addBackpackPage`, `seiten()`, `rucksack()`, `items()` |

Rucksack im Spielstand: Wirt-Teil `rucksack` = `{ v: 1, seiten, items[] }` (Felder id, key, lootId, n, k, icon, note, paint; Waffen bleiben draußen, sie gehören dem Loadout). Vor dem Wiederherstellen liefert der Wirt `undefined`, damit ein früher Auto-Save den gespeicherten Rucksack nicht leert. Gleicher `key` = Stapel auf einem Platz (bis 99), nur wenn `bagCap` übergeben ist; ohne `bagCap` bleibt HudR5f bei 20 Einträgen.

### Offene Punkte und Hinweise
1. **HUD-Einbausitzung:** `SLOTS_NEED` gilt im HUD für jede Seite. Seite 2 stimmt mit der Datei überein; ab Seite 3 sollte das HUD `host.fluff.kosten('backpack_page')` lesen. Bei 5 Seiten liefert `addBackpackPage()` `false`; der HUD-Text dafür ist noch „Backpack size comes with the fluff economy“ → besser „Backpack is as big as it gets“.
2. **WSA Kickoff (b646):** `consume` ruft heute `C.drop()` → `throwItem` → `onThrow` → die Flasche würde in die Welt geworfen statt verbraucht. Beim Lackieren bitte ohne Weltabwurf entfernen.
3. **Seltenheits-Bias** steht als Daten in der Datei, die Welt nutzt ihn noch nicht (`zoneWeights(main, { bias })` gibt es schon). Anschluss ändert die deterministische Verteilung und damit Belege; als eigener kleiner Schritt.
4. Aufgehobene Fundstücke liegen nach dem Neuladen auch wieder in der Welt (Fundstellen merken sich das Aufheben nicht). Doppeln möglich; bei Chill & Fun harmlos, nicht angefasst.
5. Ausdauer-Regeln nicht Teil dieser Runde (WSA Rooms, b655).

## Nachtrag · Rucksack-Zählung im inneren Rucksack (02.12.2026, für Merge-Runde 4)
- **Anlass:** HUD-Nachtrag in `replies/HUD_LACKFLASCHE_R1/HUD_LACKFLASCHE_R1.md`. `HudR5f.addItem` sperrte ohne `bagCap` bei 20 einzelnen Items.
- **Fix:** Commit `1697d6a6` auf `ws0/fluff-oekonomie-r1`, gepusht.
  - `addItem` prüft jetzt immer mit `passtInRucksack(weapons, items, it, cap)` aus `src/world/fluffOekonomie.js`.
  - Regel R3, gleiche Zählung wie das Kiesel-HUD: belegt = Waffen + Stapel. Gleicher `key` (sonst `id`) ist ein Platz, bis 99 Stück.
  - Nur ein neuer Stapel kostet einen Platz. Ohne `bagCap` gilt eine Seite (20 Plätze), mit `bagCap` die Plätze aus dem Spielstand (+20 je Rezept).
  - Dazu `rucksackBelegt(weapons, items)` als gemeinsame Zählung. Debug: `__kfbFluffKonto.hud()`.
- **Test:** `rucksackNichtVollBei20Items` und `rucksackVollBei20Plaetzen` in `test/unit/fluffOekonomie.mjs` (17 Prüfungen). `npm run test:static` grün.
- **Beleg im Spiel:** Start mit `SLICE1_HASH` + `debug`, frischer Speicher. Skript und Log liegen in `FLUFF_OEKONOMIE_R1/rucksack_zaehlung/`.
  - 4 Waffen + 10 Lack-Gläser in 6 Stapeln = belegt 10.
  - 20 weitere Gläser in vorhandene Stapel: alle angenommen, 34 Dinge, belegt 10.
  - Danach 10 neue Stapel angenommen, abgelehnt bei belegt 20 (44 Dinge). Ein vorhandener Stapel geht bei 20/20 noch.
  - `addBackpackPage()` → 40 Plätze, danach geht ein neuer Stapel wieder.
  - Konsole: nur 404 für `card-packs/*/manifest.json`. Die Kartenpakete fehlen in der Worktree, das hat mit dem Fix nichts zu tun.
- **Hinweis:** Das Washi-Rucksackfenster (Slice-1-HUD) zeichnet weiter jedes Item als eigene Zelle (`beleg_rucksack_zaehlung.png`). Gestapelt zeigt erst das Kiesel-HUD; nicht angefasst.

## Begründung (eine Seite)
**Leitlinie:** Georg will Chill & Fun und satirisches Hochleveln, kein kompetitives Balancing (FAHRKERN_BATTLECARS_R1). Deshalb: nichts verfällt, nichts wird bestraft, das erste Rezept geht nach wenigen Minuten, spätere Stufen klingen übertrieben teuer, bleiben aber in einer Sitzung erreichbar.

**Sammeln.** Ein Baum gibt im Mittel 11 Kugeln (Messung `test/unit/harvest`). Die Zonen-Gewichte bleiben (Hauptsorte 40 %, Rest je mindestens 8 %). Die Messung zeigt aber mystical 4 und forbidden 8 von 183 Kugeln, weil keine Zone sie als Hauptsorte hat. Der Bias hebt beide an (1,6 und 1,3), damit jede Farbe in einer Sitzung eine Lack-Flasche ergibt; forbidden bleibt eine Spur besonders. Ruinen- und Truhen-Fluff zählt wie Ernte und wird jetzt gespeichert.

**Paint = 6 Fluff einer Sorte** (Georg V-2468). Eine Flasche = eine Lackierung des gerade gefahrenen Fahrzeugs; sie wird beim Einsatz verbraucht, auch bei gleicher Farbe (keine Sonderregel, kein Extra-Knopf). Vorerst nur Fahrzeug (V-2472). Im Teamspiel gilt die Teamfarbe, dort verbraucht nichts. Jede Lackierung senkt später die Fahndungsstufe um 1 (b647): die Polizei prüft nur, ob der Lack frisch ist. Flaschen stapeln bis 99.

**Rucksack: 1 bis 5 Seiten zu 20 Plätzen.** 100 Plätze reichen für jede Sammelwut, fünf Seitenpunkte passen ins Kiesel-HUD. Seite 2 kostet genau Claude Designs Platzhalter (3 aus fünf Sorten, kein Absurd), so ändert das HUD nichts. Danach steigt der Preis satirisch mit Namen: Extra Pocket → Pocket Dimension (3 jeder Sorte) → Pocket Universe (5) → Pocket Multiverse (Deluxe) (8). Zusammen 111 Fluff für alles; das ist eine lange Sitzung, kein Grind.

**Fehlende Karte = 1 Fluff jeder Sorte** (Georg q939), übernommen.

**Spätere Rezepte** stehen mit Preisen als „spaeter“ in der Datei: Mischlack (3 + 3, nie teurer als Paint), Fluffy Tonic (heilt), Turbo Syrup (Tempo), Suspicious Mushroom (V-467), drei Fahrzeug-Perks aus dem Fahrkern-Plan (robust aber träge, Grip, Boost; je 8 Fluff aus zwei Sorten), kayfabrizierte Props (Grundpreis wie eine Karte, nie über 12). Kein Rezept kostet mehr als 12 Fluff; Wie man Rezepte entdeckt, bleibt offen (q936 Punkt 2).

**Speichern.** Kein neues Schema und keine neue Oberfläche: Fluff je Sorte bleibt in `kfb.save/1` (nur die Zähler sinken, der Gesamt-Score nie), der Rucksack nutzt den vorhandenen Wirt-Teil `rucksack` von `kfb.spielstand/1` und reist damit bei Checkpoint, Profilwechsel, Export und Import mit.
