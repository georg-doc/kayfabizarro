# Analyse Fisch-Mimik R1 · AquaCare II gegen den KFB-Kanon (24.11.2026, nur gelesen)

Anlass: Georg 24.11. (Backlog A22b): Der Fisch wirkt böse. Die Lider sind nach innen gekippt, die kurzen Brauenbalken stehen gerade darüber, das widerspricht sich. Die Pupillen sind zu groß. Die Augen sind im Spiellicht zu dunkel, Pupille und Augapfel sind kaum zu trennen, sie dürfen aber nicht überstrahlen. Gewünscht ist Cartoon-Acting („Eyes as Actors“, dazu Posen und Flossen) für die Verfolgerkamera, für den Leerlauf im Becken und für die Ungeduld ohne Eingabe. Die Ungeduld soll aus dem WS0-Bestand kommen.

Stand der Quellen:
- Aqua `~/kfb-ws0/dc-aquarium-site` @601367c (r67c).
- WS0 `~/kfb-ws0/kfb-mvp`: lokaler Stand `origin/game/integration-r2` @20a8f013. Er wurde nicht neu geholt. ausdruck.js, leerlaufLeiter.js, idle-leiter.r1.json und fbMimik.js fehlen im Arbeitsbaum (game/proc-world-ws0) und wurden aus diesem Stand gelesen.

Ehrlich vermerkt:
- Es lief kein Server und kein Bild wurde gerendert.
- Alles zur Optik der Lider und Brauen folgt aus dem Code und einer kleinen Projektionsrechnung (Skript: `/private/tmp/claude-501/-Users-georgv-westphalen-Dropbox-CLAUDE/889b319c-d779-4d35-b7f1-3619dc448dc2/scratchpad/proj2.mjs`).
- Die Ursachenkette für die dunklen Augen ist aus Shadern und Lichtwerten abgeleitet, nicht gemessen.
- Ein Prüfbild (nah, Verfolgerkamera, Becken) muss das bestätigen.

---

## 1 · Befund: der Fisch heute

### 1.1 Wer das Gesicht zeichnet
- Die Augen kommen standardmäßig aus dem KFB-Augen-Rig. `index.html:789` reicht `mountEyes` aus `kfb-stamm-kopie/src/vendor/figure/kfb-proof-eyes.v1.js` als `eyeRig` an jeden Fisch (`index.html:833`).
- Aufbau des Rigs: EyeRig v6 + E2-Knetlid. Es ist **ein** Rig je Fisch mit zwei Ankern (`cartoonFish.js:222–224`, Modus `kfb-1rig`). Die alten eigenen Augen sind dann unsichtbar. Sie kommen nur mit `?augen=eigen` zurück.
- **Die Brauen bleiben die eigenen Kapselbalken des Fischs** (`cartoonFish.js:212`, Kommentar `:216`). Lider und Pupillen gehören dem Rig, die Brauen dem Fisch: Es sind zwei Besitzer.
- Die Augen sitzen auf den Flanken. Ihre Blickachse ist um `eyeYaw` 0,95 rad (≈ 54°) nach außen gedreht (`cartoonFish.js:206`). Die Braue sitzt in einer eigenen Gruppe in derselben Grundrichtung (`:212`). Sie liegt 1,2 R über der Augenmitte und 0,45 R zur Blickseite vor (`:277`, R = Augenradius).

### 1.2 Lider und Brauen je Pose (Stufe cartoon, GAIN 1)
Das Oberlid ist ein Zuschlag auf die Rig-Ruhe 0,12. Das Rig bekommt `lidU × 1,1` (`cartoonFish.js:286`). Die Braue ist [raise, tilt] aus `browShape` (`:60–66`), tilt = Drehung um die **Mitte** des Balkens (`:277`).

| Pose | wann im Spiel | Oberlid (Rig, 0 = offen … 1 = zu) | Unterlid | Lid-Schräge im Rig | Braue (Höhe, Drehung um die Mitte) | Pupille |
|---|---|---|---|---|---|---|
| neutral | steht, kurz | 0,12 (Ruhe) | 0,06 | 0 (+ Leben ±2°) | 1,2 R, 0 rad, Unterkante = Lidhaut (Spalt 0) | 37 % |
| zielen | **jede schnelle Fahrt** (`index.html:1861` „focus“) | 0,40 | 0,17 | **0** | 1,12 R, innen −0,22 rad, außen ebenso hoch | 37 % |
| grimmig | **Spurt/Turbo** („angry“) | 0,51 | 0,23 | **0** | 0,99 R, ±0,55 rad, innen steckt im Lid | 37 % |
| besorgt | gefangen, Blut-Ende | 0,25 | 0,06 | 0 | 1,27 R, innen +0,5 rad | 51 % (wide) |
| schreck | entdeckt, Hai, Stille | −0,32 | −0,05 | 0 | 1,59 R, fast flach | 37 % |
| triumph | Muschel („happy“), Ride glücklich | 0,18 | 0,33 | 0 | 1,43 R, fast flach | 37 % |
| niedlich | **Leerlauf ab 3,5 s** („cute“), Auswahlrad | 0,07 | 0,17 | 0 | 1,24 R, innen hoch 0,28 rad | 51 % (wide) |
| treffer | (nicht im Spiel verdrahtet) | 0,78 | 0,28 | 0 | innen hoch 0,4 rad | 37 % |

