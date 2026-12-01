# Asset-Librarian-Übergabe R1 · Mixed Bag 2, Snowbeast, Dieselpunk-Wagen, Turrets, Natur, Alien-Biom, komplette Motion Library · Rückgabe an WS0 (02.12.2026)

```text
FÜR GEORG
1. Was ist jetzt anders: Alles, was du im Asset Librarian sehen willst, ist für die Bibliothek aufbereitet: 522 Modelle und Props (Mixed Bag 2, Snowbeast, 48 Dieselpunk-Wagen, Turrets, Natur, Alien-Pflanzen) und 2.961 Bewegungs-Clips, jeweils mit Name, Herkunft, Datei-Verweis und, wo vorhanden, Bild.
2. Wo: nur intern; das Paket liegt privat auf GitHub und als Kopie im Hub. Auf der Librarian-Seite ist es noch nicht zu sehen.
3. Veröffentlicht: nein; die Librarian-Seite aktualisiert der Chat „WSA Asset Librarian“ mit dem Brief unten.
4. Wer macht als Nächstes was: WS0 prüft den Brief und legt ihn als Briefing in den Hub. Danach liest WSA Asset Librarian das Paket ein, veröffentlicht die Seite und meldet sich mit Bildern.
5. Was Georg tun muss: jetzt nichts. Danach genau ein Schritt: den Brief aus dem Hub in den Chat „WSA Asset Librarian“ geben.
```

## Für WS0

**Ablage**
- Privater Zweig: `georg-doc/KFB-Stunt-Car-Race` · `librarian/uebergabe-r1` @ `b75ce477`.
  - Zwei Commits auf `assets/private` @ `7febd23c`. Rein additiv: nur `librarian/ASSET_LIBRARIAN_UEBERGABE_R1/`, per `diff-tree` geprüft.
  - Kein Commit in `src/private`, kein `read-tree`.
- Dropbox-Kopie: `KFB_HUB/30_DECISIONS/replies/ASSET_LIBRARIAN_UEBERGABE_R1/` (16 MB: Metadaten und 716 Vorschauen ≤ 256 px, dazu die Brief-Datei).
- Einstieg: `README.md`. Brief: `ASSET_LIBRARIAN_UEBERGABE_R1/BRIEF_WSA_ASSET_LIBRARIAN_UEBERGABE_R1.md`.

**Bestand (Schritt 0)**
- Format der Site übernommen, nichts neu erfunden:
  - Intake-Datensatz `kfb.asset-intake.v1`: Schema `tools/asset_registry/specs/KFB_ASSET_INTAKE_V1.schema.json` aus PR georg-doc/kayfabizarro#380 (Kopf `bd4c99b5`, gelesen über die GitHub-Verbindung), Site-Modul `private-intake.js`.
  - Projektion `kfb.asset-private-projection.v1`: erzeugt mit dem unveränderten `private_projection.py` aus PR #380, Kopie liegt im Paket. `validate-live` meldet 2.912 Einträge OK.
  - `inboxFileId` ist leer, weil die Dateien im privaten Git liegen statt in der Production Inbox. Die Projektion braucht das Feld nicht.
- Aktualisieren heißt heute: GitHub-Export auf `catalog/wsa-librarian-sync-r1` (`docs/asset-library/UPDATE.md`). Er liest `assets/private`, baut Vorschauen und veröffentlicht. Die Live-Registry liegt öffentlich in `georg-doc/kayfabizarro`; dort habe ich nichts geschrieben.
- Übernommen:
  - Clip-Kataloge `kfb.motion-catalog/2` (r3, r4, r5, r7, Soccer, Aqua) und die Snowbeast-Boss-Marken;
  - `kfb.vehicle-asset/0.2`, Lackmasken `kfb.vehicle-paint-mask/1`, Turret-Kit, `kfb-env-quaternius.r1.json`, `alien_assets_r1.json`;
  - `snowbeast.figure.r1g.json` und die HUD-Fahrzeugbilder `70_HUD/kiesel_r1`.

