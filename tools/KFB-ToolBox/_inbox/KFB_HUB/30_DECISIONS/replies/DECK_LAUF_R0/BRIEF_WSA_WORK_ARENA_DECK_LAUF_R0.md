# Brief an den WSA-Work-Chat der Combat Arena (Repo georg-doc/KFB-Combat-Arena) · Deck-Lauf R0: Inventur und Module (WS0, 25.11.2026, Georg)

**Tier 0 (Prime Directive, Register V-2194):** erst Mentalmodell, dann messen, dann use what works.
1. Georg will die Karten-Arena als Spielmodus „Deck-Lauf“ ins Spiel holen: Eine Karte ist ein Level (in der Regel drei Monster oder ein Bosskampf), ein Deck ist ein ganzer Lauf.
2. Diese Runde ist **Inventur und Herauslösen von Modulen**, kein Einbau. Den Einbau ins Spiel (`game/integration-r2`, React/three.js) macht WS0, im Starthub links vom MiB-Turm, nachgeladen erst beim Betreten.
3. Merges im Arena-Repo entscheidet Georg.

---

**Schritt 1 · Inventur (Tabelle, keine Prosa):** Beide Fassungen gegen den Stamm stellen.
- **Fassung A:** die Claude-Design-Seite https://kfb-combat-arena.pages.dev („v5a Props & Play“: Karte als Spielfeld, Ring und FrizzleBob aus v1, Gegner, Zensur-Tusche mit Spucken, Flut und Ink-Death, Kartenhimmel).
- **Fassung B:** deine WSA-Linie, PR #23 → #24 (`wsa/toysoldier-r3c-playable-2026-10-20`) mit gemergtem #27 (K10-Waffenfamilien) und #28 (Bogen `Death_B`), dazu #25 (vier eigenständige Module: Waffenprofil-Prüfer, Mündungs-Adapter, Teilnehmer-Hit-Stop, Monster-Tabelle) und #26 (Dark-Fluffer-Spender).
- **Stamm (nur lesen):** Kampf- und Effektbühne (`buehne=r1`, Waffenkammer, Puppen, Kameras, Schalter `vitrine=r1`), Treffer-Kette im Rezept-Format (`core/rezept.js`, `data/choreo`), FrizzleBob-Kanon, KayKit-Augen, ein Licht-Rig, Kartenwelt-Saaten `src/data/kartenwelt/` (`kfb.kartenwelt/1`).
- Je Baustein eine Zeile: was er kann, wo er liegt (Commit/Datei), ob der Stamm das schon hat, Empfehlung **übernehmen / Stamm behalten / weglassen**, Abhängigkeiten.

**Schritt 2 · Mentalmodell Deck-Lauf (höchstens 1 Seite):** Wie läuft ein Level ab (Start, Gegner setzen, Sieg, Niederlage, nächste Karte)? Woher kommt der Inhalt eines Levels? Use what works: Er kommt aus der Kartenwelt-Saat der Karte (Themen, Objekte, Atmosphäre), nicht aus einem zweiten Generator. Was braucht ein Bosskampf zusätzlich?

**Schritt 3 · Module herauslösen:** Nur die Bausteine mit „übernehmen“, als eigenständige ES-Module wie in #25: Eingang, Ausgang, Grenzen, Vertragstests ohne DOM und ohne Arena-Wirt. Ein Besitzer je System; die Spielfigur bewegt weiter nur die Spielsteuerung des Stamms.

**FERTIG:**
1. Zweig `wsa/deck-lauf-r0` im Arena-Repo mit `INVENTUR_DECK_LAUF_R0.md` (Tabelle), `MENTALMODELL_DECK_LAUF_R0.md` und den Modulen samt Tests.
2. Kurze Antwort an WS0: Zweig, Commit, Anzahl Module, offene Punkte, was Georg mergen soll.

**GRENZEN:**
- Keine Kauf-Assets ins Repo, keine öffentliche Vorschau mit Kauf-Assets.
- Kein Einbau in den Stamm, kein Deploy.
- Soldaten bleiben aus dem Standard (Start schlank, V-2193).
- Keine erfundenen Regeln oder Texte; Karteninhalte nur aus `src/data/cards.json` und den Saaten.
