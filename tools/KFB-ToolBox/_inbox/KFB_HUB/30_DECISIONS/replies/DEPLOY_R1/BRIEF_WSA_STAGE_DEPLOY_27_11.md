# WS0 → Chat der Site „KFB WS1 Staging“ (WSA Stage) · Deploy heute Abend: Stamm-Stand mit Wald und Kicker (27.11.2026, Georg)

**Tier 0:** Georg will heute Abend deployen. Ein Meilenstein, kein Umbau: bauen, veröffentlichen, prüfen, bei Fehler zurück auf die vorige Version.

```
ABSICHT  Georg spielt heute Abend auf seiner privaten Site den aktuellen Stamm: neuer Wald mit Gruppen und Lichtungen, Kicker als Bühne (Sprung über den God-Modus), alle Fixes von gestern.
OWNER    WSA Stage (Site „KFB WS1 Staging“), Quelle Repo georg-doc/KFB-Stunt-Car-Race, Zweig game/integration-r2 @94c87df1 (oder neuer, wenn WS0 meldet).
FERTIG   Site zeigt den neuen Stand; Start ohne Konsolenfehler; Smoke unten bestanden; vorige Version bleibt als Rückweg notiert.
GRENZEN  Kein Code-Umbau, keine neuen Schalter; private Assets nur nach README_PRIVATE_ASSETS, nie öffentlich; bei rotem Smoke nicht veröffentlichen bzw. sofort zurück.
```

**Schritte:**
1. Build wie bei den letzten Stage-Ständen: `KFB_SPLIT=1`, `--base=./`, private Assets aus `assets/private` nach `README_PRIVATE_ASSETS.md`. Start-Hash = `SLICE1_HASH` aus `src/siteHash.js` (enthält jetzt `forest=r1b` und `kicker=r1`).
2. Veröffentlichen auf derselben privaten Site. Notiere Version bzw. Deployment-ID und die vorige Version als Rückweg.
3. **Smoke auf der veröffentlichten Site** (Desktop, dann Handy-Ansicht):
   - Start bis spielbar, 0 Konsolenfehler, keine fehlenden Dateien.
   - Ein paar Meter laufen: Wald mit Gruppen und Lichtungen sichtbar, kein Baum am Steilhang.
   - God-Modus → Sprungziel „Kicker“ → Bots spielen auf der Bühne.
   - Bildzeit grob (Median, p95) am Desktop.
4. **Rückweg an WS0:** Site-URL, Version, Smoke-Ergebnis mit 2–3 Standbildern, offene Punkte. Bei rotem Smoke: Fehlertext und sofort zurück auf die vorige Version.
