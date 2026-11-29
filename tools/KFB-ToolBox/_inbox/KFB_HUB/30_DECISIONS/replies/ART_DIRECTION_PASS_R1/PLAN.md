# Art-Direction-Pass R1 · Plan und Modellwahl (WS0, 28.11.2026, Georg)

Bezug: Hub p35 (LOOK+PFAD), V-2409, Issue #158 (World of Oldcraft). Build Kit gelesen: `~/kfb-ws0/_src/oldcraft-buildkit/` (nur Text, nichts ausgeführt).

## 1 · Modellwahl je Rolle

| Rolle | Modell | Stufe | Warum |
|---|---|---|---|
| **Zielbilder** (Bild aus Spiel-Still verbessern) | ChatGPT Images 2.5 in Georgs ChatGPT, Skill `kfb-art-direction` | Denkmodus an | Einzige Station mit Bildgenerierung. Bearbeitet echte Spiel-Stills, statt frei zu erfinden. |
| **AD-Urteil und Plan** (eine geschlossene Phase) | Claude Fable 5.2 | `high` (nicht `xhigh`/`max`) | Stärkstes Modell für Bildurteil und lange Planung. Laut Anthropic bringt mehr als `high` bei Fable 5.2 nur ungleichmäßige Gewinne. Eigene Sitzung WS-AD, ein Auftrag, danach zurück zu Opus (Memory: Fable nur in großen geschlossenen Phasen). |
| **Integration, Läufer, Kameras** | Claude Opus 5.5 (WS0) | `high` | Kostet die Hälfte von Fable und reicht für Code und Messung. |
| **Blinder Kritiker** (Bau gegen Zielbild) | Claude Sonnet 5.5, frischer Kontext | `high` | Kommt es auf Unabhängigkeit an, ist ein frischer Kontext wichtiger als Spitzenleistung. Ein Kritiker je Runde. |
| **Umsetzung** | Bestehende Owner: WSA World/Rooms/Kickoff/Racer, WSB Licht, Claude Design HUD | – | Kein neuer Owner, keine zweite Licht- oder Gelände-Quelle. |

**Grobe Kosten (API-Preise, je Runde):**
- Fable 5.2 kostet 8 $ je Mio. Eingabe- und 40 $ je Mio. Ausgabe-Tokens. Bei etwa 40 Stills, den Kanon-Texten und rund 30.000 Tokens Plan landet eine Runde bei etwa 3–4 $.
- Opus 5.5 kostet 4/20 $, Sonnet 5.5 kostet 2/10 $.
- Im Max-Plan zählt das als Kontingent: Fable verbraucht es ungefähr doppelt so schnell wie Opus. Deshalb gibt es genau eine Fable-Phase je Pass.

## 2 · Ablauf (vier Schritte, eine Runde)

1. **Feste Kameras (WS0, Opus).**
   - Vier Welt-Kameras: Startzone-Totale, Fahrkamera 12°, Kicker-Arena, MiB-Turm-Platz.
   - Dazu je Bühne eine Story-Kamera: Kicker, Aquarium, Racer-Parcours, Arena, HUD am Desktop, HUD am Handy quer.
   - Die Kameras werden nie verschoben, neue Bühnen bekommen neue Kameras (Oldcraft §18).
   - Ein Aufruf im Szenario-Läufer erstellt alle Stills mit Hash `slice`, ein Licht-Rig und FB mit Augen.
2. **AD-Phase (WS-AD, Fable 5.2).** Eingabe:
   - die Stills,
   - der Kanon: CANON_3D, die drei Ebenen (V-1171), Palette, ein Licht-Rig (V-385), Kartenregeln,
   - die WSB-Licht-Rezepte,
   - Georgs Referenzen.

   Ausgabe:
   - `STYLE_BIBLE.md`: eine Seite mit Bildankern;
   - je Bühne die drei schlimmsten Mängel mit Owner;
   - je Mangel ein Zielbild-Auftrag für ChatGPT;
   - Baureihenfolge.

   Vor neuen Features werden zuerst Mängel behoben.
