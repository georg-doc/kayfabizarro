# KFB SOP · Äste R1 · Stand R3 (23.11.2026, V-2100; R3 01.12.2026, V-2454)

Stamm: `KFB_SOP_R1.md` (aktuell Version R2). Referenzen von außen: `KFB_REFERENZEN_R1.md`.
Jeder Auftrag nennt die Äste, die gelten. Jeder Ast hat dieselbe Form: **Regeln** (das Wichtigste, mit Quelle), **Golden** (so soll es aussehen), **Anti** (so nie), **Gate** (Prüfung im Code), **Lücke** (was noch fehlt).
Die Karten verweisen auf bestehende Dokumente und schreiben sie nicht neu. Bei Widerspruch gilt das Dokument mit der höchsten V-Nummer. Ein bekannter Widerspruch steht hier als „Klärung“.

Pfade: `R/` = `replies/`, `C/` = `CANON_3D/`, `T/` = Spiel-Repo `test/`, `O/` = Spiel-Repo `docs/`, `M:` = WS0-Gedächtnis.

## Baum R3 · Bereiche (01.12.2026, V-2454)
Ein Pfad liest sich von oben nach unten: Stamm (`KFB_SOP_R1.md`) › Bereich › Ast › Unterast. Was darüber steht, gilt mit und wird unten nicht wiederholt. Welche Station welchen Pfad liest: `KFB_SOP_PFADE_R1.md`.
- **Design:** 1 HUD · 2 3D, Material, Licht · 3 Szene und Welt (3a Spenderszenen) · 5 Figuren (5a Augen, 5b Bewegung und Posen, 5c Mimik, 5d FrizzleBob und Figuren-SSOT) · 12 Web, Landingpage, Dashboards (12a Aqua-Seite) · 13 Decks, Karten, Slides · 14 Video und Trailer
- **Spiel:** 11 Spielschleife, Kampf, Waffen (11a Waffenhaltung, 11b Fahren und Cockpit) · 6 VFX, Treffer, Zerstörung (6a Voxel-Zerstörung)
- **Ton und Text:** 7 Ton und Musik · 8 Text, Stimme, Dialog · 9 Metanarrativ und Kanon
- **Produktion:** 4 Regie, Kamera, Belege · 10 Beschaffung · 15 Technik · 16 Stationen, Hub, Briefings

Neues Feld ab R3: **Standard-Builds** = fertige Module, Skripte und Builds, die man nimmt, statt sie neu zu bauen (Pfad, Branch). Pfade dort: `S/` = Spiel-Repo `src/`.

## 1 · HUD und Interface
- **Regeln:**
  - `R/HUD_BELEGUNG_R1.md` (V-1035/1038), `R/HUD_LAYOUT_R3.md` (V-681), `R/HUD_UX_STATES_R1.md` (V-673/674), `O/hud-kit/HUD_SKIN_SPEC.md` (V-1419).
  - Kit-Teile 1:1 und nie über Originalgröße, kein Teil in fremdem Zusammenhang.
  - Positionen bleiben, außer Georg sagt es.
  - Flyouts ohne Überschrift und ohne X, Klick daneben schließt.
  - Diegetisch, aus dem Master-Kit.
  - Erst nachsehen, was definiert ist (HUD_BELEGUNG, Register) und was im Bestand liegt (Index `replies/HUD_BESTAND_R1/`, Georgs Bögen in Dropbox „KFB HUD Skins + UI“); Teile mit Bogen und ID benennen, Georg nie nachreichen lassen. Fehlt ein Teil: nicht basteln, nicht über- oder ungleichmäßig skalieren, sondern Georg fragen und als einen Sammel-Auftrag ins Hub (V-2488).
- **Golden:**
  - `R/HUD_PROTOTYP_R1/` (V-2005).
  - `R/HUD_MIN_R14_EINBAU/` (Zustände h1–h4).
  - `R/HUD_PERGAMENT_R1/` (q773).
- **Anti:**
  - `R/POSTMORTEM_HUD_AKTIONSLEISTE_R1.md` (V-1519).
  - V-1379/1381/1400 (Vorhang, Plakette, Flickenteppich).
  - V-2004/2005 (q797/798).
  - Aqua r50: leere Fassungen, verzerrte Pille.
