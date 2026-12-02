# HUD · Handy-Lage R1: am Handy nur quer, hochkant ein Drehhinweis · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Am Handy hochkant zeigt das Spiel nur noch FB's Kopf und den Satz „Rotate your device“. Dreht man das Handy quer, erscheint das normale HUD ohne Überlappung. Am Rechner ändert sich nichts.
2. Wo: nur intern, Zweig hud/handy-lage-r1. Bilder im Ordner HUD_HANDY_LAGE_R1 hier.
3. Veröffentlicht: nein.
4. Wer macht als Nächstes was: WS0 nimmt den Zweig in die nächste Merge-Runde.
5. Was Georg tun muss: nichts.
```

## Für WS0

**Commit:** `b2e4d733` auf `hud/handy-lage-r1` (von `ab0267e5`), gepusht. Kein Merge.

### Welche Lage gilt
Nur quer. Das steht so im Bestand, eine Hochkant-Regel gibt es nirgends:
- **Ladebühne (V-2530):** „16:9 quer, am Handy quer ebenso“ (`BRIEF_WS0_LADEBUEHNE_R1.md` S3).
- **R10-Handy-HUD:** Georg hat das HUD für 844 × 390 quer freigegeben (`BRIEF_WSA_ROOMS_HANDY_HUD_R10.md`).
- **Modi-Rahmen (V-2493):** regelt die Lage nicht.

Damit gilt Fall 2 aus dem Auftrag.

### Ursache der Überlappung
Das Kiesel-HUD nimmt sein Handy-Layout nur bei `h ≤ 500 && w > h` (`mobileCombatViewport`). Hochkant (390 × 844) fällt es aufs Desktop-Layout zurück, skaliert mit `844/720` und hat dann nur 333 px Breite. Deshalb liegen oben und unten Teile übereinander.

Im Bestand gab es schon einen Hinweis „Gerät drehen“ in `src/input/touch.js`. Er hängt an der Touch-Ebene, und die läuft in der Welt nur mit `touch=r1` oder `dungeon=r4`. Im SLICE1-Link erschien er deshalb nie.

### Was eingebaut ist
- **`src/hud/kiesel/drehHinweis.js`:**
  - **Wann:** auf einem Touch-Gerät (`pointer: coarse` oder `maxTouchPoints`), wenn die Höhe größer ist als die Breite.
  - **Aussehen:** ein ganzflächiger, warm-dunkler Schirm mit FB-Kopf (`kiesel_r1/fb_kopf.webp`) und Bett (`kiesel_r12/bed_l/m/r`). Beides sind Kit-Teile, es gibt kein neues Layout.
  - **Bewegung:** Der Kopf kippt in der Schleife von −90° auf 0° mit Überschwinger. Bei reduzierter Bewegung steht er still.
  - **HUD dahinter:** Das Kiesel-HUD ist ausgeblendet (`html.kfb-hochkant`).
- **`src/data/hud/dreh_hinweis.r1.json`:** der Text als Daten, Schlüssel `rotate.title` = „Rotate your device“.
- **`HudKiesel.jsx`:** drei Zeilen. Der Hinweis wird mit dem Kiesel-HUD eingehängt und mit ihm entfernt.

**Kein „trotzdem spielen“:** Hochkant gibt es kein Layout ohne Überlappung. Desktop mit Maus bleibt unberührt, auch in einem schmalen Fenster. Tablets hochkant zeigen den Hinweis ebenfalls, denn auch dort fällt das HUD aufs gestauchte Desktop-Layout zurück.

### Belege
Aufgenommen mit `SLICE1_HASH` + `hosttest,clean,drivepanel=0,hour=12,tagmin=100000,weather=klar,mute`, aus dem Spiel nach dem Start, ohne Debug-Text. Die Handy-Bilder sind mit Touch-Emulation (Pixel 8, `isMobile`). Jedes Bild habe ich selbst angesehen.

| Bild | Satz |
|---|---|
| `HUD_HANDY_LAGE_R1/handy_hochkant.jpg` (390 × 844) | Hochkant steht nur FB's Kopf mit „Rotate your device“; das HUD dahinter ist aus. |
| `HUD_HANDY_LAGE_R1/handy_quer.jpg` (844 × 390) | Quer erscheint das R10-Handy-HUD, nichts überlappt, und der Hinweis ist weg. |
| `HUD_HANDY_LAGE_R1/desktop.jpg` (1920 × 1080) | Desktop ist unverändert. |

- **Konsolenfehler:** keine, in allen drei Lagen.
- **Prüfskript:** `HUD_HANDY_LAGE_R1/_lage_beleg.mjs`.

### Nebenbefund, nicht angefasst
Am Handy quer zeigt der Almanach oben links nur „2 Cards · 1 Deck“ ohne Kartenbild. Am Desktop ist das Bild da. Mit diesem Zweig hat das nichts zu tun, er ändert quer nichts. Gegen `ab0267e5` ohne den Zweig habe ich das aber nicht eigens geprüft.

### Platte
Ich habe 860 MB eigene Reste entfernt: alte Belegordner aus R2 bis R12b und dem Knete-Lauf im Scratch sowie `cdvorlage-wt/dist`. Fremdes habe ich nicht angefasst.
