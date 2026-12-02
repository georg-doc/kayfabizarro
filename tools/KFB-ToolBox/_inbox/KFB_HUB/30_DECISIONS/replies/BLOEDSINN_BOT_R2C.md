# Blödsinn Bot R2c · Gesten ohne Leerlauf, halbnahe Kamera, Blick zum Publikum · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Die Kamera ist näher dran, der Bot ist groß im Bild, der Bildschirm über der Tür bleibt sichtbar. Beim Sprechen schaut er dich an. In langen Sätzen macht er mehrere Gesten hintereinander, statt nach einer Geste stehen zu bleiben. Am Anfang und am Schluss mit dem Vorhang siehst du die ganze Bühne.
2. Wo: https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy (privat). Das Video liegt im Ordner BLOEDSINN_BOT_R2C neben dieser Datei.
3. Veröffentlicht: ja, privat, von dieser Sitzung selbst.
4. Wer macht als Nächstes was: WS0 zeigt dir das Video. Danach entscheidet sich, ob der Bot noch mehr übertreiben soll und ob Stufe 2 (das Pult mit KI) beginnt.
5. Was Georg tun muss: nichts, außer das Video anschauen, wenn WS0 es dir vorlegt.
```

---

## Für WS0

**Zweig:** `ws0/bloedsinn-bot-r1`, Kopf 1d04acb65 (R2c: 86308403f, Fix 1d04acb65). Kein Merge. Grundlage: `BLOEDSINN_BOT_R2.md`, `BLOEDSINN_BOT_R2B.md`.
**Artefakt:** https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy, Version 22, privat.
**Tests:** `npm run test:displayface` → 25/25 grün (14 Kern, 2 Zeitleiste, 9 Rezital).

### 1 · Clip-Folge je Satz
- `waehleFolge` (rezital.js): Ab dem nächsten Clip der Haltung werden reihum Gesten angehängt, bis der Beat gefüllt ist. Der Rest ist ≤ 0,8 s (gewollte kurze Pause). Bevorzugt werden passende Clips (≤ Rest + 0,4 s), sonst der kürzeste. Nie zweimal derselbe Clip hintereinander, höchstens 6 je Satz.
- Daten: `beat.clipFolge = [{ clip, ab }]`; `compile` legt daraus die Plan-Clips an (Überblendung 0,25 s wie bisher). Die Dauern kommen aus dem geladenen Bot.

### 2 · Engere Kamera mit Schnitten
- **halbnah:** ganzer Bot groß, HN-Schirm frei darüber, Blase rechts daneben (`KAM_HALBNAH` relativ zum Platz des Bots, mit `scripts/bot/kamera-probe.mjs` aus vier Lagen ausgesucht). Die Sprechblase steht jetzt bei 64 %.
- **Schnitte als Daten:** `beat.kamera` → `plan.kamera`. Totale (Bühnenkante) für den Vorhang am Anfang und für „Vorhang zu“ mit Victory und Sendeschluss, halbnah für alle Sätze, Tanz-Lücken und den Schlusstanz. Harte Schnitte am Beat-Anfang.
- **Pult:** Kamera „automatisch“ ist Standard; jede feste Wahl im Auswahlfeld (halbnah, Bühnenkante, Ladebild, Seite) schaltet die Schnitte aus. Belege mit `KAMERA=auto`.

### 3 · Kopf zur Kamera über dem Clip
- Nach dem Mixer und **nach der Fußkorrektur** dreht `kopfBlick` den Knochen `Head` so, dass die Kopf-Vorderseite (aus der Ruhepose) zur Kamera zeigt. Die Drehung ist begrenzt im Sichtkegel gegen die Bot-Vorderseite (Gier ±50°, Nicken ±25°) und mit Gewicht versehen.
- **Gewicht:** 0,75 auf Sprech-Beats, mit Rampe 0,35 s. Aneinander anschließende Sätze bilden einen Abschnitt, also keine Delle an den Grenzen. In Tanz und Vorhang ist der Blick aus.
- **Rücknahme der eigenen Drehung** wie `ueberClip` in kfb-haltung: Der Mixer schreibt den Kopf nur bei geändertem Clipwert, deshalb wird vorher die eigene Drehung zurückgenommen. Deterministisch.
- **Beim Prüfen gefunden und behoben:** Zuerst lief der Kopfblick vor der Fußkorrektur und rechnete mit der Höhe des Bots aus dem vorherigen Bild. Der Sprungtest fiel deshalb auf 2 von 10 (bis zu 25 000 Bildpunkte). Mit Blick aus waren es 8 von 10; nach dem Umstellen sind es wieder 8 von 10.

### 4 · Belege (Pack Version 22, `#SLICE1_HASH,hosttest`, jedes Bild angesehen)
Ordner `BLOEDSINN_BOT_R2C/`.
- **EN-Video** `en/poc_szene_kamera_nah.mp4` (Dateiname historisch; Kamera automatisch): 4560 Bilder, 30 fps, 2:32, sha256 3802c7f4dd267398fd815874a0974c49353d03c8368191061f5f702ed74c861b. Kontaktbogen `en/poc_kontakt_nah.jpg`.
- **Standbilder:** `en/`, `de/`, `grc/` je 9 (Kamera automatisch), `seite/` 9 (Seitenkamera ohne Blasen).
- **Fußkontakt** über alle 4560 Bilder: 0 mm Einsinken. Höchstens 271 mm Luft, das ist der echte Sprung in SoulSpin.
- **Sprungtest:** Display, Clip, Vorhang und Karte an allen 10 Zeiten gleich. Das ganze Bild ist an 8 von 10 bitgleich; an den zwei übrigen (Totale, ohne Blick) weichen höchstens 4 Bildpunkte um 1 Stufe ab, wie bekannt.
- **Konsole:** keine Fehler außer `/favicon.ico` 404 vom Prüfserver.