- **Gate:**
  - `T/hud-fit-r14.mjs`, `T/hud-skins-r1.mjs`, `T/_hudvorlage.mjs`.
  - Handwerks-Gate Kit-Teile (Stamm §4 B).
- **Hub-Karten:** Frage, 1–2 Sätze, Bild. Optionen = Bildbeschriftungen. Bewegung als Video. Keine Suchbilder.

## 2 · 3D, Material, Licht
- **Regeln:**
  - `C/CANON_3D_R1.md` (V-563; Tier-0-Zeilen in jeden Auftrag).
  - `R/LIGHT_MODEL_R2.md` (ein Rig, ein Tonweg, V-382/385).
  - `R/COLOR_CONCEPT_R1.md`.
  - `D/STYLE_GUIDE_3D_R1.md` (Hintergrund).
  - Clay im Vordergrund, realistischer Hintergrund (V-1171). Hero-Shots und Renders immer mit der Spiel-Knete (kfb-clay v1.1); Items auf der Item-Bühne `50_BLENDER/HERO_R1/stage/item-clay-stage.html` (V-2509).
  - Keine gemalten Glanzpunkte.
  - Gerade gegen Rund auf jeder Größe.
  - Bilder fertig zusammensetzen, nicht neu beleuchten.
- **Golden:**
  - `R/CLAY_SSOT_R1/golden.v1.4.html` (V-1839/1853).
  - `R/CLAY_LICHTKANTE_R1/`.
  - `R/LOOKCAL_R2/gold_*.png` (V-1544).
  - `R/E2_REFERENCE/E2_approved_closed_lid_skin.png`.
  - Joyride J17 als Gesamt-Look-Maßstab.
- **Anti:** `R/KONTAKT_AO_R1–R4` (geparkt).
- **Gate:**
  - `C/CRITIC_3D_R1.md`.
  - `C/test/bpy_gate_smoke.py`.
  - Proof-Bühne `R/PROOF_STAGE_R1/` (Clay, Licht, Augen).
  - Hub-Bild-Gate.

## 3 · Szenenkomposition und Welt
- **Regeln:**
  - `C/KONZEPTBLATT_R1.md` (V-561: keine Szene ohne Konzeptblatt und Kritik).
  - `R/SPEC_SCENELET_R2.md`.
  - `R/KONZEPTBLATT_KFB_PLACE_R1.md` mit `C/lib/kfb-place-*.mjs` (V-748/749).
  - `R/MENTALES_MODELL_WELT_R3.md`.
  - `R/SPEC_PLACEMENT_GRAMMAR_R2.md`.
  - `C/sources/ETHERINGTON_REGELN_IN_ZAHLEN_R1.md` (Erdung, Komposition).
  - `R/TRANSITION_INTENT_R1.md` (Speckle-Übergänge).
  - Jedes Objekt hat eine Geschichte.
  - **Materialcodes (Pflicht, V-2543):** Jeder Übergang Objekt ↔ Gelände (Diorama, Fels, Baum, Prop, Bühne) trägt die KFB-Bodensprache: Knet-Kügelchen, Kiesel und Steinchen, der Fußkontur folgend, mit der Entfernung kleiner, in der Phase der Farbbänder des Bodens und hell als Standard (V-1132, V-1150, V-1160, V-1189, V-1201), plus Kontaktschatten (V-1701, V-2259). Erzeugt wird das über den WFC-Löser (`kfb-place-cascade`, Abstand zum Fuß als Gelände-Kontext, Rand-WFC V-1954); jedes neue Diorama wird dem Rand-WFC gemeldet, kein Sperrkreis ohne Saum. Kein Objekt wird ohne Materialcodes abgenommen; das Nahbild vom Fuß gehört in jeden Beleg.
  - Steine folgen der Fußkontur, nicht radial.
  - Pop-ups sitzen, sinken nicht.
  - KayKit als Zonen, nicht als Streugut.
  - Ein Diorama gilt erst als eingebaut, wenn es im Spiel integriert ist: Helligkeit wie im Studio, Materialcodes und Kontaktschatten am Fuß, Geländeanschluss, umgebender Bewuchs bzw. Waldrand und Wege. Ein frei stehendes Diorama auf blankem Gelände ist ein Prüfstand-Zwischenstand, kein PASS (V-2540, Georg: „totaler Fremdkörper“). Ein Kontaktsaum ist nie heller als der Boden; jede helle Linie an einer Kante (Saum, Fuß, Bühnenkante) ist ein Fehler und wird vor der Abgabe im Nahbild geprüft (V-2541, „wieder der Schatten-Saum-Bug“).
