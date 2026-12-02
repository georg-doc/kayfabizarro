# WS0-Einbausitzung → WS0 · Bühne „Whispering Arches“ mit Stoffvorhang im Spiel (R1 + R1b) · 02.12.2026

Brief: `replies/BRIEF_WS0_BUEHNE_ARCHES_EINBAU_R1.md` (V-2514/V-2516). Bilder: Ordner `replies/BUEHNE_ARCHES_EINBAU_R1/`.

```text
FÜR GEORG
1. Was ist jetzt anders: Das Bühnenhaus mit dem roten Samtvorhang steht im Spiel als eigener Ort in Sichtweite des Starthubs, man kann hinlaufen, auf die Bühne steigen und durch die Türöffnungen gehen; der Vorhang zieht sich weich auf und zu. Nachts leuchten die Lampen im Bühnenhaus den Vorhang und die Empore warm an.
2. Wo: nur intern, hinter einem Schalter, noch nicht veröffentlicht.
3. Veröffentlicht: nein, die Merge-Sitzung nimmt den Zweig mit; danach kann WSA Stage veröffentlichen.
4. Wer macht als Nächstes was: WS0 prüft die Bilder und gibt den Zweig an die Merge-Sitzung. Offen für später: Ladeschirm, Moderator- und Clown-Auftritt, geführter Treppenaufstieg, was hinter den Türen passiert.
5. Was Georg tun muss: nichts. Die Frage, ob das Haus bei Tag heller wirken soll, legt dir WS0 als Bildkarte vor.
```

## Für WS0

**Zweig:** `ws0/buehne-arches-r1` @`fccd2ce2` (R1b; R1 war @`700d741c` + Knete-Prüfung @`7cecb567`; von `game/integration-r2` @02fd2bb3), gepusht, kein Merge. `src/private` nicht im Commit (eigene private Sicht `~/kfb-ws0/buehne-private`: Symlinks auf `kfb-mvp/src/private` plus `50_BLENDER/WSB_BUEHNE_ARCHES_R1` aus `assets/private` @3cc1acf7 per `git archive`, SHA256 der drei GLBs geprüft).

**Schalter (R1b):** `theater=arches` (englisch nach N-289; `combatstage` ist die Kampf- und Effektbühne, V-2202). In `flags.js` und `flagsEn.js` (`theater: 'theater'`) eingetragen. Der R1-Name `buehne=arches` stand nur in diesem Zweig und ist ohne Alias entfernt. `test/unit/flags` und `test/unit/flagsEn` sind grün.

### Was gebaut ist
| Teil | Datei | Inhalt |
|---|---|---|
| Modul | `src/world/buehne/archesBuehne.js` | ohne React. LOD1 sofort, LOD0 nachgeladen und gezeigt unter 18 m (Kamera ↔ Hausmitte, 4 m Spiel). Anker als Daten (`vorhang_stange`, `vorhang_hinten`, `buehne_vorn`, `tuer_1–3`, `treppe_start`, `empore_ziel`, `plakat_1–5`, `kamera_lade`, `kfb_screen_slot`, `kfb_footprint`), 12 `COL_*`-Quader, 8 Practicals. Schnittstelle `oeffnen()`, `schliessen()`, `sofort('zu'|'offen')`, `lage('vorn'|'hinten')`, `anker(n)`, `ankerWelt(n)`, `update(dt)`, `dispose()`, `kollision()`, `practicals()`, `status()`. Vorhang: ein AnimationMixer je Bühne, Clips `ruhe_zu`/`aufziehen`/`ruhe_offen`/`schliessen` aus dem GLB (LoopOnce, Ende → Ruhe-Clip), kein eigener Shader, kein `velvetCurtain.js`. Lage nur über den Ursprung an der Stange. Knete `applyClay` Profil `stage` (Haus) bzw. `prop` (Vorhang) wie WSBs Prüfseite. |
| Ort | `src/world/buehne/archesSite.js`, `domeSites.js` | `ARCHES_SITE` relativ zum Starthub über die LOCI-Liste (eben, Saum, Sperrzone für Bewuchs, Wasser, Tafeln, Karten, Szenen). |
| Wirt | `src/world/buehne/ArchesWirt.jsx` (lazy in `M1World.jsx`) | Haus an den Ort, ein fester Rapier-Körper mit den `COL_*`-Quadern (Treppe geschlossen), Kontaktsaum, Practicals als Lichtinseln (`ARCHES_LIVE` → `liQuellen`), Ereignisse als `window`-Events `buehne:treppe` und `buehne:tuer` (`detail.nr`). Vorhang läuft mit der Spieluhr (`M1CLOCK.t`, wie die Kampfbühne). |
| Beleg-Werkzeug | `test/lib/beleg.mjs` | neu `belegAnker(page, { pos, ziel, fov })`: feste Kamera aus einem Szenen-Anker (Kamera-Kopie wie `kopie: true`). |
| Prüfungen | `test/_buehne-arches-{beleg,probe,ortsuche,takt,kosten,knete}.mjs` | Belege, Rauchtest, Ortssuche, Vorhang-Takt, Kosten-Aufteilung, Knete-Prüfung. |

