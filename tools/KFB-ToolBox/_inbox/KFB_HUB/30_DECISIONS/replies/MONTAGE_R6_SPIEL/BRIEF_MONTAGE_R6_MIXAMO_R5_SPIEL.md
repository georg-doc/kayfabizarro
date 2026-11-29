# Brief · Montage R6 und Mixamo r5 ins Spiel (WS0, 24.11.2026)

**Tier 0:**
1. Zwei abgenommene WSB-Lieferungen kommen ins Spiel, hinter Schaltern, ohne Kritik-Runden: Gate ist Funktion plus Geräte (V-2171).
2. Bestand zuerst: vorhandene Module erweitern (`src/modules/waffenMount.r1.js`, `src/modules/combatPlayer.r2.js`, `src/characters/castAdapters.js`), keine neuen Systeme, keine eigenen Formen oder Clips.
3. Arbeitskopie `~/kfb-ws0/mount-wt`, neuer Zweig `ws0/montage-r6-mixamo-r5` ab `game/integration-r2` @e75112a9. Pushen, nicht mergen. Die R6- und r5-Dateien liegen schon unter `src/private/50_BLENDER/MONTAGE_R1/` und `.../MIXAMO_R1/library_r5/` (von WS0 aus GitHub entpackt). Nichts in `src/private` holen oder fetchen.

---

**ABSICHT:** Bewaffnete armlose Figuren (Cube Pets, Fische, Hai …) tragen ihre Waffe seitlich in plausibler Handhaltung, in Schusshöhe eher im unteren Drittel, ohne Gurt oder sonstige Bastelteile (Gurte waren ein Fail). Die Waffe folgt der Bewegung und pendelt leicht; Rückstoß und Waffen-Effekte laufen von dort. Die Mixamo-Familie bekommt die Nahkampf- und Schwert-Clips aus r5.

**GENRE:** Cartoon-Action-Abenteuer, Claymation-Vordergrund (V-1171).

**ZIEL:**
1. **Montage R6** (assets/private `50_BLENDER/MONTAGE_R1/`, Bericht und Daten der R6-Lieferung; Zweig `assets/wsb-montage-r6` @e90b6bf9, nur R6): `waffenMount` lädt die R6-Dateien. Die Kette ist Knochen → `KFB_Pendel_<klasse>[_L]` → `KFB_Mount_*` → `KFB_Waffe_*`. Das Pendel schwingt als gedämpfte Feder aus der Körperbewegung, mit Werten aus `extras.kfb` (Vorschlag `max_grad` 8, `eigenfrequenz_hz` 1,6, `daempfung` 0,35). Schwung zur Körperseite höchstens bis `innen_max_grad` des Punkts. Rückstoß und Effekte hängen an Mount bzw. Waffe. Schalter `montage=r6` in `src/flags.js` (owner WS0, status pruefen); ohne Schalter bleibt R5 bzw. der heutige Stand.
2. **Mixamo r5** (assets/private `50_BLENDER/MIXAMO_R1/library_r5/`, Katalog `data/kfb_motion_catalog.mixamo.r5.json`, Bericht `RETURN_mixamo_r5.md`): Im Nahkampf der Mixamo-Familie die Clips nach WSBs Vorschlag einsetzen: Überkopf `kfb_sword_sword_and_shield_attack_c`, Hieb `…_slash_c`/`…_slash_d`, Stich `kfb_sword_stabbing_b`, Smash `kfb_sword_smash_a`, Kopfstoß `kfb_headbutt_headbutt_a`. Speer-Idle aus r4 `kfb_haft2h_2hand_idle_a`. Fernkampf (bow, gun) nur, wo heute ein r4-Clip fehlt. Clips unverändert (q760). Schalter `mixamo=r5` (owner WS0, status pruefen).
3. **Gate „Waffe nah, nie im Körper“** (Antwort an WSB aus V-2163): 0 Fälle im Körper, Median ≤ 3 % R, Maximum 6 % R, geprüft in Ruhe und mit Rückstoß. Rückstoß im Spiel: 8 cm, ≤ 0,12 s. Diese Werte als Konstanten im Test festhalten und im RETURN nennen.

**FERTIG:**
1. CI wie Stamm grün, Rauchtest grün, `KFB_SPLIT=1`-Build grün.
2. Funktion: Auf der Kampfbühne (`#vitrine=r1`, dev) läuft mit beiden Schaltern je eine armlose Figur mit Pistole und mit Langwaffe: laufen, stehen, schießen, ohne Durchdringung, Pendel sichtbar, aber ruhig. Boss mit Schwert und Schild mit allen fünf Nahkampf-Clips, Ortiz mit Speer-Idle. 0 Konsolenfehler.
3. Belege nur über feste `belegVideo`-Presets (seite, dreiviertel): je ein kurzes Video (≤ 8 s) für Pendel/Rückstoß und für die Nahkampf-Folge, dazu Stills bei 1600×900 und 390×844. Selbst ansehen, bevor du meldest.
4. Rückgabe als `RETURN_R1.md` im Ordner dieses Briefs: Zweig, Commit, Gate-Werte, Belege, offene Punkte. Antwort an WS0 in höchstens 8 Zeilen.

**GRENZEN:**
- `src/private/` nie committen; kein `npm ci`. GPU-Läufe nur mit `lockf -t 600 /tmp/kfb_gpu.lock` und hartem Zeitlimit; Funktionsprüfungen ruhig mit SwiftShader. Eigene Server mit `srv.stop()`.
- Keine Kritik-Runden, kein eigenes Licht, keine eigenen Formen oder Clips, nichts umfärben.
- Keine Rückfragen-Schleifen: Unklares naheliegend lösen und im RETURN vermerken.

**DETAIL:** Register V-2163 (Lieferungen und Antworten an WSB), V-2171 (freigegeben ohne Zirkus), q760 (fertige Clips unverändert), V-1027 (Mixamo-Familie spielbar), A-252 (Mixamo-Lader).