- **Golden:**
  - `R/DIOBODEN_R1/` (q648/649).
  - `R/LOOKCAL_R2/`.
- **Anti:**
  - V-1561-Linie (Dioramen nach Messwerten).
  - Radiale Sternlinien.
- **Gate:** `T/design/props-gate.mjs`, `kit-gate`, `viertel-gen-gate`, `T/dioramen-naht.mjs`; dazu je Objekt das Fuß-Nahbild (Materialcodes da, Kontaktsaum nie heller als der Boden).
- **Klärung:** Die 10 Konzeptblätter in `65_SCENELETS/` sind R1 vom 20./21.10. Sie sind vor Clay v1.2 und V-1887 entstanden. Vor neuer Nutzung werden sie geprüft.
- **Lücke:** Kaum freigegebene Diorama-Bilder.

### 3a · Spenderszenen (V-2451)
- **Regeln:** Ganze, fertige Spielumgebungen als Spender statt Einzelteile oder 2D-Parallaxe; Look fair nur am Original (Blender-Szene), nicht am verkleinerten Web-Paket beurteilen; Voxel ist kein Muss mehr.
- **Standard-Builds:** WS0 `~/kfb-ws0/donors/_tools/` (`stkfetch.py`, `stk2glb.py`, `render.mjs`, `view/`); Las-Dunas-Originalszene unter `~/kfb-ws0/donors/stkroot/`.
- **Lücke:** Noch keine Szene gewählt; erster Vergleich Original gegen KFB-Licht und Clay durch WSB.

## 4 · Regie, Kamera, Belege
- **Regeln:**
  - `R/BELEG_STANDARD_R1.md` (V-1609). Aufnahmen aus dem Spiel immer mit dem aktuellen Site-Start `SLICE1_HASH` (src/siteHash.js) plus nur den nötigen Schaltern, nie mit alten Test-Hashes (z. B. langer m1-Hash mit start=wfc → gestrichenes Amphitheater, V-2498). Wer Bilder weitergibt, sieht jedes vorher selbst an. Bilder für Georg (Hub, Abnahme) kommen aus dem Spiel, ohne Debug-Text oder Prüf-Overlays, groß, ein Bild pro Aussage; Prüfbögen mit Overlays bleiben intern (V-2532, Georg q993: „wenig hilfreich“; die DocCheck-Kollegen spielen kein AI slop).
  - Eine Bühne für Abnahmen (V-1887, Kampfbühne `T/lib/buehne.mjs`, Konzept `R/KAMPFBUEHNE_R1/`).
  - Die Proof-Bühne `R/PROOF_STAGE_R1/` ist Werkstatt für Blender-Look.
  - Kameras nur von vorn oder von der Seite, nie von hinten.
  - Feste Presets relativ zur Blickrichtung von FB.
  - Spiel-Look in jedem Beleg.
  - Fahrkamera 12°.
  - Genre-Grammatik nennen, zum Beispiel Produktfilm: Hero, Drehteller, Scan, Makro, Kamerafahrt.
  - Trailer aus echtem Spielmaterial in Remotion: Haken, Spielmomente, Steigerung, Titelkarte. Musik aus Bubble FM bzw. Suno-Stems.
- **Golden:**
  - `R/HERO_RUN_SHOTLIST_R1.md` (Referenz).
  - Abnahmelauf `R/ABNAHME_S01/`.
- **Gate:**
  - `T/lib/beleg.mjs` (belegVideo: eine Kamera für alle Belege).
  - `T/lib/fbKanon.mjs` (vor jedem FB-Beleg).
- **Lücke:** Kein freigegebener Satz „so sieht ein guter Beleg aus“ (Bild/Video). Wird mit dem nächsten PASS-Beleg angelegt.