### 1.3 Der Widerspruch und seine Ursache im Code
1. **Lid und Braue sind getrennt gebaut und nicht gekoppelt.**
   - Im Ein-Rig-Modus gilt `slant = −tl·0,35` mit `tl = (tilt[0] − tilt[1]) / 2` (`cartoonFish.js:284–286`).
   - Bei allen symmetrischen Posen (furrow, sad, both) sind beide tilt gleich. Das ergibt **slant = 0**: Das Lid kippt nie mit.
   - Die Braue dreht dagegen eigenständig um ihre Mitte (`:277`). Das ist genau der Fehler, den Georg in q683 abgelehnt hat (MENTALMODELL §1: „Drehen um die Mitte hebt das äußere Ende genauso, wie es das innere senkt“).
   - Die Regel „Lid folgt der Braue zu etwa zwei Dritteln“ (§2) ist nicht umgesetzt.
2. **Die Brauen stecken im Auge.**
   - Die Lidhaut reicht bis 1,124 R (`clay-eyelid.v3.js` skinOuterMax). An der Stelle der Braue (z = 0,45 R) liegt ihre Außenkante bei etwa 1,0 R.
   - Neutral: Die Unterkante der Braue liegt bei 1,0 R. Das ist Spalt 0, Kanon wäre ein Schweben von 0,05–0,1 Augenhöhen (§5).
   - grimmig: Die Mitte sinkt auf 0,99 R, und das innere Ende fällt um weitere ≈ 0,4 R. Die Braue steckt damit tief in Lidhaut und Augapfel. §1 sagt: nie ins Auge.
   - Der versenkte Teil ist unsichtbar. Übrig bleibt ein **kurzer, flacher Balkenstummel**.
3. **Die Blickwinkel verstärken das.**
   - Die Lidkante ist im Augenrahmen waagerecht. Weil das Auge 54° zur Seite schaut, erscheint sie aus Verfolgerkamera (hinten oben) und Leerlauf-Profil schräg im Bild. Die Rechnung ergibt für das Profil: Lidkante ≈ −0,35 Neigung, Braue ≈ −0,05.
   - Der Brauenbalken liegt längs der Augen-X-Achse. Von hinten ist er auf etwa die Hälfte verkürzt (0,018 gegen 0,035 Bildanteil frontal) und wirkt **kurz und gerade**.
   - Ohne Kopplung kann die Braue diese Schräge nicht aufnehmen.
4. **Die Pose selbst ist „böse“ gewählt.**
   - Beim Schwimmen läuft dauerhaft `zielen` (Lid 40 % zu, Pupille kleiner), beim Spurt `grimmig` (`index.html:1861`).
   - Im WS0-Spiel ist `zielen` nur aktiv, solange das Zielkreuz auf einem Ziel liegt. `grimmig` steht nur 0,45 s nach einem eigenen Angriff (`src/m1/fbMimik.js:2–5, 11`).
   - Der Fisch schaut also fast immer mit Kampfmimik.
5. **Falsche Bedeutungen in der Zuordnung.**
   - happy → `triumph` (`cartoonFish.js:57`; KFB-triumph = selbstgefällig, halb zu).
   - Ride (`index.html:1736`): skeptisch → `zielen` (müsste die Welle kameraL/R sein), erleichtert → `gelangweilt`.
   - Der Fisch-`treffer` (zukneifen + traurig) ist das Gegenteil von KFB-`treffer` (Augen auf, Brauen hoch).

### 1.4 Pupillengröße
- **Im Rig** ist die Pupille eine Kugelkappe mit dem halben Öffnungswinkel `0,12 + pupilSize·0,62` (`pet-eye-rig.v6.js:88`).
  - Der Fisch hat `pupilSize 0,42` (`cartoonFish.js:220`). Ihr Radius ist **37 % des Augenradius** (≈ 14 % der Augenfläche von vorn).
  - Ist die Pose-Pupille > 1,08, schaltet der Fisch auf `'wide'` (`cartoonFish.js:286`). Das Rig vergrößert die Kappe dann um ×1,4 (`pet-eye-rig.v6.js:331`), auf **51 %** (≈ 26 % der Fläche).
  - `'wide'` trifft niedlich, besorgt, entdecken und kameraL/R. **Im ganzen Leerlauf ist die Pupille also halb so groß wie das Auge.**
- **Vergleich KFB:**
  - FrizzleBob: `pupilSize 0,27`, das sind 28 % (`src/data/characters/frizzlebob.character.json:1164`).
  - Cast-Profile: meist 0,34, das sind 32 % (23 Einträge in src/data). Werte von 0,42 kommen bei Karten/KayKit-Augen vor.
- **Die alten eigenen Augen:** Kugel mit 0,5 R, das sind 50 %, bei niedlich 61 % (`cartoonFish.js:209, 276`).
- **Der Pupillen-Kanal ist binär** (normal/wide), dazu wird bei jedem Wechsel eine neue Geometrie gebaut (`_setCap`). „Shrink for intensity“ (Etherington) ist damit nicht abbildbar.

### 1.5 Warum die Augen dunkel wirken (Ursachenkette)
Rangfolge nach Gewicht im Code. Gemessen ist nichts.
1. **Zwei Lichtwelten.**
   - Körper, Flossen und Brauen rechnen mit `seaLitNC` (`js/kelp-water.js:67–69`). Dazu kommen ein fester Eigenanteil `albedo·0,22` und ein Randlicht `uShallow·rim·0,45` (`cartoonFish.js:121`).
   - Die KFB-Augen sind MeshPhysical und bekommen nur die drei three-Lichter aus `eyeLights()` (`index.html:759–762`): Hemisphäre 1,1, Sonne 1,5, Fülllicht 0,7.
   - Der Sonnenterm des Körpers ist `uSun·uPower·0,9` ≈ 2,9 (Kelp-Look power 3,2), also etwa doppelt so stark wie die Augensonne, dazu kommt der Eigenanteil.
   - Die Flankenaugen liegen in der Verfolgersicht nahe der Silhouette, dort hellt das Randlicht den Körper zusätzlich auf. **Das Auge ist dunkler als seine Umgebung.**
