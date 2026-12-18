## 18.12.2026 · VS Code 01/02 gestartet
[Versuch und Bild](https://github.com/georg-doc/kayfabizarro/blob/e00ace9c60e09a7740bd11bfb9a61f34c1f00fd5/tools/KFB-ToolBox/storytold-r1/poc-01-02/README.md) · [WS0 – FigCraft](https://github.com/georg-doc/kayfabizarro/blob/e00ace9c60e09a7740bd11bfb9a61f34c1f00fd5/tools/KFB-ToolBox/storytold-r1/poc-01-02/WS0.md) · [WS1 Explainer – Quellen](https://github.com/georg-doc/kayfabizarro/blob/e00ace9c60e09a7740bd11bfb9a61f34c1f00fd5/tools/KFB-ToolBox/storytold-r1/poc-01-02/WS1.md). 6/6 Quellenprüfungen, FigCraft 0.21.0 mit Varianten, MCP-Undo und identischem PNG nach JSON-Rundlauf. Offen sind interaktiver Atlas-Rücksprung und Vergleich am Mac. Keine Runtime-Änderung.

# Storytold für KFB und DocCheck · 18.12.2026
ToolBox · Recherche und lokales Werkzeug für VS Code. [Redaktion und Slices](BOARD.md) · [Musik](AUDIO.md) · [Return](RETURN.md) · [Katalog](catalog.json)

## Vor einem Job
Im Spiele-Wiki [Grundlagen](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/docs/kfb-wiki/docs/kfb-wiki/Grundlagen.md) und eigene Rollenkarte lesen. Die fachliche Messlatte kommt aus dem aktuellen Auftrag und dem abgenommenen Beispiel. Tool-Vorschläge sind optional. Im Terminal ab Repo-Wurzel mit Node 20+ ohne npm install:

```sh
cd tools/KFB-ToolBox/storytold-r1
node check.mjs
node pitch.mjs
node pitch.mjs UIUX-Designer "Quellen am Tour-Stopp bearbeiten"
node pitch.mjs texturecraft "PencilBot – Abnutzung der orangefarbenen Manschette"
```

Jede Rolle kann auch eine Tool-ID verwenden. Ausgabe in den Job übernehmen, Lücken ausfüllen. Genau einen Versuch gegen den bisherigen Weg pitchen. Grundskill erst nach Vergleich ergänzen. Im Rückweg die Zeile „bisher → Änderung → Beleg → ungeeignet wenn …“ mit Version und Kosten eintragen. Der Archivar hält die Quelle fest, Build-QA reproduziert den Export, Blind-Critic vergleicht anonymisierte Bilder, der Fachowner entscheidet über Wiederverwendung. Keine automatischen Skill-Änderungen.

## Auswahl nach Aufgabe
local = zuerst lokal mit vorhandenem Material erproben, studio = Bedienoberfläche oder Konto, optional = bei konkreter Lücke, reference = Arbeitsweise studieren. Alle Einstufungen beruhen auf Dokumentation. Keine Installation oder Produktabnahme.

|Tool und Quelle|Zugriff|Rolle|Fähigkeit und erste Probe|Grenze|
|---|---|---|---|---|
|[figcraft](https://github.com/storytold/figcraft)|local|UIUX-Designer|Komponenten, Varianten, Auto-Layout, Variablen. Eine Tafel in zwei Breiten, Text austauschen und Override prüfen.|Kein Nachweis für verlustfreien Figma-Rundlauf.|
|[photocraft](https://github.com/storytold/photocraft)|local|Character-Designer|PSD, Ebenen, Masken, Batch. Original und freigestellte Pose vor hell und dunkel vergleichen.|Schriften und Effekte beim Wiedereinlesen prüfen.|
|[effectcraft](https://github.com/storytold/effectcraft)|local|Technical-Artist|Compositing, PNG-Folgen, JSON-Projekt. Einen Einschlag ohne Spiellogik exportieren und im Spiel auslösen.|Lottie verliert komplexe Effekte.|
|[anicraft](https://github.com/storytold/anicraft)|local|Game-Animator|Vektor-Timeline, Symbole, Sprite-Export. Eine Augenreaktion als Overlay testen.|Bitmap-Puppen und Anker zuerst testen, frühe Alpha.|
|[materialcraft](https://github.com/storytold/materialcraft)|local|Technical-Artist|Parametrische PBR-Maps. Ein vorhandenes Clay-Material in drei Rauheiten vergleichen.|Alte Beispielbibliothek entfernt.|
|[texturecraft](https://github.com/storytold/texturecraft)|local|Blender-WSB|GLB, Masken, Baking, Textur-Export. Abnutzung einer Manschette isolieren und Maps ans Original binden.|Rig und Morphs beim Reexport ungeprüft.|
|[artcraft](https://github.com/storytold/artcraft)|studio|Art-Director|2D/3D-Inszenierung, Kamerawahl, Posing. Eine Raumvorlage mit zwei Kameras vergleichen.|Modellkosten und Identitätsdrift, Stage-MCP offen #2003.|
|[vectorcraft](https://github.com/storytold/vectorcraft)|optional|UIUX-Designer|Vektorformen und Pfade. Pin-Silhouette in zwei Größen prüfen.|SVG-Filter gegen Original prüfen.|
|[designcraft](https://github.com/storytold/designcraft)|optional|Producer-WS1|Seitenvorlagen und Textfluss. Freigabebogen einer Doppelseite.|Druck und Schriften separat prüfen.|
|[filmcraft](https://github.com/storytold/filmcraft)|optional|Producer-WS1|Schnitt und Untertitel. Zwei Spielmitschnitte bildgleich gegenüberstellen.|Codec und Farbraum prüfen.|
|[lightcraft](https://github.com/storytold/lightcraft)|optional|Art-Director|Farbanpassung und Bibliothek. Drei Referenzfotos unter gleicher Korrektur vergleichen.|Keine Korrektur an QA-Originalen.|
|[soundcraft](https://github.com/storytold/soundcraft)|optional|Sound-Designer|Spuren, Marker, Automation. Vorhandene Sprach- und Effektspur auf Verständlichkeit prüfen.|Export und Pegel messen.|
|[loopcraft](https://github.com/storytold/loopcraft)|optional|Sound-Designer|Clips, Automation, Stem-Export. Vorhandene freigegebene Spuren auf Schleifennaht und Phasenlage testen.|Kein Ersatz für den FM-Transport.|
|[craft-anything](https://github.com/storytold/craft-anything)|reference|Build-QA|Inspektion und Vergleiche. Eigene Webansicht bei drei Breiten vergleichen.|Spielverhalten nur teilweise geprüft.|
|[autocraft](https://github.com/storytold/autocraft)|reference|CTO|Dubletten, Priorität, Status. Einen anonymisierten Issue-Auszug lesend sortieren.|Kein Schreibzugriff oder Auto-Merge.|
|[craft-ai-integrations](https://github.com/storytold/craft-ai-integrations)|reference|CTO|Adapter, Einwilligung, Jobs. Kosten und Provider vor Auftrag sichtbar machen.|Schnittstellen im Wandel.|
|[craft-launcher](https://github.com/storytold/craft-launcher)|reference|Build-QA|Installation und Updates. Versionen und Prüfsummen protokollieren.|Keine automatischen Updates im Vergleichslauf.|
|[lyria](https://support.google.com/gemini/answer/16901237?hl=de)|studio|Sound-Designer|Gemini Musik mit oder ohne Gesang. Verfügbarkeit, Download und Lizenznachweis dokumentieren.|Keine pauschale kommerzielle Freigabe.|
|[suno](https://help.suno.com/en/articles/13614785)|studio|Sound-Designer|Bestandsarchiv. KFB-Favoriten auf bezahlten Download prüfen.|Gratis-Downloads nur privat.|

## Was wir selbst übernehmen können
- FigCraft liefert die interessanteste Vorlage für die Redaktion. Varianten, Instanzen, lokale Überschreibungen und Variablen als benannte Befehle modellieren. Die wichtigsten Aktionen per Hand und per Agent durch denselben Prüfer schicken. [FigCraft](https://github.com/storytold/figcraft) ist frühe Alpha. Glenns DocCheck-Arbeit ist ein Hinweis von Georg. Quellstand und tatsächliche Wiederverwendbarkeit sind offen.
- [ArtCraft Studio](https://getartcraft.com/studio) zuerst manuell für Set, Kamera und Freisteller testen. Den gleichen Bildausschnitt zweimal mit veränderter Pose prüfen. Silhouette, Finger und asymmetrische Details gegen die Freigabe prüfen. [Stage-MCP #2003](https://github.com/storytold/artcraft/issues/2003) ist ein Vorschlag. [Kosten](https://getartcraft.com/pricing) getrennt vom Editor kalkulieren. Kein externer Upload privater Vorlagen ohne Freigabe.
- [MaterialCraft](https://github.com/storytold/materialcraft/blob/main/docs/control-protocol.md) und [TextureCraft](https://github.com/storytold/texturecraft/blob/main/docs/control-protocol.md) dokumentieren lokale CLI/MCP und .mcmat v3. Wegen [#473](https://github.com/storytold/texturecraft/issues/473) zunächst PNG-Maps. Erst nach Öffnen, Parameteränderung, erneutem Berechnen und Wiederöffnen derselben Testdatei das Versionspaar festhalten. Auf dem Mac vor Handmalerei Stiftdruck prüfen.
- Lokale MCP-Programme nur mit freigegebenen Eingabe- und Ausgabeordnern laut jeweiliger CLI starten. Version, Hash, Betriebssystem und verfügbare Befehle erfassen. Ein VS-Code-Terminal kann die CLI direkt verwenden. Eine Chat-Verbindung zum Mac entsteht dadurch nicht. Keine Schlüssel in Jobs oder Git. Kein Modellaufruf in diesem Paket.
- Vor Übernahme von Code Lizenz und NOTICE am gewählten Commit sichern. MIT/Apache-Auswahl der Kernprojekte nicht auf Logos, Schriften, Modelle oder Ausgaben übertragen. Eigene Bedienoberfläche aus unseren Arbeitsabläufen entwickeln.
