Für den Chat WSA Kickoff, bitte so einfügen:

# WS0 → WSA Kickoff · Arena-Rezept R1: Einfärben, unser Himmel, Nacht mit Flutlicht (28.11.2026, Georg)

**Georg:**
- Statt des Zirkus-Nachbaus ein auswechselbares Arena- bzw. Umgebungsdesign.
- Paket 1: die Original-Arena einfärben, unser Himmel mit Farbverläufen, Wolken, Planeten, Tageszeiten und Wetter, Nacht mit Flutlicht.
- **Der Zirkus-Look (`look=zirkus`) ist geparkt.** Bitte nicht weiterbauen, der Schalter bleibt im Zweig.

ABSICHT  Dasselbe Original-Stadion wird je Match ein anderer Ort: Tag bunt, Sonnenuntergang, Regen-Nacht unter Flutlicht. Gesteuert wird das über ein kleines Rezept statt über Umbauten.
GENRE    Arcade-Car-Ball mit wechselnden Stimmungen (Rocket-League-Arenen-Varianten), KFB-Farben.
OWNER    WSA Kickoff, Zweig `kickoff/r0` bzw. Folgezweig.
ZIEL     Original-Stadion (Geometrie und Physik unverändert) · Himmel `src/modules/sky-r1.js` mit `src/data/looks/kfb-sky-r1.json` · Atmosphäre und Tageszeit `src/world/driveAtmos.js`, `src/world/skyDirector.js` · Wetter und Regen `src/world/driveWeather.js` · Licht-Rezepte von WSB, privat: Zweig `assets/wsb-licht-r2`, `50_BLENDER/WSB_LICHT_R2/data/stimmungen/stimmung_<k>.json` (Mittag, Golden Hour, Blue Hour, Mondlicht, Neumond mit Scheinwerfern).
GRENZEN  Keine neue Geometrie für Ränge oder Dach. Ein Licht-Rig, keine Zusatzlichter je Objekt (Flutlicht über das Rig bzw. additive Kegel wie die Scheinwerfer im Spiel). Kein zweiter Himmel- oder Wetter-Owner: importieren, nicht kopieren. Keine Downloads.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy je Rezept, ohne Rezept bildgleich mit V14) + Belege über belegVideo-Presets (nie von hinten).

## Konzeptblatt (WS0, kurz)
| Feld | Inhalt |
|---|---|
| `one_sentence` | Diese Szene zeigt dasselbe Stadion als wechselnden Ort, weil jedes Match seine eigene Stimmung hat, und der Spieler soll zuerst Himmel und Licht als Stimmung lesen, dann das Feld. |
| `space` | Feld bleibt hell und lesbar. Die Stimmung trägt der Himmel über dem Dach. Die Ränge sind ruhige Farbflächen. |
| `palette_roles` | Ränge, Dach und Bande über eine Palette je Rezept (Teamfarben bzw. Biom- und Event-Töne), Rasen und Linien unverändert lesbar. |
| `color_script` | **Tag:** bunt und warm. **Sonnenuntergang:** Golden Hour. **Nacht:** Mondlicht oder Neumond mit Flutlicht, Regen optional. **Verboten:** Neon-Flächen ohne Inhalt, Zusatzlichter je Objekt. |
| `life_anchor` | Wolken ziehen, Regen fällt, Flutlicht flackert beim Einschalten, Publikum jubelt wie bisher (Original-Crowd eingefärbt). |
| `cameras` | Fahrerkamera bei Tempo (Hauptkriterium) und Übersicht bzw. Replay. |
| `reference` | WSB-Lichtbilder `belege/spiel/spiel_fb_nah_sechs_stunden.png` und `belege/vergleich_blender_spiel.png` im Zweig `assets/wsb-licht-r2`. Unser Spielhimmel als Farbreferenz. |

## Schritte
1. **Rezept-Datei** `kfb.arena-rezept/1`: Palette (Ränge, Dach, Bande, Crowd-Tönung), Himmel-Preset, Tageszeit, Wetter, Flutlicht an/aus. Wählbar über `arena=<name>`. Drei Rezepte: `tag`, `abend`, `nacht-regen`.
2. **Einfärben:** Materialtausch bzw. Tönung der Original-Materialien je Rezept, Geometrie unverändert.
3. **Himmel:** Stadt und Himmelsbild der Vorlage aus, unser Himmel mit Tageszeit aus dem Rezept. Wolken und Planeten aus dem Preset.
4. **Nacht mit Flutlicht:** Licht-Rig nach dem passenden WSB-Rezept. Flutlichtmasten der Vorlage mit sichtbaren Kegeln, Feld hell, Ränge dunkler. Regen über `driveWeather`.
5. **Erste Abgabe = Bilder zur Wahl:** je Rezept ein Bild aus der Fahrerkamera und eines aus der Übersicht. WS0 macht daraus die Hub-Karte, poliert wird erst danach.

**Rückweg:** Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md` (1. Was ist jetzt anders, 2. Wo, 3. Veröffentlicht ja/nein/von wem, 4. Wer macht als Nächstes was, 5. Was Georg tun muss), Klartext. Danach für WS0:
- Zweig und Commit
- Bilder je Rezept (privat)
- Bildzeit je Rezept
- offene Punkte