## 5 · Cartoon-Animation, Mimik, Augen
- **Regeln:**
  - `ANIMATIONSBIBEL_R1.md` (V-919, maßgeblich; `MOTION_GUIDE_R1.md` ist älter).
  - `R/AUSDRUCK_R1/MENTALMODELL_BRAUEN_AUGEN_R1.md` und `ACTING_KATALOG_R1.md` (V-1785/1833).
  - Avery-Stufen fein, cartoon, extrem. Eye-Pop nur extrem.
  - Bewegung aus vorhandenen Clips (Motion Library, KayKit, Mixamo), keine eigenen.
  - Auswahl und Vorschau auf Extremposen Ausholung und Aufprall.
  - Keine Gliedmaßen im Körper.
  - Augen über den Augen-Pfad. Der Host ruft `setState('rest')` und `update(dt)`.
- **Golden:**
  - `R/AUSDRUCK_R1/a*.jpg`, `R/KAMPF_MIMIK_R1/q644`.
  - `R/MOTION_BLOCKS_KAMPF_R1/*.mp4` (V-1903).
  - `R/IDLE_R1/`, `R/LAUFSTUFEN_R1/`.
- **Anti:**
  - V-1783 (q683, Brauen heuristisch).
  - `R/KRITIK_KAMPF_ANIM_R1/BERICHT.md`, `R/BLINDE_KRITIK_R2_ANIMATION`.
- **Gate:** `T/limbClip.mjs`, `T/anim-takt-audit.mjs`, `T/_ausdruck-blatt.mjs`, `T/fb-canon.mjs`.
- **Lücke:** Kein als PASS markierter Golden-Clip-Satz. Ihn bilden die nächsten Abnahmen.

### 5a · Augen
- **Regeln:** Jede Figur hat KFB-Augen, Lider als dünne E2-Haut, nie Kappen, nie doppelt, nie schielend. Andere Sitzungen nutzen den Augen-Pfad des Spiels und setzen nie selbst Augen.
- **Standard-Builds:** `S/vendor/eyes/kaykit-eye-adapter.v1.js` mit Profilen `R/RESIDENT_ATLAS_S17_1to1/data/eye-rig/eye-rig-medium.batch-1.json`; `S/modules/augenR2.js` (augen=r2); Host ruft einmal `setState('rest')` und je Bild `update(dt)`.
- **Golden:** `R/E2_REFERENCE/E2_approved_closed_lid_skin.png`.
- **Gate:** `T/fb-canon.mjs`, `T/lib/fbKanon.mjs`.

### 5b · Bewegung und Posen
- **Regeln:** Vorhandene Clips unverändert. Auswahl auf Extremposen. Keine Gliedmaßen im Körper und nie durch Abspreizen reparieren. Rucksäcke sitzen wie die vorhandenen.
- **Standard-Builds:** `R/MOTION_BLOCKS_KAMPF_R1/`, `R/IDLE_R1/`, `R/LAUFSTUFEN_R1/`.
- **Gate:** `T/limbClip.mjs`, `T/anim-takt-audit.mjs`.

### 5c · Mimik
- **Regeln:** Avery-Stufen. Zuerst das Mentalmodell (Brauen über den Augen, endbasiert, Lidkopplung), nie Parameter nach Gefühl skalieren.
- **Standard-Builds:** `R/AUSDRUCK_R1/ACTING_KATALOG_R1.md`.
- **Gate:** `T/_ausdruck-blatt.mjs`.

### 5d · FrizzleBob und Figuren-SSOT
- **Regeln:** Vor jedem FB-Beleg den Stamm mergen und `fbKanonPruefen(page)` laufen lassen. Außerhalb des Spiels FB nur aus `appearance.export.v.web`. SSOT = Daten plus gebackener Web-Build je Figur, Freigaben über `freigabe()` statt Hash.
- **Standard-Builds:** `CHARACTERS_R1/`, `tools/build_character_registry.py`, `tools/check_character_parity.py`.

