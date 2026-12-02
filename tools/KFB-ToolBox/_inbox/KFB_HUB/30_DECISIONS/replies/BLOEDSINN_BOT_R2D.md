# Blödsinn Bot R2d · Blick setzt aus, Tanzschritte, enge Totale · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Wenn der Bot einen Arm vor das Gesicht nimmt, schaut er nicht mehr gleichzeitig in die Kamera; so verdreht sich nichts. Bei Pointen und im zynischen letzten Teil macht er kurze Tanzschritte. Zwischen den Gesten atmet er ruhig, statt breitbeinig dazustehen. Am Anfang und am Schluss ist die Bühne enger gefilmt, der Vorhang füllt das Bild.
2. Wo: https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy (privat). Standbilder im Ordner BLOEDSINN_BOT_R2D neben dieser Datei.
3. Veröffentlicht: ja, privat, von dieser Sitzung selbst.
4. Wer macht als Nächstes was: Du sagst auf deiner Karte, ob es wilder, ruhiger oder so bleiben soll. Danach stellt die Bot-Sitzung nur die Stärke nach.
5. Was Georg tun muss: nur die Karte beantworten (wilder, ruhiger oder weiter so).
```

---

## Für WS0

**Zweig:** `ws0/bloedsinn-bot-r1`, Kopf 663083164. Kein Merge. Grundlage: R2, R2b, R2c.
**Artefakt:** https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy, Version 23, privat.
**Tests:** `npm run test:displayface` → 26/26 grün (14 Kern, 2 Zeitleiste, 10 Rezital).

### 1 · Kopfblick setzt aus bei Arm vor dem Kopf
- `armFrei` (scene.js) prüft je Bild drei Punkte: Unterarm (`LowerArmL/R`), Hand (`Palm2L/R`) und die Mitte jedes Unterarms. Liegt einer zwischen Kopf und Kamera und seitlich näher als 0,5 m an der Blicklinie, sinkt der Faktor weich (glatt ab 0,28 m). Das Blick-Gewicht wird damit multipliziert. Rein aus der Pose, deterministisch.
- **Messung über den ganzen EN-Stand** (alle 0,1 s, 1212 Bilder mit Blick):
  - ganz ausgesetzt in 32 Bildern (MX_Point 23, MX_Command 4, MX_Silly 2, MX_Taunt 2, MX_PresentHappy 1);
  - teilweise in 68.
- **Standbild** en 12,6 s (PresentHappy): Gewicht 0,05; der Kopf bleibt beim Clip und dreht nicht in den Arm. PresentHappy und Point bleiben in den Sprech-Haltungen.

### 2 · Tanzschritte und Idle-Brücke
- **Tanzschritt:** `waehleFolge(…, { start, bruecke })`. Bei Pointen und bei jedem zweiten Satz in Teil 4 beginnt der Satz mit 2,4 s MX_Tut oder MX_Silly, danach folgen die Gesten. Das gilt nur bei Sätzen über 3,9 s.
- **Zyniker:** Liste jetzt Sarcastic, Tut, Taunt, Silly, CockyLean, Laugh, Dismiss.
- **Brücke:** Bleiben am Satzende mehr als 0,3 s, folgt MX_IdleBreath (seit R4d mit freien Armen). Zwischen den Beats steht ebenfalls MX_IdleBreath statt Idle.
- **Zählung im Plan:**

| Sprache | Sätze | mit Tanzschritt | mit Brücke | Gesten je Satz |
|---|---|---|---|---|
| en | 14 | 6 | 6 | 3,0 |
| de | 17 | 5 | 8 | 3,6 |
| grc | 12 | 4 | 6 | 3,7 |

### 3 · Engere Totale
- Neue Kamera `totale` (`KAM_TOTALE`, relativ zum Platz des Bots, mit `kamera-probe.mjs` aus vier Lagen ausgesucht): Der Vorhang füllt das Bild, der Bot ist deutlich größer als in der Bühnenkante. Sie gilt für den Vorhang am Anfang, für „Vorhang zu“ mit Victory und für den Sendeschluss. Im Pult ist sie auch einzeln wählbar.

### 4 · Belege (Pack Version 23, `#SLICE1_HASH,hosttest`, jedes Bild angesehen, kein Video)
Ordner `BLOEDSINN_BOT_R2D/`.
- **Standbilder** `en/`, `de/`, `grc/` je 9 (Kamera automatisch), `seite/` 9. Je Bild stehen in `belege.json` das Blick-Gewicht und der Arm-Faktor.
- **Sprungtest** (`sprung_belege.json`): Display, Clip, Vorhang und Karte an allen 10 Zeiten gleich. Das ganze Bild ist an 8 von 10 bitgleich; die zwei übrigen sind die bekannten Abweichungen in der Totale.
- **Konsole:** keine Fehler außer `/favicon.ico` 404 vom Prüfserver.
- **Gesehen:**
  - Tanzschritte und Brücke liegen meist zwischen den Beat-Mitten, deshalb zeigen die Standbilder sie selten. Die Zählung oben stammt aus dem Plan.
  - Der Tanzschritt bricht nach 2,4 s mitten im Tanz ab (Überblendung 0,25 s). Bei Silly mit seinen Seitschritten kann das kurz als Rutschen wirken. Ohne Video nicht geprüft.

### 5 · Für Georgs Antwort (q1005)
Wilder oder ruhiger ist eine Datenfrage in `rezital.js`:
- die Stufen je Haltung (`stufen`);
- der Anteil der Tanzschritte (`pointe`, jeder zweite Satz in Teil 4);
- `TANZ.schrittS`;
- das Blick-Gewicht (0,75).

Kein Umbau nötig.

### 6 · Grenzen
- Unterarme im Rumpf im Seitenbild: Wallys Bau, bleibt (WS0).
- Schlurfen bei Schritten bleibt; kein Verbeugungs-Clip; Writers-Room-Einlagen fehlen; dunkle Bühne bis `dioramalight=r1`.

### 7 · Nachtrag: Tanzschritt weich in die Ruhe (Version 24, 3a4236ad8)
- Der Tanzschritt bricht nicht mehr hart ab. Er blendet über 0,3 s in MX_IdleBreath über (Überblendzeit je Plan-Clip, `fade`). Danach atmet der Bot 0,7 s, bevor die Gesten kommen.
- **Ruhige Schnittstelle:** Sie wird beim Laden je langem Clip gemessen, im Fenster 1,8–3,0 s an der Stelle, an der die Hüfte dem Start am nächsten ist und sich wenig bewegt (`clipSchnitt`). Bei Silly liegt der Schnitt bei 2,93 s.
- **Geprüft an Bildern** (`uebergang/tut_ueberblendung.png`, `uebergang/silly_ueberblendung.png`, je 6 Bilder um den Schnitt): Der Bot bleibt in beiden Fällen an seiner Stelle, kein Rutschen. Bei Tut senkt sich ein erhobener Arm in 0,3 s in die Ruhe.
- **Sprungtest:** 8 von 10 bitgleich wie bisher. Tests 26/26.
- Bis Georgs Antwort auf q1005 wird nichts weiter gebaut.