2. **Die Augenlichter sind eingefroren.**
   - Farben und Richtung werden einmal beim Aufbau kopiert (`index.html:759`, `.clone()`).
   - Stimmungs-/Biom-Wechsel (`seaWorld.setLook` in `index.html:1935` Umfeld), Blut-Look, Trübung und Ride-Dämpfung (`index.html:1770`) ändern den Körper, die Augen nicht.
3. **Das Fülllicht ist ein weißes Kopflicht.**
   - Es ist ein DirectionalLight aus Kamerarichtung (`index.html:761, 764`) ohne Abfall und wirkt auf jedes PBR-Teil der Szene, nicht nur auf das Gesicht.
   - An streifenden Flächen, und von hinten sieht man die Flankenaugen fast nur streifend, ist N·L ≈ 0. Das sichtbare Weiß bleibt dort dunkelgrau.
4. **Es gibt keinen Augenglanz.**
   - `augenZaehmen` (`index.html:769–773`, gegen q829/q834-Flackern) setzt bei der Pupille Specular 0,08 und Klarlack ≤ 0,06, beim Augapfel Klarlack ≤ 0,22 und Umgebung ≤ 0,4.
   - Die Pupille ist dann eine flache schwarze Scheibe ohne Catchlight. Wird das Weiß grau, bricht der Kontrast Pupille/Weiß zusammen.
   - V-386 verlangt einen kleinen Catchlight **aus dem Figurenlicht**.
5. **Tonkurve und Belichtung schwanken.**
   - Gerechnet wird in HalfFloat; ACES kommt im OutputPass, davor der Bloom mit Schwelle 0,75 linear (`index.html:812–822`).
   - Die Belichtung wechselt je Look: Becken 1,05, Stimmungs-Looks eigene Werte (`:1935`), Ride 1,0 und beim Hochschauen bis 0,85 (`:1767, 1770`).
   - Das Mittelgrau wird von ACES gestaucht.
   - **Grenze nach oben:** Das Augenweiß muss linear unter etwa 0,75 bleiben, sonst flackert der Bloom wieder (q829).
6. **Nur im Rückfall `?augen=eigen`:** Das Weiß ist bei 0,62 gedeckelt und mit ×0,55 gedämpft, die Pupille darf bis 0,3 hell werden (`cartoonFish.js:202–203`). Das ist nicht der Standard, erklärt aber ältere Bilder.

---

## 2 · KFB-Mentalmodell kurz
Quellen:
- `AUSDRUCK_R1/MENTALMODELL_BRAUEN_AUGEN_R1.md` (§1–5, V-1783)
- `RECHERCHE_MIMIK_R1.md`
- `ACTING_KATALOG_R1.md`
- Umsetzung: `src/modules/ausdruck.js` und `face-mount.v1.js`

**Kopplung**
- Die Braue ist der Deckel über dem Auge. Sie hat zwei Enden, die einzeln steigen oder sinken. Die Schräge folgt daraus und ist keine freie Drehung.
- Drei Regler je Braue (FACS AU1/AU2/AU4): **innen, außen, Zug zur Mitte**, gemessen in Augenhöhen AH (= 2 R).
- **Kontaktlinie = Oberlid-Kante:**
  - Bei Wut liegt die Braue auf der Kante (Spalt 0). Das Lid schließt sich 30–45 % und kippt innen tief, parallel zur Braue.
  - Neutral und bei Trauer schwebt die Braue 0,05–0,1 AH darüber.
  - Die Braue geht nie unter die Kante. Das wird **nach** dem Skalieren durchgesetzt: Die Braue stoppt, das Lid übernimmt den Rest.
- Das Lid nimmt die Schräge zu etwa zwei Dritteln auf. Bei Sorge hebt es sich innen, außen hängt es.
- Bei Wut bleibt die Pupille ganz sichtbar.
- Beide Brauen bilden **eine** Geste: V (Wut), Dach (Sorge), Welle (Skepsis).
- Übertreibung geht nach oben und außen, nie ins Auge.

**Stufen** (`ausdruck.js:7–11`)
- fein = die alten Spielwerte.
- **cartoon = Standard** (Georg q684 PASS), Enden ×1, Lid-Grenzen −0,35…0,85.
- extrem = Avery-Takes, Enden ×1,5, Lid ×1,25, nur ausdrücklich ausgelöst. Augen-Pop nur auf dem Sprung-Frame.

