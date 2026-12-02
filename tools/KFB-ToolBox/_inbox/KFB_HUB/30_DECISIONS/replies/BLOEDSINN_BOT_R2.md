# Blödsinn Bot R2 · Stufe 1 Rezitieren (Platon, Höhlengleichnis) · Rückweg an WS0 · 02.12.2026

```text
FÜR GEORG
1. Was ist jetzt anders: Der Blödsinn Bot rezitiert jetzt Platons Höhlengleichnis auf der Bühne, auf Englisch mit Stimme, auf Deutsch und Altgriechisch stumm mit Untertitel. Je Teil hat er eine eigene Haltung: Ansager, Erzähler, Beinahe-Befreiter, Zyniker. Hinten über der Tür läuft ruhig der HyperNorm-Schirm, jetzt ohne jede Schrift. Seine Arme sind in jeder Bewegung frei, die Füße stehen auf den Brettern.
2. Wo: https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy (privat). Im Pult oben „Stand“ wählen: Platon englisch, deutsch oder griechisch, Auszug oder ganzer Text. Bilder und Video liegen im Ordner BLOEDSINN_BOT_R2 neben dieser Datei.
3. Veröffentlicht: ja, privat, von dieser Sitzung selbst.
4. Wer macht als Nächstes was: Der Writers Room schreibt die sarkastischen Einlagen. Bis dahin zeigt der Bot an diesen Stellen nur „buffering“. WSB bessert zehn Bewegungen nach, bei denen ein Arm quer vor den Beinen liegt; bis dahin lässt der Bot sie weg. Danach kommt Stufe 2 (das Pult mit KI).
5. Was Georg tun muss: nichts. Offen bleiben deine zwei Fragen im Hub: welcher zweite gemeinfreie Klassiker dazukommt und ob Deutsch und Griechisch stumm bleiben oder eine Stimme bekommen.
```

---

## Für WS0

**Zweig:** `ws0/bloedsinn-bot-r1` (von `game/integration-r2` @02fd2bb3), Worktree `~/kfb-ws0/bot-wt`. Kein Merge.
**R2-Commits:** a01b292b9 (Stufe 1 Rezitieren, Wally R4c) · 19a265a36 + 7c15577ac (Fußkontakt je Bild) · d741450f8 (Bühnen-Schirm schriftfrei, HN R1d) · dc63944fa (freie Arme, Clip-Atlas, Blase neben dem Schirm).
**Artefakt:** https://claude.ai/artifact/THwfkfi2X9oK4sCsJvgTSy, Version 18, privat, Fähigkeiten `db` (Stände) und `downloads` (Export).
**Tests:** `npm run test:displayface` → 22/22 grün (14 Kern, 2 Zeitleiste, 6 Rezital).

### 1 · Daten (Platon, Politeia VII 514a–518b)
`scripts/bot/klassiker-daten.mjs` → `src/data/bot/klassiker/platon_hoehle.r1.json` (`kfb.bot-rezital/1`) aus `replies/PLATON_HOEHLE_R1`. Das Skript prüft jede sha256 gegen `QUELLE.md` und bricht sonst ab.

| Sprache | Fassung | sha256 | ganz | Auszug |
|---|---|---|---|---|
| en | Benjamin Jowett (1871/1892) | e00ce0b8…5da6092f441b | 8877 Zeichen | 2086 Zeichen, 14 Stücke |
| de | Wilhelm Wiegand (1855/56) | 10460f6b…c0a7e5 | 11324 | 2768, 17 Stücke |
| grc | John Burnet (Oxford 1902), Perseus | e7e3da85…0829 | 7501 | 1784, 12 Stücke |

