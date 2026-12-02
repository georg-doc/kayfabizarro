# Merge-Kandidat 02.12.2026 b · Rückgabe der Integrations-Sitzung an WS0 (Runde 5)

```text
FÜR GEORG
1. Was ist jetzt anders: Runde 5 liegt bereit.
   - Das Spiel startet ruhiger, die Ruckler in den ersten Sekunden sind deutlich weniger.
   - Im Gespräch kann FrizzleBob jetzt rufen: KayfaBINGO, KayfaBONGO, KayfaBOGGLE, Blödsinn! oder eigene Worte.
   - Die neue Bühne mit rotem Vorhang steht bereit, vorerst nur hinter einem Schalter.
   - Das Aquarium-Erlebnis ist für die Webseite vorbereitet, aber noch nicht eingeschaltet.
   - Der Knopf „Bühne (J)“ ist aus dem Spiel verschwunden.
2. Wo: nur intern, noch nicht veröffentlicht
3. Veröffentlicht: nein, WS0 prüft den Kandidaten zuerst und entscheidet über das Vorrücken
4. Wer macht als Nächstes was: WS0 prüft Runde 5 und rückt den Stamm vor oder nicht.
5. Was Georg tun muss: nichts
```

Bilder für Georg (groß, ohne Prüftext): `MERGE_KANDIDAT_2026-12-02b_belege/`
- `1_start_ohne_buehnenknopf.jpg`
- `2_gespraech_ruf_menue_agent.jpg`
- `3_buehne_arches_annaeherung.jpg`
- `4_aquarium_seite.jpg`

---

## Zweig und Kopf

- Zweig `merge/stamm-kandidat-2026-12-02b` im Repo georg-doc/KFB-Stunt-Car-Race.
  - Kopf **`4cf74463`**, gepusht; `git ls-remote` bestätigt den Kopf.
- Basis: Stamm `game/integration-r2` @`698c1bc4`.
  - Der Stamm ist **nicht** vorgerückt; laut `ls-remote` steht er weiter auf `698c1bc4`.
- Worktree: `~/kfb-ws0/merge-wt-c`, weiterverwendet. Der neue Zweig ist dort ausgecheckt.
- Privat-Pin: `assets/private` @`eee3c276`.

| Commit | Inhalt |
|---|---|
| `1c640821` | Merge ws0/hypernorm-r1c @`52cf45f1`: Startfenster (Orte und HN-Kern erst nach „bereit“, Ladeplan leer, Leerlauf), Atlas in Schritten |
| `b0b3ebc4` | Merge hud/kiesel-r8-einbau @`3d344ed3`: Kiesel R4 = Claude Design R12c (Ruf-Menü, Schalter, Regler, Porträt-Regel) |
| `fdcaceda` | Merge ws0/buehne-arches-r1 @`fccd2ce2`: Bühne Whispering Arches mit Vorhang, `theater=arches` |
| `2bd62565` | Merge ws1/aquarium-erlebnis-r1 @`87f4cc93`: Aquarium-Paket für die Seite, nur mit `KFB_SITE_AQUARIUM=1` |
| `4cf74463` | WS0-Kleinfix: Knopf „Bühne (J)“ und Taste J im Spiel entfernt |

## Konflikte und wie ich sie gelöst habe

- **Hypernorm R1c:** ohne Konflikt.
- **Kiesel R4 → `HudKiesel.jsx`:** zwei Blöcke.
  - **Importe:** Beide Seiten bleiben stehen, also `rucksackBelegt` und `bagKey` aus Runde 4 sowie die R4-Importe `kz12`, `RUFE_R12`, `useGame`, `rufLine` und `playerLine`.
  - **Einstellungszeilen:** Sie kommen aus R4 (`Toggle12`, `Slider12`, CJK-Schrift). Die Zahlenanzeige des Reglers behält die ausgeschriebene Schrift aus R10d, wie in Runde 4.
  - Die R10d-Teile (Handy-Kampf, `DUNGEON_MOBILE_INPUT`, `MOBILE_HITS`) und die Rucksack-Zählung aus Runde 4 sind nach dem Merge noch vorhanden.
- **Arches → `flagsEn.js`:** Beide neuen Aliasse bleiben: `umgebung: environment` (aus Runde 4) und `theater: theater`. Danach `PASS flagsEn`.
- **Aquarium:** ohne Konflikt.
  - Das Hauptbündel enthält keine Aquarium-Datei (0 Treffer in `dist`).
- **Prüfung am Baum:**
  - Keine Konfliktmarker.
  - Kein Pfad unter `src/private` im Diff zum Stamm.
  - `git status` ist sauber.

## Kleinfix „Bühne (J)“

