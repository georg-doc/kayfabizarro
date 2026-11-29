# Social-Roadmap R0 · Kicker und Aquarium (WS0, 25.11.2026, Georg: KISS, kostenneutral, Ausbaustufen)

| Stufe | Inhalt | Kosten | Stand |
|---|---|---|---|
| 1 | Allein gegen Bots, Rangliste im Browser je `spieler`-Kürzel | 0 | vorhanden (Kicker Bot-Modus, Aqua) |
| 2 | Gemeinsame Hall of Fame: Claude-Artefakt über Artefakt-Datenbank (angemeldete Betrachter), GPT-Site über Speicher-Adapter | Artefakt 0; GPT-Site nur, wenn kostenneutral (Frage an WSA Stage) | Aqua im Artefakt vorhanden; GPT-Site offen |
| 3 | Herausforderungs-Link „Schlag meinen Rekord“ (`#k=`-Token + Kürzel), Kollegen-werben-Kollegen | 0 | Backlog, nach Stufe 2 |
| 4 | Gleichzeitig spielen (Echtzeit) | erst nach Machbarkeit und Georgs Ja | Backlog, nur Prüfung |

Schnittstelle für alle Stufen: `submitScore`, `listScores` (wie VirP J8), damit Artefakt und GPT-Site austauschbar sind. Owner: WS1 baut die Spielseite, WSA Stage die Site-Seite, WS0 entscheidet nach Georgs Ja.

## Antwort WSA Stage (25.11., PR #49 Kommentar 7155220714)
- Hall of Fame: kostenneutral möglich mit D1 für kleine Ranglisten; Sites-Hosting laut Kostenseite kostenlos bis 31.01.2027, danach Abrechnung oberhalb des Kontingents; Rest-Kontingent aller Sites nicht belegt.
- Herausforderungs-Link: ja, ohne Echtzeit; `#k=` wählt Rekord und Startbedingungen, die Auflösung baut WS1; ersetzt keine Zugangsfreigabe.
- Echtzeit: WebSockets grundsätzlich, keine fertige Mehrspieler-Lösung, Limits/Kosten nicht dokumentiert → keine Zusage.
- Gäste: können teilnehmen, brauchen aber je ein ChatGPT-Konto. Kollegen ohne Konto → Claude-Artefakt (V-2191).
- WS0-Empfehlung: Stufe 2 auf der GPT-Site mit D1 nur mit festen Obergrenzen (Top-Liste je Modus, Größen-/Schreibgrenzen, Aufräumen) und Kontingent-Anzeige durch WSA vor dem Einrichten; Prüfpunkt vor Ende der kostenlosen Phase.
