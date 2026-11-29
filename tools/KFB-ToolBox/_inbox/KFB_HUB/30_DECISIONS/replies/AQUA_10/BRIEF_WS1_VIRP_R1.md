# Briefing WS1 · DocCheck-VirP (IT-Onboarding) auf Basis Aqua MVP1 · R1 (24.11.2026)

**Tier 0:**
1. Basis ist der Tag `aqua-mvp1` (Branch `dc/aquarium-standalone`, georg-doc/KFB-Stunt-Car-Race, Kopf 1f205cc). Lies zuerst `HANDOVER_MVP1.md` im Zweig.
2. Hauptauftrag sind die **Bosse als tanzende Stationen**: Comic Relief, Angriffsziel und zugleich die Points of Interest, an denen die Kapitel der IT-Doku als begehbares Interface erscheinen.
3. Alles entsteht **einmal im Stamm als Modul**. DocCheck-VirP und Aquarium sind dünne Schichten darüber. Aqua übernimmt später die Module aus dem Stamm und mergt keine zweite Kopie (V-2179).

Georgs Wunsch (24.11.): Die Bosse sind zentral fürs Minigame. Neben der Angriffsoption tanzen sie (Comic Relief) und markieren die Stationen, an denen die IT-Dokumentation Kapitel für Kapitel im Spiel gezeigt wird: SVG-Grafiken, Texte und klickbare Inhalte, abgeleitet aus dem interaktiven HTML-Artefakt-Storyboard der IT-Doku. Die übrigen offenen Punkte setzt Fable 5 als Folgeaufträge sauber um, für das DocCheck-Spiel und modular zurückspielbar ins Aquarium.

---

## J0 · Spielkern in den Stamm (Voraussetzung)

`sea-escape/core/` und `sea-escape/kfb/` sind seit Stamm r7 @81ec7ef2 eine eigene Aqua-Kopie (17 Dateien, rund 1200 Zeilen, Liste in `HANDOVER_MVP1.md`). Zuerst in den Stamm heben, damit VirP und Aqua auf demselben Kern sitzen. Erst dann J1 und J2 darauf bauen.
**Fertig, wenn:** `ws1/demos/sea-escape/` im Stamm dem Aqua-Stand entspricht und Aqua mit unveränderten Modulen aus dem Stamm läuft (Prüfung: `tools/pruef/pruef-ride-r5.mjs --probe --q probe=1` ohne Fehler).

## J1 · Bosse als tanzende Stationen (Hauptauftrag)

- Boss → Ortiz → Big Vegas. Start: `ws1/aqua-bosse-r0` und das WSB-Bündel `replies/AQUA_BOSSE_R1` (RETURN_aqua_r1.md). Module im Stamm unter `src/modules/aquaBoss/`, Vertrag `kfb.sea-level/1`.
- **Drei Zustände je Boss:**
  - **Tanzen** (Comic Relief, Leerlauf): Groove aus dem Bestand (`src/life/idleDance.js`, Clips as-is) im Takt von Bubble FM.
  - **Angriff**: beschießt den Fisch; der Fisch kann zurückschlagen (Waffen von WSB später).
  - **Station**: Nähert sich der Fisch friedlich, wird der Boss zum Point of Interest und öffnet das Kapitel (J2).
- Mimik und Licht nach Kanon (Ausdruckstabelle, MENTALMODELL_BRAUEN_AUGEN_R1, Figurenlicht V-386).
**Fertig, wenn:** alle drei Bosse im Meer an festen Stationen stehen, zwischen Tanzen, Angriff und Station wechseln und je ein Kapitel öffnen. Belege als Video je Zustand.

## J2 · Kapitel-Station (Interface-Modul)

- Ein Modul im Stamm, das an einer Station ein Kapitel zeigt: SVG-Grafik, Text und klickbare Inhalte, diegetisch im Spiel (Kit-Tafeln „Aqua HUD“ bzw. DocCheck-Marke), datengetrieben.
- **Datenquelle:** das interaktive HTML-Artefakt-Storyboard der IT-Doku. **Das Storyboard entsteht gerade bei WS1 selbst (Georg 24.11.); J2 liest es, sobald es steht.** Daraus ein JSON je Kapitel (Titel, SVG, Abschnitte, Klickziele) ableiten, nie Inhalte im Code.
- Dasselbe Modul nutzt Aqua für eigene Inhalte (z. B. Story-Seite, A8).
**Fertig, wenn:** ein Kapitel aus dem Storyboard an einer Boss-Station vollständig bedienbar ist, auf Desktop und Handy (Prüfung `tools/pruef/pruef-panel.mjs`, sechs Größen).

## J3 · HUD Handy quer

`pruef-panel.mjs` bei 844×390 meldet sechs Überlappungen: Legende über dem Radio (Auswahl, offene Karte), Radio-Liste und Mixer über dem Startknopf, Statistik- und Ruhmestafel über den Game-Over-Knöpfen.
**Fertig, wenn:** alle sechs Größen grün sind.

## J4 · Interfaces nach Designsystem „Aqua HUD“

Figurenblatt, Startbild, Handy-Treffflächen (≥ 40 px), neue Kit-Bögen K6–K10 einsetzen, großer Spiel-Knopf (Bildauftrag 1600 px), Kit-Lücken (Hinweisleiste, Retina-Fassungen). Designsystem: https://claude.ai/artifact/SWHak2B1DjTq7SHdeXd8c5, Teile in `replies/AQUA_10/hud_kit/`.

## J5 · Story und Texte

Story-Seite (über J2), Falkenstein (Platzhalter, Georg liefert Skript/Video), Abgleich aller Texte im Textbuch (https://claude.ai/artifact/BGpNuC4QZnbYJFhBRLNhcp). Spieltext strikt Englisch, keine Tastennamen.

## J6 · Welt

„Eine Welt“ Schritt 3–4 (`replies/AQUA_10/konzept_eine_welt/KONZEPT_EINE_WELT_R1.md`), weitere Luken 2–6.

## J7 · Mimik- und Licht-Reste

Augen beim Blick von unten zu dunkel (Figurenlicht steht laut Kanon oben); Figurenlicht noch nicht im Körper-Shader des Fischs (die vier Spot-Plätze von `kelp-water.js` belegen die Suchlichter).

## J8 · Hall of Fame

Geteilte Rangliste einmal live im Artefakt mit Anmeldung prüfen.

---

## Rückweg

- Jeder Auftrag liefert Module im Stamm plus eine dünne Schicht für VirP. Aqua übernimmt danach die Module aus dem Stamm und setzt nur seine Schicht (DocCheck-Marke) darauf.
- Je Auftrag eine RETURN-Notiz über WS0 (`comms/ws0-ws1`): Branch, Commit, Prüfläufe, Belege.
- Aqua bleibt bis zur Rückgabe eingefroren (nur Fehlerbehebung). Abstimmung und Reihenfolge legt WS0 fest.
- Look: Material- und Genre-Mix ist gewollt, auch realistisch (V-2178). Es halten zusammen: ein Licht-Rig, das Farbkonzept, ein leichter Claymation-Layer über der eigenen Textur der Quelle und die KFB-Augen. Nichts selbst malen oder bauen.
- Bis Georg entscheidet, was in eine DocCheck-Fassung darf (KFB-Code, gekaufte bzw. private Assets wie die Boss-Körper), nur privat bauen und veröffentlichen.
- Ohne Dropbox: Die verwiesenen Ordner (`replies/AQUA_10/hud_kit`, `konzept_eine_welt`, `replies/AQUA_BOSSE_R1`) liegen im privaten Zweig `design/virp-paket-r1` unter denselben Pfaden.