- Datei `src/world/buehne/buehnePanel.js`. Die Taste J öffnet nur dieses Panel.
- **Im Spiel:** Der Knopf und die Taste J sind weg. Das Panel bleibt eingeklappt und ist nur noch über die Prüfschnittstelle `zeigen` erreichbar.
- **Im Vitrinen-Modus bleiben Knopf und Taste:** Das gilt für `vitrine=r1` und für die eigene Seite (`vitrineseite=r2`). Dort ist das Panel das Werkzeug und steht beim Start offen; am Handy erreicht man es nur über den Knopf. Ohne Knopf wäre die Vitrine am Handy nicht mehr zu bedienen.
- In allen Aufnahmen gibt es den Knopf nicht mehr (`buehneKnopf: false`); der Stamm hat ihn (`true`).
- `test/_buehne-panel.mjs`, ein Handskript außerhalb der CI, wartet im Spielmodus auf den Knopf und müsste angepasst werden.

## Private Assets

- Der gemeinsame Checkout `kfb-mvp/src/private` steht auf `b2e3e567` und hat 471 fremde, nicht committete Statuszeilen.
  - Ich habe ihn nicht angefasst; die 471 Zeilen stehen nach meinen Läufen unverändert.
  - `70_HUD/kiesel_r12` liegt dort schon vollständig, 31 von 31 Dateien.
- Mein Overlay `merge-wt-c/src/private` (78 MB):
  - alles als Symlink auf den gemeinsamen Checkout;
  - **180** Dateien echt aus `eee3c276` geschrieben.
- **Woher die 180 kommen:**
  - 147 spricht der Code an, darunter die Arches-Modelle (LOD0/1, Vorhang), Montage, Alien-Biom, Roboarm und AG r7d.
  - 33 ordnet das Aquarium über `erlebnis.json → privat` zu: Fische, Hai, Bubble-Mixer.
  - Diese 33 hatte mein erster Abgleich verfehlt, der Site-Build meldete sie als fehlend. Nach dem Nachtrag fehlt keine private Datei mehr.

## Tests und Build

- `npm run test:static`: **grün** (rc 0, kein FAIL), darin `PASS flags` und `PASS flagsEn`.
- Einzeln: `fluffOekonomie` PASS, `kieselStream` ok.
- Spiel-Build `KFB_SPLIT=1 … vite build --base=./`: Kandidat und Stamm-Basis beide rc 0.
- **Site-Build** `KFB_SITE_AQUARIUM=1 node scripts/site/build-site.mjs`, Ausgabe nur lokal, nichts veröffentlicht:
  - **Aquarium-Schritt:** 862 Dateien, 106,8 MB, private fehlen 0. Es fehlt nur `stamm/engine/hypernorm/HERKUNFT.txt`, eine Textdatei.
  - Der Site-Build endet mit **rc 1**, weil die Pages-Grenzprüfung zwei Dateien über 25 MiB meldet: `black_forest.glb` (52,7 MiB) und `gran_paradiso_island.glb` (27,0 MiB).
  - Beide stammen aus der Spenderwelt (`donors.json`) und sind im Stamm-Build genauso groß. Der Fehler kommt also nicht aus dieser Runde.
- **`test/aquarium/smoke.mjs --dist`:** **grün**.
  - Probe Becken → Luke → Meer → Turbo → Hai, 60 fps.
  - Keine Fehler, keine 404, keine fremden Hosts, kein DocCheck-Abruf oder -Text.

## Aufnahmen (SLICE1_HASH + `hosttest`, jedes Bild angesehen)

1. **Start ohne „Bühne (J)“** (`1_start_ohne_buehnenknopf.jpg`; gebauter Kandidat, 1920 × 1080, `tod=12`).
   - Kein Bühnen-Knopf, kein Ziel „Stage“, keine Kuppel im Bild, kein Prüftext.
2. **Gespräch mit offenem Ruf-Menü** (`2_gespraech_ruf_menue_*.jpg`; `hudkit=kiesel`, Ruf-Knopf am Kasten geklickt).
   - Zu sehen: vier Rufe (1 KayfaBINGO, 2 KayfaBONGO, 3 KayfaBOGGLE, 4 Blödsinn!), das Feld „Say it your way…“ und der Erstkontakt-Hinweis.
   - Porträts: Knete-Büsten von Agent und King.
   - Am Desktop (1920 × 1080) und bei 844 × 390. Am Handy steht der Hinweis rechts neben dem Textfeld, wie in R4 gewollt.
