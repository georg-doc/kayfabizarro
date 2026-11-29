# WS0 → Chat der Site „KFB WS1 Staging“ (WSA Stage) · Deploy: Stamm-Stand 29.11. als Grundlage für den Art-Director-Lauf (29.11.2026, Georg)

**Tier 0:** Ein Meilenstein, kein Umbau: bauen, veröffentlichen, prüfen, bei Fehler zurück auf die vorige Version. Danach läuft auf diesem Stand der Art-Director-Pass (feste Kameras).

```
ABSICHT  Georg spielt den aktuellen Stamm auf seiner privaten Site; derselbe Stand ist die Grundlage für den Art-Director-Lauf.
OWNER    WSA Stage (Site „KFB WS1 Staging“), Quelle Repo georg-doc/KFB-Stunt-Car-Race, Zweig game/integration-r2 @c814741f (oder neuer, wenn WS0 meldet).
FERTIG   Site zeigt den neuen Stand; Start ohne Konsolenfehler; Smoke unten bestanden; vorige Version bleibt als Rückweg notiert.
GRENZEN  Kein Code-Umbau, keine neuen Schalter; private Assets nur nach README_PRIVATE_ASSETS, nie öffentlich; bei rotem Smoke nicht veröffentlichen bzw. sofort zurück.
```

**Neu seit dem letzten Stand (28.11., @5a95437f):**
- Fluff wieder als Knet-Kugeln mit Claymation-Textur; Fluff-Klumpen ohne eigenen Schattenwurf, Sichtweite 140 m (Leistung).
- Gelände-Shader schneller (terrainfast) im leeren Patchworld-Feld.
- Kontaktschatten an Bäumen, Steinen und Büschen wieder sichtbar (Georg q949 PASS), Obstgarten-Bäume mit Runde und dunklem Fuß.
- Tür-, Portal- und Höhlen-Aufsteller: Ziel-Bild sitzt in der Öffnung, neues Leuchten (Georg q943 PASS).
- Golden Path und feste Kameras als Szenarien im Repo.

**Schritte:**
1. Build wie beim letzten Stand: `KFB_SPLIT=1`, `--base=./`, private Assets aus `assets/private` nach `README_PRIVATE_ASSETS.md`. Start-Hash = `SLICE1_HASH` aus `src/siteHash.js`.
2. Veröffentlichen auf derselben privaten Site. Version bzw. Deployment-ID und die vorige Version als Rückweg notieren.
3. **Smoke auf der veröffentlichten Site** (Desktop, dann Handy-Ansicht quer):
   - Start bis spielbar, 0 Konsolenfehler, keine fehlenden Dateien; Kaltstart-Zeit notieren.
   - Starthub-Auftakt: FB läuft aus der Kuppel, Kamera schwenkt.
   - Ein Stück laufen bis zu Bäumen: dunkle Runde am Fuß sichtbar, kein harter dunkler Ring am Stamm.
   - Zu einer Tür bzw. einem Portal-Aufsteller: weicher Hof um den Aufsteller, Ziel-Bild nur in der Öffnung, keine bunten Streifen.
   - Fluff ernten: Kugeln in Knete, kein Würfel.
   - God-Modus → Sprungziel „Kicker“ → Bots spielen.
   - Bildzeit grob (Median, p95) am Desktop.
4. **Rückweg an WS0:** Site-URL, Version, Smoke-Ergebnis mit 2–3 Standbildern, offene Punkte. Bei rotem Smoke: Fehlertext und sofort zurück auf die vorige Version.

**Rückweg-Format:** Jede Meldung, die Georg liest, beginnt mit dem Block FÜR GEORG nach `replies/RUECKMELDUNG_FUER_GEORG_R1.md`:
1. Was ist jetzt anders
2. Wo
3. Veröffentlicht
4. Wer macht als Nächstes was
5. Was Georg tun muss
