# Asset-Librarian-Übergabe R1 · neue private Bausteine (WS0-Untersitzung, 02.12.2026)

Georg 01.12.: Mixed-Bag-2-Props, Snowbeast, neue Props, alle Dieselpunk-Wagen und die komplette Motion Library im Asset Librarian zur Anzeige und Referenzierung.

**Nur Metadaten und kleine Vorschauen (≤ 256 px).** Keine Modell- oder Clip-Dateien. Jede Datei-Referenz zeigt auf den privaten Zweig `assets/private` @ `7febd23c50430444d01febff88a2382de03bbf87` (Pfad + Git-Blob + sha256) oder, wo vermerkt, auf eine lokale Datei in Georgs Dropbox.

## Dateien
| Datei | Inhalt |
|---|---|
| `uebergabe.r1.json` | Vollständiges Paket, Schema `kfb.asset-librarian-uebergabe/1`. Je Eintrag ein Datensatz im Intake-Format der Site (`kfb.asset-intake.v1`: assetClass, title, collection, artist, creditText, license, roleTags, files[name, mime, sizeBytes, sha256]) plus `files[].path/branch/commit/gitBlob`, `category`/`categoryDe`, `thumbnail`, bei Clips `clip{name, rig, durationSec, frames30, tags, library, mixamoId, inPlace, pair}`, `fassung` (aktuell/alt) und `kaufpack`. |
| `projection.public-safe.r1.jsonl` | Dieselben Einträge im Format der Live-Registry `kfb.asset-private-projection.v1` (private://-Pfade, keine Bilder, keine URLs). **Ohne** Kaufpack-Einträge und ohne ältere Fassungen. Darf erst nach WS0-Freigabe in ein öffentliches Repo. |
| `assets.r1.tsv` | Modelle und Props als Tabelle (Titel, Kategorie, Sammlung, Creator, Lizenz-Hinweis, Datei, sha256, Bildstatus). |
| `clips.r1.tsv` | Alle Clips als Tabelle (Clip, Rig, Dauer, Bibliothek, Fassung, Tags, Bildstatus, sha256 der Bibliothek). |
| `luecken.r1.json` | Lückenliste (Bilder, Ablage, Herkunft, Fassungen, Sichtbarkeit). |
| `thumbs/` | Vorschauen als WebP (≤ 256 px) aus vorhandenen Belegen; Skelett-Clips als Original-SVG. |

## Inhalt
| Bereich | Einträge | Bild |
|---|---|---|
| KayKit Mixed Bag 2 (Requisiten) | 30 | Pack-Übersicht (Einzelbild fehlt) |
| Dieselpunk-Wagen (14 Kickoff + R1 6 + R2 18 + R3 10) | 48 | 14 HUD-Bilder, 34 Vergleichsbilder |
| Meshy-Requisiten (Mechanodon, Rasteland Rythm) | 2 | Gruppenbild |
| Fahrzeug-Turrets R1 | 30 | Einzelbild je Turret |
| Geschützturm R1b + Kenney Blaster (Diesel) | 2 + 18 | Vorschau bzw. Waffen-Tafel |
| Snowbeast (Figur) + Requisiten | 1 + 3 | Spielbild, Ablaufbild, 1× fehlt |
| Alien-Biom R1 | 34 | Seed-Sammelbild |
| Quaternius-Natur (Katalog) | 354 | Prüfbild je Modell |
| Clips (Motion Library komplett, 253 Bibliotheksdateien) | 2.961 (2.949 aktuell) | 456 mit Bild, sonst „Bild fehlt“ |

Clip-Rigs (aktuell): Mixamo-Familie (Hüfte 1,026) 1.417 · KayKit Rig_Medium 1.081 · KayKit Rig_Large 335 · Mixamo-Skelett (Bots, Boss-Cabrio) 116. Name, Dauer und Rig sind direkt aus den GLBs gelesen; Gruppe, Beschreibung, Mixamo-ID und Paare aus den Motion-Katalogen r3–r7, Soccer, Aqua und den Snowbeast-Boss-Marken.

## Prüfung
- sha256 aus den Git-Blobs selbst gerechnet; 242 Dateien zusätzlich gegen die WSB-Prüfsummen (SHA256SUMS*) abgeglichen: 0 Abweichungen.
- Lizenz-Hinweise nur, wo der Katalog sie schon hat (Mixed Bag 2: Pack-Datei; R3-Wagen: WSB-Notiz). Keine Lizenzrecherche.
- Verweis, nicht Inhalt: HUD-Bestand `KFB_HUB/30_DECISIONS/replies/HUD_BESTAND_R1/`, Figuren-SSOT `replies/FIGURES_R1/figures/snowbeast.figure.json`.

Erzeugt mit `build_uebergabe.py` (liegt bei).