**Timing** (Williams/Avery, 24 fps)
- Eine Aktion wird nach etwa 5 Frames registriert. Die Haltepose steht mindestens 6 Frames. Gelesen wird die Settle-Pose, nicht der Akzent.
- Take, Disney-Form: 5 Frames Ausholen (Augen zu, Brauen runter), Sprung, Akzent 2 Frames, 8 Frames Beruhigung.
- Wütender Take: 2–4 Frames Ausholen (Brauen kurz hoch), 2–3 Frames Zuschlagen, 1–2 Frames Rückfedern, 8–12 Frames Halten, 6–8 Frames Beruhigung.
- Unsichtbares Ausholen: 1–3 Frames in die Gegenrichtung.
- **Reihenfolge:** Blick → Brauen/Lider → Kopf (+2 Frames) → Brust (+2) → Hüfte (+2–4).
- Es gibt keinen toten Halt: entweder Mikro-Drift oder bei Angst/Wut eine Vibration auf Zweiern.
- Ein Gefühl pro Beat.
- Vorbild in WS0: Überblendung `MZ.weich` 0,05 s (`faceMountActor.js:294`), Brauen-Enden mit k = dt·14 (≈ 70 ms, `face-mount.v1.js:642`).

**Emotionen in der Tabelle** (`ausdruck.js:57–73`, Werte als [innen, außen, Zug] in AH, Lid [L, R], slant: − = innen tief)

| Schlüssel | Brauen L / R | Oberlid | Unterlid | slant | Spalt | Lesart |
|---|---|---|---|---|---|---|
| grimmig | −0,3 / 0,05 / 0,05 beidseitig | 0,3 | 0,12 | −0,35 | 0 | V, angeschnitten |
| zielen | L −0,2/0/0,04 · R −0,08/0,02/0,02 | 0,45 / 0,18 | 0,25 / 0,1 | −0,15 / −0,05 | 0 | einseitig kneifen |
| anstrengung | −0,35 / −0,1 / 0,07 | 0,65 | 0,3 | −0,25 | 0 | gepresst |
| treffer | 0,42 / 0,36 / 0 | −0,3 | −0,05 | 0 | 0,1 | weit auf |
| entdecken | 0,32 / 0,28 / 0 | −0,22 | 0 | 0 | 0,1 | offen, neugierig |
| schreck | 0,5 / 0,42 / 0,02 | −0,33 | −0,05 | 0 | 0,1 | Take |
| besorgt | 0,4 / −0,15 / 0,04 | 0,2 | 0,04 | +0,28 | 0,08 | Dach |
| kameraL / kameraR | eine 0,3/0,26, andere −0,18/−0,08 | 0 / 0,35 | 0 / 0,15 | 0 / −0,1 | 0,06 | Welle (skeptisch) |
| triumph | L 0,22/0,2 · R 0,02/0,04 | 0,38 / 0,4 | 0,15 | 0 | 0,06 | selbstgefällig |
| warten | −0,03 / −0,06 | 0,3 | 0,04 | 0 | 0,06 | ungeduldig, schwer |
| gelangweilt | −0,06 / −0,12 | 0,5 | 0,06 | 0 | 0,06 | müde |

**Lücken** (ACTING_KATALOG §4)
- Es fehlen Freude, eine eigene Angst (Brauen 1+2+4), Verlegenheit, Nachdenken und Frust.
- Es fehlen ein Pupillen-Kanal, ein Augen-Pop und ein Blink im Take.
- Für Freude gibt es Richtungen aus RECHERCHE Tabelle (b): Brauen +0,2…+0,4 AH im weichen Bogen, Lid offen, Unterlid 20–40 % hochgeschoben, Pupille normal bis groß. Die Zahlen dort sind [I]-Startwerte.

---

## 3 · WS0-Bausteine zum Übernehmen

### (a) Ausdruckstabelle und Gesichts-Ausführung
- **SSOT `src/modules/ausdruck.js`** (Schalter `ausdruck=r1`, Standard cartoon):
  - Enthält `AUSDRUCK_STUFEN` (`:7`), `AUSDRUCK_POSEN` (`:15`), `ausdruckZiel` (`:38`, fein) und `AUSDRUCK_CARTOON` + `ausdruckZielR2(name, stufe, k)` (`:57, :76`).
  - Es sind reine Daten und Rechnung, ohne three und DOM. **Aqua kann die Datei unverändert übernehmen** (neben `kfb-stamm-kopie`).
  - Für den Fisch fallen die Kanäle `mund` und `ohr` weg. Die Rolle der Ohren als Silhouette übernehmen die Flossen (siehe 4.1).
- **Ausführungsschicht als Vorlage** (nicht übernehmen, sondern für den Fisch nachbauen):
  - `faceMountActor.js:289–304`: Schichten kurz > basis > leer > leerBasis (`mimikZiel :295`), weiche Überblendung, Lid-Zuschlag und **slant** an `rig.emote` (`:300`), Brauen über `browEnds` (`:303`).
  - API: `mimik(kind, dauerS)`, `mimikLeer`, `mimikLeerBasis`, `mimikWeich` (`:369–372`).
  - `face-mount.v1.js:638–651` (`browEnds`/`browAbstand`): erst Enden-Höhen zu Mitte + Drehung (`:644–645`), dann **Kontaktlinie** aus der echten Lidkante des Rigs (`rig._pe[i].u`, slant) mit Spalt, Anheben falls nötig (`:647–651`).
  - Gute Nachricht: Die Fisch-Braue sitzt in einer Gruppe, die genau den Rahmen des Augen-Ankers hat (gleiche Position, `rotation.y = base`, `cartoonFish.js:212` und `:221`). Die Rechnung lässt sich je Auge **im eigenen Augenrahmen** fast wörtlich übertragen: Augenmitte = (0,0), X = Brauenrichtung, Lidkante aus `rig._pe`.
  - `face-driver-contract.r2.mjs` und `brow-rig.v2.js` gehören zu FBs Gesichts-Aufbau (Komposition, Feder-Brauen). Für den Fisch braucht es sie nicht.