### 5 · Blinde Bildkritik (neuer Kritiker, 7 Bilder)
FAIL, **Mittel 6,5** (R2b 6,0, R2 6,0). Figur 7 (6), **Ausdruck 6** (4), Komposition 7 (6), Bühne 7 (7), Körper 5 (5), Text 7 (8).
- **Besser:** Gesicht groß und lesbar, wechselnde Mimik, Arme in Gesten, Bot hebt sich vom Hintergrund ab.
- **Körper 5:**
  - Arme gehen bei einigen Gesten durch das Gesicht bzw. den Kopf (PresentHappy, Point);
  - im Seitenbild versinken die großen Unterarme in Rumpf und Oberschenkel;
  - beim Schlusstanz (SoulSpin) wirkt die Drehung wie ein Knäuel.
  Das liegt an den Clips bzw. am Modell (WSB) und am Kopfblick, der den Kopf in eine Armbahn drehen kann.
- **Ausdruck 6:** Zwischen den Gesten steht er oft breitbeinig mit hängenden Armen. Over-Acting und Tanz sind kaum erkennbar, weil die Standbilder in der Beat-Mitte selten die Tanz-Lücken treffen.
- **Komposition 7:** Blasen bis an den Vorhangrand. Die geteilten Blasen enden mitten im Satz (so gewollt: Satzteile im Takt). Die Totale am Anfang und am Schluss hat viel leeren Raum.
- **Bühne 7:** Der HN-Schirm zeigt teils kontrastreiche Bilder (aus den 34 schriftfreien).
- **Mögliche nächste Schritte, nicht gebaut:**
  1. Kopfblick aussetzen, solange ein Arm vor dem Kopf ist, oder Clips mit Arm vor dem Gesicht aus den Sprech-Haltungen nehmen (PresentHappy, Point → nur in Pausen).
  2. Mehr Tanz und Over-Acting in die Sätze: in Haltung 4 und bei Pointen kurze Tanzschritte (Tut, Silly) einstreuen.
  3. Die Totale am Anfang und am Schluss enger fassen.
  WS0 entscheidet.

### 6 · Grenzen
- Schlurfen bei Schritten bleibt (WS0: vorerst lassen).
- Kein Verbeugungs-Clip; Writers-Room-Einlagen fehlen (Tanz an ihrer Stelle); dunkle Bühne bis `dioramalight=r1`.
- Stufe 2 erst, wenn Georg den Ausdruck gesehen hat.
