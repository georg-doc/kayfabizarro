# Briefing für WSA Asset Librarian · Übergabe R1: neue private Bausteine anzeigen (WS0, 02.12.2026)

**Startbedingung:** keine. Kann sofort beginnen.

```text
PFAD     Stamm › 10 Beschaffung + 12 Web/Dashboards + 16 Stationen (KFB_HUB/30_DECISIONS/KFB_SOP_R1.md, KFB_SOP_AESTE_R1.md).
ABSICHT  Georg, alle Stationen und externe Chats finden im Asset Librarian die neuen privaten Bausteine mit Bild und Herkunft und können sie in Aufträgen direkt benennen: KayKit Mixed Bag 2, alle Dieselpunk-Wagen, Turrets und Waffen, Alien-Biom, Quaternius-Natur und die komplette Motion Library.
GENRE    Asset-Bibliothek wie die bestehenden Ansichten „Browse“ und „Motions“ der Site (Filter, Raster, Detailansicht).
OWNER    WSA Asset Librarian · Export-Zweig catalog/wsa-librarian-sync-r1 (scripts/assets/export_library.py, .github/workflows/librarian-export.yml) · Site-Quelle der Librarian-Site.
ZIEL     Übergabepaket im privaten Repo georg-doc/KFB-Stunt-Car-Race, Zweig librarian/uebergabe-r1 @ b75ce477, Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/ (README.md zuerst).
         Live-Site: https://kfb-asset-librarian.frizzlebob.chatgpt.site/ (Ansichten browse und motions).
FERTIG   Die 2.912 Einträge aus projection.public-safe.r1.jsonl und die 354 Quaternius-Katalogeinträge aus uebergabe.r1.json sind such- und filterbar (Kategorie, Sammlung, Rig, Tags), mit Vorschau aus thumbs/ oder dem sichtbaren Zustand „Bild fehlt“; die Detailansicht zeigt assetKey und sha256. Export-Gate grün, Browserprüfung inkl. 390 px, Rückmeldung mit Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
GRENZEN  Georg q989 (02.12., V-2518): A · Librarian wird privat (nur mit Anmeldung, wie die private Kickoff-Seite) und zeigt dann alles, auch Kaufpakete (Snowbeast, Boss-Clips). Dazu Georgs Notiz: Externe Chats (ChatGPT, Claude Design, andere Sitzungen) müssen die 3D-Asset-Suche, einzelne Props, Slops und die Figuren-SSOTs mit Rigs, Waffen und der Motion Library genauso nutzen können.
         Darum zwei Wege aus einer Quelle: (a) die private Site für Georg; (b) ein maschinenlesbarer Katalog im privaten Repo (JSON + Vorschauen + Pfade zu den privaten Dateien), den externe Chats über den GitHub-Zugang lesen. Modell- und Clip-Dateien bleiben im privaten Zweig, nichts davon öffentlich.
         Quelle ist der private Zweig über den GitHub-Export; Zeilen in georg-doc/kayfabizarro (Live-Registry) nur nach WS0-Freigabe.
DETAIL   1. Export: export_library.py liest librarian/uebergabe-r1 als vierte Quelle (Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/). Die Projektion ist mit private_projection.py aus PR #380 erzeugt und mit validate-live geprüft; Felder und Bedeutung stehen im README.
         2. Modelle in Browse, Clips (Feld animation: Clip-Name, Rig, Dauer, Bibliothek) in Motions. Vorschauen aus thumbs/: WebP ≤ 256 px, Skelett-Clips als SVG.
         3. Kategorie-Filter aus category (in der Projektion) bzw. categoryDe (uebergabe.r1.json). Die Creator-Zeile „Dieselpunk vehicles by bitstyler (Meshy)“ steht nur dort, wo creditText sie trägt.
         4. Quaternius-Natur: Katalogeinträge mit Prüfbild und dem Hinweis „Quelle, noch nicht spielfertig“ (keine Prüfsumme, die Dateien liegen nur online in Dropbox).
         5. Site auf privat umstellen (wie die private Kickoff-Seite) und prüfen, dass sie ohne Anmeldung nichts zeigt. Kaufpakete jetzt mit Vorschau. Katalog für externe Chats: `librarian/KATALOG_R1/katalog.r1.json` (Schlüssel, Name, Kategorie, Sammlung, Rig, Clips, Vorschaupfad, privater Dateipfad, sha256) im privaten Repo, plus eine kurze Lesehilfe für fremde Chats (wie suchen, wie eine Datei benennen). Prüfen mit einem frischen Chat, der nur den GitHub-Zugang hat: findet er einen Prop, einen Clip und eine Figur mit Rig?
         6. Neu exportieren, prüfen und veröffentlichen wie in docs/asset-library/UPDATE.md. Die Lücken in luecken.r1.json gehen an WSB (Bilder) bzw. WS0 (Ablage, Sichtbarkeit).
```

**Rückmeldung:** zuerst der Block FÜR GEORG (`KFB_HUB/30_DECISIONS/replies/RUECKMELDUNG_FUER_GEORG_R1.md`), danach für WS0: Zweig, Commit, Export-Lauf, Zahl der sichtbaren Einträge je Kategorie, Screenshots von Browse und Motions.
