# KFB · HUD-Exploration R1 · Briefing für einen Web-Chat mit Bilderstellung (WS0, 28.11.2026, Georg)

**Anhängen:** ein Spielbild als Hintergrund (FrizzleBob im schwarzen Anzug vor dem bunten Boden). Optional einen Screenshot des heutigen HUDs als Negativbeispiel.

## 1 · Worum es geht
Kayfabizarro (KFB) ist ein Browser-Spiel (three.js), ein Cartoon-Open-World-Abenteuer zum Comic-Kartenspiel. Die Hauptfigur ist FrizzleBob, ein gelber Knetfiguren-Hase mit großen Cartoon-Augen. Die Welt hat einen sehr bunten Boden mit geschwungenen Farbbändern in Lila, Grün, Orange und Blau, Knetfiguren, gemalte Himmel mit Planeten, Low-Poly-Bäume, Fahrzeuge, ein Jetpack und Bubble FM als Radio. Gespielt wird am Desktop und am Handy im Querformat.

**Problem heute:** Das HUD (Papier- bzw. Washi-Look mit 3D-Icons) ist massiv, klobig und invasiv. Auf dem bunten Boden ist das Bild kaum noch lesbar. Zwei frühere Versuche mit „Chrome“ und „Holo“ sind gescheitert und sollen **nicht** wiederholt werden.

**Ziel:** eine offene Exploration, kein fertiges Design. Wir suchen ein HUD, das zurücktritt, auf dem bunten Untergrund lesbar bleibt, nicht klobig wirkt und trotzdem nach KFB aussieht: verspielt, cartoonig, absurd, aber aufgeräumt.

## 2 · Schritt 1 · Recherche (zuerst, vor jedem Bild)
Suche frei nutzbare UI-Kits, Icon-Sets und HUD-Referenzen, die zu KFB passen könnten:
- **Freie UI- bzw. HUD-Kits und Icon-Sets** mit klarer Lizenz (CC0, MIT, CC BY), zum Beispiel Kenney UI Packs und Game Icons, game-icons.net, Lucide, Phosphor, Tabler oder andere. Je Fund: Link, Lizenz, Stil in einem Satz, was davon für KFB taugt.
- **HUD-Vorbilder aus Spielen** mit ähnlichem Problem (bunte, lebendige Welt, Cartoon-Look, zurückhaltendes HUD). Zum Beispiel Splatoon, Fall Guys, Sea of Thieves (diegetisch), Hi-Fi Rush, A Short Hike, Ratchet & Clank, Mario Kart, Rocket League, Tiny Glade, Zelda TotK, Jusant. Je Vorbild: Was löst es gut, was können wir übernehmen?
- **Lösungsmuster für Lesbarkeit auf buntem Grund:** Kontur und Schatten, gefüllte Plaketten, Negativraum, diegetische Elemente, kontextabhängiges Ein- und Ausblenden.

**Ergebnis Schritt 1:** eine kurze Tabelle (Fund, Link, Lizenz, Nutzen für KFB) und daraus 5–6 Richtungsideen in je einem Satz.

## 3 · Schritt 2 · Exploration in Bildern
**5–6 deutlich verschiedene Richtungen**, jede mit eigener Idee: Formensprache, Material, Farbe, Typografie und wie das HUD mit der Welt umgeht. Mutige und diegetische Ansätze sind ausdrücklich erwünscht, etwa Sticker, Stempel, Comic-Panel-Kanten, Spielkarten-Ecken, Knete minimal, Kreide, Siebdruck oder Lichtschrift im Raum. Nicht: Chrome, Holo-Glas, Neon-Cyberpunk, dicke Papierrahmen.

**Alle Richtungen zeigen denselben Moment** über dem angehängten Spielbild: Gehen, Waffe aktiv, ein Interagieren in Reichweite, Radio läuft. Je Richtung zwei Bilder: Desktop (16:9) und Handy quer (844 × 390, Daumenbereiche beachten).

**Pflicht in jeder Richtung (Funktion, nicht Stil):**
| Element | Platz |
|---|---|
| Spieler-Porträt mit Lebensleiste (grün nach rot) | oben links |
| Almanach (Kartenstapel mit Zähler), darunter der Zielhinweis (Richtung, Name, Entfernung) | oben links |
| Fluff-Leiste (sechs Sorten mit Zahl, Summe), Leben daneben | oben Mitte |
| Bubble FM Radio: Core-Feature, prominent und vollwertig (Sender, Titel, Play/Pause, Weiter, Playlist, Ton) | oben rechts |
| Zahnrad (Einstellungen) | oben rechts |
| Kompass bzw. Minikarte (öffnet Sprungziele) | oben rechts |
| Aktionsleiste mit 2–6 Knöpfen nach WoW-Logik: Primär, Sekundär, Fortbewegung, Bewegung, Kontext, Interagieren (Taste I). Feste Plätze, Tastenhinweis, Abklingzeit, Ladungen; leere Plätze blenden aus. Die zwei Fäuste als Bild, wenn keine Waffe gewählt ist | Desktop unten Mitte, Handy als Daumenbogen unten rechts |
| Rucksack | unten links |
| Tacho (nur beim Fahren bzw. Fliegen; ein Zusatzbild reicht) | rechts |

**Für alle gilt:** Das HUD tritt zurück, ist auf dem bunten Boden lesbar und nicht klobig, die Elemente überlappen nicht, und alles wirkt wie aus einem Guss. Flyouts und große Fenster (Almanach, Rucksack, Einstellungen) noch nicht ausarbeiten.

## 4 · Abgabe
1. Recherche-Tabelle und Richtungsideen.
2. Je Richtung zwei Bilder (Desktop, Handy quer), mit dem Namen der Richtung und einem Satz zur Idee: Was macht sie anders?
3. Am Ende eine Übersicht aller Richtungen nebeneinander und deine Empfehlung mit Begründung.

Georg wählt danach eine oder zwei Richtungen. Daraus entsteht der Bauauftrag (Claude Design bzw. WS0). Bilder bitte nummerieren (R1-A-Desktop, R1-A-Handy …).
