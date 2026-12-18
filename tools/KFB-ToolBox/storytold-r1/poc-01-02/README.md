# Quellen am Tourstopp und FigCraft · 18.12.2026
[WS0 / 02](WS0.md) · [WS1 Explainer / 01](WS1.md) · [Native Datei](board.figcraft) · [Schnittstellenplan](../BOARD.md)

![Oben die beiden Vorlagen, darunter zwei Instanzen. Links unten wurde nur die Frage geändert.](board.png)

Eigene Versuchstafeln. Die Frage ist redaktionell formuliert. Der Quellenknopf ist gezeichnet. Die Bildquelle im Test belegt den Variantenvergleich, keine Aussage über Platon.

## Belege aus e516df4
Linux x86_64, Node 24.24.0, [FigCraft v0.21.0](https://github.com/storytold/figcraft/releases/tag/v0.21.0), offizielles Linux-Archiv SHA-256 89efe1ee3cfdd1db99afe319428045041509a1dec1e64addcdd3e06662e567b7 geprüft. CLI lokal entpackt. Keine dauerhafte Installation. Ab diesem Verzeichnis in VS Code, FIGCRAFT_CLI auf den absoluten CLI-Pfad setzen. Temporäre Outputs außerhalb der Originale:

```sh
node source.mjs /pfad/zum/interactive-explainer
out=$(mktemp -d)
"$FIGCRAFT_CLI" run fig.json --out "$out/board.figcraft"
"$FIGCRAFT_CLI" info "$out/board.figcraft"
"$FIGCRAFT_CLI" render "$out/board.figcraft" -o "$out/a.png"
"$FIGCRAFT_CLI" convert "$out/board.figcraft" "$out/round.json"
"$FIGCRAFT_CLI" convert "$out/round.json" "$out/round.figcraft"
"$FIGCRAFT_CLI" render "$out/round.figcraft" -o "$out/b.png"
cmp "$out/a.png" "$out/b.png"
mkdir "$out/tmpfig"
cp "$out/board.figcraft" "$out/tmpfig/"
cp mcp.py "$out/"
(cd "$out" && python3 mcp.py)
```

- 01 bestanden 6/6 in temporärer Teilkopie des Explainers @7ecfc04e9e323e61f2447f74b436385006415139. Original und Anhang gültig (7 Karten, 8 Stopps), fehlende Quelle und unbekannte Lizenz abgelehnt, separater Hash-Test erkennt geänderte Bytes, Original unverändert. Kein vollständiges npm run check.
- 02 sechs CLI-Schritte erfolgreich. Ein Set, zwei Varianten, zwei Instanzen, eine lokale Textänderung. IDs gelten für die erzeugte Datei auf dieser Version. Gerendertes Bild 1090 × 538 visuell kontrolliert. Beide PNGs SHA-256 8f8477104246b45c9cddadde679c20cb2680b998b902bff9586ae4ea2842ee28. Gleiche Pixel beweisen keine vollständige Semantik.
- MCP im isolierten Ordner, initialize und 27 Tools, open_file, get_node, text.set nur an Instanz 23, Master 6 und Nachbar 31 unverändert, undo und erneutes Lesen erfolgreich. Keine Remote-Verbindung.
- Die beiden festen Breiten belegen weder responsives Layout noch Touch. GUI, Mac, Atlas-Livezugriff, Rücksprung und automatischer Freigabeverlust bleiben offen. Kein Deployment.
