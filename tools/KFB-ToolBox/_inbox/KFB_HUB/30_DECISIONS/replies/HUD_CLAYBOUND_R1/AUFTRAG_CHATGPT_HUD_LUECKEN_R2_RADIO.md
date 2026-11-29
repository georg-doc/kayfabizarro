# Auftrag ChatGPT-Bild · KFB HUD Lücken R2 · Radio und Mixer (WS0, 25.11.2026, Georg q874)

**Warum:** Der Bubble-FM-Mixer im KFB-Radio (Washi-HUD) ist abgenommen. Fünf Teile gibt es im Bestand nicht; heute stehen dort Ersatzteile. Gleiche Regeln wie R1 (`AUFTRAG_CHATGPT_HUD_LUECKEN_R1.md`): gleicher Stil, gleiches Licht, gleiche Kante wie die Leit-Serie „Washi-1448“; jedes Teil mindestens so groß, wie es im Spiel gezeigt wird; freier Hintergrund, kein Text; ein Element nur aus einem Blatt.

**Ein Chat, ein Blatt.** Hochladen (Ordner `REFERENZ_WASHI_1448/` neben dieser Datei): `washi_bogen_A_slots_reiter_schalter.png`, `washi_bogen_B_knoepfe_baender.png`, `washi_bogen_C_ringe_rahmen.png`.

| Teil | Wofür im Spiel |
|---|---|
| Klappen-Tafel (Kopf, kachelbare Mitte, Fuß) | die Mixer-Klappe unter dem aufgeklappten Radio |
| Pfeil zur Seite (normal / hover / gedrückt) | Klappe seitlich öffnen und schließen |
| kleiner Papier-Textknopf ohne Schrift (normal / hover / gedrückt / aus) | „Reset“ und „Favourites“ (Text setzt das Spiel darauf) |
| Anzeige „Mix läuft“ (aus / an) | kleines Lämpchen bzw. Plakette am geschlossenen Radio |
| Favoriten-Marke Stern (leer / gefüllt / hover) | Markierung je Titel in der Liste |

```text
Use the three attached sprite sheets as the exact and only style reference: handmade washi-paper HUD parts, layered torn paper in cream, blue-grey, coral and mustard, soft clay-like bevel, small cloud and seigaiha accents, soft top-left light, gentle drop shadow. Every new part must look like it belongs to the same set.

Create ONE new sprite sheet, fully transparent background, generous spacing, front view, no perspective, no text, no letters, no numbers:
1. A fold-out panel kit: a header strip about 720 x 90 px, a middle strip about 720 x 200 px that tiles seamlessly top to bottom, and a footer strip about 720 x 90 px. Quiet plain paper inside, torn edge only at the outer border, no ornaments inside.
2. A small sideways arrow tab about 90 x 90 px in three states side by side: normal, hover (slightly lifted, brighter edge), pressed (slightly pushed in, darker).
3. A small blank paper text button about 220 x 70 px in four states: normal, hover, pressed, disabled (faded). No text on it.
4. A tiny "mix running" lamp badge about 70 x 70 px in two states: off (dull paper) and on (warm coral glow drawn into the paper, no lens flare).
5. A favourite star about 64 x 64 px in three states: empty outline, filled mustard, hover (lifted).
```

**Danach:** Bild in Dropbox › CLAUDE › KFB_HUB › 30_DECISIONS › replies › HUD_CLAYBOUND_R1 legen (Name egal). WS0 schneidet die Teile nach `assets/private` `70_HUD/washi_r1/` und tauscht die Ersatzteile im Spiel aus.
