# Referenzen für Claude Design · Hexagon-Szene + MiB-Turm mit HyperNorm (WS0, 24.11.2026)

Für die Spielszene mit dem Hexagon (Claude Design). Zwei Teile: (A) der Amethyst-/Hexagon-Effekt aus dem VFX-Katalog, (B) der reparierte MiB-Turm (Blob Corp) mit HyperNorm-Engine auf den freigegebenen Flächen und Botschaft auf der Tür. Alle Links sind direkte GitHub-Links; privat = `georg-doc/KFB-Stunt-Car-Race`, öffentlich = `georg-doc/kayfabizarro`.

## Grundregeln (gelten für beide Teile)
- **Effekte so einsetzen, wie der Spender sie gedacht hat** (V-2151), dann den KFB-Kontext mit der geringsten Anpassung wählen. Vor jedem Einbau den Katalog-Eintrag lesen (`gedachter_einsatz`, `einordnung_tech`, `passt_bei_uns`, `warum_nicht`, `anpassung`).
- **Ein Licht-Rig, keine eigenen Lichter, keine eigene Tonkurve oder Bloom** aus Spender-Code (CANON_3D, V-563). Effekte leuchten über ihr eigenes Material.
- Keine 2D-Monitore im Spiel; ECHO-artige Botschaften nur auf 3D-Flächen (Georg q865).

## A · Amethyst / Hexagon aus dem VFX-Katalog
**Katalog (öffentlich, live, Schema `kfb.vfx-katalog/2`, 12 Spender, 237 Effekte):**
- Daten: https://github.com/georg-doc/kayfabizarro/blob/main/tools/asset_registry/librarian/live/vfx-katalog.r1.json
- Roh (zum Laden): https://raw.githubusercontent.com/georg-doc/kayfabizarro/main/tools/asset_registry/librarian/live/vfx-katalog.r1.json
- Erklärung der Felder: https://github.com/georg-doc/kayfabizarro/blob/main/tools/asset_registry/librarian/live/vfx-katalog.README.md

**Georgs Wahl (24.11.): `effekseer.hex-shield` („Hex shield“).** Das ist der Hexagon-Effekt für die Szene. Ablauf wie vom Spender gedacht: am Boden bzw. um ein Ziel gewirkt, kurzer Aufbau, Höhepunkt bei 0,6 s, verlischt ganz (3,4 s). Einstellbar: `scale` beim Laden (bei 1 ist er 11,4 × 5,0 m, also passend verkleinern), `speed` 0,2–2, `farbe` als Multiplikator (setAllColor), `vorlauf`. Laden: `sch = await createEffekseerSchicht(gl); await sch.lade('hex-shield', 'effekseer-1.6/Barrior01.efk', scale); sch.spiele('hex-shield', x, y, z, { speed, farbe })`, gezeichnet nach der Szene. Datei samt Texturen kommt aus dem patch.gg-Effekseer-Block (`public/effects/effekseer-1.6/Barrior01.efk`). Die beiden anderen Einträge unten nur als Hintergrund.

**Einträge (per `id` im Katalog suchen):**
| id | Was der Spender vorsieht | Technik | Passt bei uns | Achtung |
|---|---|---|---|---|
| `geometry-painter.crystals` (Palette `amethyst`) | Quarz-/Amethyst-Kristalle wachsen entlang eines Strichs auf einem Netz (Malen per Maus oder aus Code). Parameter: size, density, glow, speed, seed, crystal_palette (amethyst, ice, emerald, citrine, rose, prism), crystal_size, crystal_density, crystal_shards, crystal_spread, crystal_lean, crystal_jitter. | **nur WebGPU** (three/webgpu, TSL), three-mesh-bvh (ersetzt `Mesh.prototype.raycast` global) | Kristall-Adern an Wänden, Amethyst-Bewuchs nach einem Zauber, Showcase | Im WebGL-Spiel nicht direkt lauffähig. Läuft die Szene mit WebGPU, dann wie gedacht nutzen. |
| `spells.amethyst` („Amethyst Verdict“) | Amethyst-Spitzen wachsen um einen Körper und zerdrücken ihn; Ziel = Körper, auf den gezeigt wird. speed, glow, shake. | Eigene SpellsApp mit eigener Bildschleife und Ragdoll; Mixamo-Knochennamen | Boss-Finisher Kristall, Video/Showcase | Eigener Renderer + EffectComposer; nur humanoide Mixamo-Rigs. |
| `effekseer.hex-shield` („Hex shield“, `effekseer-1.6/Barrior01.efk`) | Hexagon-Schild, kurzer Aufbau, Höhepunkt bei 0,6 s, verlischt ganz. speed, farbe (setAllColor), scale beim Laden. | Effekseer-Schicht (WebGL), keine Naht nötig; 11,4 × 5,0 m bei scale 1 | Schild-Block, Hexagon-Kuppel | Im Aqua-Artefakt nur als Flipbook. |

