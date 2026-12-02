# HUD · Handy-Lage R1: am Handy nur quer, hochkant ein Drehhinweis · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Am Handy hochkant zeigt das Spiel nur noch FB's Kopf und den Satz „Rotate your device“. Dreht man das Handy quer, erscheint das normale HUD ohne Überlappung. Oben links liegt sofort eine Karte im Almanach, erst als Rückseite, dann mit dem Bild. Am Rechner ändert sich nichts.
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

### Nachtrag R1b · Almanach am Handy quer (WS0 02.12.)
**Commit:** `be67ddd2` auf demselben Zweig, gepusht.

**Ursache 1, Kartenbild kommt spät:** Gemessen auf Handy und Desktop gleich. Das HUD steht nach 1 bis 4 s, das Kartenbild kommt erst nach 7 bis 13 s.
- Grund: Im Dev-Server und im Prüflink fehlen die gebackenen Karten. `/card-packs/forget_utopia/manifest.json` gibt 404, siehe auch `PRUEFLINK_STAMM_ab0267e5_belege/verify_handy.json`. Darum rendert der erste Schnitt aus dem PDF und braucht rund 30 s ab Seitenaufruf.
- Mein erstes Bild war zu früh aufgenommen. Das Desktop-Bild hatte nur Glück.
- Einen Vorrang in der Warteschlange von `cardImage.js` habe ich ausprobiert und wieder verworfen: Er bringt wenig, weil die erste Karte allein so lange braucht.

**Ursache 2, Überlappung, die vorher verdeckt war:** Am Handy begann die Statuszeile bei E+56 und lag mit dem Herz auf der 70 px breiten Karte. R10 legt „Leben und Stamina oben links neben dem Almanach“ fest (`HUD_MODI.md`).

**Eingebaut, nur `HudKiesel.jsx`:**
- **Kartenrücken als Platzhalter:** Der Almanach zeigt sofort den Kartenrücken aus dem Bestand (`src/assets/cards/KayfaBizarro_Card_Backside_01_lowrez.png`, wie Fundobjekte und Monolith). Sobald das Kartenbild da ist, tritt es an seine Stelle. Schlägt ein Bild fehl, versucht der Almanach es nach 10 s neu, statt für die Sitzung leer zu bleiben.
- **Statuszeile:** Am Handy steht sie rechts neben dem Stapel bei E+cw+18. Ohne Almanach, also im Kickoff, bleibt sie wie bisher. Desktop ist unverändert.

**Beleg** (SLICE1_HASH + hosttest, ohne Debug-Text, null Fehler, beide Bilder selbst angesehen):
- `HUD_HANDY_LAGE_R1/handy_quer.jpg` (ersetzt das alte Bild): Quer liegt oben links das Kartenbild („The Finished City“), Herz und Leben stehen mit Abstand daneben, nichts überlappt.
- Zusatz `handy_quer_almanach_frueh.jpg`: 1,5 s nach dem Vorhang steht dort der Kartenrücken statt einer leeren Stelle.
- Prüfskript: `_alm_beleg.mjs`.

**Für die Merge- und Prüflink-Sitzung:** Mit `.card-packs` und `KFB_CARDPACK=1` im Build kämen die Kartenbilder deutlich früher, das ist der Weg aus V-1182. Laut V-1180 sind die Pakete nur lokal, nicht für die Site. Ob der Prüflink sie bekommen soll, entscheidet WS0.

**Belegt die Handy-Lage:** R10 hat ein Beleg-Bild „Handy hoch · 390 × 844 · nur Menüs“ (`beleg/r10/handy_hoch_kartenfund.png`). Hochkant sind dort nur Menüs vorgesehen, gespielt wird quer.

### Platte
Ich habe 860 MB eigene Reste entfernt: alte Belegordner aus R2 bis R12b und dem Knete-Lauf im Scratch sowie `cdvorlage-wt/dist`. Fremdes habe ich nicht angefasst.