## 6 · VFX, Treffer, Zerstörung
- **Regeln:**
  - `R/KRATER_MENTALMODELL_R1.md` (V-862/863).
  - `C/sources/ETHERINGTON_ZERSTOERUNG_R1.md`.
  - `R/KAMPF_VFX_R1/VFX_ART_DIRECTION_R1.md` und `BENCHMARK_HANDWERK_R1.md` (V-1508: Profi-Benchmarks, keine selbst gebauten VFX-Formen).
  - `R/VFX_VIDEOS_R1/TREFFER_GRAMMATIK_R1`.
  - `R/SPEC_CARTOON_VFX_SHAPES_R1.md`.
  - Zuerst ein physikalisches Modell, daraus 2–3 getimte Effekte am selben Objekt.
  - Effekt nur, wo sich etwas berührt, und er fliegt mit der Kraft.
  - Komponieren statt maskieren.
  - Treffer, Kollision und Tod als eine Kaskade im Rezept-Format.
  - Visceraler Cartoon-Wrestling-Stil, kein erzwungenes Papier oder Tusche.
  - Spender-Effekte zuerst so nutzen, wie der Spender sie gedacht hat; Auswahl und Anpassung nach `R/VFX_KATALOG_R1/vfx_katalog.r2.json` (V-2151). Handwerk (Zeitplan je Effekt, Rückstand, Kontrast statt Helligkeit, Blitze klein und kurz, Rauch weiß aufnehmen und tönen, Brocken dunkel, Glühen kühlt schnell, Einschlags-Sprites zur Kamera versetzen, Ton auf das Zündbild): `R/VFX_KATALOG_R1/REHAN_GAME_VFX.md`; dessen eigene Lichter/ACES/Bloom gelten nicht (ein Rig, V-385/386).
- **Golden:**
  - Krater (`75_REFS/crater_golden_r1`).
  - `R/ENDE_KASKADE_R1/` (V-1875/1876).
- **Anti:** V-1896 (Schmelzen aus Würfeln), V-1621, V-1904.
- **Gate:** `T/design/crater-gate`, `fracture-gate`, `T/_ende-gate.mjs`, Treffer- und Kaskadenrezept-Tests.
- **Klärung:** Combat-VFX baut der Stamm bzw. WS0. WSA veröffentlicht nur (V-2019 ersetzt V-1520).
- **Lücke:** Aus `O/vfx/VORBILDER_R1.md` ist noch kein Treffer- oder Explosions-Golden gewählt.

### 6a · Voxel-Zerstörung (V-2450)
- **Regeln:** Alle Voxel-Gebilde verhalten sich gleich und sind nur nahe am Spieler aktiv. Die offene Welt setzt sich mit der Zeit wieder zusammen. Mittellinien-Wände im Kickoff sind eine Idee, kein Auftrag.
- **Standard-Builds:** `S/modules/destruction/` (volume, voxelize, Stütz-Prüfung, Schutt, Reste); Voxel-Baukasten R4 (WSA Patch); Voxel-Stadt R0c–R1b (WSB).
- **Lücke:** Ein Zellformat, ein Treffer-Eingang mit Auto-Impuls im gemeinsamen Fahrzeugkern, Innenräume und Stockwerke, Nah-Aktivierung mit Schutt-Budget.

## 7 · Ton und Musik
- **Regeln:**
  - `R/AUDIO_ROUTING_R1.md` (V-841, ein Audio-Owner).
  - Sound-Atlas zuerst, ElevenLabs für echte Lücken (V-1989). Erzeugt wird durch WS0 über das vorhandene Skript, bis Georg „eng“ sagt.
  - `R/SUNO_SSOT_R1.md` (V-689) und `R/SONG_SPEC_R3.md`.
  - `R/MUSIK_UEBERGAENGE_R1.md`.
- **Golden:** `R/ARENA_TON_R1/*.mp4`, `R/BODENTON_R1` (alt/neu).
- **Gate:** `R/song_gate.py`, `T/_ton-bestand.mjs`, A/B-Hörbelege.
- **Klärung:** Der Merksatz „WS0 macht SFX“ und V-1989 widersprechen sich nicht. Die Reihenfolge ist Atlas, dann ElevenLabs.
- **Lücke:** Keine freigegebene Referenzmischung.