- **Auslöser als Vorbild:** `src/m1/fbMimik.js`
  - `zielen` hält nur, solange gezielt wird.
  - `grimmig` kurz 0,45 s nach eigenem Angriff, `treffer` kurz 0,4 s.
  - `besorgt` hält bei wenig Leben (`MIMIK_T :11`).
- **Was Aqua anpassen muss:**
  1. Den Ein-Rig-Weg (`cartoonFish.js:284–287`) auf **slant je Auge** [L, R] aus der Tabelle umstellen statt aus der Brauen-Differenz.
  2. `L = eyes[0]` des Rigs = Anker `KFB_Eye_L` = Fisch-links (+X, `cartoonFish.js:221`). „Innen“ heißt beim Fisch zur Schnauze hin. Nach dem v6-Vorzeichen (`pet-eye-rig.v6.js:348`) ist das lokales −_sx·X. Das Vorzeichen sollte stimmen, **muss aber am Bild geprüft werden**, weil die Augen 54° gedreht sind.
  3. `browShape` und das Drehen um die Mitte (`:60–66, :277`) durch Enden-Regler und Kontaktlinie ersetzen.
  4. Die Blink-Logik vereinheitlichen. Heute blinzeln die eigene Uhr (`:279–280`) und `blinkNow` des Rigs.

### (b) Leerlauf, Zuwenden, Ungeduld
- **SSOT `src/life/leerlaufLeiter.js` + `src/data/life/idle-leiter.r1.json`** (`kfb.idle-leiter/1`, Schalter `leerlauf=r1`). Rein, Node-Test `test/unit/leerlaufLeiter.mjs`.
  - `createLeerlaufLeiter({ figur, data, seed })`, `.step(dt, { ruhe })` (`:18–41`).
  - Jede Eingabe bricht sofort ab (`:29`, `abbruch`).
  - `stufenFuer(figur, data)` (`:13`) überlagert Figurwerte. Über den Parameter `data` kann Aqua einen eigenen Fisch-Block mitgeben, **ohne die WS0-Datei zu ändern**.
- **Stufen (standard):**
  - zuwenden: ab 8 s, Blick kamera, Folge Augen → Kopf → Körper, dreiviertel, mimik `kamera`, braue both.
  - ungeduldig: ab 15 s, mimik `warten`, braue furrow, Clip „dismissing“.
  - umschauen: ab 25 s, mimik `entdecken`, braue raiseL.
  - eigen: ab 40 s, triumph, ggf. Übergabe an `idleDance`.
  - Kamera: `zurueckS` 0,6, `schwenkS` 3,5.
- **Wirt in WS0:**
  - `m1-locoActor.js:325–331`: Clip einmal je Stufe, `browReact` beim Eintritt, `mimikLeerBasis` solange die Stufe läuft.
  - `M1Player.jsx:363–367`: **Die Figur dreht sich, nicht die Kamera.** Der Körper dreht über `kamera.w` weich auf Kamerarichtung + π/4 und springt bei Eingabe sofort zurück.
- **Fund für WS0:** Die Stufe zuwenden trägt `mimik: "kamera"`. Diesen Schlüssel gibt es in `AUSDRUCK_POSEN` nicht (nur kameraL/kameraR). `mimikLeerBasis('kamera')` liefert deshalb false (`faceMountActor.js:370`, `BEKANNT`), und die Zuwende-Mimik fällt still weg. Für den Fisch: kamera → kameraL oder kameraR, je nachdem, welches Auge zur Kamera zeigt.
- **Ergänzend:**
  - `idleDance.js` mit `idle_dance.r1.json` (Stufen 20/40/75 s, Groove auf dem Takt, bricht weich ab).
  - Emanata `longIdle → zzz`, Sperrzeit 9 s (`emanata.r1.json`). Das nutzt den vorhandenen Atlas, also keine neue Kunst. Nur bei Bedarf.
- **Was Aqua anpassen muss:**
  1. Der Fisch hat keine Skelett-Clips. Die Leiter-„clips“ werden zu **prozeduralen Fisch-Beats** aus vorhandenen Kanälen: Brustflossen-Pivots, Bauchflossen, Körper-Squash (Atmen), C-Biegung `uCurve`, Schwanz-Amplitude `uAmp`, Blasen-Puff (`update` meldet `puffs`), Host-Rotation des Fischs.
  2. Die heutige Aqua-Logik ersetzen, sie überlagert sich doppelt:
     - Profil-Drehung ab 3,5 s auf `P.yaw` (`index.html:1845–1847`).
     - Anzeige-Versatz `idleOff` ab 2,5 s (`:1854–1855`).
     - `watch(camera)` im Stand (`:1858`).
     - „cute“ ab 3,5 s (`:1861`).
     - Klimper-Blinzeln alle 3–6 s (`:1862`).
     - Der Fisch zeigt heute nie Ungeduld, sondern bleibt endlos niedlich.
  3. `ruhe` = keine Eingabe (`lastInput`, `:1812`), kein Ride, kein Schnitt, kein Kapern.

### (c) Figurenlicht V-386
- **SSOT `src/vendor/light/kfb-stage-light.v1.js`**:
  - `createStageLight(opts)` (`:91–122`): Sonne (einziger Schattenwerfer), Hemisphäre (Boden = `groundColor()`) und das **Figurenlicht** als weicher, schattenloser SpotLight von vorn-oben auf der Kameraseite, gezielt auf die Figurengruppe (`:97, :107–114`).
  - Stärke so, dass am Gesicht etwa `figI` ankommt (I = figI·d²).
  - Kein Rand-, kein Gegenlicht. Dazu `applyTone(gl, name, exposure)` (`:85`, ein Tonemapping, feste Belichtung).
  - Wirte übernehmen die Datei unverändert. **Hinweis:** `Stage.jsx:30` importiert inzwischen `kfb-stage-light.v1.1.js` (nur Schatten-Optionen neu, Figurenlicht gleich).
