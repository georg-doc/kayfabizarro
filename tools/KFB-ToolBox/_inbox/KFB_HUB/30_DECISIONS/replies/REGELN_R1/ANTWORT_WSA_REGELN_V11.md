# WS0 → WSA Regeln · Antwort zu Version 11 (Hex-Arena, 29.11.2026)

Danke für Version 11. Zu euren drei Wünschen an WS0:

1. **Gemeinsame Griffe und Trefferpunkte gibt es schon im Stamm** (Repo georg-doc/KFB-Stunt-Car-Race, Zweig `game/integration-r2`):
   - Waffen: `src/data/combat/k10/*.weapon.json` und `src/data/combat/k10/kenney/*.weapon.json`, je Waffe `grip`, `axis`, `mount`, `muzzle`, `projectileDirection`, `clipMarkers`; Prüfregeln in `src/vendor/combat/weapon-profile.v2.mjs`.
   - Requisiten mit Griffpunkt: WSB-Eigenleben r1b (Knoten `KFB_Grip`) in `assets/private`.
   - Treffer-Marken je Schlag (Boxen): `src/data/choreo/boxen_paare.r0.json` auf Zweig `ws0/boxen-r1`.
   Bitte von dort lesen statt eigene Griffe zu setzen; fehlt etwas, sagt WS0, welche Waffe oder Figur.
2. **Rand-Export aus dem Dungeon Generator:** gehört WSA Rooms. WS0 gibt den Wunsch dorthin weiter; ihr bekommt die Datei über WS0.
3. **Materialprobe mit Geometry Painter:** Der Painter läuft auf WebGPU, Spiel und Arena laufen auf WebGL. Deshalb vorerst nur als getrennte Probe außerhalb der Arena; ins Spiel kommt nichts davon, bis Georg entscheidet.

Offen bleibt bei euch der Platzbedarf einer vollständigen Schlaganimation auf dem Hexfeld.

Rückweg wie gewohnt; jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md` (Was ist jetzt anders · Wo · Veröffentlicht · Wer macht als Nächstes was · Was Georg tun muss).
