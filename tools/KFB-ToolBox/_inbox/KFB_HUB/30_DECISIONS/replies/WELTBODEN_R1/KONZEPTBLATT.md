# Konzeptblatt · Weltboden R1 (WS0, 29.11.2026, nach CANON_3D/KONZEPTBLATT_R1.md)

**Quelle (Georg 29.11.):** Statt Schichten auf `endlessTerrain` zu stapeln, einen funktionierenden prozeduralen Boden übernehmen und für KFB umbauen. Das Patch-Racer-Original sieht besser aus als unser Boden. Global intent V-1171: realistischer bzw. ruhiger Hintergrund, Cartoon-Vordergrund, Knete und Licht als Klammer.

| Feld | Inhalt |
|---|---|
| `one_sentence` | Diese Welt zeigt eine weite, ruhige Landschaft mit großen, lesbaren Hügeln und eingebetteten Straßen, weil FrizzleBob darin laufen, fliegen und rasen soll, und der Spieler soll zuerst die Figur und den Weg sehen, nicht den Boden. |
| `story` | Ein Spielzeugland mit sanften Tälern, Kämmen und Straßen, die dem Gelände folgen. Man soll Weite und Lust auf Tempo fühlen. |
| `image_idea` | Aus der Fahrkamera: Straße schwingt ins Tal, Hügelkämme staffeln sich nach hinten, der Himmel nimmt ein Drittel ein. |
| `focal` | Figur bzw. Wagen, dann die Straße, dann Landmarken (Bühnen, Turm, Wald) und zuletzt der Horizont. |
| `space` | **Vordergrund:** Boden ruhig, wenig Muster. **Mittelgrund:** Straße, Wald-Gruppen. **Hintergrund:** gestaffelte Kämme im Dunst. **Negativraum:** Lichtungen und Freiflächen für Spiel. **70/20/10:** Boden / Straße und Vegetation / Akzente. |
| `palette_roles` | Boden gedämpft und warm, Straße hell bzw. neutral, Akzentfarben nur an Spielobjekten. Keine Regenbogen-Fließbänder als Grundboden (die bisherigen Bänder bleiben opt-in). |
| `color_script` | Stimmung Nachmittag, das eine Rig. Verboten: grelle Vollflächen, Neon, sichtbare Kachelung. |
| `form_dna` | **Grundformen:** großflächige weiche Hügel, Kämme, Kessel. **Sekundär:** Straßenböschungen, Felsen. **Verboten:** Rauschen ohne Form, Treppenkanten, Mikro-Gewusel. |
| `life_anchor` | Staub bei Fahrt, Wind in Bäumen (Bestand). Boden selbst ruhig. |
| `material_codes` | Höchstens 3: (1) Boden mit Makro-Variation, (2) Straße mit Schulter, organisch ausgefranst, (3) Fels an Steilhängen. |
| `biography` | Gewachsenes Land, Straßen später hineingelegt; Reifenspuren in Kurven. |
| `groups` | Startzone, Wald-Tal, Kicker- und Bühnen-Ebene, Fernkämme. |
| `story_beat` | Start → laufen → Jetpack-Blick über die Kämme → Wagen auf die Straße → Sprung zum Kicker. |
| `cast` | FrizzleBob in Knete mit KFB-Augen; Patch-Car aus dem Bestand. |
| `cameras` | Feste AD-Kameras w1–w4 (`ad-welt-r1`, `ad-kicker-r1`), Fahrkamera 12°, Drohne. Nie verschieben. |
| `reference` | Patch-Racer-Original (Georgs Vergleich); Spenderliste TERRAIN_DONORS_R1 (Cold Smoke P0); Issue #162 (Material). |

**Gate:**
- Szenario-Läufer mit Hash `slice` plus Schalter: alle Programme linken, 0 Konsolenfehler, Prüflauf grün.
- Bodenkontakt von Figur und Wagen ohne Durchrutschen.
- Bildzeit Desktop und Handy gegen heute.
- Danach der blinde Kritiker nach Prüfmatrix §5.
- Georg sieht nur Vergleichsblätter.
