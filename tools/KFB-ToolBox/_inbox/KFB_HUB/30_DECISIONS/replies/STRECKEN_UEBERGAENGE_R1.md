# Übergänge und Einmündungen R1 · Straße ↔ Strecke (V-2463, Konzept)

PFAD: Stamm › 11b Fahren + 3 Szene und Welt (Straßennetz) + 3a Spenderszenen + 4 Belege

## FÜR GEORG
- **Was jetzt falsch ist:** Die Zufahrt ist eine Netzstraße, die als Sackgasse vor der Strecke endet. Deshalb gibt es ein Zebra, auslaufende Linien und einen Grasstreifen vor der Bande, und die Bande hat eine offene Lücke ohne Abschluss (Bild 1, von oben).
- **Regel:** Wo zwei Straßen aufeinandertreffen, steht immer ein gebautes Bauteil aus einem Katalog. Fehlt das Bauteil, baut der Baukasten die Stelle nicht. Nichts wird verblendet oder mit Flecken überdeckt.
- **Drei Bauteile:**
  - **A · Streckentor:** Der Belag wechselt an einer geraden Fuge unter einem Tor. Die Linien der Straße enden mit einer Wartelinie, Bordstein und Bande beginnen mit einem Kopf.
  - **B · Einmündung in die Strecke:** Die Zufahrt mündet schräg ein, mit Keil und Sperrfläche. Die Randlinie wird zur Strichlinie, die Bande endet mit einem Rundkopf an der Nase.
  - **C · Platz-Anschluss am Hafen:** Der Bordstein läuft um die Ecken, die Fahrbahn endet an einem abgesenkten Bord, die Linien enden mit einer Haltelinie.
- **Deine Antwort q978 (Apex-Look auf den Zufahrten):** Das Tor steht direkt hinter dem Kreisel. Ab dort trägt die Zufahrt den Apex-Look und mündet nach B in die Strecke.
- **Frage im Hub:** q979, das Konzept abnehmen (PASS/TUNE/FAIL). Gebaut wird erst danach.

## Mentales Modell
- **Ein Wege-Graph.** Netzstraßen, Zufahrten, Apex-Strecken und eigene Strecken sind Strecken desselben Graphen. Jede Strecke hat eine Familie (TOWN, COUNTRY, APEX …) und einen Skin (V-145).
- **Treffpunkte sind Knoten.** Treffen zwei Strecken aufeinander, steht dort ein Knoten oder ein Übergang aus dem Katalog. Das ist der Grundsatz des Track Core: „a missing transition is an error, never a silent blend“ (track-core.mjs:790; RKIT R3, Georg 08.10.).
- **Kein Ende ohne Kopf.** Eine Bande endet mit einem Bandenkopf, ein Bordstein mit einem Bordkopf, ein Bankett mit einem Bankett-Ende. So steht es schon im Track Core als `edge_end` (`bande_head`, `kerb_head`, `verge_end`, track-core.mjs:1345, 1559). Bisher zeichnet das niemand.
- **Belagwechsel nur an einer gebauten Linie.** Erlaubt sind eine gerade Fuge, ein Tor oder ein abgesenkter Bord. Nicht erlaubt sind Flecken, Alpha-Verläufe oder Punktmuster. Das Fleckenverfahren aus Joyride (Knetflecken) wird hier ausdrücklich nicht übernommen.
- **Linien enden vor dem Knoten.** Sie enden an einer Warte- oder Haltelinie, oder die Randlinie geht über der Einmündung in eine Strichlinie über. Die Sackgassen-Regel (Zebra vor dem Ende, Linien laufen weiter) gilt nur für echte Sackgassen.
- **Ein Körper.** Gelände und Fahrbahn bilden an der Nahtstelle eine durchgehende Fläche. Zwischen Straßenende und Strecke bleibt kein Gras- oder Erdstreifen.