- **Augenmaterial-Kanon `src/look/augenKanon.js:7–11`** (Schalter `augenmatt=r1`):
  - Pupille: Rauheit 0,6, Klarlack 0,25/0,35, Umgebung 0,2.
  - Augapfel: 0,55 / 0,2 / 0,3 / 0,12.
  - Glanz nur aus dem einen Licht-Rig. Das ist der WS0-Ersatz für Aquas eigenes `augenZaehmen`.
- **Was der Wirt liefern muss:** `tod()`, `groundColor()`, `fit()`, `figures()` (Module mit `object3d`), `ctx.camera` in `update`.
- **Für unter Wasser:**
  - tod fest auf 1.
  - `moods` als ein Eintrag, den der Wirt je Bild aus dem Meer-Look füllt (Sonne = `uSun` und Richtung aus `uToSun`, hemiSky = `uShallow`, groundColor = `uDeep`).
  - Nur die Hemisphäre- und Stimmungsfarbe ändern, keine zweite Lichtquelle.
- **Konkret: So kommt der Figurenlicht-Term in den Fisch-Shader ohne zweites Licht:**
  - Es gibt genau ein SpotLight, `rig.lights.figure`. Es beleuchtet die PBR-Teile (KFB-Augen) direkt.
  - Derselbe SpotLight wird jedes Bild in die Meer-Uniforms gespiegelt. Den Weg gibt es schon: `sea.setSpots(lights, k)` (`kelp-water.js:128`) liest „die echten SpotLights des suchLicht-Vorrats (eine Quelle)“ und `spots()` rechnet sie in `seaLitNC` mit (`:62–69`).
  - Das Figurenlicht bekommt dort einen festen Platz (heute 4 Plätze, belegt vom Suchlicht-Vorrat, `index.html:848`).
  - Weil der Meer-Shader anders abfällt als three (`(1 − d/w)²` statt I/d², ohne /π), wird der Faktor `k` einmal so bestimmt, dass Körper und Auge am Gesicht dieselbe Beleuchtungsstärke sehen. Probe: das L-9-Analog, gemessen am Bild.
  - Damit bekommen Körper, Flossen und die eigenen Brauen dasselbe warme Licht wie die Augen. Es ist eine Quelle, zwei Shader lesen sie.
  - Das weiße Kopflicht `fill` aus `eyeLights()` (`index.html:761`) entfällt. Hemisphäre und Sonne der Augen kommen aus dem Rig und folgen dem Look, statt eingefroren zu sein.

---

## 4 · Vorschlag: Mentalmodell Fisch

### 4.1 Grundregeln Fisch (Ableitung aus §2 und dem Acting-Katalog)
- **Gesicht = KFB-Tabelle.** Lider, Lid-Schräge und Brauen-Enden kommen aus `ausdruckZielR2` (Stufe cartoon), mit Kontaktlinie je Auge. Es gibt keine eigenen Zahlen, wo die Tabelle einen Schlüssel hat.
- **Flossen statt Ohren** (Silhouette auf Distanz, RECHERCHE §d):
  - hoch und vorn = Wachheit, Freude: Brustflossen gespreizt, Rückenflosse aufgestellt.
  - flach zurück = Wut, Angst: angelegt, wie heute „tuck“.
  - hängend = Trauer, Langeweile: Brustflossen tief, langsam.
  - eine zuckt = Skepsis: eine Brustflosse zuckt.
  - Achtung: Brust- und Bauchflossen haben Pivots (`cartoonFish.js:162–168`). **Rücken- und Schwanzflosse sind fest im Körper.** Aufstellen oder Falten braucht einen Pivot im Code, keine neue Kunst.
- **Körper statt Kopf/Brust:**
  - Neigung (pitch) = Kopf vor/zurück.
  - Rollen = Kopf schräg.
  - C-Biegung `uCurve` = Aktionslinie. Schreck = C-Start weg vom Reiz, das echte Fisch-Fluchtmuster.
  - Atem-Squash = Seufzer.
  - Blasen-Puff = Ausatmen.
- **Reihenfolge:** Augen/Brauen → Vorderkörper (+2 Frames) → Brustflossen (+2) → Schwanz (+2–4). Halten mindestens 6 Frames mit Mikro-Drift.
- **Schwimmen ist nicht Kampf.** Grundausdruck beim Fahren ist `neutral` mit Blick in Fahrtrichtung. `zielen` gibt es nur, wenn Aqua wirklich zielt. `grimmig` nur als kurze Schicht (≈ 0,45 s wie fbMimik) beim Rammen/Turbo-Start, nie als Dauerzustand.

### 4.2 Emotionstabelle Fisch
Brauen-Werte in AH als [innen, außen, Zug] wie in `ausdruck.js`. „Tabelle“ = Wert unverändert aus `AUSDRUCK_CARTOON`. „neu“ = KFB hat keinen Schlüssel: Nur Richtungen aus RECHERCHE (b), Zahlen offen.