3. **Zielbilder (Georg in ChatGPT).** Jeder Auftrag geht als AD-Paket an Georg (`kfb-ad-package`, Ordner reinziehen, PASS/TUNE/FAIL). Georg sieht nur Bilder, keine Zahlen.
4. **Bau und Abnahme.**
   - Die Owner bauen nach dem Zielbild.
   - Danach erstellt WS0 dieselben Kamera-Stills neu.
   - Der Sonnet-Kritiker vergleicht blind mit dem Zielbild.
   - Georg bekommt nur, was bestanden hat: als Hub-Karte vorher/nachher, Bewegung als Video.

## 3 · Golden Path (läuft in jeder Runde mit)

- **Ablauf:** Start → laufen → Karte finden → Jetpack → Wagen → Kicker-Sprung → zurück. Das ist ein Szenario im Läufer.
- **Prüfung nach jeder größeren Integration:** alle Programme linken, 0 Konsolenfehler, Bildzeit Desktop und Handy.
- **Bricht der Pfad** und ist der Fix nicht offensichtlich, wird zurückgenommen und neu eingereiht (Oldcraft §5).

## 4 · Aus dem Oldcraft-Kit übernommen

- **Statuswörter in jedem Bericht:**
  - *gebaut*;
  - *geprüft*: Läufer oder Kritiker hat es im Spiel bestätigt;
  - *wartet auf Georg*: Standard für alles Sichtbare.
- **Fester Bildanker:** Style-Bible plus `approved/`-Ordner mit freigegebenen Zielbildern. Jeder Auftrag verweist darauf, statt Stil neu zu beschreiben.
- **Kritiker-Format:** je Bereich Note 1–10 gegen den Anker, dazu die drei schlimmsten Mängel.

## 5 · Bewusst nicht übernommen

- Stop-Hook, der das Beenden der Sitzung blockiert (verbrennt Tokens).
- `--dangerously-skip-permissions`.
- Bezahl-Generatoren fal.ai und Higgsfield (nur mit Georgs Ja).
- Unity-spezifische Teile.

## 5a · Aquarium: eigener Pass später (WS0-Empfehlung 28.11.)
Das Aquarium ist noch nicht im Spiel-Stamm. Es liegt als eigenständige Site vor (`dc/aquarium-standalone`, WS1-Paket offen), im Stamm ist nur seine Radio-Haut. Es hat bereits eine eigene AD-Strecke (AQUA_10, kfb-ad-package). Darum nicht in diesen Pass. Sobald es im Stamm ist, bekommt es einen eigenen Lauf: dieselbe Style-Bible, eine eigene feste Kamera, Zielbilder über die vorhandene AD-Strecke.

## 6 · Reihenfolge

1. **Jetzt (WS0):** Kamera-Szenario und Golden-Path-Szenario bauen, erste Vorher-Stills.
2. **Danach:** Auftrag an WS-AD (Fable 5.2, `high`), wenn Licht R2 von WSB, HUD v1 und Polybäume R1 vorliegen. Den Start gibt Georg im Hub.
3. **Dann:** AD-Pakete an Georg, Bau über die Owner, Abnahme.

## Nachtrag 29.11. · Georg q952 und q954 (offen)
- **Umfang des ersten Laufs (q952):** Welt (Startzone, Fahrkamera 12°, Kicker, MiB-Platz); Gelände im Stamm heute gegen Patchworld-Boden; Weltboden-Spender von WSA World (Patch Car, Patch Terrain), sobald deren R2 zurück ist; Gelände und Bühnen von Racer, Kickoff und Rooms über deren feste Kameras.
- **Georgs Notiz zu q952:** Der Art Director soll auch eigene AAA-Designs und In-Game-Demos entwickeln; Cel-Shading und andere Shader (z. B. von patch.gg) kommen als Design-Ebene in Frage. Umsetzung: Der AD liefert Zielbild und Beschreibung je Ebene; WS0 bzw. der Owner baut sie als Schalter ins Spiel; Vergleich aus denselben festen Kameras.
- **Rolle Art Director (q954, offen):** Vorschlag WS0: ChatGPT Work als dauerhafter Art Director (einzige Station mit Bildgenerierung); die Fable-Phase entfällt dann. Bedingungen siehe q954.
