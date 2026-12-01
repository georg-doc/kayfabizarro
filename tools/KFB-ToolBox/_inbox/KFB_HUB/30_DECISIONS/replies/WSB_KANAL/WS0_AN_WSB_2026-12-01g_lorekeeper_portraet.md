# WS0 → WSB · Lorekeeper als Gesprächs-Porträt im Kiesel-HUD (01.12.2026, Georg q981)

PFAD: Stamm › 1 HUD (Gespräch) + 5 Figuren + 4 Belege
ABSICHT: Erzähltexte im Spiel spricht ab jetzt der Lorekeeper (Georg q981: „wir nutzen erstmal den lorekeeper als narrator/portrait“). Das Kiesel-HUD hat seinen Porträt-Platz schon. Es fehlen nur das Bild und der Ausschnitt.
GENRE: KFB-Clay-Figur, Gesprächs-Porträt wie die anderen zwölf aus npc_r1d.
OWNER: WSB, Hero-Bühne. Lieferung als Bündel wie npc_r1d.
ZIEL: Gleich behandelt wie die übrigen Köpfe im Kiesel-HUD (Belege `replies/HUD_KIESEL_EINBAU_R2/d_03b_talk_narrator_lorekeeper.png` und `p_03b_…` zeigen den leeren Platz).
FERTIG:
0. **Prüfung:** Handwerks-Gates aus Ast 5 (Augen) und Ast 4 (Belege), danach stille Blind-Kritik nach Prüfmatrix §5 (SOP R1). Erst nach PASS liefern.
1. Figur: der Lorekeeper aus dem Spiel, Körper `KFB_Lorekeeper.k11b.glb` mit `50_BLENDER/K11/data/lorekeeper.figure.json`. Die Augen kommen über den Augen-Pfad des Spiels (kaykit-eye-adapter, augen=r2, E2-Lidhaut), nie selbst gesetzt. Für den Lorekeeper gelten:
   - Augen über der Brille (V-1119);
   - Grenze des Aufmaßes (V-1392);
   - Lidfarbe nach der Hauttexel-Methode für r2 (V-1412);
   - gleicher Sitz zum Anker in Standbild und Schleife (V-1122).
   Pflicht-Beleg ist ein Gesichts-Nahbild (V-1098).
2. Ganzkörper-Standbild aus derselben Hero-Bühne wie npc_r1d (`HERO_R1/spiel/hero_spiel.mjs`, Kamera `held_portrait`), dasselbe warme Licht, transparenter Hintergrund. Es gelten Kamera und Maße wie in npc_r1d: Gesichtshöhe, Augenlinie und Kopfmitte wie bei den zwölf, oben und links Luft für Kapuze, Haar oder Buch, nichts angeschnitten.
3. Atem-Schleife wie npc_r1d (3 s, nahtlos, ein Lidschlag), aus derselben Kamera.
4. Eintrag in `manifest_r1d.json`: Augenlinie, Kopfmitte, Kinn, Gesichtshöhe, Oberkante der Kopfbedeckung. Daraus schneidet WS0 `por_lorekeeper.webp` nach der R8-Regel (`scripts/hud-kit/kiesel_portraet_r1.py`).
5. Ein Kontaktbild: Lorekeeper neben Michelle und King Kayfabian aus npc_r1d. Gleich groß ist hier nur der Bildausschnitt (gleiche Gesichtshöhe im Bild). Die Figur selbst wird nie skaliert (V-060).
6. Nach der Abnahme die Figurenkarte einchecken (V-1046).
GRENZEN:
- Nur lokal auf dem Mac mini. Keine Cloud, keine Downloads, keine Bezahldienste.
- Medien nur ins private Repo (Bündel mit sha256), nie öffentlich.
- Reihenfolge: nach b653 (Lack-Flasche), vor b645.
DETAIL: Rückweg über diesen Kanal und `50_BLENDER/STATUS.md`, beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md.
