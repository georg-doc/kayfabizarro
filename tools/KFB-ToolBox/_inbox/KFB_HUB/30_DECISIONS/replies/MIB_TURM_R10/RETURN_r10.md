# B40 r10 · Effekt-Anker r2 für die MiB-Landung (ersetzt r9)

Georg hat r8b/r9 am 24.11. abgelehnt. Die Risse waren ein gleichmäßiges Zickzack („Nähstich“), und der Landering verteilte Punkte in festen Abständen im Kreis. r9 bitte nicht verwenden.

**Datei:** `_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r10.glb`, sha256 `dddc8e541566be6525f241112a4f97c2d1c1adac65924a6ce3afe6d4ebaa83d3`.
- Inhalt: Turm r8 (Tür, Führung, HyperNorm-Zonen, Clips) plus zwei leere Knoten mit den Effekt-Daten. Es gibt keine neue sichtbare Geometrie.
- Gate wie r8: offene Kanten 0, Durchdringung in beiden Clips 0.
- Generator: `scripts/b40_effekt_anker_r2.py`, aus `b40_tower_r8.py` aufgerufen. Bericht: `data/b40_tower_Eye.r10.json`.
- Vorschau: `renders/r10/b40_r10_anker_vorschau_{front,dreiv,boden}.png`, Werkzeug `scripts/b40_r10_vorschau.py`.
  - Die Risse sind dort als leuchtende Bänder gezeichnet: Kern hell, Rand rot.
  - Die Kristalle sind schlichte Platzhalter (Prisma mit Spitze) und zeigen nur Lage, Größe und Kippung. Ihr Look ist Sache von WS1.

## Vorlagen
Georg gab zwei Vorlagen vor: die klassische Glasbruch-Anatomie und den Riss aus patch.gg „geometry painter“ (GeometryPainterThreeJS, achrefelouafi, MIT). Den Mindscape-Auswurf hat er ausdrücklich als Anti-Pattern ausgeschlossen. Verteilung nach `UEBERGANGSZONEN_R1/UEBERGANGSLOGIK_R1.md` (fraktale Nester).

## Risse
- **Wachstum:**
  - Zufallsweg mit Richtungsgedächtnis: kleine Winkelstreuung, seltene Knicke, wechselnde Schrittweite. Kein periodisches Zickzack.
  - Breite als langsamer Zufallsweg mit Verjüngung.
  - Spätere Risse enden auf früheren (T-Stoß).
- **Tür (`KFB_Risse_Tuer`), Geometry-Painter-Prinzip:**
  - Die Hauptspur beginnt in der Sturzmitte und läuft nach außen. Kommt die Front an der Sturzkante an, laufen die Pfeiler-Risse nach unten bis zum Sockel; sie dürfen über Sockel- und Sturzkanten springen.
  - Verjüngte Seitenäste scheren von der Tür weg aus und verzweigen sich eine Stufe weiter.
  - An den oberen Laibungsecken, den Spannungspunkten, sitzt je ein Glasbruch: Strahlrisse mit Gabelungen, Querrisse als Bögen, die auf den Strahlen enden, die Ringabstände wachsen nach außen um den Faktor ≈ 1,7, im Kern kurze Splitterrisse.
  - Die Risse laufen nicht in die Türöffnung und nicht unter das Schild.
- **Boden (`KFB_Landung` → `risse_boden`):** An jedem der vier Turmfüße ein Glasbruch, Radius 2–3 u, nach außen gerichtet, nie unter dem Turm.
- **Daten je Riss:**

| Feld | Inhalt |
|---|---|
| `art` | `haupt`, `ast`, `strahl`, `gabel`, `quer` oder `kern` |
| `ebene` | Verzweigungsstufe |
| `eltern` | Riss, von dem dieser abzweigt bzw. auf dem er endet |
| `punkte` | glTF-Raum der Wurzel |
| `normale` | Flächenrichtung |
| `breite_u` | Breite je Punkt |
| `t_s` | Ankunft der Bruchfront ab Ereignisbeginn; damit lässt sich das Aufbrechen abspielen |

- **Umfang:** Fassade 57 Risse, Boden 112 Risse, zusammen 2064 Punkte.
- **Farbvorschlag (im Knoten):**
  - Rampe Naht → Rot → Orange → Weiß wie im Geometry Painter.
  - Glut orange wie die Glühkugel.
  - Verglühen nach 3–6 s.

## Kristalle (`KFB_Landung` → `kristalle`)
- **Fraktale Nester statt Kranz:**
  1. Anker L sitzen an den Rissursprüngen (Füße) und an inneren Riss-Knoten (Gabelungen, T-Stöße).
  2. An jedem L wachsen 1–3 M.
  3. An etwa jedem dritten M wachsen 1–2 S.
  4. Die Größe fällt je Stufe auf ≈ 0,5; nach außen werden die Nester seltener.
  5. Sprenkel XS stehen einzeln an äußeren Rissspitzen.
- **Gasse:** Vor der Tür bleibt eine Gasse frei.
- **Umfang:** 10 L, 9 M, 3 S, 11 XS.
- **Daten je Kristall:** Lage, Klasse, Höhe, Radius, Kippung weg vom Rissursprung, Gieren und `t_s` (Wachsbeginn kurz nach der Bruchfront).
- **Farbvorschlag:** Kristall dunkel-glasig, Leuchten im Blau des Leuchtrands. Versinken nach 5–8 s.

**Nicht geprüft:** im Spiel. Die Effekte baut WS1.
