# Redaktion für Pinnwand, Tour und Räume
Arbeitsvorschlag im Rahmen von [V-4365](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/docs/kfb-wiki/docs/kfb-wiki/Konzept-Infinite-Canvas-Comicwelt.md), [E-010](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/docs/kfb-wiki/docs/kfb-wiki/Kanaele/Explainer.md) und [Explainer-Übergabe](https://github.com/georg-doc/interactive-explainer/blob/main/docs/UEBERGABE.md). Bestehende Touren sind Markdown-Packs. ix.raum/1 mit WS1 abgleichen, bevor Felder umgesetzt werden. probe.json ist ein synthetischer Test ohne Formatanspruch.

## Ein redaktioneller Durchlauf
Eine Redakteurin markiert im Research Atlas die Passage, die einen Schatten erklärt. Sie zieht die Fundstelle auf „Wessen Schatten?“. Die Vorderseite zeigt das Bild, die Rückseite Behauptung, Beleg und offene Frage. In der Tour folgt „Die Lampe drehen“. Für Plato’s Dungeon Raid darf derselbe zweite Beat schon über eine Seitentür erreichbar sein. Eine andere Reihenfolge im Vortrag verschiebt keine Tür. Ein Klick auf die Quelle öffnet genau den Absatz. Zurück stellt Stopp, Markierung, Zoom und bei laufendem Ton die pausierte Abspielstelle wieder her. Wird die Quelle ersetzt, zeigt nur der betroffene Beat den Prüfbedarf und einen Vergleich der Versionen.

|Modus|Was verändert wird|Was stabil bleibt|
|---|---|---|
|Papier / Redaktion|Karten verschieben, gruppieren, Fäden typisieren, Quelle per Auswahl anheften|Stopp-ID und Aussage|
|Tour|Reihenfolge, Sprechertext, Fokus, Exkurs und Rückkehr|Raumverbindungen|
|Plato|Start, Türen, Begegnungen, Pflichtziele, Seed und Loot-Verweis|Tour und Quellen|
|3D-Pinnwand|Tiefe, Drehung, Vorder-/Rückseite, wechselnde Hintergrundszene|Lesereihenfolge und Daten|
|Infinite Rooms|Raumrolle, Wandplatz und Einstieg über Generatorvorgaben|Semantische Adresse|
|Abnahme|Kommentar am Element, Vergleich und Entscheidung pro Revision|Letzte freigegebene Fassung|

Papier ist ein wählbarer Arbeitsmodus. Aus der Ferne nur Kapitel und Verbindungen, beim Heranzoomen Tafeln und Quellen. Auswahl öffnet einen kleinen Inspektor. Drehen am Griff, Blick auf Vorderseite per Taste, flache Alternative für Touch und reduzierte Bewegung. Im Vortrag verschwinden Werkzeuge. Für Toolauswahl eignet sich Georgs Gemini-Beispiel mit einer Galerie nach Aufgabe und kontextabhängigen Optionen. KFB zeigt eigene Ergebnisvorschaubilder und Kosten vor Ausführung.

## Grenzen und Befehle für einen Prototyp
WS1 Explainer hält den darstellungsfreien Graphen und Umwandler. Redaktion bindet über stabile IDs an. Atlas bleibt Quelle. Zu jeder belegten Aussage Dokument-ID, Revision, präzisen Abschnitt/Seite/Zeit, Auszug-Hash und Sichtbarkeit separat halten. Widersprechende Quellen einzeln zeigen. Ungeklärte oder private Abhängigkeiten aus öffentlichem Export ausschließen, auch aus Vorschauen und Metadaten. Fehlende Pflichtquelle stoppt die betroffene Ausgabe. Keine vertraulichen KFB-Daten im neutralen Explainer-Repo.

E-010 belässt reife, stand und rezept am bestehenden Knoten. Das private kfb.szene/1 hält Module, Schalter, Medien und Hülle. WSA Rooms übersetzt Raumvorgaben nach kfb.dungeon und generateDungeon. Nur der Spielhost darf zugelassene Module laden. Darsteller über mount/focus/dispose anbinden. Im Spiel bleiben Kamera und Ton beim Host. Eine aktive Szene, übrige Karten als Vorschau. Ladeplan pro Raum und Messung der 50/30-fps-Ziele auf Rechner/iPhone.

Vorgeschlagene MCP-Oberfläche, noch nicht implementiert:
1. board.inspect und source.resolve liefern Revision, Fundstelle und verfügbare Varianten im jeweiligen Mandanten.
2. change.preview erhält Board-ID, Basisrevision, Auftrags-ID und Operationen wie bindSource, reorderStops oder setRoomConstraint. Liefert Diff, betroffene Exporte, Kosten und Warnungen. Keine Dateipfade oder ausführbarer Code aus Karten.
3. change.apply prüft Schreibrolle, Revision und eindeutige Auftrags-ID. Bei Konflikt aktuellen Diff zurückgeben. Wiederholung liefert dasselbe Ergebnis. Undo erzeugt eine Gegenänderung.
4. review.request friert Vorschau und Hash von Inhalt, Quellen, Komponenten und Medien ein. Nur zuständige Prüfer bestätigen diesen Stand. Änderungen invalidieren betroffene Freigaben. export.preview erzeugt einen Entwurf. Veröffentlichung bleibt gesonderte Owner-Aktion.

## VS-Code-Slices in Reihenfolge
|ID / Owner|Kleine Änderung|Beleg und Rückfall|
|---|---|---|
|01 WS1 Explainer|Bestehendes packs/muster-onboarding.md mit Quellenverweis an einem Stopp im Papiermodus. Vorher und nachher node tools/tourcheck.mjs packs/muster-onboarding.md und npm run check.|Frage → Fundstelle → exakt zurück. Veraltete Quelle markieren. Ohne Schalter unveränderte Tour.|
|02 UIUX-Designer|FigCraft mit bestehendem Editor vergleichen. Eine Komponente, zwei Varianten, ein lokaler Text-Override, Undo, erneut öffnen.|Desktop und 390 px, Schritte und Zeit bis Korrektur messen. Bei Verlust nur Interaktionsidee übernehmen.|
|03 WS1 + WSA Rooms|Nach Schemaabgleich dieselben zwei Stopps als drehbare Pins und Räume zeigen. Schalter getrennt. Nur WS1 schreibt am Graphen.|Hintergrund wechseln, Tour umordnen, Erreichbarkeit Start → Ziel → Rückkehr und gleiche IDs bei gleichem Seed testen. Flache Ansicht bleibt.|
|04 Game-Animator + VFX|Eine freigegebene Pose isoliert und in Originalgröße zeigen. Eine Reaktion als transparente Folge, Effekt getrennt. Bei Rasterproblemen vorhandene Einzelbilder verwenden.|Atlas mit Framezeiten, Pivot, Kontaktpunkt, Scale und Herkunft. Helle/dunkle Kante, Fußrutschen, Schleifennaht und Trefferframe im echten Dungeon prüfen.|
|05 WSB / Technical Artist|Original-GLB isoliert zeigen. Drei Materialvarianten am gleichen Modell unter identischer Kamera und Licht. Nur Texturen tauschen.|Base Color sRGB, Datenmaps linear. UV-Nähte, Griffanker, Morphs, Rig, Speicher und Fernwirkung im Raum prüfen. Originalbindungen behalten.|
|06 DocCheck Design-Owner|Glenns freigegebenen Stand und Design-Skill identifizieren. Eine Regel in Token, erlaubte Komponenten, Pflichtfelder und Test übersetzen. Ein Inhaltsmodul als Webabschnitt und Folie.|Text einmal ändern, Umbruch bei 390 px und 16:9 vergleichen, veraltete Freigabe sperren. Separates Projekt mit eigener Rechteverwaltung, Quellen und Fachfreigabe. Kein KFB-Inhalt.|
|07 Build-QA|Erst für wiederholt bewährte Arbeitsschritte lokale CLI und danach MCP anbinden.|Gleiche Eingabe manuell/automatisch vergleichen, Zeit, Nacharbeit und Kosten dokumentieren. Bei Ausfall letzten Standardexport verwenden.|

01 und 02 zuerst. 04/05 unabhängig am vorhandenen Asset prüfen. Kein Auftrag überschreibt laufende Owner-Prioritäten.
