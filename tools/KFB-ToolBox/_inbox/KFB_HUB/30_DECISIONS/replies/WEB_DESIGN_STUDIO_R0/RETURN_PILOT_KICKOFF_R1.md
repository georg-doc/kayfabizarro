# RETURN · Web Design Studio · Pilot R1 Kickoff-Startseite (30.11.2026, b632 / V-2445, gebaut in der WSV-Session)

```text
FÜR GEORG
1. Was ist jetzt anders: Es gibt eine fertige Startseite für Kickoff: oben die Arena mit einem großen Play-Knopf, darunter die Garage mit allen 18 Wagen zum Durchblättern; die drei, die heute im Kickoff fahren, sind als „Playable“ markiert.
2. Wo: nur intern, noch nicht veröffentlicht (privater Zweig; Bilder und kurzer Clip liegen dir direkt im Chat vor).
3. Veröffentlicht: nein, weil WS0 erst prüft und WSA Kickoff die Seite dann in die vorhandene Kickoff-Site übernimmt.
4. Wer macht als Nächstes was: WS0 prüft die Seite und gibt sie an WSA Kickoff. WSA Kickoff bestätigt die Play-Adresse und baut die Seite als Startseite ein; danach meldet sich WS0 mit dem Link.
5. Was Georg tun muss: WS0 sagen „Web-Pilot ist zurück, schau in WEB_DESIGN_STUDIO_R0“.
```

## Für WS0
- **Zweig:** `georg-doc/KFB-Stunt-Car-Race` `web/kickoff-start-r1` @80f3b4c3 (eigener Zweig ohne Vorgänger, nur Ordner `web/kickoff-start-r1/`). Kein Merge, kein Live, keine neue Site.
- **Inhalt:** `index.html`, `styles.css`, `app.js` (Coverflow ohne Bibliothek, kein CDN), `data/cars.js|json` (18 Wagen, Quell-sha256), `img/` (WebP aus `assets/wsb-hero-r2` und `kickoff/arena-rezept-r1`), `fonts/` (Barlow Condensed aus dem Kickoff-Spiel, OFL), `NOTICES.md`, `README.md`, `tools/build_assets.py`, `tools/check.mjs`, `evidence/`.
- **Echtes Material:** Arena = `cards-city-wide.png`; Wagen = WSB-Hero-Shots (3/4, Seite, Front umschaltbar). Spielbar markiert nach `docs/kickoff/R3_WS0.md` (garage=r3): Flammen-Dragster, Rust Runner, Turbo Kart. Hatch und Vireo haben keinen WSB-Hero-Shot. Steuerungszeile und Credit wörtlich aus `src/modules/kickoff/strings.en.json`.
- **Coverflow:** Verhalten nach InstaLanding Coverflow (MIT, Stand 9fec27f0), neu geschrieben: Ziehen/Werfen, Pfeiltasten und A/D, Klick holt in die Mitte, Einrasten, Endlosschleife, kein Scroll-Jacking.
- **Prüfung (`evidence/check_report.json`, headless Chrome):**

| Größe | Überlauf | Konsole | Tastatur | Wischen | Ansicht | Erstladung |
|---|---|---|---|---|---|---|
| 1600 × 900 | 0 | 0 | ✓ | ✓ (Maus) | ✓ | 678 KB, 15 Anfragen |
| 390 × 844 | 0 (Breite bleibt 390) | 0 | ✓ | ✓ (Touch) | ✓ | 678 KB |
| 844 × 390 | 0 | 0 | ✓ | ✓ (Touch) | ✓ | 678 KB |

  Nach Durchblättern aller Ansichten bis 1,2 MB. Reduzierte Bewegung: Schritte springen ohne Animation ✓. Tipp-Flächen ≥ 44 px.
- **Belege:** `evidence/*_top.png`, `*_garage.png`, `*_garage_side.png`, `*_full.png` je Größe, `garage_clip.mp4` (10,8 s).
- **Unabhängige Kritik:** `evidence/CRITIC.md`. R1: Inhalt, Coverflow, Tastatur/Touch, Gewicht PASS; Absicht, Responsive, Look TUNE. Eingearbeitet: feste Kopfzeile mit Play über der Garage, Titel unter das Spielfeld, scharfes Hochformat-Bild, Querformat-Garage auf einen Schirm, Tastenhinweise auf Touch aus.
- **Offen:**
  1. **Play-Adresse:** steht auf `https://kfb-kickoff-r0.frizzlebob.chatgpt.site/?kickoff=r1` (Beleg `PRIVATE_SITE_R0_2026-11-26.json`). WSA Kickoff bestätigt den aktuellen Stand (Site laut Register v39). Liegt die Seite in der Kickoff-Site, reicht ein relativer Link.
  2. **Wagen vorwählen:** Das Spiel hat keinen Adress-Schalter dafür. Kommt einer, hängt `app.js` ihn für den mittleren Wagen an den Play-Link.
  3. **Handy:** Läuft Kickoff auf dem Telefon? In den Spieltexten gibt es Touch-Beschriftungen (Drive, Jump), geprüft auf einem Gerät ist es nicht.
  4. **Look:** ruhige Fassung bis zu den Zielbildern des Art Directors (Work Phase 1). Bot-TV als laufender Hintergrund ist ein eigener Kickoff-Schritt.