3. **Bühne `theater=arches` aus der Annäherung** (`3_buehne_arches_annaeherung.jpg`; Belegskript `test/_buehne-arches-beleg.mjs bilder`, 1600 × 900, HUD aus).
   - Theaterhaus mit geschlossenem rotem Vorhang, FB auf dem Platz davor. Kamera 28,6 m, 20° seitlich, Helligkeit (Luma) 163.
4. **Aquarium-Seite im Site-Build** (`4_aquarium_seite.jpg`; aus `dist-site/aquarium`, 1920 × 1080, `lang=en&nointro=1`, ohne Prüfmodus).
   - Becken mit Fischen, Titel „Grand Theft Aqua“.
   - Keine fremden Hosts. Nur ein 404 auf `/favicon.ico`, weil der lokale Server keine Favicon-Datei hat.

**Fehler:** In allen Spiel-Läufen 0 Seitenfehler. Je Seite 3 Konsolenfehler, alle `404 /card-packs/{forget_utopia,ignore_dystopia}/manifest.json`; der Stamm hat sie genauso.

## Bildzeit im Startfenster: Stamm gegen Kandidat

Gebaute Stände, SLICE1 (bei beiden gleich), `tod=12,drivepanel=0,mute,hosttest`, 1280 × 720, abwechselnd. Fenster 1 sind 300 Frames ab „bereit“ + 10 s, Fenster 2 die nächsten 300 Frames. Gezählt sind Bilder über 33 ms.

| Lauf | Systemlast | Stamm Fenster 1: > 33 ms (p95) | Kandidat Fenster 1: > 33 ms (p95) | Fenster 2, beide |
|---|---|---|---|---|
| 1 (3 Paare) | 18–21 | 72 · 38 · 30 (95 / 98 / 57 ms) | 37 · 30 · 19 (58 / 46 / 36 ms) | Stamm 33·3·4, Kandidat 14·4·4 |
| 2 (3 Paare) | 8–12 | 22 · 18 · 21 (54 / 39 / 50 ms) | **4 · 12 · 12** (23 / 32 / 31 ms) | 0–3, Median 16,6–17,2 ms |

- **Ergebnis:** Der Kandidat hat im Startfenster in allen sechs Paarungen weniger Hänger. Bei normaler Last sind es 4–12 statt 18–22; im Dauerlauf sind beide gleich (60 fps).
- „Bereit“ liegt bei beiden etwa gleich: Stamm 12,6–13,2 s, Kandidat 12,5–15,7 s (Lauf 2).
- Damit ist der Befund aus Runde 4 (13–17 Hänger beim Kandidaten) behoben.
- **Zur Last:** Lauf 1 lief unter hoher Fremdlast (andere Sitzungen). Der Stamm zeigt dort deutlich mehr Hänger als in Runde 4 (2–3) und auch mehr als in Lauf 2 (18–22). Deshalb ist Lauf 2 der maßgebliche.

## Größe

| | Stamm `698c1bc4` | Kandidat `4cf74463` |
|---|---|---|
| dist gesamt | 1 579 460 KB, 4376 Dateien | 1 604 440 KB, 4415 Dateien (+24,4 MB; Arches-Modelle und Vorhang 27 MB, nur mit `theater=arches` geladen) |
| JS | 28 734 KB in 390 Dateien, gzip 8505 KB | 28 767 KB in 396 Dateien, gzip 8522 KB (+33 KB, gzip +17 KB) |
| Einstieg | 707 KB, gzip 130 KB | 707 KB, gzip 130 KB |
| modulepreload | 41 | 43 |

## Offene Punkte

- **Stamm vorrücken:** WS0 entscheidet über `4cf74463`.
- **Site-Build und Pages-Grenze:** Die zwei Spenderwelt-GLBs über 25 MiB lassen den Site-Build mit rc 1 enden, im Stamm genauso. Sie müssen vor dem nächsten Site-Deploy nach R2.
- **Aquarium:** Es fehlt `stamm/engine/hypernorm/HERKUNFT.txt` (Textdatei, für die Seite ohne Wirkung). Freischalten mit `KFB_SITE_AQUARIUM=1` beim Deploy entscheidet WS0.
- **Bühnen-Panel:** Knopf und Taste J gibt es nur noch in der Vitrine. Das Handskript `test/_buehne-panel.mjs` wartet im Spielmodus noch auf den Knopf.
- **Abräumen:** Abgeräumt sind:
  - die Build-Ausgaben `dist` und `dist-site`;
  - die Basis-Worktree `merge-wt-c-base`;
  - die Preview-Server;
  - `test/out/buehne-arches`;
  - der Zwischenklon `.kayfabizarro` (87 MB; `mirror-raw.mjs` legt ihn im Site-Build an).

  `merge-wt-c` bleibt. Platte: 35,9 GiB frei.