Der Dateiname `ArchesWirt.jsx` ist Absicht: `ArchesBuehne.jsx` neben `archesBuehne.js` lud auf macOS (ohne Groß-/Kleinschreibung) beim Import ohne Endung das falsche Modul.

### Bestand zuerst (Brief §1)
- **Spenderwelt-Lader (V-2455, `donorworld=<id>`):** nicht übernommen. Er ersetzt das ganze Gelände (`createDonorWorld` ist ein Gelände-Modul, eine Welt zur Zeit). Hier steht ein Ort in unserer Welt (V-2456 „unsere Welt + Spender-Orte“). Übernommen sind sein GLB-Weg (GLTFLoader, private Medien über `import.meta.glob`) und die feste Rapier-Kollision. Statt Trimesh gibt es Quader, weil WSB die Kollision als Quader liefert.
- **Footprint-Platzierung (V-2456):** Der Ort läuft über dieselbe Belegung wie Kampfbühne, Arena, Kicker und Starthub (LOCI → Gelände eben, Saum, `occupancy` `locus`, Flüsse/Seen/Oasen/Tafeln meiden ihn). Gemessen am `kfb_footprint`: 7,37 × 9,52 m, halbe Diagonale 6,02 m → Platz 12 m (rundum 6 m frei), Saum 14 m.
- **Weiter genutzt:** `applyClay`, Lichtinseln (V-1556), `kontaktSaum` (Starthub R1f, q883/V-2259), Beleg-Standard.

### Ort und Platzwahl (Brief §2, Konzeptblatt kfb-place)
- **Lage:** −44° / 108 m von der Hub-Mitte, Welt (497,69 | −455,02), Platzhöhe −7,16 m (Hub −8,13 m), Drehung −0,803 rad. Die Front (glTF +z) schaut zur Hub-Mitte.
- **Frei bleiben:** Kolosseum-Tor, Blob-Corp-Turm, Garage, die drei Ausfahrten (nächste Ausfahrt Ostnordost 42 m vom Hausmittelpunkt, Platz + Saum 26 m) und der Platz links vom Turm (Nordwesten, V-2202). Platz + Saum enden außerhalb des Hub-Saums (108 − 26 = 82 m > 58 m).
- **Konzept (Fokus, Raum, Licht):**
  - Fokus ist der Vorhang in der Öffnung. Er ist die einzige große Akzentfläche im Bild, und die Leserichtung läuft vom Hub über den freien Platz zur Bühne.
  - Die Mittagssonne steht im Südwesten (gemessen −0,49 | 0,87, 50° hoch). Die Front liegt 16° neben ihr, also Licht von vorn auf das Haus und auf jede Annäherung vom Hub.
  - Raum: vorn der freie Platz, Mitte das Haus, hinten Hügel (Ruhe vor dem Haus, Struktur in der Fassade).