**Inhalt**
| Bereich | Einträge | Bild |
|---|---|---|
| KayKit Mixed Bag 2 | 30 | Pack-Übersicht |
| Dieselpunk-Wagen (14 Kickoff, R1 6, R2 18, R3 10) | 48 | 14 HUD-Bilder, 34 Vergleichsbilder |
| Mechanodon, Rasteland Rythm | 2 | Gruppenbild |
| Fahrzeug-Turrets R1 | 30 | je ein Einzelbild |
| Geschützturm R1b / Kenney Blaster Diesel | 2 / 18 | Vorschau / Waffen-Tafel |
| Snowbeast + 3 Requisiten (Kaufpack) | 4 | Spielbild, Ablaufbild, 1 fehlt |
| Alien-Biom R1 | 34 | Seed-Sammelbild |
| Quaternius-Natur (nur Quellen) | 354 | Prüfbild je Modell |
| Clips aus 253 Bibliotheksdateien | 2.961 (2.949 aktuell, 217 Kaufpack) | 456 mit Bild |

- **Clips:** Name, Dauer und Rig sind aus jeder GLB gelesen. Das Rig ist über die Hüfthöhe bestimmt: 0,406 = Rig_Medium, 1,041 = Rig_Large.
  - Verteilung (aktuell): Mixamo-Familie 1.417, Rig_Medium 1.081, Rig_Large 335, Mixamo-Skelett (Bots, Boss-Cabrio) 116.
  - Tags, Beschreibung, Mixamo-ID und Paare stammen aus den Katalogen.
  - `library/` und `library_r2/` sind nicht doppelt aufgenommen, weil `library_r3` sie enthält.
- **sha256:** aus den Git-Blobs selbst gerechnet, Mixed Bag 2 aus den lokalen Dateien (vollständig synchron, keine Platzhalter). 242 Dateien zusätzlich gegen WSB-`SHA256SUMS*` abgeglichen: 0 Abweichungen.
- **Bilder:** nur vorhandene Belege verkleinert. Nichts gerendert, weil keine fertige In-Game-Hero-Bühne für Props und Clips vorliegt.
- **Korrektur vor der Abgabe:** Die erste Fassung (`ea919e59`) hatte 125 doppelte Clip-Schlüssel (gleichnamige Bibliotheken in verschiedenen Ordnern). Außerdem stand bei den Quaternius-Platzhaltern der Hash einer leeren Datei. Beides ist in `b75ce477` behoben.

**Brief-Gate:** noch nicht gelaufen. Bitte `tools/brief_gate.py` auf die Brief-Datei laufen lassen, dann die Hub-Karte anlegen.

## Brief für WSA Asset Librarian (ein Text, Startbedingung: keine)

