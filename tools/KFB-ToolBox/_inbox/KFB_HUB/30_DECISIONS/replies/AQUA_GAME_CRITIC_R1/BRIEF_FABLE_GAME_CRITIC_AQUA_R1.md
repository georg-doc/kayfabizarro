# Brief · Fable 5 Game Critic für Aqua 1.0 und DocCheck-VirP (WS0, 24.11.2026, Georg) · läuft bei WS1

**ABSICHT:** Ein erfahrener Game-Critic spielt Aqua 1.0 (Grand Theft Aqua) komplett durch und hebt es mit **einem** strukturierten Durchgang auf AAA-Qualitätsniveau. Er kritisiert alle Spielebenen, schlägt Verbesserungen vor und setzt die wichtigsten gleich als übernehmbare Modul-Änderungen um. Er lässt dafür eigene Umsetzungs-Agenten laufen, statt eine lange Liste zum Abarbeiten zu hinterlassen. Dazu kommen fünf eigene Ideen, die zum Spiel und zum Global Intent passen, an die noch niemand gedacht hat und die viel bringen. Georg sieht noch viel Potenzial bei VFX, Übergängen, Timing, der Mischung aus Musik und Spielaktion, den Levels und beim Onboarding.

**GENRE:** Cartoon-Action-Abenteuer, Unterwasser-Arcade mit Ride (Aqua 1.0), Teil der KFB-Welt. Global Intent (V-1171): realistischer Hintergrund und viszeraler Sound, Cartoon-Vordergrund, Knete/WFC.

**OWNER:** WS1 (Georg 24.11.: der Critic läuft sinnvollerweise bei WS1, im Rahmen von DocCheck-VirP, N-274). Umsetzungs-Agenten laufen auf Sonnet. Module entstehen im Stamm, VirP als dünne Schicht; Merge macht WS0, das Aquarium übernimmt die Module später. Kontakt über den Kanal comms/ws0-ws1.

**START-BEDINGUNG (Georg 24.11.):** Erst wenn die VirP-Aufträge J0 bis J8 umgesetzt und integriert sind, also mit Kernelementen, Bossbegegnungen und allem, was Fable 5 bei WS1 noch ergänzt, und die DocCheck-Fassung durchgehend spielbar ist. Ein Durchgang über diesen Gesamtstand; die Umsetzungen gehen als Module in den Stamm und von dort zurück ins Aquarium. Alles bei WS1.

**ZIEL:**
1. **Testszenario (fest, wiederholbar):** Erfassung mit dem vorhandenen Werkzeug `dc-aquarium-radio/scripts/pruef-erfassung.mjs`:
   - drei Modi (chill, trouble, gangster), je Desktop und Handy quer;
   - je Modus die ganze Schleife: Onboarding, jedes Level, Bosse, Ride, Game Over bzw. Ausstieg;
   - Standbilder je Szene, Videoloops der bewegten Szenen, Extremmomente (Ausholen/Aufprall), Protokoll mit Ereignissen, Konsole und Untertiteln.
   - Dazu eine **Tonspur** des ganzen Laufs (Musik plus Effekte), damit Mix und Timing beurteilt werden können.
   - Ablage `replies/AQUA_GAME_CRITIC_R1/_privat/erfassung_r1/<modus>_<geraet>/`.
2. **Kritik je Ebene**, als Raster wie Critic R2 (`replies/AQUA_CRITIC_R2/`) und V-2053 (Ort = Szene/Zeit, Kategorie, Schwere, Beleg-Bild oder -Zeit, Vorschlag):
   - Art Direction und visuelles Design (ein Look aus einem Guss, Global Intent),
   - VFX und Übergänge (Ursache, Richtung, Timing, Ein- und Ausblenden),
   - Sounddesign und Musik (Mix, Pegel, Stille, Sync zur Aktion, Loop-Nähte),
   - Gameplay und Balancing (Gefühl, Lesbarkeit, Fairness, Belohnung),
   - Leveldesign (Fluss, Abwechslung, Spannungsbogen über die Levels),
   - Onboarding (die ersten 60 Sekunden, was man versteht, was nicht),
   - Tempo und Dramaturgie (Musik, Aktion, Ride und Bosse im Wechsel),
   - UI/HUD und Text (lesbar, nötig, Ton),
   - Technik/Leistung (Bildzeit, Ladezeit, Handy).