- **Ortssuche:** Der erste Entwurf (−55° / 85 m) stand in einer Senke, ein Hügel vor der Front verdeckte den Fuß (eigene Bildprüfung). `test/_buehne-arches-ortsuche.mjs` misst je Kandidat die Spanne im Platz, den höchsten Buckel 6–35 m vor der Front und den Abstand zu den Ausfahrten. Gewählt ist −44° / 108 m: Das Gelände vor der Front liegt bis 1,35 m unter dem Platz, die Sicht vom Hub ist frei.

### Kollision, Treppe, Türen (Brief §2/§3) – gemessen im Spiel (`_buehne-arches-probe.mjs`)
- **Bühnenboden:** FB steht 0,281 m über dem Platz (Bühnenkante 0,28 m, unter der Setzstufe 0,30).
- **Türen:** Hinter Tür 2 steht FB ebenfalls auf 0,281 m, die Türöffnung ist begehbar.
- **Treppe:** `COL_treppe` ist geschlossen. Am Treppenfuß kommt einmal `buehne:treppe`, an Tür 2 einmal `buehne:tuer` mit `{ nr: 2 }` (flankengesteuert, Wiederscharf nach 0,4 m).
- **Bewusst nicht gebaut:** kein Aufstieg, keine Handlung hinter den Türen, kein Text, kein Menü.

### Licht (Brief §4)
- **Licht:** KFB-Standardlicht, kein eigenes Licht.
- **Practicals:** Die 8 Practicals gehen als Lichtinseln ein, jedes mit Leuchthof in seiner Farbtemperatur. Einen Bodenfleck hat nur noch die Seitentür (2,5 m, draußen). Die Flecken der Deckenlampen lagen unter dem Bühnenboden und lasen als heller Strich an der Kante; sie sind in R1b entfernt.
- **Practical-Licht im Bühnenraum (R1b):** Nachts hellt jedes Practical die Flächen in seiner Reichweite auf: Albedo × Farbe × (1 − d/r)² × Nachtwert der Lichtinseln (`NACHT`). Es ist ein Zusatz im Material wie die warmen Fenster (`fensterPatchen`), kein Licht im Rig (V-385). Reichweite und Stärke: Deckenlampe 3,6 m / 1,6, Wandleuchte 2,8 m / 2,0, Emporenfenster 2,4 m / 1,4, Seitentür 2,2 m / 1,6 (`ARCHES_PRACTICAL_LICHT`). Bei Tag ist der Nachtwert 0, das Material bleibt also unverändert; aufgehellt ist nichts.
- **Knete** geprüft (`_buehne-arches-knete.mjs`): Alle Netze von LOD0, LOD1 und Vorhang tragen `kfb-clay:midground`. Nur die Bildschirmfläche `KFB_ScreenSlot` bleibt ohne Knete (Standard-Ausnahme).
- **Kontaktsaum am Fuß:** Die Kontaktlinie vorn liegt an der Bühnenkante (Vorderseite `COL_boden`, z 3,638), nicht an der Footprint-Kante bei den offenen Türflügeln. Mit der Footprint-Kante las der Saum als helle, hart begrenzte Fläche (eigene Bildprüfung, korrigiert).

### Belege (Brief §5)
SLICE1_HASH + `hosttest` + Schalter (R1 `buehne=arches`, R1b `theater=arches`) (+ `mute`), `beleg.mjs` (`belegKamera`/`belegFoto`/`belegAnker`, HUD aus, Uhr gehalten). Vor jedem FB-Bild lief `fbKanonPruefen`. Kameras nur von vorn bzw. 20° seitlich, Sonnenseite. Jedes Bild selbst angesehen.

