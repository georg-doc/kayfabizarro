# FB Spy schwarz · Posen R1 · RETURN (WS0-Unterlauf, 01.12.2026)

## FÜR GEORG
1. **Was ist jetzt anders:** FrizzleBob im schwarzen Spy-Smoking (Fliege, Uhr am linken Handgelenk) gibt es jetzt in 13 sauberen Posen, jede frontal und dreiviertel. Alle sind freigestellt, groß und haben dieselbe Kamera und dasselbe warme Licht, also direkt für Toon Boom nutzbar. Posen: Stehen, Zeigen, Winken, Nachdenken, Blick auf die Uhr, Schulterzucken, Sieg, Überrascht, Klatschen, Gehen, Laufen, Abwinken, Erklären.
2. **Wo:** `KFB_HUB/60_VIDEO/fb_spy_schwarz_posen_r1/` → Kontaktbogen `fb_spy_schwarz_posen_r1_kontaktbogen.jpg`, Bilder in `png/`, Liste in `manifest.json`.
3. **Veröffentlicht:** nichts. Nur privat im Hub, nicht auf GitHub, nicht auf kayfabizarro.
4. **Wer macht als Nächstes was:** Georg testet die Bilder in Toon Boom. Wenn Posen fehlen (Hände in die Hüften, Fliege richten, Daumen hoch), braucht es dafür neue Clips. Die gibt es heute in der Bibliothek nicht sauber. Das wäre ein eigener Auftrag.
5. **Was Georg tun muss:** Kontaktbogen ansehen und in Toon Boom ausprobieren. Sag, welche Posen taugen und welche fehlen.

---

## Herkunft
- **Outfit-ID:** Im Spiel (`game/integration-r2 @8ce76037`, `src/m1/garderobe.js`) gibt es **keinen** schwarzen Spy-Eintrag. Die Garderobe hat `shirt`, `spy` (seit 18.11. weiß), `mib`, `ranger` und `mech`. Der schwarze Smoking mit Fliege und Uhr existiert nur als **Agent-Variante des FB-Web-Kanons**: `export.web_agent_twin` in `frizzlebob.character.json` (Status „Entwurf bis Hub-Abnahme“, Georg q672). Die Outfit-Liste der Figurenkarte (`tuxedo_brass_knuckles`, schwarzer Smoking mit roter Fliege) beschreibt denselben Look.
- **Figur:** `assets/private 50_BLENDER/FB_WEB_KANON_R1/_privat_kauf_asset/FB_WEB_KANON_agent_twin.r1j.glb` (sha256 `43c3061a…3e74`, stimmt mit `SHA256SUMS.r1j.txt`). WSB hat sie aus dem laufenden Spiel exportiert, mit Release-Schaltern (u. a. `augen=r2`): EyeRig v6 Augen R2 + E2-Lidhaut, Mund-Satz r4 yellow_buck, Knete gebacken. **Augen nicht selbst gemalt.** Jetpack Twin und Schubdüsen sind ausgeblendet.
- **Clips:** alle aus der Datei selbst (96 Clips: KayKit Rig_Medium, Mixamo-Gesten der Bewegungsbibliothek, Kult-Tänze). Je Pose ein Standbild, Zeitpunkt im Manifest.

## Bühne
- Nachgebaut nach `HERO_R1/spiel/hero_spiel.mjs` (assets/private `fa9017b5`; die Dropbox-Kopie ist eine 0-Byte-Datei): Aufnahmelicht warm (Hauptlicht links oben, Aufhellung frontal, Randlicht von hinten, Hemi), sRGB-Render-Target mit Alpha, 4× MSAA, Neigung 6°.
- **Absichtlich anders als die Hero-Shots:** eine feste Kamera für alle Posen (gleicher Maßstab, gleiche Fußlinie, damit die Bilder in Toon Boom aufeinander passen), fester Lichtfaktor statt Regelung je Bild, leichtes Raumlicht, Blick geradeaus. Dreiviertel liegt auf der Uhrseite.
- Format: 1536 × 2048 px, PNG mit Alpha. Die Füße stehen in jeder Pose auf dem Boden.
- Skripte: `fb_spy_schwarz_posen_r1/skripte/` (`stage.html`, `render.mjs`, `final_jobs.json`). Gerendert mit three 0.186 und Playwright aus `~/kfb-ws0/kfb-mvp/node_modules`. Kein Repo-Code geändert, kein Commit, kein Worktree nötig.

## Prüfung (jedes Bild angesehen)
- Bei allen 26 Bildern ok: beide Ohren, KFB-Augen mit Lidern, Nase, Mund; keine T-Pose-Reste; kein Bildrand angeschnitten; Füße am Boden.
- Uhr: in 12 der 13 Posen gut sichtbar. Bei „Überrascht“ ist sie gedreht und nur als Band zu sehen.
- **Aussortiert:**
  - Kraftpose (`kfb_gesture_strong_a`): beide Hände hinter dem Kopf, Uhr verdeckt.
  - Winken, erster Zeitpunkt (3,38 s): Die Hand verschwindet frontal hinter dem Kopf. Ersetzt durch 2,4 s, dort ist die Hand frei neben dem Kopf.
- **Schwach, aber drin:** „Zeigen“ ist eine Faust nach vorn, denn FB-Hände haben keine Finger. Frontal liest sich die Pose schwächer als dreiviertel.
- **Gar nicht vorhanden:** Hände in die Hüften, Fliege richten, Daumen hoch, Spy-Hocke. Der Ninja-Clip hat eine verdrehte Wurzel, die anderen Bewegungen gibt es als Clip nicht.
- **Bekannter Befund aus R2b (A6):** Hautdreiecke an der Manschette. Bei diesen Posen sind sie nicht zu sehen.