```text
PFAD     Stamm › 10 Beschaffung + 12 Web/Dashboards + 16 Stationen (KFB_HUB/30_DECISIONS/KFB_SOP_R1.md, KFB_SOP_AESTE_R1.md).
ABSICHT  Georg und alle Stationen finden im Asset Librarian die neuen privaten Bausteine mit Bild und Herkunft und können sie in Aufträgen direkt benennen: KayKit Mixed Bag 2, alle Dieselpunk-Wagen, Turrets und Waffen, Alien-Biom, Quaternius-Natur und die komplette Motion Library.
GENRE    Asset-Bibliothek wie die bestehenden Ansichten „Browse“ und „Motions“ der Site (Filter, Raster, Detailansicht).
OWNER    WSA Asset Librarian · Export-Zweig catalog/wsa-librarian-sync-r1 (scripts/assets/export_library.py, .github/workflows/librarian-export.yml) · Site-Quelle der Librarian-Site.
ZIEL     Übergabepaket im privaten Repo georg-doc/KFB-Stunt-Car-Race, Zweig librarian/uebergabe-r1 @ b75ce477, Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/ (README.md zuerst).
         Live-Site: https://kfb-asset-librarian.frizzlebob.chatgpt.site/ (Ansichten browse und motions).
FERTIG   Die 2.912 Einträge aus projection.public-safe.r1.jsonl und die 354 Quaternius-Katalogeinträge aus uebergabe.r1.json sind such- und filterbar (Kategorie, Sammlung, Rig, Tags), mit Vorschau aus thumbs/ oder dem sichtbaren Zustand „Bild fehlt“; die Detailansicht zeigt assetKey und sha256. Export-Gate grün, Browserprüfung inkl. 390 px, Rückmeldung mit Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
GRENZEN  Die Site zeigt Metadaten und Vorschauen; Modell- und Clip-Dateien bleiben im privaten Zweig. Einträge mit kaufpack=true bleiben wie bisher außerhalb der öffentlichen Ausgabe (docs/asset-library/UPDATE.md).
         Quelle ist der private Zweig über den GitHub-Export; Zeilen in georg-doc/kayfabizarro (Live-Registry) nur nach WS0-Freigabe.
DETAIL   1. Export: export_library.py liest librarian/uebergabe-r1 als vierte Quelle (Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/). Die Projektion ist mit private_projection.py aus PR #380 erzeugt und mit validate-live geprüft; Felder und Bedeutung stehen im README.
         2. Modelle in Browse, Clips (Feld animation: Clip-Name, Rig, Dauer, Bibliothek) in Motions. Vorschauen aus thumbs/: WebP ≤ 256 px, Skelett-Clips als SVG.
         3. Kategorie-Filter aus category (in der Projektion) bzw. categoryDe (uebergabe.r1.json). Die Creator-Zeile „Dieselpunk vehicles by bitstyler (Meshy)“ steht nur dort, wo creditText sie trägt.
         4. Quaternius-Natur: Katalogeinträge mit Prüfbild und dem Hinweis „Quelle, noch nicht spielfertig“ (keine Prüfsumme, die Dateien liegen nur online in Dropbox).
         5. Neu exportieren, prüfen und veröffentlichen wie in docs/asset-library/UPDATE.md. Die Lücken in luecken.r1.json gehen an WSB (Bilder) bzw. WS0 (Ablage, Sichtbarkeit).

Rückmeldung: zuerst der Block FÜR GEORG (KFB_HUB/30_DECISIONS/replies/RUECKMELDUNG_FUER_GEORG_R1.md), danach für WS0: Zweig, Commit, Export-Lauf, sichtbare Einträge je Kategorie, Screenshots von Browse und Motions.
```