| Datei | Satz |
|---|---|
| `01_annaeherung_25m.jpg` | Das Haus von vorn aus 25 m Annäherung: Es steht frei auf dem ebenen Platz, FB als Maßstab vor der Bühne, Vorhang zu (Gebäude-Ansicht, Luma 163). |
| `02_fb_buehnenkante_vorhang_vorn.jpg` | FB auf der Bühnenkante vor dem geschlossenen Vorhang in der vorderen Lage (Figur-Ansicht von vorn, Luma 62). |
| `03_vorhang_hinten_spielflaeche.jpg` | Der Vorhang in der hinteren Lage, davor die freie Spielfläche mit Bühnenboden (Luma 104). |
| `04_vorhang_kamera_lade.mp4` + `04_zu.jpg`, `04_halb.jpg`, `04_offen.jpg` | Schließen, Ruhe, Aufziehen mit der Kamera aus `kamera_lade` (Anker-Kamera, 34°), 30 fps über die Spieluhr, 12,5 s, aufgenommen auf @700d741c. |
| `05_nacht_lichtinseln.jpg` | R1b, gleiche Kamera wie R1: Nachts tragen der Vorhang unter den Deckenlampen, die Emporenwand und die Seitentür Licht, der Strich an der Bühnenkante ist weg (Nachtwert 1, `hour=22`). |
| `06_nacht_fb_vor_vorhang.jpg` | R1b: FB nachts auf der Bühnenkante vor dem geschlossenen Vorhang, Faltenlicht von den Deckenlampen (Figur-Ansicht wie 02). |

**Vorhang-Takt:** Die Clip-Zeit läuft exakt mit der Spieluhr (`_buehne-arches-takt.mjs`: Uhr 0,53 s ↔ Clip 0,53 s … 4,72 ↔ 4,72). Die sichtbare Fahrt liegt in WSBs Clips in den ersten rund 2 s, der Rest ist Ausschwingen des Stoffs. An den Wechseln zu den Ruhe-Clips gibt es keinen Sprung (Bilddifferenz auf Rauschniveau).

**Bildzeit** (240 Bilder mit readPixels, 1600×900, Metal; die Maschine war durch andere Sitzungen ausgelastet, Grundlast also hoch):
| Lauf | Start p50 / p95 (ms) | Ort p50 / p95 (ms) | Ort Aufrufe / Dreiecke |
|---|---|---|---|
| vorher (ohne Schalter), Lauf auf @700d741c | 26,3 / 64,8 | 28,7 / 47,4 | 243 / 976 k |
| nachher (Schalter an, LOD1), Lauf auf @700d741c | 25,0 / 57,0 | 37,9 / 50,2 | 220 / 976 k |
| Vorlauf vorher / nachher (LOD 18 m, ohne Saum) | 27,0 → 24,8 | 29,3 → 34,8 | 242 → 219 |

Am Start unverändert (im Rauschen). Am Ort 12 m vor der Bühnenkante (Kamera rund 25 m vor dem Haus) kostet die Bühne im Median +5 bis +9 ms auf dieser ausgelasteten Maschine. Die Dreiecke bleiben gleich, weil der ebene Platz Bewuchs verdrängt. Ein dritter Lauf lag parallel zu einer eigenen Prüfung und ist verworfen.
- **Ohne Schalter:** LOCI `cafe, buehne, kicker, starthub` wie vorher, kein `__kfbArches`, kein Abruf von Wirt-Code oder GLBs. `test:static` und `test:starthub` sind grün.
- **Kosten-Aufteilung** (`_buehne-arches-kosten.mjs`, gleiche Sitzung, am Ort): LOD0 kostete rund doppelt so viel Bildzeit wie LOD1; Schatten und Vorhang waren klein dagegen. Deshalb gilt LOD0 nur unter 18 m (Bühnenkante, Bühneninneres, `kamera_lade` bei 17 m), in der Welt LOD1. Aus 25 m sieht LOD1 gleich aus wie LOD0.

### Blinder Kritiker (Annäherungsbild, `tools/CRITIC_BLIND_PROMPT.md`, eine Instanz, zwei Runden)
- **Runde 1: FAIL, Mittel 6,2** (A 6, B 5, C 6, E 6, H 7).
  - Befunde: kein Bodenkontakt am Sockel, FB als Maßstab am Rand, Haus zu dunkel gegen das Ziel, kein Knete-Look.
  - Umgesetzt: Kontaktsaum an der Bühnenkante, FB vor die Bühnenmitte.
  - Nicht umgesetzt: Licht und Material. Die Zielbilder sind mit Studiolicht auf hellem Grund gerendert, im Spiel gilt das Standardlicht ohne eigene Lampen. Die Knete ist aktiv (geprüft).
