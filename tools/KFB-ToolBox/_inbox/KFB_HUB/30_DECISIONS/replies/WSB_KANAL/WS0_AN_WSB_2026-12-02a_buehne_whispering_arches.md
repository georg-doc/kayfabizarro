# WS0 → WSB · Bühne „Whispering Arches“: analysieren, spielfertig machen, Vorhang als echter Stoff (02.12.2026, Georg)

PFAD: Stamm › 2 3D/Material/Licht + 3 Szene und Welt + 3a Spenderszenen + 10 Beschaffung + 4 Belege
ABSICHT: Ein farbiges Bühnenhaus (Meshy 7, CC0) mit Stage, Empore, Treppe und Flügeltüren wird ein KFB-Bühnenasset. Wir nutzen es für die offene Welt und die Infinite Rooms, und es soll diegetischer Ladeschirm werden können: Türen im Bühnenraum führen in Spielmodi, die Treppe zur Empore zeigt Level-Up und Meta-Verwaltung. Plakate für Show, Debatte oder Boxkampf kommen später dazu.
GENRE: KFB-Diorama, Clay im Vordergrund, Theater.
OWNER: WSB, Mac mini mit Blender MCP. Lieferung als Bündel wie bisher. WS0 integriert; den Vorhang baut danach eine eigene WS0-Sitzung ins Spiel.
ZIEL: `~/Dropbox/CLAUDE/MeshyModels/KFB Meshy Props + Stages/Meshy_AI_Whispering_Arches_20260812_texture.glb` (108 MB, laut Meshy rund 1,98 Mio. Dreiecke, 1,52 Mio. Punkte, CC0; Quelle meshy.ai/de/posts/Whispering-Arches-019ff3fc-ac16-7b0a-9018-8cffa7872aad). Im selben Ordner liegen weitere Bühnen (Dark Castle Theatre, Timbered Stage, Skullwing Concert Stage, Ruined City Street on Stage), nur als Vergleich für Teil A.
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 2 (Proof-Bühne, Clay, Licht, Augen entfallen) und Ast 4.
**A · Analyse (zuerst, kurz):**
- Topologie und Auflösung; was die Texturen hergeben; Rückseite, Innenwände und Unterseite (Lücken, verzerrte Flächen).
- Ebenen: Stage, Empore, Treppe, Türen, Balkon.
- Maßstab gegen FB (Türhöhe, Stufenhöhe, Bühnenkante).
- Ein Kontaktbogen von vorn, seitlich und von oben, ohne Ansicht von hinten als Beleg.
**B · Spielfertig:**
- LOD0 für Nähe/Ladeschirm, LOD1 für die Welt. Dekimieren mit sauberer Silhouette, keine Löcher.
- Texturen neu backen (Atlas), nur wo nötig ausbessern, nichts neu malen.
- Fußpunkt auf Bodenhöhe.
- Kollision: Bühnenboden, Treppe, Empore, Türöffnungen begehbar.
**C · Anker als Empties im GLB:**
- `vorhang_stange` bündig vor der Stage innen, mit Breite und Höhe.
- `tuer_<n>` je Tür im Bühnenraum, mit Öffnungsrichtung.
- `empore_ziel`, `treppe_start`.
- `plakat_<n>`: Flächen für spätere Plakate.
- `kamera_lade`: Kamera für den Ladeschirm.
- Die beiden Flügeltüren außen bleiben offen und fest.
**D · Vorhang als echter Stoff:**
- Mentalmodell schwerer Theaterstoff: an der Stange aufgehängt, Schwerkraft, weiche durchgehende Falten, Saum mit Gewicht, kein Knick beim Aufziehen (V-1509).
- Stoffsimulation in Blender auf der Stange aus C, zwei Bahnen, Aufziehen zur Seite und Schließen.
- Lieferung als 3D-Animation im GLB (Shape Keys oder Vertex-Animationstextur), damit three.js sie flackerfrei abspielt.
- Stoff im KFB-Look (Samt, warme Farbe passend zum Haus), keine flimmernde Textur.
- Dazu je ein kurzes Video: Schließen, Ruhe, Aufziehen.
GRENZEN:
- Nur lokal auf dem Mac mini; keine Cloud, keine Downloads außer dieser Datei aus der Dropbox, keine Bezahldienste.
- Medien nur ins private Repo, nie öffentlich.
- Reihenfolge: nach der laufenden Lack-Flasche (b653), vor dem Lorekeeper-Porträt (b654).
DETAIL: Rückweg über diesen Kanal und `50_BLENDER/STATUS.md`, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