## Bestand, auf dem gebaut wird
| Baustein | Wo | Stand |
| --- | --- | --- |
| Übergangskatalog, Familien, Fehler bei fehlendem Übergang | Track Core 0.16.10 `TRANSITION_CATALOGUE`, `transitionEntry` | vorhanden; Welt ↔ Rennen verlangt das Tor B6 |
| Streckentor B6 „Bänder wechseln an einer Torlinie, dort beginnt der Rennbordstein“ | RKIT_R3_UEBERGANGS_KONZEPT (Katalog B6, P2) | nur beschrieben, nicht gebaut |
| Einmündung/Ausfahrt mit Keil, Sperrfläche und U-Nase aus Bande | Track Core EXIT/ENTRY (track-core.mjs:1148–1290), Renderer stream-to-three v5 | vorhanden, bisher nur innerhalb einer Familie |
| Kopf-Formen `bande_head`, `kerb_head`, `verge_end`, Rundnase | Track Core `edgeEndsOf`, ROUND_END | Daten vorhanden, kein Renderer |
| Linienenden, Warte- und Haltelinien | Track Core JUNCTION, Joyride M2-Markierungen | vorhanden |
| Apex-Look für beliebige Mittellinien | src/world/apex/apexRoad.js `buildStreckenSkin` | vorhanden (V-2462) |

## Bauteile
- **A · Streckentor (B6)**
  - Steht auf einer Geraden direkt hinter dem Kreiselarm.
  - Hat eine gerade Querfuge als Torlinie und ein Tor im KFB-Look (zwei Pfosten mit Querträger).
  - Vor der Fuge enden die Linien der Straße mit einer Wartelinie, Bord und Gehweg enden mit Bordköpfen.
  - Hinter der Fuge liegen Apex-Asphalt, Kerbs und Bande. Die Bande beginnt mit einem Bandenkopf.
  - Das Gelände ist an der Fuge eben.
- **B · Einmündung in die Strecke**
  - Die Zufahrt läuft tangential auf die Strecke zu. Auf der Strecke ist sie ein Beschleunigungsstreifen mit Keil, nach der Track-Core-Bauart EXIT/ENTRY.
  - Zwischen Strecke und Zufahrt liegt eine Sperrfläche.
  - Die Randlinie der Strecke wird über der Einmündung zur Strichlinie.
  - Die Streckenbande endet an der Nase mit einem Rundkopf. Die äußere Bande der Zufahrt läuft am Keil entlang in die Streckenbande ein, ohne Lücke.
- **C · Platz-Anschluss (Hafen-Kai)**
  - Der Bordstein läuft mit Radius um beide Ecken.
  - Die Fahrbahn endet an einem abgesenkten Bord entlang der Kaikante.
  - Die Linien enden mit einer Haltelinie.

## Bau nach Abnahme (R1)
1. Apex wird eine Familie im Graphen (`APEX`, Renngröße, Skin = `buildStreckenSkin`). Eigene Strecken und Zufahrten tragen dann die Familie statt des Sonderwegs `f.skin`.
2. B6 kommt als Katalogeintrag `TOWN|APEX` und `COUNTRY|APEX` dazu: nur auf Geraden, harter Wechsel an der Torlinie. Der Renderer zeichnet Fuge, Tor, Bordköpfe, Bandenköpfe und die Wartelinie.
3. Die Zufahrt wird so gebaut: Kreiselarm, dann B6, dann eine APEX-Strecke, dann die Einmündung nach B in die Apex-Strecke. Für Apex-Strecken baut der Skin das Bauteil B selbst (Bandenlücke mit Nase, Strichlinie, Sperrfläche, Keilfläche).
4. Zufahrten mit Anschluss sind keine Sackgassen mehr (`ends`). Zebra und Linienauslauf fallen damit weg.
5. Am Hafen gilt C an der Kaikante.
6. Kopf-Renderer für `bande_head` und `kerb_head`, gemeinsam für Netz und Apex.
7. Belege: je Bauteil ein Bild schräg von oben und eines in Augenhöhe, bei Tag, mit beiden Seiten der Naht im Bild (Werkzeug scratch_ws0/luft.mjs).

## Nebenbefunde
- **q976, Querstriche auf dem Kit Ring:** Sie stammen nicht aus dem Original. Das Netz hatte die eigene Strecke ein zweites Mal gezeichnet; das ist seit 06:17 behoben. Das Hub-Bild war älter, nämlich von 06:14. Heute ist der Start sauber.
- **q977:** O-Town bleibt am Flugfeld. Georg merkt an, dass man auf den Bildern kaum Gelände sieht. Künftige Palettenbilder zeigen weit überwiegend Boden.
- **Sterne (Georg 01.12.):** Die Sternkugel lief mit der Spieluhr (Tag in sechs Minuten) und drehte sich etwa 1° pro Sekunde. Jetzt folgt sie höchstens mit 1° pro Minute. Funkeln und Puls sind leiser. Alle drei Links sind neu.