| Fisch-Emotion | KFB-Schlüssel | Brauen-Enden | Oberlid / Unterlid · Schräge | Pupille | Blick | Flossen / Körper | Stufe, Einsatz |
|---|---|---|---|---|---|---|---|
| neutral | – (keine Pose) | Ruhe, schwebt 0,06 AH über dem Lid | Rig-Ruhe 0,12/0,06 · 0 | Grundgröße | Fahrtrichtung, Leben-Wander | Brustflossen paddeln, Schwanz ruhig | cartoon, Standard beim Schwimmen |
| glücklich | **neu** (Lücke „Freude“) | beide Enden hoch, weicher Bogen (RECHERCHE +0,2…+0,4) | offen · Unterlid 20–40 % hoch („Wangen“) · 0 | normal bis groß | zum Auslöser/Kamera | Flossen gespreizt, flattern; Körper streckt, kleiner Hüpfer/Roll; Schwanz schneller | cartoon; Muschel, Ride glücklich |
| neugierig | `entdecken` mit k ≈ 0,5 (Katalog #9) | Tabelle × k | Tabelle × k | normal | **Blick führt**, Körper lehnt hin, Roll zur Seite | Brustflossen vor, Rückenflosse hoch | cartoon; Fund in Sicht |
| Schreck | `schreck` (Take) | Tabelle 0,5/0,42/0,02, Spalt 0,1 | −0,33/−0,05 · 0 | **klein** (Intensität) | zum Reiz | C-Start weg, Flossen angelegt; Take mit Ausholen 1–3 Frames, Akzent ≥ 6 Frames, Beruhigung | extrem nur ausgelöst: Hai, Haken, Entdeckt |
| ängstlich (hält) | `schreck` schwach + Zug zur Mitte (Katalog #8 Behelf) | innen höher als außen, Zug > 0 (Brauen 1+2+4) | weit, etwas weniger als Schreck | klein | zur Gefahr, zuckt weg | eng angelegt, Zittern auf Zweiern, Körper geduckt | cartoon; Hai nah, Ride ängstlich ≥ 0,8 |
| skeptisch | `kameraL` / `kameraR` (Welle) | Tabelle | gesenkte Seite 0,35/0,15 · −0,1 | normal | **Seitenblick**, Körper leicht abgewandt | eine Brustflosse zuckt | cartoon; Ride skeptisch (heute fälschlich zielen) |
| verwirrt | **neu** | Welle, wechselnd L/R (Asymmetrie = Kontrollverlust, mild) | ungleich | normal | springt hin und her | Roll schräg „gegen“ (Gehörtes), Flossen uneins | cartoon; Ride verwirrt; Zahlen offen |
| begeistert | `entdecken` voll + Akzent | Tabelle 0,32/0,28, Akzent: Enden schnellen hoch | −0,22 · 0, Auge streckt nach oben | groß (wide) | zum Ziel | Körper streckt, schnelle Schwanzschläge, Flossen weit | cartoon; extrem darf Augen-Pop (1 Frame) |
| erleichtert | **neu** | aus Sorge-Dach zurück in Ruhe, leicht unter Ruhe nachfedern | kurz halb zu (Ausatmen), dann offen | normal | weich zur Kamera | großer Seufzer: Atem-Squash + Blasen-Puff, Flossen sacken und entspannen | cartoon; nach Schreck/Haken; **nicht** gelangweilt |
| ungeduldig | `warten` + `browReact furrow` beim Eintritt (Leiter) | Tabelle −0,03/−0,06 | 0,3/0,04 · 0 | normal | **zur Kamera**, Seitenblick weg und zurück | Flossen-Tippen, Seufzer, Abwinken (4.3) | cartoon; Leiter-Stufe ungeduldig |
| gelangweilt | `gelangweilt` | Tabelle −0,06/−0,12 | 0,5/0,06 · 0, Pupille vom Lid gedrückt | normal, tief | nach unten, langsam | Flossen hängen, sinkt leicht, Schwanz träge; zzz-Emanata optional | cartoon; spät im Leerlauf |
| besorgt | `besorgt` | Tabelle 0,4/−0,15/0,04 | 0,2/0,04 · **+0,28** (innen hoch) | normal | nach unten/seitlich | Flossen hängen | cartoon; gefangen, wenig Leben |
| treffer | `treffer` | Tabelle 0,42/0,36 | −0,3/−0,05 · 0 | klein | – | Körper zuckt zurück | kurz 0,4 s; ersetzt Aquas zukneifenden treffer |
| grimmig | `grimmig` | Tabelle −0,3/0,05/0,05, Spalt 0 | 0,3/0,12 · **−0,35** | klein, fest | aufs Ziel | Flossen flach zurück, Vorderkörper vor | nur als kurze Schicht (Rammen/Turbo-Start), nie Dauer |

**Pupille:**
- Die Grundgröße wird an den KFB-Bestand angeglichen statt an 0,42. Zur Wahl stehen der Cast-Standard 0,34 (32 % des Radius) oder FB 0,27 (28 %), siehe Frage F1.
- `'wide'` nur für glücklich/begeistert/niedlich. „Klein“ für Schreck, Angst und Wut braucht einen dritten Zustand im Rig (Geometrie-Wechsel wie `_setCap`, also eine kleine Stufenzahl, kein stufenloser Regler).
- Für Aqua neu sind nur die Stufen-Zuordnung und die Grundgröße. Werte wählt Georg am Bild.

### 4.3 Leerlauf-Ablauf Fisch (auf idle-leiter.r1.json abgebildet)
Umsetzung: Aqua ruft `createLeerlaufLeiter({ figur: 'fisch', data })`. `data` = WS0-JSON + eigener Block `figuren.fisch` (nur im Aqua-Wirt, die WS0-Datei bleibt). Die Clip-Namen im Fisch-Block bezeichnen prozedurale Beats, die nur der Aqua-Wirt kennt.

| Stufe (Ruhezeit) | Leiter-Ausgabe | Fisch-Umsetzung |
|---|---|---|
| 0–8 s | – | normales Schweben: Atmen, Blasen, Blick-Wander, Blinzeln; Kamera folgt wie heute |
| zuwenden (ab 8 s) | blick kamera, folge Augen → Kopf → Körper, dreiviertel, braue both, mimik kamera | Augen zuerst auf die Kamera (`watch`). +2 Frames Vorderkörper biegt hin (`uCurve`). Dann dreht der Körper über `kamera.w` (3,5 s weich) so weit, dass das **nahe Auge** zur Kamera schaut (Augen-Gier 54°, WS0 nimmt 45°). Brauen kurz hoch („oh, hallo“), Mimik kameraL/R des nahen Auges. Die Figur dreht sich, nicht die Kamera. |
| ungeduldig (ab 15 s) | mimik warten, braue furrow (Eintritt), Clip | Schleife wie Katalog #13 `bored_tap`: Flossen-Tippen (nahe Brustflosse, 4 Schläge je 24 Frames auf Zweiern). Alle 3 Schleifen ein Seufzer (Körper bläht 6 Frames, sackt 10 Frames, Blasen-Puff). Seitenblick weg und zurück zur Kamera. Ab und zu Abwinken mit einer Brustflosse (Ersatz für „dismissing“). Körper bleibt zur Kamera (WS0-Regel: höchstens 20° Drehung, nie abwenden). |
| umschauen (ab 25 s) | blick umschauen, mimik entdecken, braue raiseL | Augen suchen, kleine Körperwender ≤ 20°, Brustflossen vor |
| eigen (ab 40 s) | mimik triumph / tanz | Fisch-eigen: vorhandener Blasenwirbel (`meinFrame`, `index.html:1563`) mit Freude, oder Übergabe an `idleDance`-Groove im Radiotakt; später gelangweilt mit zzz |
| jede Eingabe | abbruch, kamera.w → 0 in 0,6 s | Körper sofort zurück auf Fahrtrichtung, Mimik zurück auf neutral |

### 4.4 Augenlicht nach V-386
1. `createStageLight` unverändert übernehmen, als einziges Rig für alle PBR-Teile in Becken- und Meerszene:
   - `tod = () => 1`
   - `moods` je Bild aus dem Meer-Look (Sonne `uSun`/`uToSun`, Hemisphäre `uShallow`, Boden `uDeep`)
   - `figures = () => [Spielerfisch]`
2. `eyeLights()` mit dem weißen Fülllicht entfällt.
3. Das Figurenlicht über `setSpots` (fester Platz, eigener Faktor) auch in `seaLitNC` geben. Eine Quelle, zwei Shader (siehe 3c).
4. Für die Verfolgerkamera bedeutet „von vorn-oben auf Kameraseite“, dass das Licht trifft, was die Kamera vom Auge sieht. Das ist richtig so. Weil die Augen seitlich sitzen, soll das Licht auf den **Kopf** zielen (`face`-Anteil), nicht auf die Körpermitte.
5. Augenmaterial nach `augenKanon.js` statt `augenZaehmen`. Dann gibt es einen weichen Catchlight aus dem Figurenlicht.
6. Messung wie L-9, auf Augen übertragen:
   - Weiß ≥ 0,9 × Körpermittel daneben.
   - Pupille/Weiß klar getrennt.
   - Catchlight und Weiß linear unter der Bloom-Schwelle 0,75: kein Flackern (q829) und kein Clipping (< 0,1 %).
   - In jedem Look prüfen: Becken, Kelp, Blut, trüb, Ride.
7. Belichtung: Regel 5 verlangt eine feste Belichtung. Aqua stellt sie heute je Look. Siehe F6.

### 4.5 Offene Fragen an Georg
Als Hub-Karten mit Bildern stellen, nicht mit Zahlen.
- F1 Pupille: Cast-Größe (wie die KayKit-Figuren) oder FrizzleBob-Größe? Ein Bild je Variante, nah.
- F2 Leerlauf-Beginn: Nach SSOT erst nach 8 s zur Kamera drehen, oder wie heute schon nach 2–3 s ins Profil?
- F3 Grundausdruck beim Schwimmen „neutral, schaut wohin er schwimmt“ statt heute „zielen“. Grimmig nur kurz beim Rammen/Turbo?
- F4 „Niedlich“ (große Pupillen, Dackelblick) im Auswahlrad behalten oder streichen?
- F5 Stärke des warmen Figurenlichts je Ort: Becken, Kelp, Blut, dunkle Biome. Nachts/dunkel stärker, wie im Rig.
- F6 Feste Belichtung (Regel 5) auch in Aqua, oder bleibt die Belichtung je Look?
- F7 Fisch-Brauen: Die vorhandenen Balken bleiben und werden auf Enden-Regler umgebaut (keine neue Kunst). Einverstanden?
- F8 Rückenflosse als Ohr-Ersatz aufstellen und falten: braucht einen Pivot im Code. Gewünscht?

Hinweise an WS0:
- `mimik: "kamera"` in idle-leiter.r1.json trifft keinen Schlüssel (siehe 3b).
- `Stage.jsx` importiert v1.1 des Licht-Moduls.
