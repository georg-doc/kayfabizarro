# Brief · Start schlank R1: nur laden, was die Konfiguration braucht (WS0, 25.11.2026, Georg)

**Tier 0:**
1. Die Stage braucht 24–29 s bis „bereit“ und lädt im Hintergrund bis 83 s, rund 120 MB bis „bereit“ (WSA-Messung `docs/site-delivery-r1/LOAD_GUESTS_KISS_20261124.md` im Zweig `site/wsa-delivery-r1-2026-11-04`). Georg will einen KISS-Start: nur noch laden, was die gewählte Konfiguration zwingend braucht.
2. **Georgs Entscheidungen, verbindlich:**
   - Das Amphitheater wird nie mehr geladen.
   - Goth Girl raus, Billboard raus.
   - Krater ist Legacy und kommt raus.
   - Soldaten raus.
   - Mindscape nur als Kugel im Boden mit kleinen WFC-Steinchen als Materialcodes (`mindsphere`), keine andere Mindscape-Form.
   - Der Start darf ein Infinite Room sein.
   - Link-Parameter werden verschleiert, damit niemand die Konfiguration von Hand verstellt.
3. Arbeitskopie `~/kfb-ws0/start-wt` (Zweig `ws0/start-schlank-r1` ab `game/integration-r2` @f341b984). Pushen, nicht mergen. Keine Kritik-Runden; das Gate sind Messwerte und Geräte.

---

**ABSICHT:** Wer die Seite öffnet, steht schnell in einer ruhigen, bedienbaren Startszene. Alles andere kommt erst, wenn die Konfiguration oder der Spieler es wirklich anfordert.

**ZIEL:**
1. **Release-Satz entschlacken** (`src/siteHash.js`, `SLICE1_SCHALTER` bzw. `SLICE1_HASH`): `arena`, `arenagegner`, `arenasicht`, `arenaton`, `soldatgruen`, `soldatpose`, `soldatpuppe`, `billboards`, `kraterlod` und jeder Krater-Schalter raus. Amphitheater und Goth Girl aus jeder Standard-Wahl, auch aus Figurenliste und Szenen-Orten. Die Module bleiben im Repo, nur nicht im Standard.
2. **Echtes Nachladen statt statischer Importe:** Module und Modelle, die nur hinter einem Schalter gebraucht werden, laden über `import()` erst, wenn der Schalter an ist. Betroffen sind Amphitheater, Arena, Soldaten, Krater, Billboard, Slop-Atlas, Roboterarm, Blob-Turm, HyperNorm-Fassade und weitere. Ziel: Ein Bundle ohne diese Schalter fordert ihre Dateien gar nicht erst an. Dasselbe gilt für Bewegungsbibliotheken: nur die der gewählten Figur beim Start, weitere bei Figurenwechsel.
3. **Mindscape:** Ist `mindsphere` die verwendete Form, und kommt keine Krater- oder Alt-Mindscape-Datei mehr? Prüfen und belegen.
4. **Startraum (hinter Schalter `startraum=r1`, status pruefen):** Die Startzone als Infinite Room aus dem Bestand: `src/scenelets/hnKammer.js` bzw. `src/modules/infiniteRooms/`, mit FrizzleBob, einem Licht-Rig und einem Portal in die Welt (vorhandenes `tuerPortal`). Die Welt lädt erst, wenn der Spieler durchs Portal geht. Nur Bestand, nichts Neues bauen.
5. **Verschleierte Links:** Ein Kurzparameter `#k=<token>`. Das Token kodiert die Konfiguration, also Schalter, `erlebnis`, `spieler` und Figur, als base64url eines komprimierten Strings mit Prüfsumme. Ein ungültiges Token startet den Standard. Der alte lange Hash bleibt für Entwickler lesbar. Dazu ein kleines Werkzeug `scripts/site/link-token.mjs` (Konfiguration → Link und zurück).

**FERTIG:**
1. **Messung lokal** (Split-Build `KFB_SPLIT=1 --base=./`, statischer Server, Metal mit GPU-Lock), kalt und warm, mit denselben Größen wie WSA: Bytes bis `kfb:ready`, Zeit bis `kfb:ready`, Anzahl Anfragen, die 20 größten Dateien bis „bereit“, vorher (Stamm) und nachher. Ziel: höchstens ein Drittel der Bytes von heute bis „bereit“.
2. **Negativliste als Test** (`test/start-schlank.mjs`): Im Standard wird keine Datei von Amphitheater, Arena, Soldaten, Krater, Billboard und Goth Girl angefordert, geprüft über die Anfrage-Liste.
3. Mit `startraum=r1` startet man im Raum und kommt durchs Portal in die Welt, ohne Konsolenfehler.
4. CI wie Stamm, Rauchtest grün, `KFB_SPLIT=1`-Build grün.
5. Stills bei 1600×900, 1280×800, 820×1180, 390×844 hoch und quer, Mittagslicht, FrizzleBob mindestens halbe Bildhöhe, durch `scripts/proof/hub_bild_gate.py`.
6. Rückgabe `RETURN_R1.md` im Ordner dieses Briefs, Antwort an WS0 in höchstens 8 Zeilen.

**GRENZEN:**
- Bestand zuerst, keine neuen Szenen oder Formen. Kein eigenes Licht.
- Module nicht löschen, nur aus dem Standard nehmen und nachladbar machen.
- `src/private/` nie committen; kein `npm ci`; eigene Server mit `srv.stop()`; GPU-Läufe nur mit `lockf -t 600 /tmp/kfb_gpu.lock` und Zeitlimit.
- M1World gehört WS0. Andere Sitzungen arbeiten parallel (WS1 an Wasser und Erlebnis-Modulen, aber in eigenen Dateien). Keine fremden Module umbauen.
- Keine Rückfragen-Schleifen: Unklares naheliegend lösen und im RETURN vermerken.

**DETAIL:** Register V-2190 (Messung), V-2191 (Kollegen-Demo, Spieler-Kürzel), V-1171, q760.