## Lücken
1. **Sichtbarkeit · Kaufpack-Einträge (217)** (WS0): Dateien unter _privat_kauf_asset (u. a. Snowbeast, Snowbeast-Requisiten und -Boss-Clips, Laufstufen, Fahrhaltungen) sind Kaufpack-Material. Die Librarian-Site ist öffentlich ohne Anmeldung und liefert laut UPDATE.md kein Kaufpack-Inventar aus. Diese Einträge stehen nur in uebergabe.r1.json (kaufpack=true), nicht in der öffentlichen Projektion. Ob und wie sie im Librarian erscheinen (privater Bereich, nur Name ohne Bild), entscheidet WS0 bzw. Georg.
2. **Ablage · KayKit Mixed Bag 2 (30 Modelle)** (WS0): Liegt nur lokal in Dropbox (_inbox, vollständig synchron, 223 Dateien, 9,2 MB). Für eine Git-Referenz muss WS0 das Paket in assets/private ablegen (z. B. kaykit/KayKit_Mixed_Bag_2_FREE/). Die sha256 im Paket gelten für die lokalen Dateien.
3. **Ablage · Quaternius-Natur (354 Quellen)** (WSB): Die Modelle liegen nur als Blend/glTF-Quellen in Dropbox (quelle/), nicht im privaten Zweig, und noch nicht spielfertig (GLB). sha256 und Größe fehlen bei 354 von 354 Quellen, weil sie in Dropbox nur als Platzhalter (online, 0 Byte lokal) liegen; deshalb stehen sie nicht in der öffentlichen Projektion. Spielfertige GLBs baut WSB laut Rückgabe nach Georgs Biom-Wahl.
4. **Herkunft · Creator je Wagen (Kickoff-Flotte, R1, R2)** (WSB): WSB nennt bitstyler als Urheber der meisten Wagen, aber ohne Zuordnung je Wagen; nur R3 ist belegt (Sammlung Dieselpunk Flightworks, CC0). Keine Lizenzrecherche gemacht.
5. **Fassungen · Ältere Fassungen von Clip-Paketen (10 Dateien)** (WS0): Clips vollständig in einer neueren Fassung enthalten; im Paket mit fassung=alt markiert und nicht in der Projektion: KFB_Motion_cabrio_r1a.RigLarge.glb, KFB_Motion_cabrio_r1d.RigMedium.glb, KFB_Motion_cabrio_r1i.RigMedium.glb, KFB_Motion_kart_r1a.RigMedium.glb, KFB_Motion_kart_r1b.RigMedium.glb, KFB_Motion_tub_hop_r7c.RigMedium.glb, KFB_Motion_tub_hop_r7d.RigLarge.glb, KFB_Motion_tub_r6b.RigLarge.glb, KFB_Motion_tub_r6d.RigMedium.glb, KFB_Motion_tub_r6e.RigLarge.glb. Die Zuordnung „neueste Fassung“ ist aus der Versionsnummer im Dateinamen abgeleitet; WS0 bestätigt.
6. **Abgrenzung · Mixamo-Bibliotheken library/ und library_r2/** (WS0): Nicht einzeln aufgenommen: library_r3 enthält alle Clips aus r1 und r2 (548 Einträge im r3-Katalog). Ebenso nicht aufgenommen: Armraum-Proben (library_r7/armspace_probe), B9- und N35-Sonderbibliotheken, die öffentliche KFB Motion Library (schon im Librarian).
7. **Metadaten · Clips ohne Katalogeintrag** (WSB): 1021 Clips stammen aus Paketen ohne Motion-Katalog (z. B. r6, Bots, Kulturtechniken, Fahrhaltungen); Name, Dauer und Rig sind aus der GLB gelesen, Gruppe/Beschreibung fehlen.
8. **Bild · KayKit Mixed Bag 2 · Einzelbilder (30)** (WSB): Nur die zwei Pack-Übersichten contents_A/B.png vorhanden. Einzelbilder per Hero-Bühne nachziehen.
9. **Bild · Dieselpunk-Wagen R1–R3 · Hero-Bilder (34)** (WSB): Für die neuen Wagen gibt es nur Vergleichsbilder (Original|Blau|Orange|Maske) bzw. Anker-Prüfbilder; die 14 Kickoff-Wagen haben HUD-Bilder. Einheitliche Hero-Bilder per WSB-Hero-Bühne nachziehen.
10. **Bild · Mechanodon, Rasteland Rythm** (WSB): Nur im Gruppenbild neben dem Flame Dragster; Einzelbild fehlt.
11. **Bild · Kenney Blaster Diesel (18)** (WSB): Nur die Waffen-Tafel GESCHUETZTURM_R1B_waffen.jpg; Einzelbilder fehlen.
12. **Bild · Snowbeast Candy Shiv** (WSB): Kein Einzelbild der Waffe.
13. **Bild · Alien-Biom (34)** (WSB): Nur Sammelbilder der Biom-Seeds; Einzelbilder fehlen.
14. **Bild · Clips ohne Bild** (WSB): 2505 von 2961 Clips haben weder Skelett-Bild noch Spiel-Pose. Werkstattbilder (Skelett) per vorhandenem Skript nachziehen.
15. **Stationspfad** (WS0): `KFB_SOP_PFADE_R1.md` hat keine Zeile „WSA Asset Librarian“. Im Brief steht deshalb der Pfad 10 · 12 · 16.
16. **bitstyler-Props** (WSB, nach Georgs Auswahl): Die 218 Props aus „Relics of the Wasteland“ sind noch nicht geladen. Es gibt nur die Übersicht `50_BLENDER/WSB_MESHY_FAHRZEUGE_R3/BITSTYLER_PROPS_CREATOR_R0.md`, deshalb stehen sie nicht im Paket.
17. **Öffentliche Vorschauen** (WS0/Georg): Die Librarian-Site ist ohne Anmeldung öffentlich. Mit dem Brief erscheinen dort Namen und Vorschaubilder (≤ 256 px) der Nicht-Kaufpack-Einträge, darunter Meshy-Wagen und Mixamo-Clipnamen. Das ist derselbe Weg wie bei den Slops; Modelldateien gehen nicht hinaus. Wenn das nicht gewollt ist, vor dem Hub-Briefing stoppen.
