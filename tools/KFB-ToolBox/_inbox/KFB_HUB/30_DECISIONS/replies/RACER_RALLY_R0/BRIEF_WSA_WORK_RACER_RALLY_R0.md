# Brief an den WSA-Work-Chat des Racers (Repo georg-doc/KFB-Stunt-Car-Race, Racer-Linie) · Racer Rally R0: Rennlogik aus Turbo Kart Rally (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg hat Turbo Kart Rally (github.com/bridge-mind/turbo-kart-rally) selbst als Spender benannt (25.11.). Seine Anweisung vom 25.11. hebt die Spätstellung des Rennstrecken-Baukastens (V-210, V-352) für diesen Auftrag auf. Das Cabrio ist kein Verbot mehr: V-126/V-316 sind durch V-1991 (Boss im Cabrio PASS) und V-2074 („Cabrio und Badewanne reichen“) überholt. Fahrphysik: V-1860 (Patch-Auto) löst V-032/V-313/V-367 ab. Äste: Spiel, Regie, HUD, Text.

```
ABSICHT  Der Spieler fährt mit seinem eigenen Dieselpunk-Wagen ein echtes Rennen gegen KFB-Fahrer (Runden, Platz, Drift-Boost), mitten in unserer Welt; Star sind unsere Wagen und Fahrer.
GENRE    Cartoon-Kart-Racer (Mario Kart, CTR): Countdown, Ideallinie, KI-Gegner, Drift-Mini-Turbo, Platzierung.
OWNER    WSA Work (Racer-Chat), Zweig racer/rally-r0, Spender unverändert in src/vendor/turbo-kart-rally/, Naht = Adapter.
ZIEL     Spender ARCHITECTURE.md + src/ · docs/racer-roadmap-r2/ROADMAP.md · Fahrer-Anschlüsse docs/hartgummi-vehicles-r1/ (FB im Cabrio Skyline, Ork in der Badewanne, Fahrer-Kinetik R3) · Track Core R07 mit J17-Look · Fahrphysik Patch-Auto (V-1860, fahrphysik=patch1).
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Ziel-Bildrate Desktop und Handy) + Belege nur über belegVideo-Presets mit fbKanon vorab.
GRENZEN  Keine zweite Fahrphysik im Betrieb, keine Spender-Optik (Modelle, Strecken-Look, HUD, Audio), keine Kauf-Assets ins öffentliche Repo, kein CDN zur Laufzeit.
         Kein Einbau in den Stamm, kein Deploy; Merges entscheidet WS0 mit Georg.
         Fehlende Streckenteile im Track Core bauen lassen (V-134), nicht im Racer-Zweig erfinden; Road-Kit (RKIT) nur für Stadtstraßen.
```

**DETAIL**
1. **Inventur (Tabelle):** Spender-Module (race, ai, track, kart, items, models, effects, hud, audio) gegen unseren Bestand stellen.
   - Je Modul: was es kann, Abhängigkeiten, three.js-Version (Spender r170, wir r180), Empfehlung **übernehmen / unser Bestand bleibt / weglassen**.
   - Restpotenzial des Spenders als Zeile im Modul-Katalog.
2. **Mentalmodell (1 Seite):**
   - Rennstart in der Welt: mit dem eigenen Wagen zum Start fahren, starten, danach weiterfahren.
   - Adapter Strecken-Schnittstelle zu Track Core: Höhe und Oberfläche, Fortschritt, Ideallinie, Begrenzung, Boost- und Sprungzonen.
   - Die KI gibt nur Eingaben (Gas, Lenkung, Drift) in unsere Physik, wie ein Spieler.
   - Items auf Fluff, KFB-Waffen und Power-ups abbilden, nur benennen.
3. **POC hinter dem neuen englischen Schalter `rally=r0`** (ohne Schalter bildgleich):
   - FB im Cabrio Skyline, Ork in der Badewanne als KI-Gegner.
   - Ein geschlossener Track-Core-Rundkurs im J17-Look.
   - Countdown, drei Runden, Platzierung, Drift-Boost (übertragen auf unsere Physik oder mit ihr verglichen).
4. **HUD und Text:** Runde, Platz und Countdown nur mit Teilen aus dem Washi-Kit (`src/private/70_HUD/washi_r1`, `hudwashi=r1` Standard seit V-2250) an bestehenden Positionen; was fehlt, als „fehlt im Kit“ an WS0, nicht basteln. Die Belegung vorher in HUD_BELEGUNG prüfen. Alle neuen Texte englisch über die Stringtabelle mit Schlüsseln, nichts fest im Code.
5. **Belege:**
   - Fahrkamera 12° bzw. Seite/Front, nie von hinten, im Spiel-Look.
   - Ein kurzes Video von Start bis Ziel einer Runde, dazu ein Standbild der Platzierung.
   - Bildzeit mit und ohne `rally=r0`.
6. **Rückweg an WS0:** Zweig, Commit, Inventur-, Mentalmodell- und Modul-Katalog-Dateien, Tests ohne DOM für Rennverwaltung und Adapter, offene Punkte. DocCheck-Rennen und Kartenstrecken nur als Ausblick im Mentalmodell.