## 8 · Text, Stimme, Dialog
- **Regeln:**
  - Texte nie aus dem Nichts (V-2098). Quellen sind Georgs Zeilen, Kartentexte und Golden Samples.
  - `R/TRIPLET_SSOT_R1.md` (V-698) und `R/TRIPLET_SET_SPEC_R2.md` (Form nach V-700).
  - `R/BNWN_TON_R1.md`.
  - `R/SPRECHBLASEN_SSOT_R2.md`.
  - `R/VOICE_CASTING_R1.md`.
  - HeyGen:
    - offizielle Audio-Tags;
    - keine getippten Pausenlängen, eine Szene je Clip;
    - eine Einfüge-Box;
    - Kennungen nur in einer Tabelle.
  - Spieler geschlechtsneutral ansprechen.
  - **Sprache:** Alles im Spiel ist strikt Englisch. Texte kommen aus einer Stringtabelle mit Schlüsseln, damit eine Übersetzung später möglich ist. Kein Text steht fest im Code oder im Bild (Georg 23.11.).
  - **Inszenieren statt beschriften:** Kein Wort erklärt, was Bühne, Licht, Ton und Bewegung zeigen sollen (Anti-Sample 3).
  - HeyGen nur für sprechende Avatare (Bullauge, Moderation) mit Georgs Zeilen. Kein Text-zu-Video als Trailer, Anti-Sample 2.
- **Golden:**
  - `R/META_TEXTE/GOLDEN_SAMPLES_AQUA_R1.md`.
  - `T/ref/V204_plain_bubble_reference.jpg`.
- **Anti:**
  - `R/META_TEXTE/ANTI_SAMPLES_R1.md` (Falkenstein).
  - `fail_lauf_A_5.jpg` (Sprechblasen).
- **Gate:**
  - `R/triplet_set_check.py`, `T/chatter.mjs`.
  - Blind-Text-Kritik (ein Slop-Marker = FAIL).

## 9 · Metanarrativ und Kanon
- **Regeln:**
  - `R/SLOP_METANARRATIV_R1.md` (V-1483), `R/META_NARRATIVE_R1.md` (V-294/295).
  - `R/CHARACTER_SSOT_R2.md` und `CHARACTERS_R1/` (V-1611).
  - Würfelmonster sind Schöpfungen von Hunky und MiB (V-1705).
  - Aqua-Metanarrativ (V-2050).
  - **Auffangen statt basteln:** Eine bekannte technische oder gestalterische Schwäche geht als Vorschlag an Georg, sie metanarrativ zu framen (Kayfabe, Glitch, Alpha/Omega). Sie wird nicht verdeckt.
