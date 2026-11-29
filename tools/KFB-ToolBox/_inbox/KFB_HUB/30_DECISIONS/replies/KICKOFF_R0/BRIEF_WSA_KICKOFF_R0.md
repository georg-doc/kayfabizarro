# Brief an den neuen Chat WSA Kickoff (Repo georg-doc/KFB-Stunt-Car-Race) · Kickoff R0: Car-Ball mit unseren Dieselpunk-Wagen (WS0, 26.11.2026, Georg)

**Tier 0 (Prime Directive, V-2194):** erst Mentalmodell, dann messen, dann use what works. Georg hat `blendi/kickoff` (patch.gg/games/blendi/kickoff, Code MIT) selbst als Vorlage benannt und gespielt (26.11.). Es soll als KFB-Fassung auf seiner GPT-Site laufen und zum Kicker und Kayfabe-Ball passen. Gemeinsame Absprachen mit dem Kicker stehen im WS1-Briefing `docs/kicker/KICKOFF_CROSSOVER_R1.md` (Zweig `ws1/kicker-erlebnis-r1`); sie sind verbindlich. Äste: Spiel, Regie, HUD, Text, Ton.

```
ABSICHT  Der Spieler spielt Raketenauto-Fußball mit seinem eigenen KFB-Dieselpunk-Wagen gegen KFB-Bots: Wände hoch, springen, boosten, Tore. Star sind unsere Wagen im Match.
GENRE    Car-Ball (Rocket League), Arcade-Fußball mit Fahrzeugen: Anstoß, Boost-Felder, Tore mit Wiederholung, Bots in Stufen.
OWNER    WSA Kickoff (eigener Chat), Zweig kickoff/r0 im Repo georg-doc/KFB-Stunt-Car-Race, Vorlage unverändert unter src/vendor/kickoff/ (Code MIT, LICENSE und Credit an blendi sichtbar), Naht = Adapter.
ZIEL     Vorlage README + game/src/sim (TypeScript, 120 Schritte/s, ohne DOM) · WS1-Briefing KICKOFF_CROSSOVER_R1.md §3 (Steuerung kfb.controls/1, Bot-Modus, Regelkarten kfb.regelkarte/1, Leinwand, Fluff-Teamfarben) · Wagen-Profil src/data/vehicles/profiles/CAR_TYPE_DIESELPUNK.json (Flammen-Dragster) und die Meshy-Dieselpunk-Wagen im privaten Bestand · Washi-HUD (hudwashi=r1).
FERTIG   Prüfmatrix §5 still bestanden (ein Kritiker, Achsen A–H, Mittel ≥ 8, keine Achse < 7) + Handwerks-Gates (Konsole fehlerfrei, Bildzeit Desktop und Handy, Bot-Simulation in Node als JSON) + Belege über die festen belegVideo-Presets (nie von hinten).
GRENZEN  Simulation der Vorlage bleibt (wiederholbar, fester Schritt), keine zweite Fahrphysik im KFB-Spiel; nur Code (MIT) und CC0-Grafik der Vorlage, sonst unsere Modelle und Geräusche.
         Keine Kauf-/Meshy-Assets ins öffentliche Repo, keine Downloads ohne Georgs Ja, kein Patch-Release und keine Online-Räume ohne Georg.
         Kein Einbau in den Stamm, kein Deploy; Merges und Site entscheidet WS0 mit Georg.
```

**DETAIL**
0. **Absicht spiegeln:** zuerst Absicht und Genre als einen Satz an WS0 zurück, bevor Mentalmodell und POC beginnen.
1. **Inventur (Tabelle):** Module der Vorlage (sim, match, bots, net, render, ui, audio) gegen unseren Bestand stellen: was es kann, Abhängigkeiten, three.js-Version, Empfehlung **übernehmen / unser Bestand bleibt / weglassen**. Online (Patch-Räume) nur benennen.
2. **Mentalmodell (1 Seite):**
   - Wie die Vorlage Auto und Ball rechnet (Wand-Fahren, Doppelsprung, Dodge, Boost-Flug, Drall) und wo unsere Wagen andocken: Kollisionskörper aus dem Wagen-Profil, Optik aus unserem Modell, Werte der Vorlage.
   - Steuerung nach WS1-Briefing §3.1 (Space springen, Shift Boost, Q/E Drift bzw. Luftrolle, C Ballkamera, I Interaktion).
   - Kamera: Ballkamera und freie Kamera der Vorlage; unsere Beleg-Presets für Seite und dreiviertel.
3. **POC hinter dem englischen Schalter `kickoff=r1` (gemeinsamer Name nach Crossover §3.7)** (ohne Schalter bildgleich):
   - Ein Match 1 gegen 1 und 2 gegen 2 mit Bots, FB im Flammen-Dragster, Gegner in weiteren Dieselpunk-Wagen.
   - Arena aus der Vorlage, Farben der Teams aus den sechs Fluff-Farben.
   - Tor, Wiederholung, Anstoß.
4. **HUD und Text:** Washi-Kit `src/private/70_HUD/washi_r1` (Standard `hudwashi=r1`), 1:1, nie über Eigengröße. Spielstand, Zeit und Boost auf denselben Trägern wie im Racer (`rallyhud=lite`: Fuji-Papier für Tempo bzw. Zeit, Zielpapier für Spielstand, echtes Boost-Guthaben). Was dafür fehlt, als „fehlt im Kit“ an WS0, keine neuen Plätze erfinden (HUD_BELEGUNG_R1). Alle neuen Texte englisch über die Stringtabelle, nichts fest im Code. Schiri-Rufe später aus dem Writers Room.
5. **Ton:** Motor über unseren KFB-V8-Weg (Schalter `fahrton=mix`, Standard, V-1864), Ball-, Tor- und Publikumsklänge aus unserem Bestand; was fehlt, als Liste.
6. **Gemeinsam mit dem Kicker (Crossover §3, gilt so):** Zuschauen mit TV-Regie (§3.2); Bot-Simulation in Node als JSON im Format von `tools/kfb-botsim.mjs` des Kickers; Tor-Wiederholung über `leinwand.js` (§3.5); Teamfarben und Teamnamen nach Farbe aus `teams.js` (§3.6); Budget beim späteren Einbau höchstens 2 ms GPU p95 am Desktop (§3.8).
7. **Belege:** Video eines Tors mit Wiederholung (Seite oder dreiviertel), Bot-Simulation über mehrere Matches als JSON (Tore, Ballbesitz, Siegquote je Stufe), Bildzeit Desktop und Handy.
8. **Rückweg an WS0:** Zweig, Commit, Inventur, Mentalmodell, Modul-Katalog, Tests ohne DOM (Simulation, Adapter), offene Punkte. Die spätere Verbindung mit dem Kicker (Regelkarte „Auto-Runde“, Minispiel „Stunt-Car-Ball“ in der Welt) nur als Ausblick.