- **Runde 2: FAIL, Mittel 6,8** (A 7, B 6, C 7, E 7, H 7).
  - Besser: Maßstab, Sitz am Boden.
  - Offen bleibt die Materialwirkung: Fassade dunkelbraun, Vorhang weinrot statt kräftig rot, Haus wirkt farblich fremd in der grellen Welt.
  - Die Abhilfe wäre Aufhellen bzw. Sättigen von Albedo und Vorhang. Das ist eine Look-Entscheidung (Ast 2) und wird nicht ohne Georg bzw. WSB erfunden. Nach zwei Runden ist Schluss (SOP).
  - **Vorschlag an WS0:** als Bildfrage an Georg (heller/kräftiger ja oder nein) oder als WSB-Auftrag „Arches-Albedo für Spiellicht“.

**Nachtbild:** In R1 lagen zwei Lichtinseln vor dem Haus, das Haus blieb nachts dunkel, und an der Bühnenkante stand ein heller Strich. In R1b ist das behoben (Practical-Licht im Material, Bodenfleck der Deckenlampen entfernt); die Deckenlampen sind nach dem ersten Nachtbild einmal von 2,6 auf 1,6 zurückgenommen, damit die Falten lesbar bleiben.

### R1c · Heller Strich vor der Stufe (V-2541, Georg 02.12.)
- **Befund:** Im Nahbild frontal vor der Bühnenkante lag direkt unter der vorderen Stufe ein heller rosa-weißer Streifen über die ganze Breite. Pixelspalte bei Tag: unter der Stufe drei Zeilen Boden mit RGB 187/45/127, gleich darunter der dunkle Saum mit 100/23/77; ohne Saum war der Boden gleichmäßig.
- **Ursache:** Ich hatte die Kontaktlinie des Saums vorn an die Vorderkante des Kollisionsquaders `COL_boden` gelegt (z 3,638). Die sichtbare Stufe steht 13 cm weiter hinten (z 3,508). Dazwischen lag ungedunkelter Boden, der neben dem dunklen Saum hell las. Kein Schatten-, Normalen- oder Z-Fighting-Fehler: Mit abgeschaltetem Hausschatten bleibt das Bild gleich, und das Saum-Material kann nur abdunkeln (Multiplikation).
- **Fix:** Die Kontaktlinie liegt an der sichtbaren Fußkante. 13 Strahlen 4 cm über dem Platz gegen LOD1 messen sie (25-%-Wert, z 3,508). Der Saum selbst ist unverändert. Danach ist kein Bildpunkt mit Saum heller als ohne, unter der Stufe liegt der weiche dunkle Kontakt (108/20/80), bei Tag und bei Nacht.
- **Zweig:** `ws0/buehne-arches-r1` @`2abeea8d` (nur `ArchesWirt.jsx` und die Prüfung `test/_buehne-arches-saum.mjs`). Derselbe Code ist auch im Ladebühnen-Zweig.
- **Belege:** `07_saum_vorher_nachher_tag.jpg`, `08_saum_vorher_nachher_nacht.jpg` (Nahbild frontal vor der Bühnenkante, gleiche Kamera vorher und nachher).
- Mein Fehler in R1b: Den schmalen hellen Streifen hatte ich im Bild „Vorhang hinten“ gesehen und als Nebensache abgelegt, statt ihm nachzugehen.

### Hinweise für WSB / später
- `kfb_practicals` am Knoten `practicals` trägt Blender-Achsen (z. B. Deckenlampe `[-1,6, 2,6, −3,45]`), die Knoten `practical_*` tragen den glTF-Raum (`[-1,6, 3,45, 2,6]`). Das Modul nutzt die Knoten.
- Die Clips `ruhe_zu` und `ruhe_offen` haben je einen Rahmen (Dauer 0,07 s in three.js). Das funktioniert mit LoopOnce und Halten.
- Plakate, Screen-Karte und die Inhalte der Practicals sind nur als Anker-Daten da. Bilder hängen keine, weil der Brief keine nennt.
- Nicht in R1: Ladeschirm, Moderator/Clown, geführter Aufstieg, Türen-Ziele, Goldfransen.
