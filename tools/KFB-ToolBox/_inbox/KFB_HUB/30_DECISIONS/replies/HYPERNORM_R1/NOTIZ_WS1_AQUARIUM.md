# Notiz für WS1 (Aquarium) · HyperNorm R1 (WS0, 02.12.2026)

WS0 hat keine WS1-Zweige angefasst (`dc/aquarium-r2`, `dc/aquarium-standalone`). Diese Notiz geht über WS0 an WS1, wenn WS0 `ws0/hypernorm-r1` in den Stamm nimmt.

**Stand Aquarium (nur gelesen):** Die HN-Monitore laufen mit einer Kopie des Stamm-Kerns (`kfb-stamm-kopie/engine/hypernorm`) und einem eigenen kleinen Pool (`media/hypernorm/pool`, 22 Bilder, `kfb.pd-pool/1`). Das funktioniert dort, weil der Pool im eigenen Repo liegt.

**Was im Stamm neu ist und für das Aquarium passt (Übernahme durch WS1, wenn gewünscht):**

1. **Bildpaket als Atlanten** (`kfb.hn-atlas/1`): `engine/hypernorm/material.mjs` kann Zellen aus wenigen WebP-Atlanten schneiden (im Worker, Atlas danach freigegeben). Weniger Dateien im Artefakt (Grenze 512 je Version), ein Abruf statt 22. Bauskript: `scripts/hypernorm/hnpool-bau.mjs`.
2. **Echo als Band** (`senderEbene.mjs`, Stil `echoband`, Optionen `lage`, `kacheln`): Bernstein-Satz auf einem dunklen Band über dem laufenden Bild. Für die Monitore bleibt `echo` (Vollschwarz) richtig; `echoband` ist für große Flächen. Der Stil `echo` ist bitgleich wie vorher (geprüft).
3. **Ein Flächenmodul** (`src/world/hn/hnFlaechen.js`): ein Kern-Wirt für alle Flächen, Pause außerhalb des Blicks, Handy-Budget. Das Aquarium macht das schon selbst (eine Textur für alle Monitore, Pause ohne sichtbaren Monitor); eine Umstellung ist nicht nötig.

**Nicht nötig:** Am Aquarium muss für HyperNorm R1 nichts geändert werden. Wenn WS1 die Kern-Kopie auffrischt, bitte `material.mjs` und `adapter/senderEbene.mjs` aus dem Stamm mitnehmen (beide nur additiv geändert).