Vorschaubilder stehen im Feld `vorschau.url` des jeweiligen Eintrags. Ist einer der Effekte in der Szene schon eingebaut, diesen Eintrag als Maßstab nehmen und die Parameter aus dem Katalog verwenden, nicht neu erfinden.

## B · MiB-Turm (Blob Corp) r8 mit HyperNorm
**Modell (WSB, Blender-geprüft, 24.11.):**
- GLB (4,9 MB): https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/assets/private/50_BLENDER/B40/_privat_meshy/KFB_BlobCorp_Tower_Eye.game.r8.glb
- Bericht mit allen Maßen und UV-Rechtecken: https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/assets/private/50_BLENDER/B40/RETURN_r8.md
- Zonenbild (Fassade rosa, Profile grau, Kopf weiß, Tür türkis, Schrift gelb): https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/assets/private/50_BLENDER/B40/renders/r8/b40_r8_hn_zonen.png
- Tür öffnen (Front/Schnitt): https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/assets/private/50_BLENDER/B40/renders/r8/b40_r8_tuer_oeffnen_front.png

**Was repariert ist:** Die alte Tür (weiße Artefakte an der Hinterkante, Öffnen nach oben unschön) ist ersetzt durch eine Hubtür aus zwei geschlossenen Flügeln: `KFB_Door` (oberer Flügel, fährt senkrecht hoch) und sein Kind `KFB_Door_Unten` (fährt erst nach hinten, dann hinter dem oberen hoch), beide in der geschlossenen Führung `KFB_Door_Fuehrung`. Offene Kanten 0, keine Durchdringung. Beim Zurücksetzen der Tür auch `KFB_Door_Unten.position` auf 0 setzen.

**HyperNorm-Zonen (Georgs Wunsch: ganzer Turm in HyperNorm außer Schriftzug, weißem Kopf und Profilen):**
| Material | Inhalt | HyperNorm? |
|---|---|---|
| `KFB_HN_Flaeche` | alle von außen sichtbaren Fassadenflächen | **ja** (Engine-Bild) |
| `KFB_Tuer_Anzeige` | Vorderseite beider Türflügel | **ja**, plus Botschaft (siehe unten) |
| `KFB_Profile` | Kanten/Profile | nein, bleibt |
| `KFB_Kopf_weiss` + `KFB_Orb` | weißer Ring mit Halterung um die Glühkugel | nein, bleibt |
| `kfb_sign_glow` + `kfb_sign_plate` | Schriftzug BLOB CORP mit Schildplatte | nein, bleibt (Name nicht ändern, Spiel hängt daran) |
- Zweite UV-Ebene `HN_UV` (glTF `TEXCOORD_1`, in three `uv1`): je Fassadenseite eine planare Insel in einer eigenen Viertelzelle, gleiche Texeldichte. UV-Rechtecke und Seitenverhältnisse im RETURN_r8. Zuordnung auch im Wurzelknoten unter `extras.kfb_hn_zonen`.
- Ohne HyperNorm sehen alle neuen Materialien aus wie vorher (Kopien von `Material_0`).

**HyperNorm-Engine (privates Repo, Stamm `game/integration-r2`):**
- Einstieg: https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/game/integration-r2/engine/hypernorm/adapter/fassade.mjs → `createFlaeche({ art: 'fassade', three, gl, quellen, palette, ebenen, worker: 'auto', maxFps })` liefert eine Textur mit `update(dt)`, `pause()`, `resume()`, `dispose()`. `three` wird übergeben.
- Muster für die Einbindung: https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/game/integration-r2/src/world/hnKern.js (`kernOpts()`: Quellen = PD-Pool `h15/hypernorm_r3/pd_pool/manifest.json`).
- **Farbstimmungen:** über `palette` (Werte 0…1, nicht 0…255; `src/scenelets/hnKammer.js` hat diesen Fehler und wird dadurch weiß, nicht übernehmen).
- **Fassaden-Regel (Georg q593/q532):** alle Turmseiten teilen ein Live-Bild, Abwechslung über den Ring-Start und die Farbstimmung; kein eigener Kern pro Fläche, keine Kacheln, keine stehenden Fenster.
- **Botschaft auf der Tür wie ECHO:** Sender-Ebene der Engine (Text mit Glitch) auf `KFB_Tuer_Anzeige`: https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/game/integration-r2/engine/hypernorm/adapter/senderEbene.mjs (`setText` im Stil `echo`). Text nur von Georg; bis dahin Platzhalter-ID.

## Kurz für die Szene
1. Turm r8 laden, HyperNorm auf `KFB_HN_Flaeche` und `KFB_Tuer_Anzeige` über `HN_UV`, Rest unverändert.
2. Farbstimmungen über `palette` abwechseln (sanft im Takt, kein harter Schnitt).
3. Türbotschaft über die Sender-Ebene.
4. Amethyst-/Hexagon-Effekt nach seinem Katalog-Eintrag, wie vom Spender gedacht.