3. **Fünf eigene Vorschläge:** passend zum Global Intent und zur KFB-Welt, noch nicht im Backlog (`replies/AQUA_10/BACKLOG_R1.md` und Register vorher lesen), mit hohem Mehrwert, je Vorschlag Aufwand und vorhandene Bausteine.
4. **Umsetzung statt Liste:** Aus allen Befunden wählt der Critic höchstens **8** mit dem größten Gewinn pro Aufwand. Je Befund ein Sonnet-Umsetzungs-Agent mit kurzem Brief nach SOP:
   - Ziel ist eine übernehmbare Änderung an dem Modul, das den Befund verursacht: im Stamm (`game/integration-r2`, eigener Zweig, hinter Schalter) oder als Patch für den Aqua-Host (eigener Zweig ab `dc/aquarium-standalone`, kein direkter Eingriff in die Arbeitskopie des Aqua-Chats).
   - Je Änderung Vorher/Nachher-Beleg aus demselben Testszenario.
   - Bestand zuerst: vorhandene Module, Katalog-Effekte wie vom Spender gedacht (V-2151), keine Neuerfindungen.
   - Alle übrigen Befunde gehen als sortierte Liste zurück.
5. **Keine Iterations-Schleifen:** ein Durchgang Kritik, eine Umsetzungsrunde, eine Nachher-Erfassung. Danach Rückgabe.

**FERTIG:**
1. `KRITIK_R1.md` + `KRITIK_R1.json`: alle Befunde je Ebene mit Beleg und Vorschlag, die fünf eigenen Vorschläge und die Auswahl der 8 mit Begründung.
2. Je umgesetztem Befund: Zweig, Schalter, Vorher/Nachher-Belege, Gate grün (CI wie Stamm bzw. Host-Prüfungen, Bildzeit nicht schlechter, Handy geprüft).
3. Eine kurze Übersicht für Georg (ein Bild oder Video je Umsetzung, Vorher neben Nachher), über WS0 als eine Hub-Karte.
4. Rückgabe als `RETURN_R1.md` im Ordner dieses Briefs.

**GRENZEN:**
- Kein Umbau der Arbeitskopien anderer Sitzungen (Aqua-Chat, WS1); nur Zweige und Patches. Merge macht WS0.
- Georgs Regeln: Proofs nur im Spiel-Look, keine Kamera-Tricks statt Bewegung, Effekte nur wo etwas wirkt (Ursache und Richtung), kein Rahmen im Rahmen, keine Meta-Labels oder Mini-Zahlen im HUD, Texte nur aus dem Writers Room bzw. von Georg.
- Kein `npm ci`, `src/private/` nie committen, GPU-Läufe mit `lockf -t 600 /tmp/kfb_gpu.lock` und hartem Zeitlimit, eigene Server beenden, ein Build-Ordner.
- Token-sparsam: Fable nur für Kritik, Auswahl und Briefe; Umsetzung auf Sonnet.

**DETAIL:** Register V-1171 (Global Intent), V-2053 (Critic-Ring), V-2092 (Aqua Critic R2), V-2151 (Katalog wie gedacht), V-2166 (Ride R5). Frühere Kritik: `replies/AQUA_CRITIC_R2/`, `replies/AQUA_10/_privat/kritik_r3/`. Erfassung-Vorbild: `replies/AQUA_10/_privat/erfassung_r2/`. Prüfwerkzeuge: `tools/CRITIC_BLIND_PROMPT.md`, `tools/qa_matrix.r1.json`.
