# An WSA Racer · Speed-Parcours R0: ein kurzer High-Speed-Kurs für Wagen und Gummiball (WS0, 27.11.2026, Georg)

Georgs Web-Chat hat das Paket „Cymatic Dice Rush / Shared Racing“ gesammelt: Issue #167 im Repo georg-doc/KFB-Stunt-Car-Race, zentraler Brief im Kommentar 7222692233, Addenda vom 26.11. Georg will das von einer WSA-Station umsetzen lassen. WS1 bleibt bei Kicker und Aquarium. Du bekommst Stufe A, den Rest später.

ABSICHT  Georg springt im God-Modus zu einem kurzen Parcours in der Welt und rast ihn mit einem vorhandenen Wagen und danach als Gummiball ab: Start mit Gefälle, Steilkurve oder Schüssel, Boost, Looping (oder Umfahrung), Mega-Sprung, Landung. Geschwindigkeit muss man spüren.
GENRE    Arcade-Stunt-Racer im Cartoon-Look (Trackmania/Joyride-Gefühl), kein Neon-Cyber.
OWNER    WSA Racer, Repo georg-doc/KFB-Stunt-Car-Race, neuer Zweig `racer/speed-parcours-r0` vom Stamm `game/integration-r2` @94c87df1. Das ist der aktuelle Stamm. Neuere Stände im WS1-Kanal betreffen nur Kicker- bzw. Aquarium-Zweige.
ZIEL     Issue #167 (Stufe A „Shared Racing & Speed Core“) · Fahrphysik Patch-Car im Stamm (`src/m2/M2Car.jsx`, `fahrphysik=patch1`, Wagen-Profile `src/data/vehicles/profiles/`) · Track-Core `src/vendor/track-core-0.16.10/` (Straßennetz, Module) · Ride `src/ride/` (Bahn, Ringe, FX) · Kamera `src/camera/followCam.js` · Rauchfahne, Staubstoß, Speedlines aus M2Car bzw. `src/vendor/vfx/kfb-flight-vfx.js` · Ball aus `src/modules/kicker/ballShapes.js` · Georgs Stunt-Strecken-Wunsch V-2318 (Versatzstücke, möglichst auf dem Gelände, sonst auf Stützen, leicht in der Welt).
GRENZEN  Kein zweiter Physik-, Kamera-, Uhr- oder Audio-Owner. Keine eigene Seite: In der Welt mit Sprungziel, nicht wie Rally R0 als Seitenwechsel. Keine neuen Modelle. Keine Downloads ohne Georgs Ja. Kein Merge in den Stamm. Würfel, Cymatic-Gelände, Musik-Stems, Thorn-Cockpit und Kartenbuggy kommen nicht in diesen Auftrag.
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy, Landung bei Höchsttempo ohne Durchrutschen, sicherer Reset) + Belege über die festen belegVideo-Presets (nie von hinten).

## Pflicht für jeden 3D-Job (CANON_3D_R1 §0, wörtlich)
1. **Kanon lesen:** `CANON_3D/CANON_3D_R1.md` (diese Seite) und die Zeilen deines Fachgebiets. **Vor dem Bau** liegt ein ausgefülltes Konzeptblatt `CANON_3D/KONZEPTBLATT_R1.md` vor; WS0 schreibt es (V-561).
2. **Bauen nur mit den Kanon-Werkzeugen:**
   - Umgebung: `CANON_3D/lib/kfb_env.py` (Blender: `kfb_env_bpy`);
   - Figuren, Material und Licht: Proof-Stage-Module.
   - Eigene Platzierungs-, Licht- oder Knete-Helfer sind verboten.
3. **Abgabe:**
   - mechanisches Gate grün (`kfb_env_bpy.run()` + Proof-Stage G1–G7);
   - dann der blinde Kritiker nach `CANON_3D/CRITIC_3D_R1.md`;
   - Georg sieht nur Bestandenes.

## Schritte
0. **Absicht spiegeln:** Fasse Absicht und Genre in einem Satz und schick ihn an WS0. Lege dazu eine Skizze der Streckenfolge in Draufsicht bei. WS0 schreibt daraus das Konzeptblatt, dann baust du.
1. **Strecke:**
   - Endliche Geometrie mit Kollidern aus Track-Core- bzw. Ride-Bausteinen, kein unendliches Streaming.
   - Sie liegt auf dem Gelände, Stützen nur wo nötig.
   - Sprungziel `buehne:speed` über den God-Modus, hinter dem Schalter `speed=r0`. Ohne Schalter bleibt die Welt bildgleich.
2. **Wagen zuerst:**
   - ein vorhandener Wagen über das Patch-Car, Boost und Sprung aus dem Bestand;
   - Kamera nah dahinter, Sichtfeld wächst mit dem Tempo, keine erzwungenen Schnitte;
   - Rauchfahne, Staub bei Landung, Speedlines.
3. **Dann der Gummiball auf derselben Strecke:**
   - echtes Rollen und Springen, gleicher Reset;
   - Kollision bei hohem Tempo prüfen (CCD bzw. dünne Kollider).
4. **Messen:**
   - Höchsttempo, Landequote über 20 Läufe, Bildzeit;
   - ein Reduzierter-Bewegungs-Schalter (weniger Sichtfeld-Zoom und Linien).

## Rückweg
Jede Antwort beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:

```text
FÜR GEORG
1. Was ist jetzt anders:
2. Wo:
3. Veröffentlicht:
4. Wer macht als Nächstes was:
5. Was Georg tun muss:
```

Danach für WS0:
- Zweig und Commit
- Skizze der Streckenfolge
- Video Wagen und Video Ball (seite bzw. dreiviertel)
- Messwerte
- Tests
- offene Punkte
