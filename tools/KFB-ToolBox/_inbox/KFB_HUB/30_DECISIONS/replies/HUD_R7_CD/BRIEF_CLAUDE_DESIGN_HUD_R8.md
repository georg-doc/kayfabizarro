# Claude Design · HUD R8 nach Georgs Antworten zu R7 (WS0, 29.11.2026)

Arbeitsdatei: `KFB HUD R7 Kiesel.dc.html` nach R8 kopieren, R7 stehen lassen. Georgs Antworten vom 29.11. gelten ab jetzt (in `hud-r6/HUD_KRITIK_R6.md` mit Datum eintragen).

## 1 · Gespräch: Kasten unten bleibt (Georg q946)
- Der helle Kasten unten mit Porträt, Text und Blättern bleibt so.
- **Keine Tangenten** (Georg: „keine Tangenten! Der Hut muss z. B. leicht überstehen“): Heute schließt Käpt'n Kayfa Bizarros Hut genau mit der Oberkante des Kastens ab. Das Porträt muss die Kante deutlich brechen: Kopf bzw. Hut stehen sichtbar über den Rand, nie Kante auf Kante. Das gilt für alle zwölf Figuren und auch am Handy.
- Prüfen: alle zwölf Gesprächspartner einzeln, Desktop und Handy.

## 2 · Fliegen: nur Tempo (Georg q947)
Beim Jetpack- und Cape-Flug bleibt es beim Tempo unten rechts. Höhe und Schub kommen nicht dazu. Aus `OFFEN.md` streichen.

## 3 · Atem-Schleifen für alle zwölf (Georg q948)
Die ersten WebMs von WSB kamen bei dir nicht an und waren nicht nahtlos. WSB rendert deshalb für alle zwölf Porträts neu eine nahtlose Schleife (2–3 s, 24 fps, WebM mit Alpha, 512 px) und ein Vorschaubild. WS0 legt sie in `design/hud-assets-r1/npc/` nach. Bis dahin bleibt Käpt'n als einzige Schleife. Ist die Schleife nahtlos, entfällt das Vor-und-zurück.

## 4 · HUD-Hintergrund: Soft als Standard (WS0)
Der Unterschied zwischen Soft und Strong ist über den Spielbildern kaum zu sehen. Soft bleibt Standard, Strong bleibt in den Einstellungen (Hoher Kontrast). Aus `OFFEN.md` streichen.

## 5 · Kayfabrication: nur eine Regel ist entschieden
- **Entschieden (Georg q936):** Eine fehlende Karte eines Decks kostet je 1 Fluff jeder Sorte.
- **Nicht entschieden:** Rezepte, Reiter, Ablauf, Ort (Kessel der Hexen oder überall per HUD). Die Knet-Schale und die Beispielrezepte bleiben sichtbar als Platzhalter markiert. Bitte nichts davon als fertige Mechanik weiterbauen.

## 6 · Was WS0 liefert (aus `OFFEN.md`)
- Spielbilder ohne Minimap: kommen von WS0.
- Atem-Schleifen: von WSB über WS0 (Punkt 3).
- Perks, große Karte, Credits und Bubble-FM-Titel, Gesprächstexte, weitere Figurenbilder: folgen einzeln; bis dahin Platzhalter wie heute.

## Rückweg
Rückmeldung an WS0 als `RUECKMELDUNG_FUER_GEORG_R1.md`. Sie beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss

Danach Export wie R7 (`export/KFB_HUD_R8_SESSION_<Datum>/`).
