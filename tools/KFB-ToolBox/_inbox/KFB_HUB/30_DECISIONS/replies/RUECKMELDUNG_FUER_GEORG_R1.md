# Rückmeldung für Georg · Pflichtblock jeder Stations-Antwort (WS0, 27.11.2026, Georg)

**Georg 27.11.:** Nach jeder WSA-Antwort hänge ich in der Luft. Ich weiß nicht, was veröffentlicht wurde, wer was macht und wie es weitergeht. Zeilen wie „Version 4 ist live, Korrektur in Arbeit“ ohne Zusammenhang kosten Nachfragen und Tokens.

**Regel:** Jede Antwort einer Station (WSA-Chats, WS1, WSB, Claude Design) an Georg beginnt mit diesem Block, vor allen Details. Klartext, keine Commit-Nummern, keine Fachwörter. Jede Zeile ist ausgefüllt; wo nichts zu sagen ist, steht „nichts“.

```text
FÜR GEORG
1. Was ist jetzt anders: <ein Satz, was man sieht oder spielen kann>
2. Wo: <Link zur Seite bzw. „nur intern, noch nicht veröffentlicht“>
3. Veröffentlicht: <ja, Version N, von mir selbst | nein, weil … | braucht WSA Stage>
4. Wer macht als Nächstes was: <Station + Aufgabe, z. B. „Regellabor-Chat tauscht den Turm, meldet sich mit Bild“>
5. Was Georg tun muss: <nichts | genau ein Schritt: Datei/Text an Chat X geben, Hub-Karte beantworten …>
```

Danach folgt der Teil für WS0 (Zweig, Commit, Prüfungen, Belege).

**Weiterleiten statt selbst machen:** Gibt ein Chat einen Auftrag an einen anderen Chat weiter, nennt Zeile 4 diesen Chat beim Namen und sagt, wann und wie er sich meldet.

**Veröffentlichen:** Zeile 3 sagt immer, ob der Chat selbst veröffentlichen kann. Kann er es nicht, nennt er, wer es tut (WSA Stage), und WS0 legt den Auftrag dafür bereit.

**Prüfung:** `tools/brief_gate.py` blockt jeden Auftrag an eine Station, der diese Datei nicht nennt.