- **Wörtlich:** Die Stücke sind unveränderte Ausschnitte der Quelldateien, auch mit den Satzfehlern der Vorlage (z. B. „he 's“, „True, he now“). Entfernt sind nur Zeilenumbrüche, Stephanus-Marken (als Metadaten) und Sprecher-Etiketten. Der Test vergleicht jedes Stück in allen drei Sprachen mit der Quelle.
- **Teilung:** nur an Satzzeichen mit folgendem Leerzeichen (nie in „11.489“), sehr lange Sätze zusätzlich an Kommas. Griechisch wird in Sätze geteilt; kurze Sätze mit ἔφη sind Glaukons Antworten.
- **Umfang:** je Sprache „Auszug“ (zusammenhängende Ausschnitte aus allen vier Teilen; Stand mit Vorhang und Lücken: en 2:17, de 3:37, grc 2:57 Minuten) und „ganz“ (der ganze Text), im Pult als Stand wählbar.

### 2 · Stimme und Sprachen
- **EN spricht:** vorab erzeugt mit Kokoro-82M (kokoro-onnx, lokal), Besetzung „Bot“ (af_alloy 50 + am_liam 50, Tempo 0,96, Vorschlag aus `VOICE_CASTING_R1`). Die Dateien liegen privat (`bot-private/klassiker/platon_hoehle/en`, Manifest mit Dauer je Stück). Die Beat-Dauern kommen aus diesem Manifest. Live im Browser spricht Kokoro WASM q8 nur eigene Sätze (gemessen langsamer als Echtzeit, siehe R1b); das 326-MB-Modell ist nicht gebündelt.
- **DE und GRC stumm:** Untertitel als Erzähler-Band unten, kurzer Display-Glitch je Satz (`glitchSatz`), Mundformen laufen mit dem Text (Griechisch für den Mund lateinisch umschrieben, Wortlaut in Blase und Daten bleibt griechisch). Bis Georg q998 beantwortet.
- **Zweite Stimme je Sprache:** ein Dateneintrag (`stimme` je Sprache im Datensatz plus Vorab-Manifest). Ohne Eintrag läuft die Sprache automatisch stumm mit Untertitel.

### 3 · Choreografie (Georgs Regie)
`src/bot/pult/rezital.js` → `rezitalBeats(daten, { lang, umfang, vorab })`. Nur Bestand: 15 Posen, 3 Stufen, Clips von Wally R4c.
- **Ablauf:** Vorhang zu → Titelkarte im Display (broadcast) → Vorhang auf, HN-Schirm an → vier Teile → Vorhang zu → Sendeschluss.
- **Haltungen je Teil:** Ansager (kameraL/entdecken/triumph, MX_PresentHappy, Talk, MX_Acknowledge), Erzähler (anstrengung/besorgt/schreck, Talk, React, MX_Acknowledge), Beinahe-Befreiter (schreck/treffer/grimmig, alles „extrem“, React, No, MX_Dismiss), Zyniker (triumph/kameraR/gelangweilt, MX_Dismiss, MX_PresentHappy, No). Glaukons Antworten bekommen eine eigene, gelangweilte Haltung (warten/gelangweilt/mund_smile, Yes, Idle, Standing).
- **Cartoon-Prinzipien:** Antizipation (Pose 0,25 s vor dem Satz), Halt über den Satz, Übertreibung steigt im Teil von cartoon zu extrem, Pointe als kurzer Mensch-Glitch auf Schlüsselwörtern (z. B. dazzled, darkness, death, shadows; je Sprache eigene Liste).
- **Writers-Room-Lücken (Z-013):** drei Lücken zwischen den Teilen, Display „buffering“, kein Text. Platon bleibt wörtlich, die sarkastischen Einlagen kommen nur vom Writers Room.
- **Charakterdatei:** `CHARACTERS_R1/characters/bloedsinn_bot/character.json` angelegt (Index 114). Offen mit `todo`: Wesenszüge, Eigenheiten, Sprechmuster, Signatursätze, goldene Zeile, Figurenbild, Darstellungshinweise.

### 4 · Bühne, Schirm, Bot
- **Bühne:** Whispering Arches aus fccd2ce2, Modul unverändert. Bot an `buehne_vorn`, Kamera „nah“ (Bühnenkante) für die Belege.
- **HN-Schirm:** nach HyperNorm R1d (ws0/hypernorm-r1d @0af3d476): `BUEHNE_SCREEN` und nur die 34 schriftfreien Pool-Bilder (`hnQuellen({ ohneSchrift: true })`). Übernommen sind nur `adapter/flaeche.mjs`, `material.mjs`, `src/world/hn/hnPool.js` und `pool/`, inhaltsgleich mit 0af3d476. Im Pult deterministisch über `timeline().render(t)` statt `update(dt)`, damit Springen und Scrubben bildgleich bleiben. Die Sprechblase steht jetzt rechts neben dem Schirm; vorher verdeckte sie ihn während der ganzen Rede.
- **Bot:** `KFB_Wally_broadcast.r4c.glb`, blob-gleich mit wsb/wally-r1-r4c @2f0e8be8 (4104ffcb…).

### 5 · Freie Arme: Clip-Atlas (für WSB)
Neuer Belegmodus `pult-belege.mjs … clips`: je Clip ein eigener Beat, Bilder bei ¼, ½ und ¾ aus der Bühnenkamera. Ergebnis für alle 33 Clips von R4c in `BLOEDSINN_BOT_R2/clip_atlas/`:
- **Freie Arme:** die drei R4c-Gesten MX_PresentHappy, MX_Acknowledge, MX_Dismiss (die Geste im ersten Viertel, danach hängende Arme) und die Grund-Clips Idle, Talk, React, No, Yes, Wave, Standing.
- **Arm quer vor den Beinen:** MX_IdleBreath, MX_IdleShift, MX_IdleHappy, MX_NodYes, MX_Sigh, MX_CockyLean (ab der Mitte), MX_Laugh, MX_HeadNo, MX_Defeat, MX_ReactSmall.
- **Folge im Pult:** Die Liste steht als Daten in `ARME_QUER` (rezital.js). Choreografie und Pausen-Clip nutzen diese Clips nicht mehr; ein Test prüft das für alle Sprachen und beide Umfänge. Sobald WSB nachbessert, wird nur die Liste kürzer.

### 6 · Belege (Pack, `#SLICE1_HASH,hosttest`, jedes Bild angesehen)
BELEGE_PLATZHALTER

### 7 · Grenzen
- Die Einlagen von Writers Room (Z-012/Z-013) fehlen noch; bis dahin Lücken.
- Zweiter Klassiker erst nach Georgs Antwort auf q997, kein Download vorher.
- DE und GRC haben noch keine Stimme (q998).
- Zehn Mixamo-Clips sind bis zur Nachbesserung durch WSB aus der Choreografie genommen; dadurch wiederholen sich die Bewegungen mehr.
- Dunkle Bühne und Lesbarkeit von Clay bleiben unverändert, bis `dioramalight=r1` kommt.
- Stufe 2 (LLM über `sample`, URL über `mcp` `host:claude_browser`) und Stufe 3 (Karten-Moderator) folgen.