- **Golden:** Golden-Sample-Slops (V-1485, PR #469).
- **Lücke:**
  - Normalisierungsamt, Hunky & Dory und BNWN haben keine Golden-Beispiele.
  - Das Regiebuch der Buchmaschine (`R/buchmaschine/REGIEBUCH_BUCHMASCHINE_R1.md`) ist nicht freigegeben.

## 10 · Beschaffung (Use What Works)
- **Regeln:**
  - Leiter im Stamm §2a.
  - Kit-Assets unverändert (V-574).
  - Quellen-Vorrang KayKit > Tiny Treats > Quaternius > Kenney.
  - Zuerst die 3D-Suche (mcp 3d-assets), dann Asset-Librarian und patch.gg.
  - Keine selbst gebastelten Requisiten (V-511).
  - Ein bezahltes Pack nur nach Georgs Ja.
  - Keine Lizenz-Floskeln.
  - Meshy erst bei echtem Bedarf mit Georgs Freigabe (V-2099, `R/TOOLS/MESHY_MCP_WORKFLOW_R1.md`).
  - Fünf Werkzeug-Orte (`R/TOOL_MAP_R1.md`, V-390).
- **Gate:** `tools/package_check.py`, `tools/brief_gate.py`.

## 11 · Spielschleife, Kampf, Waffen
- **Regeln:**
  - `R/GAME_LOOPS_R1/SPIELSCHLEIFEN_R1.md`.
  - `R/SPIELMODI_R1.md` (V-1665).
  - `R/WEAPON_GRIP_MODELS_R1.md` und `O/konzepte/WAFFENHALTUNG_R2.md`.
  - `O/waffen/WAFFENKAMMER_R1.md`.
  - Waffen-Standard R1 (Anker `KFB_Grip_R/L`, `KFB_Head`).
  - Jede Waffe hat eigene Farbe, und die VFX-Farbe folgt dem Meta-Typ.
  - I ist die einzige Interaktionstaste.
  - Begegnungs-Taktung.
- **Golden:** `R/WAFFEN_NACHWEIS_R1/`, `O/*-reference-r1/`.
- **Anti:** `R/GAMEPLAY_CRITIC_R1.md` (V-825).
- **Gate:**
  - `T/waffenHalt.mjs`.
  - Referenz- und Video-QA je Waffe.
  - `T/combat-cascade*.mjs`.
- **Lücke:** Kein freigegebener Golden-Gameplay-Clip.

### 11a · Waffenhaltung und Nahkampf
- **Regeln:** Zuerst das Griffmodell: hintere Hand am Stielende, vordere gleitet, Masse im Kopf, Bogen, Arme beim Aufprall gestreckt, Treffer an echter Berührung. Waffe an der Haupthand, Nebenhand per IK am Griffpunkt. Kit-Waffen mit eigenen Slots und Clips unverändert.
- **Standard-Builds:** Anker `KFB_Grip_R/L`, `KFB_Head`; `R/WEAPON_GRIP_MODELS_R1.md`; `O/konzepte/WAFFENHALTUNG_R2.md`.
- **Gate:** `T/waffenHalt.mjs`.

### 11b · Fahren und Cockpit
- **Regeln:** Fahrkamera 12°. Cockpit über den Adapter (V-2450): Vireo zuerst; das KFB-Armaturenbrett baut WSB einmal; der Fahrer zeigt vor der Kamera weder Kopf noch Oberkörper.
- **Standard-Builds:** `S/vendor/patch-car/` (car.js, effects.js, sound.js, Release 3.0.3); `S/vendor/patch-car-model/` (Namen `eye_driver`, `part_steering_wheel`, `part_needle_*`, `showInside(true)`).
- **Lücke:** Der Kamera-Code von Patch ist nicht übernommen.

## 12 · Web, Landingpage, Dashboards
- **Regeln:**
  - Bestand zuerst: InstaLanding (98 Bausteine) und `R/WEB_DESIGN_STUDIO_R0/WEB_UI_WERKZEUGE_R1.md` (17 Werkzeuge). Verhalten und Bewegung übernehmen, der KFB-Look bleibt.
  - Vorschauen für Georg als veröffentlichtes Artefakt, nie als lokaler Server.
  - Wichtige Knöpfe nicht an den unteren Rand, weil das Artefakt-Fenster unten abschneidet.
  - Große Builds als Artefakt: höchstens 511 Dateien, keine glb, keine data:-URLs.
- **Standard-Builds:** `scripts/vitrine_artefakt.py` (Packer), Hub-Artefakt als Vorlage für Karten und Briefings.
- **Lücke:** Kein freigegebenes Golden für Website oder Landingpage.

### 12a · Aqua-Seite (DocCheck)
- **Regeln:** Rollen auf `dc/aquarium-standalone`: Aquarium-Chat besitzt die Spiellogik, Polish-Chat besitzt radio, hudReakt und suchLicht. Aqua-Rückmeldungen gehen direkt zwischen Georg und Aqua-Chat. Bullauge-Videos bleiben fotoreal. Nur entfernen, was Georg nennt. HUD nur aus dem Aqua-Kit (`hud_kit/kit.json`).

## 13 · Decks, Karten, Slides
- **Regeln:**
  - Je Deck ein Dossier: Quellen → Essay → Deck → Karten → Song (V-363, `R/DECK_DOSSIER_ARCHITECTURE_R1.md`, `registry/assets/v1/decks/<deckId>.json`).
  - Benennung immer mit deckId und gedrucktem Titel.
  - Karten sind Comic-Panels: Die KFB-Tuschekontur ist die Schnittkante. In der Welt eine flache Ebene mit Kontur und KFB-Rückseite. Zuschnitt als Viertelseite, Randnotizen bleiben.
  - MedKayfab ruht.
- **Standard-Builds:** Skill `kfb-deck-essay`; Leser-Spender `FrizzleBob/index.html`.
- **Lücke:** Kein KFB-Standard für Slides. Wenn Georg ein Deck will, über den Artefakt-Typ Slides.

## 14 · Video und Trailer
- **Regeln:** Skill `kfb-video` (WSV) mit Einrichtung, Pipeline, Look-Regeln und QA. Trailer aus echtem Spielmaterial in Remotion (Ast 4). HeyGen nur für sprechende Avatare mit Georgs Zeilen (Ast 8). Cut-out à la Gilliam nur mit Gag-Konzept aus echtem Handwerk und Storyboard.
- **Standard-Builds:** `KFB_HUB/60_VIDEO/remotion/` mit `components/kfb-stage`, `60_VIDEO/LESSONS.md`.

## 15 · Technik: Git, Build, Disk, Performance
- **Regeln:**
  - Proof-Builds mit `KFB_SPLIT=1`, über file:// mit `--base=./`. Ein dist-Ordner, der überschrieben wird.
  - Kein npm install in Worktrees. `src/private` nie committen. Bundles nur additiv, vor dem Push `diff-tree` prüfen.
  - Große Repos ohne Blobs: lesen per sparse-checkout, schreiben per mktree. Exit-Code von merge-tree prüfen. Einen exportierten `GIT_INDEX_FILE` nie in derselben Shell weiterverwenden. zsh-Refspecs als `${C}:refs/…`.
  - Disk: vor schweren Läufen freien Platz prüfen, keine Klone in Dropbox, keine breiten Dropbox-Suchen. Testserver mit `srv.stop()` beenden, Vorschau-Tabs schließen.
  - GPU-Zeit nur per Readback messen. Messläufe laufen unter dem GPU-Lock.
  - Register: neue Zeilen nach der letzten V-Zeile, nie `build_decisions.py`. Sync mit `zsh ./sync_github.sh`, auf „pushed“ prüfen.
  - Neue Flags und URL-Parameter nur auf Englisch.
- **Standard-Builds:** `sync_github.sh`; `scripts/perf/ladezeit.mjs` und `ladeprofil.mjs` (Ladezeit R1); `tools/push_private_assets.sh`; `tools/package_check.py`.

## 16 · Stationen, Hub, Briefings
- **Regeln:**
  - Briefing = PFAD plus Form aus Stamm §3. Brief-Gate davor. Block FÜR GEORG nach `R/RUECKMELDUNG_FUER_GEORG_R1.md`.
  - Nur briefen, was vorhanden ist (Teile, SDKs, Figuren erreichbar), und nur, was der Empfänger kann (`R/RECEIVER_CAPABILITIES_R1.md`; Claude Design baut nur Code).
  - Teure Modelle (Astra, Fable) nur für ganze Jobs mit fertigen Eingaben. Nie Stopp- oder Pausentexte schicken; Pause heißt: nichts senden.
  - WSA-Chats nur zum Veröffentlichen, gebündelt zu Meilensteinen. Immer sagen, welcher WSA gemeint ist.
  - Material als GitHub-Verweis (privater Branch plus Ordner), nie als ZIP. Ausnahme Claude Design: ein ZIP mit Briefing und Dateien, privat auf GitHub, Kopie in Dropbox (V-2495).
  - Hub: Jede offene Wahl ist eine Bildkarte, jeder Einfügetext ein Briefing, im selben Zug. Im Hub steht nur, was Georg jetzt einfügen oder entscheiden kann: Titel im Klartext „Station · was · warum jetzt“, ein Satz Kontext, wo die Station gerade steht; keine Abhängigkeits-Kürzel wie „[nach b644 Stufe P1]“. Wartendes und Reihenfolgen führt WS0 in `replies/WS0_WARTESCHLANGE.md` und legt die Karte erst hin, wenn sie dran ist (V-2496). Für fähige Empfänger (WSA-Chats) je Station ein Sammel-Briefing statt vieler Einzelkarten: Teile in Reihenfolge, je Teil eine Startbedingung, die der Empfänger selbst prüft; WS0 managt das nicht kleinteilig (V-2497). Briefings sofort als erledigt markieren. Optionen = Bildbeschriftungen, ein Vergleich je Bild, keine Suchbilder, keine Zahlen.
  - Nur die fünf Orte aus `R/TOOL_MAP_R1.md`, keine neue Seite.
- **Kanäle:** WSB über `R/WSB_KANAL/` plus `50_BLENDER/STATUS.md`, jede Nachricht wird quittiert · WS1 `comms/ws0-ws1` · WSV `comms/ws0-wsv` · WSR `comms/ws0-wsr` · Webchats, AD und WSA über Hub-Briefings.

## Pflege
Neue Erkenntnisse kommen über den Rückkanal (Stamm §8). Sie werden in eine dieser Karten oder den Stamm eingeordnet, es entsteht kein neues Einzeldokument. Golden und Anti wachsen mit jeder Abnahme: Was Georg mit PASS abnimmt, kommt als Golden in den Ast, was er mit FAIL ablehnt, als Anti.
