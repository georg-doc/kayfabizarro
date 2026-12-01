# WS0 → WSB · Bühne „Whispering Arches“: analysieren, spielfertig machen, Vorhang als echter Stoff (02.12.2026, Georg)

PFAD: Stamm › 2 3D/Material/Licht + 3 Szene und Welt + 3a Spenderszenen + 10 Beschaffung + 4 Belege
ABSICHT: Ein farbiges Bühnenhaus (Meshy 7) mit Stage, Empore, Treppe und Flügeltüren wird ein KFB-Bühnenasset. Wir nutzen es für die offene Welt und die Infinite Rooms, und es soll diegetischer Ladeschirm werden können: Türen im Bühnenraum führen in Spielmodi, die Treppe zur Empore zeigt Level-Up und Meta-Verwaltung. Plakate für Show, Debatte oder Boxkampf kommen später dazu.
GENRE: KFB-Diorama, Clay im Vordergrund, Theater.
OWNER: WSB, Mac mini mit Blender MCP, Ordner `50_BLENDER/WSB_BUEHNE_ARCHES_R1/`, Zweig `wsb/buehne-arches-r1`. Lieferung als Bündel wie bisher. Tier-0-Zeilen aus CANON_3D_R1 gelten. WS0 integriert; den Vorhang baut danach eine eigene WS0-Sitzung ins Spiel.
ZIEL: `~/Dropbox/CLAUDE/MeshyModels/KFB Meshy Props + Stages/Meshy_AI_Whispering_Arches_20260812_texture.glb` (108 MB, laut Meshy rund 1,98 Mio. Dreiecke, 1,52 Mio. Punkte; Quelle meshy.ai/de/posts/Whispering-Arches-019ff3fc-ac16-7b0a-9018-8cffa7872aad). Im selben Ordner liegen weitere Bühnen (Dark Castle Theatre, Timbered Stage, Skullwing Concert Stage, Ruined City Street on Stage), nur als Vergleich für Teil A.
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 2 (Proof-Bühne, Clay, Licht, Augen entfallen) und Ast 4.
**A · Analyse (zuerst, kurz):**
- Topologie und Auflösung; was die Texturen hergeben; Rückseite, Innenwände und Unterseite (Lücken, verzerrte Flächen) als interne Messung, nicht als Beleg.
- Ebenen: Stage, Empore, Treppe, Türen, Balkon.
- Maßstab gegen FB und das Large-Rig (Türhöhe, Stufenhöhe, Bühnenkante); die Treppe am Walker messen (V-160). Maßstab in m pro Einheit angeben.
- Ein Kontaktbogen von vorn und seitlich (nie von hinten) als Beleg.
**B · Spielfertig:**
- Browser-Fassung nach V-230/V-246/V-264: LOD0 (Nähe, Ladeschirm) etwa 300–400 Tsd. Dreiecke, unter 20 MB, Texturen 2048² WebP, kein neuer Laufzeit-Decoder; LOD1 für die Welt deutlich darunter. Dekimieren mit sauberer Silhouette, keine Löcher. Bildpaar Master gegen Browser-Fassung plus Bildzeit-Messung.
- Texturen neu backen (Atlas), nur wo nötig ausbessern, nichts neu malen.
- Fußpunkt auf Bodenhöhe mit Footprint für den Geländeanschluss (V-396, V-341).
- Kollision: Bühnenboden, Treppe, Empore, Türöffnungen begehbar.
**C · Anker als Empties im GLB:**
- `vorhang_stange`: Standardlage nach Georg (02.12.) auf der Linie zwischen den beiden inneren Türrahmen vorn im Bühnenraum, oben bündig an der Decke unter dem Balkon; der obere Balkon bleibt frei. Mit Breite und Höhe.
- `vorhang_hinten`: zweite Lage tiefer im Raum; der Vorhang lässt sich von vorn nach hinten verschieben, damit davor Platz zum Auftreten ist.
- `buehne_vorn`: Spielfläche vor dem Vorhang (Moderator, Pausen-Clown).
- `tuer_<n>` je Tür im Bühnenraum, mit Öffnungsrichtung.
- `empore_ziel`, `treppe_start`.
- `plakat_<n>`: Flächen für spätere Plakate.
- `kamera_lade`: Standardkamera für den Ladeschirm mit Position, Ziel und vertikalem Öffnungswinkel als Zahlen im GLB-Extra (V-264-Muster).
- `kfb_screen_slot` (1,79:1) mit Slot-JSON für eine Kartenfläche samt passendem Rahmen bzw. Display als Träger, der zur Bühne passt (V-281, V-262, V-265); Karte randlos, Rahmen in der Farbrolle des Hauses (V-402, V-808). Slot-JSON: Größe in m, Mitte, Blickrichtung (V-264); passt die Fläche nicht, ein schlanker Rahmen davor (V-265).
- `practicals[]`: Anker für Leuchten und Fenster, damit Nachtbilder mindestens zwei Licht-Inseln haben (V-329, V-385).
- Die beiden Flügeltüren außen bleiben offen und fest.
**D · Vorhang als echter Stoff:**
- Mentalmodell schwerer Theaterstoff: an der Stange aufgehängt, Schwerkraft, weiche durchgehende Falten, Saum mit Gewicht, kein Knick beim Aufziehen (V-1509).
- Kein Deformer und nicht der alte velvetCurtain.js (Anti V-1379/V-1381). Stoffsimulation in Blender an der Stange aus C, zwei Bahnen, Aufziehen zur Seite und Schließen; die Animation funktioniert in beiden Lagen (vorn, hinten), weil nur die Stange verschoben wird.
- Lieferung als 3D-Animation im GLB (Shape Keys oder Vertex-Animationstextur), damit three.js sie flackerfrei abspielt.
- Stoff im KFB-Look (Samt), Farbe aus der Palettenrolle des Hauses (V-286), keine flimmernde Textur.
- Dazu je ein kurzes Video (Kamera von vorn oder seitlich, festes Preset, KFB-Look nach BELEG_STANDARD_R1): Schließen, Ruhe, Aufziehen.
GRENZEN:
- Nur lokal auf dem Mac mini; keine Cloud, keine Downloads außer dieser Datei aus der Dropbox, keine Bezahldienste.
- Medien nur ins private Repo, nie öffentlich.
DETAIL: Rückweg über diesen Kanal und `50_BLENDER/STATUS.md`, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
