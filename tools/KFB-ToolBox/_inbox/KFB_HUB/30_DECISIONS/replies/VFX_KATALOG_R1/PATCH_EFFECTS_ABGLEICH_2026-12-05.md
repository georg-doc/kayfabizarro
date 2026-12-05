# Patch Effects · Katalog-Abgleich · 05.12.2026

Status: RESEARCH / additive Ergänzung für WS0, nur extern, nicht integriert.
Owner: bestehender WS0 VFX-/Modul-Katalog.
Branch: docs/kfb-decisions-register-2026-10-11.
Abgleich-Basis: 9ad9bef842be7c960d01f97f1a79ea9a022651bc.
Auftrag: sechs Effects-Referenzen prüfen, nur Fehlendes ergänzen. Keine Laufzeitänderung.

## Geprüfte Abdeckung
- Geometry Painter: bereits im VFX R2, spender.id patch-geometry-painter.
- Effekseer: bereits im VFX R2, spender.id patch-effekseer.
- Watercolour und Coloured Pencil: bereits im Modul-Katalog, Zeile „Patch patchwork-quilt (+ watercolor, colored-pencil)“, als Raumstile/Rest-Potenzial.
- Patchwork Quilt: dieselbe bestehende Modul-Zeile, Stoff/Naht/Quilt/Raum bereits übernommen.
- Pixel Effects: weder unter den 12 VFX-Spendern noch im geprüften Modul-Katalog enthalten. Einziger neuer Kandidat dieses Abgleichs.
Keine Doppelaufnahme der fünf vorhandenen Referenzen.

## Neuer Kandidat: Patch Pixel Effects / pixelfx
Quelle: https://patch.gg/patch/pixel-effects
Release: 1.0.4.
Repository: https://git.patch.gg/patch/pixel-effects.git
Quellstand: 2b1f421445e8b2734a0966a28f35d5ef0b6ddc75.
Enthaltenes pixelfx laut README: fe7103c.
Vorgeschlagene Spender-ID: patch-pixel-effects.
Status: nur extern; keine der 232 Formen als integriert/getestet zählen.

### Features / gedachter Einsatz
232 codegezeichnete Pixel-Effekte in 20 Gruppen, darunter Feuer, Explosionen, Wasser, Eis, Blitz, Nahkampf, Treffer, Projektile, Status, Wetter, Pickups und Übergänge.
27 Farbpaletten plus Originalfarben, Tempo 0.1–3, Größenwahl, Spiegelung und reproduzierbarer Seed.
CPU-basiertes Zeichnen in einen niedrig aufgelösten Pixelpuffer/ImageData; keine three.js-Abhängigkeit, keine eigene Frame-Schleife oder Postprocessing-Kette.
Getrennte back/front-Zeichenphasen für Effekte hinter und vor Figuren.
Einzelne Effektmodule können mit dem Core übernommen werden; kein Vollimport nötig.
Das pixelfx-Ursprungsrepo bietet Sprite-Sheet-Export mit Aseprite-artigem JSON.
Die Demo erlaubt bis zu acht parallele Auslösungen; dies ist keine Leistungszusage für KFB.

### Mögliche KFB-Anwendungen (Vorschläge, nicht getestet)
1. Pixel-Minispiele/Automaten: Treffer, Spawn, Pickups und Rundenübergänge in derselben Pixelauflösung wie das Minispiel. Erwartete Anpassung klein bei bestehendem Canvas-Loop.
2. Begrenzte Pixel-Ebene in Dioramen: Statussymbole oder kurze Treffersterne als Sprite/Overlay; Pixelraster und Palette bewusst festlegen. Anpassung mittel wegen Kamera, Tiefe und Stil.
3. Vorgerenderte Flipbooks für bestehende Effektpfade, wenn Laufzeit-CPU-Zeichnen unnötig ist; Export, Alpha und Timing zuerst prüfen.
Zuerst vorhandene Quarks-/Effekseer-/Flipbook-Funktionen nutzen, wenn kein ausdrücklicher Pixel-Look benötigt wird.

### Technische Hinweise
Aufwand unbekannt: keine KFB-Messung, CPU-Kosten hängen von Auflösung, Form und parallelen Instanzen ab.
In three.js laut Spender-README als Sprite oder Canvas-Overlay nutzbar. Sprite depthWrite=false, wenn zusammen mit Patch Fire eingesetzt, da Fire die Tiefe liest.
Keine neue globale Frame-Schleife, kein zweiter Effekthost. Originaleffekt zunächst isoliert zeigen, anschließend über den vorhandenen Host anbinden.

### Lizenzen und Credits
Patch nennt Code und codegezeichnete Art MIT. LICENSE sowie pixelfx/LICENSE mitführen.
pixelfx/core/sim.js und entsprechend markierte Effektdateien adaptieren Hugo Duprez / Sprite Fusion, MIT, © 2026 Hugo Duprez. pixelfx/NOTICE.md bei diesen Dateien beibehalten.
Demo und Effekt-Vorschaubilder: Patch, MIT.
Nur falls Demo-Schriften übernommen werden: Funnel Sans und Red Hat Mono unter SIL OFL 1.1; jeweilige OFL-Dateien mitführen.
Lizenz-/Credit-Angaben aus dem vollständigen Patch-README; Einzeldatei-Lizenztexte wurden in diesem Abgleich nicht separat heruntergeladen.

## Return / nächster Schritt
Belegt: sechs Referenzen gegen VFX R2 (12 Spender / 237 Effekte) und Modul-Katalog abgeglichen; Patch Pixel Effects README und Quellstand gelesen.
Nicht geprüft: spielbare Demo, konkrete einzelne Effektmodule, Laufzeitkosten, Sprite-Sheet-Export.
Nur dieser Nachtrag wurde ergänzt; Katalogzählungen und bestehende Datensätze bleiben unverändert.
Nächster Schritt: WS0 übernimmt Pixel Effects bei Bedarf zunächst als externen Spender in Modul-Katalog und VFX-Daten. Keine 232 Detaildatensätze ohne Prüfung von IDs/Parametern erzeugen.
