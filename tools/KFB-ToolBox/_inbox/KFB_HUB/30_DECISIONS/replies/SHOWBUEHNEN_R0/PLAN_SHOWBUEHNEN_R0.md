# Showbühnen R0 · Plan (WS0, 25.11.2026, Georg)

**Georgs Wunsch:**
- Ein Satz modularer Showbühnen bzw. Scenelets. Jede läuft als Minigame-Instanz und als Zufallsbegegnung zum Zuschauen und Mitmachen.
- Konfigurierbar im God-Modus über den Aktions-Knopf: Figuren, Teams, Modi, Bot-Modus.
- Erste Bühnen: Fußball, Schach, Boxen bzw. Wrestling, Domino-Ketten.

## Gemeinsames Gerüst (einmal bauen, alle nutzen)
- **Bühnen-Vertrag `kfb.buehne/1`:**
  - Ort: setzbar im Gelände, im Infinite Room oder in der Kampfbühne;
  - Boden: Karte, HyperNorm oder fest;
  - Besetzung aus dem Charakter-SSOT;
  - Modus und Bot-Steuerung;
  - Kamera-Presets nach belegVideo;
  - Licht über den Figurenlicht-Spot (R3);
  - Ton über den Audio-Host und das Radio.
- **God-Modus:** ein Panel je Bühne über denselben Aktions-Knopf: Besetzung zusammenstellen, Modus wählen, Start und Stopp, Zeitraffer.
- **Zufallsbegegnung:** WFC-Platz wie beim Disco-Diorama; Sprungziel im God-Modus.
- **Eigenleben:** NPCs dürfen eine Bühne als L6-Sozial-Aktivität aufsuchen (Fußball, Raufen).

## Die Bühnen
| Bühne | Basis im Bestand | Owner (Vorschlag) | Chancen | Risiken |
|---|---|---|---|---|
| **Fußball** | Kicker `ws1/kicker-r1`: Regeln, Bots, Flitsch, Kleber, Radio | WS1 (N-318) | fast fertig, Bots und Modi da | Häuser und Diorama sind zu schwer: nur Karte, Bande, Tore; Ladezeit |
| **Boxen/Wrestling** | Kampfbühne `buehne=r1` mit Ring; Mixamo-Kampfclips (233 auf Ortiz, Kampf 106), Treffer-Kette im Rezept-Format, Kaskaden, Hit-Stop | WS0 + WSB (Clips) | Prüfstand für Boss-Moves und Nahkampf; Show sofort sichtbar | Paar-Choreografie (Reaktion passt zum Schlag), Clipping zwischen zwei Körpern, nicht repetitiv → Kampf-Rezept wie danceChoreo |
| **Schach** | Kayfabian-Figuren als Charaktere, Patchwork-Stoff (Patchworld-Skin), Glas nur im einen Licht-Rig | WSA Work | berühmte Partien als PGN mit offener Engine bzw. Parser (z. B. chess.js) und Tutorial | gläserne Figuren brauchen sauberen Glas-Shader ohne zweites Rig; Figurensatz muss frei und schön sein (Suche) |
| **Domino** | Dominosteine aus V-1666 (Deckung im HN-Viertel), Zerstörung bzw. Physik (Rapier), WFC-Muster | WSA Patch | Schlangenmuster aus Seeds, Umschießen und Anfahren, Kettenreaktion als Show | Physik mit vielen Körpern kostet; Schlafen und Wecken der Körper nötig |

## Reihenfolge (Vorschlag)
1. Fußball als Modul (läuft bei WS1).
2. Boxen: Mixamo-Paar (Big Vegas gegen Ortiz) im Ring der Kampfbühne, Bot-Modus, Kampf-Rezept. Zuerst nur anschauen.
3. Gemeinsames God-Modus-Panel aus 1 und 2 ableiten (nicht vorher erfinden).
4. Schach (WSA Work): Inventur Figuren, Brett im Patchwork-Look, PGN-Wiedergabe, dann Tutorial.
5. Domino (WSA Patch): mit dem Voxel-Baukasten zusammendenken (gleiche Zerstörung).

## Offene Fragen an Georg (Hub, wenn es so weit ist)
- Boxen oder Wrestling zuerst? Vorschlag: Boxen, weil die Clips da sind.
- Schach: echte Kasparow-Partien und berühmte Züge als Daten (PGN ist frei), dazu Musik aus unserem Radio.
