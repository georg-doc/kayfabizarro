# Briefing für WSA Asset Librarian · Übergabe R1: neue private Bausteine anzeigen (WS0, 02.12.2026)

**Startbedingung:** keine. Kann sofort beginnen.

```text
PFAD     Stamm › 10 Beschaffung + 12 Web/Dashboards + 16 Stationen (KFB_HUB/30_DECISIONS/KFB_SOP_R1.md, KFB_SOP_AESTE_R1.md).
ABSICHT  Georg und alle Stationen finden im Asset Librarian die neuen privaten Bausteine mit Bild, Herkunft und Datei-Referenz und können sie in Aufträgen direkt benennen: KayKit Mixed Bag 2, Snowbeast, alle Dieselpunk-Wagen, Turrets, Natur, Alien-Biom und die komplette Motion Library.
GENRE    Asset-Bibliothek wie die bestehenden Ansichten „Browse“ und „Motions“ der Site (Filter, Raster, Detailansicht).
OWNER    WSA Asset Librarian · Export-Zweig catalog/wsa-librarian-sync-r1 (scripts/assets/export_library.py, .github/workflows/librarian-export.yml) · Site-Quelle der Librarian-Site.
ZIEL     Übergabepaket im privaten Repo georg-doc/KFB-Stunt-Car-Race, Zweig librarian/uebergabe-r1 @ ea919e59, Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/ (README.md zuerst).
         Live-Site: https://kfb-asset-librarian.frizzlebob.chatgpt.site/ (Ansichten browse und motions).
FERTIG   Alle Einträge aus projection.public-safe.r1.jsonl (3.266) sind auf der Site such- und filterbar (Kategorie, Sammlung, Rig, Tags), mit Vorschau aus thumbs/ bzw. sichtbarem Zustand „Bild fehlt“, und die Detailansicht zeigt Zweig, Pfad und sha256. Export-Gate grün, Browserprüfung inkl. 390 px, Rückmeldung mit Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
GRENZEN  Keine Modell- oder Clip-Dateien in Site oder öffentliches Repo; Einträge mit kaufpack=true nicht öffentlich ausliefern (wie UPDATE.md „kein Kaufpack-Inventar“).
         Keine Zeilen in georg-doc/kayfabizarro (Live-Registry, private-asset-live.json) ohne WS0-Freigabe; Quelle ist der private Zweig über den GitHub-Export.
         Keine Handpflege von Einträgen; Änderungen nur über das Paket.
DETAIL   1. Export erweitern: export_library.py liest zusätzlich librarian/uebergabe-r1 (Ordner librarian/ASSET_LIBRARIAN_UEBERGABE_R1/) als vierte Quelle, übernimmt die Einträge aus projection.public-safe.r1.jsonl und die Vorschauen aus thumbs/ (WebP ≤ 256 px, Skelett-Clips als SVG). Felder und Bedeutung: README.md.
         2. Modelle (kind model-3d) in Browse, Clips (kind animation) in Motions; Clip-Detail zeigt Clip-Name, Rig, Dauer, Bibliothek, Tags.
         3. Kategorie-Filter aus category/categoryDe in uebergabe.r1.json; Creator-Zeile „Dieselpunk vehicles by bitstyler (Meshy)“ nur, wo creditText sie trägt.
         4. Neu exportieren, prüfen, veröffentlichen wie in docs/asset-library/UPDATE.md.
         5. Lücken (luecken.r1.json) nicht selbst schließen: fehlende Bilder macht WSB, Ablage und Sichtbarkeit entscheidet WS0.
```

**Rückmeldung:** zuerst der Block FÜR GEORG (`KFB_HUB/30_DECISIONS/replies/RUECKMELDUNG_FUER_GEORG_R1.md`), danach für WS0: Zweig, Commit, Export-Lauf, Zahl der sichtbaren Einträge je Kategorie, Screenshots von Browse und Motions.
