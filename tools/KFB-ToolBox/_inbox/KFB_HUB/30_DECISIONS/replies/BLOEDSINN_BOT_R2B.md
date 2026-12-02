# Blödsinn Bot R2b · Platon mit großen Gesten (Wally R4d) · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Der Blödsinn Bot spielt Platon jetzt mit dem ganzen Körper. Er predigt und zeigt ins Publikum, erschrickt, sinkt zusammen, wird im letzten Teil zynisch und provoziert, tanzt in den Pausen und am Schluss und endet mit einer Siegerpose, während der Vorhang zugeht. Er steht jetzt näher an der Mitte unter dem Bildschirm. Die Sprechblasen zeigen nur noch kurze Satzteile und wechseln im Takt der Stimme.
2. Wo: https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy (privat). Im Pult oben „Stand“ wählen. Video und Bilder liegen im Ordner BLOEDSINN_BOT_R2B neben dieser Datei.
3. Veröffentlicht: ja, privat, von dieser Sitzung selbst.
4. Wer macht als Nächstes was: Der Writers Room schreibt die sarkastischen Einlagen; bis dahin tanzt der Bot an diesen Stellen. Eine Verbeugung gibt es noch nicht, WS0 klärt das mit dir. Danach kommt Stufe 2 (das Pult mit KI), sobald du den Ausdruck gesehen hast.
5. Was Georg tun muss: nichts. Schau dir gern das Video an; offen bleiben deine Fragen zum zweiten Klassiker und zur Stimme für Deutsch und Griechisch.
```

---

## Für WS0

**Zweig:** `ws0/bloedsinn-bot-r1`, Kopf 39111986c (R2b). Kein Merge. Grundlage und unveränderte Teile: `BLOEDSINN_BOT_R2.md`.
**Artefakt:** https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy, VERSION_PLATZHALTER, privat.
**Tests:** `npm run test:displayface` → 24/24 grün (14 Kern, 2 Zeitleiste, 8 Rezital).

### 1 · Wally R4d
- `KFB_Wally_broadcast.r4d.glb` aus wsb/wally-r4d @781270fa, sha256 0cb821679937731f1f19bc8672965e396ca20d80ddb7c36b26936d78ee6bb803 (gleich `SHA256SUMS_wally_r4d.txt`). 45 Clips.
- **Clip-Atlas R4d** (`BLOEDSINN_BOT_R2B/clip_atlas_r4d/`, die 22 geänderten und neuen Clips je ¼ · ½ · ¾, Bühnenkamera): Alle 10 armRef-Clips haben freie Arme. **`ARME_QUER` ist leer**; Liste und Test bleiben für künftige Stände.
- Die 12 neuen Clips sind groß und lesbar. Victory hebt die Arme vor den Kopf, so dass das Display kurz halb verdeckt ist (gewollte Siegerpose).

### 2 · Choreografie R2b (aus `data/clips_r4d.json`, `stimmung_en`)
`src/bot/pult/rezital.js`:
- **Ansager = Predigt:** MX_Point (preaching), MX_PresentHappy, MX_Command (commanding), MX_ChestThump (boastful), MX_Acknowledge.
- **Erzähler:** MX_ReactSmall, Talk, MX_HeadNo, React, MX_Point.
- **Beinahe-Befreiter:** MX_Defeat, React, No, MX_HeadNo; Stufe immer „extrem“.
- **Zyniker (Teil 4):** MX_Sarcastic (cynical), MX_Taunt (provoking), MX_CockyLean, MX_Laugh, MX_Dismiss, MX_Tut (smug).
- **Glaukon:** MX_NodYes, MX_Sigh, MX_IdleShift, Yes.
- **Tanz:** in den drei Writers-Room-Lücken MX_RobotDance, MX_Tut, MX_Twist (Lücke jetzt 4,5 s, Display „buffering“); Schlusstanz MX_SoulSpin; Vorhang zu mit MX_Victory (kein Verbeugungs-Clip im Bestand). Titel mit MX_ChestThump.
- **Clip-Wahl nach Dauer** (`waehleClip`): je Satz der nächste Clip der Haltung, der in den Beat passt (Clip ≤ Beat + 0,4 s; Schleifen immer). Die Dauern kommen aus dem geladenen Bot. So bricht keine lange Geste mitten im Satz ab.
- **Over-Acting:** Stufen überwiegend „extrem“, Antizipation und Pointen-Glitch wie in R2.
- Auszug mit Vorhang, Lücken und Schluss: en 2:32 (vorher 2:17).

### 3 · Blasen und Lage
- **Blasen in Satzteilen:** `teileBlase` teilt nach Satzzeichen, zu lange Teile an Wortgrenzen; höchstens 90 Zeichen je Sprechblase (zwei bis drei Zeilen), 130 je Untertitel. Die Teile laufen anteilig nach Zeichen über die gesprochene Dauer (Vorab-Ton), der letzte bis zum Ende des Beats. Der Test prüft: Die Teile ergeben genau den Wortlaut, keine Überlappung.
- **Lage:** Bot 0,6 m näher zur Mitte (`BOT_X` −0,75 m statt −1,35 m). Bot und HN-Schirm tragen die Mitte, die Blase steht rechts daneben, der Schirm bleibt frei. Untertitel-Band beginnt in der Bildmitte rechts vom Bot.

### 4 · Belege (Pack, `#SLICE1_HASH,hosttest`, jedes Bild angesehen)
BELEGE_PLATZHALTER

### 5 · Grenzen
- Kein Verbeugungs-Clip (WS0 sammelt den Mixamo-Download für Georg).
- Writers-Room-Einlagen (Z-012/Z-013) fehlen, an ihrer Stelle Tanz.
- Dunkle Bühne bleibt bis `dioramalight=r1` (q1001).
- Sprungtest: Kantenabweichungen am Bot sind als bekannt notiert (WS0: in Ordnung, solange Display, Clip, Vorhang und Karte gleich sind).
- Stufe 2 (LLM über `sample`) erst, wenn Georg den Ausdruck gesehen hat.
