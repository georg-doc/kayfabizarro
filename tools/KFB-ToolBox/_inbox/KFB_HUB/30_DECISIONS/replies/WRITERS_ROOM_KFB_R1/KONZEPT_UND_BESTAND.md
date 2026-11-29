# Konzept und Bestand für den Fable 5 Writers Room KFB (R1, 24.11.2026, WS0)

Gesammelt und verdichtet aus dem Bestand. **Nichts ist neu geschrieben.** Beispiele stehen wörtlich (je höchstens zwei Zeilen) mit Quellpfad. Pfade sind relativ zu `KFB_HUB/30_DECISIONS/` (Register-Ordner), außer wo `Spiel:` davorsteht (Spiel-Repo `nahkampf-wt`, Stand @5896e7e3). Kopien der wichtigsten Dateien liegen im Unterordner `bestand/`.

Begriff: **Chatterbox = Triplet-Logik der NPC-Dialoge** (Georg 24.11., siehe F0).

Gliederung: A Triplet-Modell · B Satzbild und Rufe · C Opener und Stand-up · D Karten-Tratsch und Weltwissen · E Gespräche über Karten (Spekulation, Kayfabulieren) · F Chatterbox, Stimme, Fluff-o-lect · G Songs und Writer's Room (Format-Vorbild) · H Ton, Golden und Anti-Samples · I Figuren, Decks, Dossier · J Daten im Spiel · K Stand und Lücken.

---

## A · Triplet-Modell

**A1 Wo alles zusammenläuft.** `replies/TRIPLET_SSOT_R1.md` (V-698) ist die eine Stelle für Karten, Dialog, Tratsch und Songs. Tier 0: Jede Sitzung liest hier zuerst. Kartentext führt der Druck (V-242, V-696); Titel in normaler Schreibweise (V-271).

**A2 Die Kartenzeile.** Eine Zeile je Karte, Englisch, in einem Atem (8 bis 20 Wörter, 80 bis 95 Zeichen), ein ganzer Satz mit Fluss. Kein Etikett am Zeilenanfang, keine Semikolons, kein Telegramm (V-700). Quelle der Form: `replies/TRIPLET_SET_SPEC_R2.md` (V-266, Verdichtung V-275, laut Register überholt durch V-277 (SSOT nennt V-277); die Form mit Doppelpunkt ist laut Kopfzeile überholt, die Kernregeln gelten weiter). Prüfer: `replies/triplet_set_check.py`.
- Georgs Goldens (14.10.) in `replies/TRIPLET_SET_SPEC_R2.md`:
  > [Remember] Crossing the Threshold: hand new cards, old self dead. Fear becomes movement. You can't un-fluff the pill.
- Beispiel für den Mitte-Doppelpunkt, der trägt (`replies/TRIPLET_SSOT_R1.md` §2):
  > Approval? Not for **The Heel**: bear hugs and eye pokes.

**A3 Methode.** Die Karte spricht selbst: Show it, Spin it, Sell it (V-373, V-231; V-373 laut Register überholt durch V-410, SSOT hält die Methode). Ein Triplet ist eine Mini-Story, keine Definition (V-235). Closure: Die Karte wird nicht erklärt, eine semantische Lücke ist erlaubt, eine mechanische Ungenauigkeit nicht (V-266). Nur Wörter der Karte (90 bis 95 Prozent), höchstens ein Fluff-o-lect-Wort (V-275, Check S5, W4).

**A4 Gewichtung.** Korrektur V-1180 (Georg 01.11.): Triplets und Gespräche drehen sich um **Titel und Lore**; Power ist meta-satirisch und höchstens Seitenhieb. Im Song: „Der Song erzählt die Karte, nicht ihre Spielregel“ (V-372).

**A5 Zwei Formen.** Dialog-Set (Intro, Kartenzeilen, Outro „Stay Fluffy!“) und Deck-Song (`replies/SONG_SPEC_R3.md`). `replies/TRIPLET_SSOT_R1.md` §3.

**A6 Prüfregeln für gesprochene Zeilen (R1.3).** Im Spiel-Repo als Daten: Spiel: `src/data/npc/tratsch/tratsch-data.r1.json`, Block `rules` (Auszug in `SAMPLE_TRIPLETS_UND_POOLS_R1.json`). Wichtig für den Raum:
- S4 „Nicht vorlesen; Aussage + Pointe der Karte.“
- S8 „Opener bettet ein: Opener + Zeile = ein Satz; nie lose Wörter, nie Ballast-Satz.“
- S11 „Absurd statt Klischee (kein Büro/HR/Sitcom).“
- S13 „Lint/Gate-PASS ist kein Qualitätsbeweis.“
- F4 „Erst Probe (8–10 Zeilen) an Georg, dann skalieren.“

**A7 Stand der tr1-Zeilen im Spiel.** 530 Zeilen in 11 Decks, ganze Sätze, Titel im Satz, kein Doppelpunkt; **Entwurf, nicht abgenommen** (Georg: „Der Tratsch ist okay, aber die Triplets sind falsch.“, `docs/ws-npc/tratsch/README.md` im Spiel-Repo). Beispiele (aus `SAMPLE_TRIPLETS_UND_POOLS_R1.json`, Quelle Spiel: `src/data/npc/tratsch/tratsch-data.r1.json`):
> Find an exit to The Maze? Spoilers, there is no outside.
> Gregorian Chant hypnotized the arena until polyphony ruined everything.

Sichtbare Schwäche für die Probe: Viele Zeilen sind Lore plus „because/so“ ohne Pointe, zum Beispiel „The Monophonic Monastery limits you to one single melodic line, because tonality did not exist yet.“

---

## B · Satzbild und Rufe

Quelle: `replies/TRIPLET_SSOT_R1.md` §2b (V-699, V-712).
- **Kartentitel immer fett**, höchstens **eine kursive Stelle je Sprechblase** (Betonung, Umkehrung, Pointe).
- **Rufe fett, genau so:** **Bingo!** · **Boggle...?** · **Bongo.** · **Blödsinn!** · **Humbug?!**
- **Bedeutung (V-712):** Bingo! annehmen · Boggle...? mehr davon, offen · Bongo. weiches Nein, später · Blödsinn! hartes Nein, Dialog endet · Humbug?! vergessen bzw. löschen (Kayfabe Men in Black, V-530). Das Satzzeichen trägt die Haltung, gilt für NPC, Fahrzeug, Ort, Objekt.
- Änderung V-1070 (Georg 31.10.): Rufe zeigen nur die Haltung; wer eine Karte gehört hat, kennt sie. Rufe sind nicht in jedem Austausch Pflicht.
- Kayfa-Formen (KayfaBINGO! usw.) bleiben dem Tisch; im Spiel gilt die V-699-Schreibweise (V-704).
- Sprechblasen strikt Englisch (V-650); zuerst als Klartext („decodiert“), Fluff-o-lect später.
- In Suno-Lyrics und Sprachausgabe kein Markup.

---

## C · Opener und Stand-up

**C1 Opener-Pool.** Freigegeben V-218 (Georg 14.10.: KEEP u. a. „{title}.“, „Do you know“, „Ever tasted“, „I once met“, „Let me tell you about“, „You know the thing with“, „Did you ever try“, „What if“, „Have you heard of“), erweitert V-229 (19 von 20 Kandidaten, u. a. „Did you hear of“, „Anyway“, „Which brings us to“, „Meanwhile elsewhere“, „No wait“, „Before we continue“, „Here is something nobody asked for“, „This one has a rule“, „The thing about“, „Everyone agrees“, „Not a metaphor“). Pool R2 und Anekdoten-Formen (Nachbar, Buch, Film, unter dem Bett, Poesiealbum, Tante, Serviette, anonymer Brief, Glückskeks) und Bogen-Modell: V-339, V-325 (Opener nicht mechanisch verteilen). Daten im Spiel: Spiel: `src/data/spoken/ssot-lines.r1.json` (`openersA` 6, `openersT` 8; Auszug in der Beispieldatei).
- Regeln: Kein Opener doppelt im Track, Familien mit mindestens 10 Zeilen Abstand (V-280, laut Register überholt durch V-325; Prüfregel S9 hält den Abstand). Opener muss grammatisch und inhaltlich zur Karte passen (`replies/TRIPLET_SET_SPEC_R2.md` „Opener“).
- Kandidaten 24.10. (Satz-Opener Gerücht: „Between you and me,“ „Don't tell anyone, but“ „I heard“ „Legend has it“ „Rumor has it“ „They say“ „Word is“): Status Kandidat, Freigabe offen (Spiel: `docs/ws-npc/tratsch/README.md`, Ursprung `OPENER_POOL_BY_STANCE_R1.json` auf Zweig ws-song/workshop-r1, nicht lokal).

**C2 Recherche zu den Openern.** `replies/OPENER_RESEARCH_INVENTORY_R1.md` (14.10.): 43 Operatoren (25 OP, 10 UP, 8 FW) und 8 Beat-Grammatiken BG-1 bis BG-8 aus dem Perplexity-Doc „KFB Modular Storytelling Research: Openers, Fourth-Wall Sockets & Bridge-Free Beats“. Befund: Im Pool fehlen Uptake- und Fourth-Wall-Operatoren und Beat-Grammatiken; Ort- und Situations-Opener nur als Ansätze; NotebookLM-Inhalte nie gelesen.

**C3 Stand-up-Handwerk.** `replies/STANDUP_RESEARCH_DIGEST_R1.md` (NotebookLM „The Architecture of Stand-Up Comedy“, 32 Belege): Wortökonomie (kein überflüssiges Wort vor der Pointe, „funny word“ am Satzende, kein Witz im Setup), Dreierregel (zwei setzen, das dritte bricht), Haltung nach Judy Carter (weird, scary, hard, stupid), Reframe-Filter nach Scott Dikkers (irony, character, shock, hyperbole, wordplay, reference, madcap, parody, analogy, misplaced focus, meta), Opener-Arten (beobachtend, Anekdote, Geständnis, Hot Take, Crowd Work gesperrt, vierte Wand, „elephant in the room“), Übergänge (thematische Brücke, Tag-Brücke, harter Schnitt: „Anyway“ und „Which brings us to“), Set-Bau (Tags, Callbacks, „Hammock“).
- **Abgrenzung (Georg 14.10.):** Ein KFB-Triplet ist kein Witz nach Greg Dean; die Witz-Theorie ist Handwerk für Opener, Set-Bau und Figuren, kein Prüfraster für Triplets.

**C4 KayfabeTips.** Erzählregeln für Opener und Bridges: „therefore“ oder „but“, nie „und dann“ (`replies/BACKLOG_KAYFABULIEREN_R1.md` §2; Korpus `media/prompts/KAYFABE_TIPS_corpus_v1.md` auf main, nicht lokal; `replies/SONG_SPEC_R3.md` B7 beschreibt „5 KayfabeTips“).

---

## D · Karten-Tratsch und Weltwissen

**D1 Konzept.** Spiel: `docs/ws-npc/KARTEN_TRATSCH_KONZEPT_R1.md` (WS-NPC, 23.10., von Georg freigegeben; Kopie in `bestand/`). Kern (Georg 23.10., `replies/TRIPLET_SSOT_R1.md` §4):
- Karten wandern von Kopf zu Kopf, erzählt wird mit Quelle (Gerücht D2, V-602), Ketten freigegeben.
- **Kein thematisches Matching.** Der Mismatch ist gewollt: „kognitive Dissonanz als Resonanzraum“, Satire auf Filterblasen.
- „Conflict is king!“: Ein Dramaturg wählt Begegnungen und Karten (Phasen Aufbau, Konflikt, Ruhe).
- Identität: Jede Figur hat ein Signatur-Deck (`SIGNATURE_DECKS_R1.json`, 62 Figuren, bestätigt 20.10.) und eine Tratsch-Art (Tratschmaul, Skeptiker, Übertreiber, Schweiger; für Humbug zusätzlich angepasst oder rebellisch).
- Rückfall ohne Triplet: Titel plus bereinigte Lore wörtlich, Opener davor, Power nie (Checks F2, D2).

**D2 Stufen.** 0 Daten, 1 sichtbare Szene, 2 Debatte, 3 Spieler, 4 emergente Weltbilder. Stufe 0 ist gebaut und gerechnet, im Spiel läuft der Tratsch noch nicht (`replies/TRIPLET_SSOT_R1.md` §5).

**D3 Ein Tratsch-Austausch, Beispiel** (Spiel: `docs/ws-npc/tratsch/protokoll_haupt_s7.md`, Seed 7):
> Do you know the law did not evolve to protect artists, so **Copyright Bot** will protect the owners of the catalog?
> Everyone agrees. Reach the end of the **Level Goal**, and your reward is a slightly harder level.

**D4 Weltwissen.** `replies/WELTWISSEN_MODELL_R1.md` (V-1066, V-1070, Georg 31.10.): Karten sind das Weltwissen der Figuren; Eintrag „Karte · Quelle · Wissensform (gesehen, beteiligt, erzählt) · Haltung · Tag“; Haltung statt Tor; Zeuge, Auftrag, Tausch, Saat, Streit; dieselbe Figur ist in zwei Spielen verschieden. Meme-Ökologie (V-730): zu schnelle Verbreitung ruft die Men in Black (V-530).

**D5 Begrüßungen.** Spiel: `src/data/npc/greet.lines.json` (`kfb.npc-greet-lines/1`): Schlüssel `greet.cure`, `greet.fight`, `greet.known`, **alle leer**. Vertrag im Dateikopf: „Texte liefern WS0/Writers Room (je Grund 3–5 kurze Varianten … pro Figur färbbar); WS-NPC erfindet keine.“ Sprache Englisch (V-650).

---

## E · Gespräche über Karten

**E1 Karten-Spekulation (V-702, V-697).** `replies/BACKLOG_CARD_SPECULATION_R1.md`: Zwei oder mehr Figuren stehen vor einer **fremden** Karte und erschließen sie mit ihrem Weltwissen, jede mit Pitch, Bedenken, Deutung; aufgelöst wird nichts. Paarung nach Spannung (Beispiel Caveman Philosophie gegen Demon Lord Dystopia über eine Dystopia-Karte). Rufe als Reaktion; Zuschauer bleiben stehen; später mischt sich der Spieler ein (Interpretationsrätsel im Stil von Monkey Island). Stufe A ist ein Gesprächsprotokoll als Text, Georg liest und urteilt.

**E2 Kayfabulieren (V-703).** `replies/BACKLOG_KAYFABULIEREN_R1.md`: Story-Zug vor King Kayfabian mit drei Scene-Karten; Verknüpfung per Dropdown wie Opener und Mini-Bridges (therefore oder but); Urteil mit den Rufen; NPC-Vorführung ohne Bild als Protokoll vorgesehen. Konzeptpapier im privaten Zweig unter `75_REFS/story_table_kayfabulieren_r1/` (nicht lokal).

**E3 Gesprächs-Choreografie (V-706).** Beat-Liste für lebhafte Debatten (zuhören, reden, auf Karte zeigen, Pitch, …); Clips und Choreografie liegen bei WSB, nicht Aufgabe des Raums.

---

## F · Chatterbox, Stimme, Fluff-o-lect

**F0 Begriffskorrektur (Georg 24.11.):** **Chatterbox = die Triplet-Logik**, das Modul, mit dem NPCs miteinander reden (und mit dem Karten in Songs als Triplet erscheinen). Die wortlose Plapperstimme der Dark-Fluffer-Monster ist nur ein Rest bzw. eine Stimmvariante. Der Bestand benutzt „Chatterbox“ in `replies/CHATTERBOX_SPEC_R2.md` und `replies/CHATTERBOX_VOICE_KONZEPT_R1.md` für die Stimme ohne Worte: das ist ein Drift in der Benennung. Älteste Fassung der Idee (Memory-Regel 10.10.): ChatterBox besitzt den Dialoginhalt als englischen Triplet-Pool mit Quellenbezug (deckId, Kartennummer), Beats `subject → connector → reframe`; die Stimmschicht (PR #379) spielt nur ab.

**F1 Stimmschicht (Variante).** Was die Specs „Chatterbox“ nennen, ist die Stimme ohne Worte:- Leitsatz 1 in `replies/CHATTERBOX_SPEC_R2.md`:
  > Stimme ohne Worte: Bedeutung steht in der Blase (Englisch, V-650), Identität und Gefühl im Klang.

**F2 Fluff-o-lect.** `replies/SPEC_FLUFF_O_LECT_R1_DRAFT.md` (Entwurf, V-486 bis V-506): Melodie-Sprache, Dekodieren in Stufen, Lexikon mit Fluff-Wort, Glyphe, Bedeutung; höchstens ein Fluff-Wort je Triplet-Zeile (V-275).

**F3 Gesprochene Stimmen.** Kokoro lokal, vorab erzeugt: FrizzleBob am_michael, GothGirl bf_emma (V-285, V-308); `replies/voice_casting.r1.json`. Keine Sprachausgabe zur Laufzeit.

**F4 Fahrzeug-Seele (V-810).** KnuckleBob kommentiert selten kurz, sarkastisch-schwarzhumorig im Kayfabe-Ton, ohne Auto-Pseudosprache. Beispiel im Register:
> Whoa, kid! Take it easy!

---

**F5 Triplet-Logik, drei Beats (Georg 24.11.).** Beat 1 „Freiheit ist …“, Beat 2 „letztendlich …“, Beat 3 „die größte Freiheit …“ (Georgs Beispiel; im Bestand nicht gefunden). Dieselbe Logik stellte bei den Suno-Songs einzelne Karten als Triplet dar, ohne sie nachzuerzählen; mit Opener tragen sie mindestens 70 bis 80 Prozent der Karteninhalte, Schutz vor AI-Slop.

**F6 Strenge Regel (Georg 14.10., wiederholter FAIL).** Nur Kartenwörter; nur Grammatik und Weglassen; keine neuen Verben, Bilder, Erzählung. FAIL-Beispiele: „scrubs off“, „throws away“, „feels normal“, „until he noticed“. „Connector“ nur grammatisch; nie nach Greg-Dean-Witzstruktur bewerten. Quelle: Memory-Regeln vom 10.10. und 14.10. sowie `replies/TRIPLET_METHOD_FROM_WRINKLE_R1.md` (Wrinkle-Rumble-48-Zeilen-Spender: „Title + card verb ; card image“).

**F7 Fail-Chronik.** Siehe Brief DETAIL §3b (Runde, Fehler, Georgs Satz). Kernaussage Georg 21.10.: Die Pilot-Runden r4a bis r8a bestanden das Gate und fielen alle durch, weil niemand das Deck verstanden und respektiert hat; das Gate misst Form. Belege: `replies/SONGS_R3/DRIFT_ANALYSIS_R3.md`, `replies/SONG_CRITICS_R1/SUMMARY.md`, Register V-231 bis V-235, V-325, V-339, V-344, V-350, V-354, V-358, V-366, V-410, V-435, V-472, V-474, V-2098.

---

## G · Songs und Writer's Room (Format-Vorbild)

**G1 Writer's-Room-Ablauf (V-361, V-374, V-376).** Deck-Dossier → Schreibdurchgang → blinder Review → eine Überarbeitung → Georg. Der blinde Prüfer urteilt nur, schlägt keinen Text vor (V-411). `replies/BRIEF_WSA_WRITERS_ROOM_PLUGIN_R1.md`, `replies/SONGS_R3/WRITERS_ROOM_BRIEF_R3.md`, Prüfer `replies/song_gate.py`, Kritiker-Vorlage `replies/SONG_CRITIC_PROMPT_R1.md` (Schema `kfb.song-critic.v1`).
**G2 Song-Spec.** `replies/SONG_SPEC_R3.md` (R3.4): A Kartenzeilen, B Opener-Schicht, C Rahmen (Intro, Outro, ein Refrain), C2 kein AI-Slop (kein Object-acting, Slop-Wortliste), D Style rein musikalisch und tanzbar, E Prozess, F externer Kritiker. Goldener Song (Georg, wörtlich): `replies/OPENER_ARC_R2/epistemic_sabotage.take05.final.suno.txt`.
> Un-fluff it: The Simple-Speak Sloth distills webs into Leichte Sprache. Complexity, ego trip.
**G3 Hilfreiche Regeln aus Songs für Dialoge.** „Jede Karte tritt selbst auf“ (V-373), „Seite = Strophe“ als Mikro-Bogen über die Opener, Kaltstart und Callbacks (V-424), kein Running-Gag-Ausruf außer einem Refrain (C11), Best-of statt erste N Karten (V-528).
**G4 Aquarium-Writers-Room bei WS1 (Format-Vorbild, nur indirekt belegt).** Im Register: V-2080 (alle 510 englischen Aqua-Texte in einem Arbeits-HTML, Rückgabe als JSON mit gleichen IDs, Spalte „New“; `replies/AQUA_TEXTE_R1/aqua_texte_r1.rows.json`), V-2142 (ECHO von 517 auf 180 Wörter gekürzt, eine Stimme gleichzeitig, Text-Kritik R1b 8 von 10 gegen R1 6,5), V-2144 (ECHO als eskalierende Hinweisleiter, Georgs Beispielzeilen). Brief und Runden des Aqua-Raums selbst liegen **nicht** im lokalen Kanal-Arbeitsbaum (siehe K).

---

## H · Ton, Golden und Anti-Samples

**H1 Golden Samples Aqua (V-2035).** `replies/META_TEXTE/GOLDEN_SAMPLES_AQUA_R1.md` (Goldstandard für Meta-Texte, Georg 21.11.). Warum sie funktionieren: Ein Satz, eine Wendung; ernstes Gesicht; kurz (meist unter 50 Zeichen); Wortspiel nur mit Thema; Satire auf Formate, nie auf Menschen; ECHO ist eine Figur, trocken und ein wenig unheimlich. Beispiele:
> Crime pays. In shells.
> Stealing a fish is a crime. In this aquarium it is a career.

**H2 Anti-Samples (V-2098).** `replies/META_TEXTE/ANTI_SAMPLES_R1.md`: Slop-Marker (Geräte-Gag, Aphorismus-Schablone „X ist nur Y mit Z“, Ein-Wort-Herablassung, Bösewicht aus dem Baukasten, Symmetrie-Konter, behauptete Gefühle, kein Bezug zur Welt). Beispiel (Anti):
> Freedom is just a bigger tank with worse lighting.
Regel: Texte entstehen nie aus dem Nichts; Quelle sind Georgs Zeilen, Kartentexte, Golden Samples. Blinde Text-Kritik plus Slop-Prüfung, ein Marker ist ein FAIL.

**H3 BNWN-Ton-Regel (Georg 06.11.).** `replies/BNWN_TON_R1.md`: Verboten sind Compliance-, KPI-, Office- und Software-Witz als Pointe, die Formel „Das System tat X, bevor Y fragte“, ™-Witze, Ministerium-Namen, Ironie im Mund der Moderatorin. Verlangt: Verdichtung wie die Lore auf den Karten, Geschichte statt Spruch, realer Anker als Gegenstand oder Handlung, der Sprecher glaubt es. Prüfung vor Abgabe: Funktioniert die Zeile ohne Office-Vokabular? Gibt es ein Bild? Hat man die Pointe schon tausendmal gehört? Eine Pointe je Clip.

**H4 Skill `frizzlebob-kayfabizarro` (Layer Zero).** Kopie `bestand/SKILL_frizzlebob-kayfabizarro.md`. Harte Regeln: keine Gedankenstriche, keine Emojis, keine Sycophantie, keine Appliance-Gags, kein System-Glitch-Humor, kein Object-acting, kein KI-Meta, keine Platzhalter („players, readers, residents“ statt „the audience“), Rent Rule (jedes Wort zahlt Miete: Mechanismus, Kosten, konkretes Bild oder Rhythmus), „Discard the first three gags“, Catch-and-Comment-Protokoll. Modi: /fixer /analyst /carny /bedside /rapgod /mensch /snark.

**H5 Weitere Texthaltung.** `replies/SUBSTACK_GEMS_R1.md` (305 Posts des Substack „Cancel This Comic“, Inventur; Fundus für FrizzleBobs Stimme), `replies/BNWN_SOURCE_R1.md` (Brave New World News: Alpha der Beschwichtiger, Omega/Mizzy die Schwärmerin, Roko's Basilisk als Auftraggeber, Gegenspieler FrizzleBob).

---

## I · Figuren, Decks, Dossier

- **Figuren-Register** `CHARACTERS_R1/characters/<id>/character.json` (`kfb.character/1`, V-394): Abschnitte `dialogue`, `chatter`, `voice`, `story`, `personality`; `personality` und `dialogue` sind für viele Figuren noch leer (Feldstatus `todo`).
- **Signatur-Decks:** `SIGNATURE_DECKS_R1.json` (62 Figuren), Auszug in der Beispieldatei; Beispiel Lorekeeper → `frizzlebob_s_mission_control` (Basis Georg-Idee).
- **Deck-Dossier V-363:** `replies/DECK_DOSSIER_ARCHITECTURE_R1.md`: Verdichtungsstufen L0 Quellen, L1 Essay, L2 Deck, L3 Karten, L4 Song und Performance, Kanäle, jeweils mit `derivedFrom`. Ablage und Pilot: V-1147, V-1180 (Deck-Paket als SSOT, Zweig `data/kfb-decks-ssot`). Quellen-Orte: Substack-Archiv https://cancelthiscomic.substack.com/archive, MD-Booklets (Ordner „PACKAGES & BOOKLETS/MD BOOKLETS (drafts)“), Deck-PDFs.
- **Karten-Daten:** Spiel: `src/data/cards.json`, Druckfassung, Felder je Karte `[deckIndex, nummer, cardName, power, lore]`.
- **Gesperrte Karten** (Tonfall heikler Decks): `blockedCards` in der Beispieldatei (25 Karten in `the_kayfabe_money_trail_9_11`, `geopolitical_thrillers_conspiracy_theories`, `shadow_politics`); sie werden nie gesprochen.

---

## J · Daten im Spiel (nur lesend geprüft)

| Datei im Spiel-Repo `src/data/…` | Schema | Inhalt |
|---|---|---|
| `spoken/ssot-lines.r1.json` | `kfb.spoken-lines/1` | Opener A und T, gesperrte Karten, tr1-Triplets je Deck |
| `npc/tratsch/tratsch-data.r1.json` | `kfb.tratsch-data/1` | tr1-Verweise, Prüfregeln R1.3, Opener-Regeln, Signatur-Figuren |
| `npc/greet.lines.json` | `kfb.npc-greet-lines/1` | Begrüßungen (leer) |
| `npc/ra_scenes.r1.json` | `kfb.scene-set/1` | Vignetten der Residenten |
| `npc/residents.r1.json` | `kfb.npc-world/1` | Bewohner, Orte, Quellenvermerke |
| `cards.json` | – | alle Karten, Druckfassung |
| Spiel: `docs/ws-npc/tratsch/` | – | Protokolle und Kennzahlen Stufe 0 |

Tratsch Stufe 0, Mehr-Seed-Maß (Spiel: `docs/ws-npc/tratsch/README.md`): Kartentreue 100 %, kein Spam, Blasen unter 140 Zeichen; Spannung Konflikt minus Ruhe im Ziel (0,201 gegen mindestens 0,2). Das sind mechanische Kennzahlen, kein Urteil über Witz.

---

## K · Stand und Lücken

**Gefunden:** Triplet-SSOT und alle verlinkten Spezifikationen, Opener-Inventur, Stand-up-Digest, Karten-Tratsch (Konzept, Daten, Protokolle), Weltwissen, Spekulation, Kayfabulieren, Chatterbox (Spec, Konzept), Golden und Anti-Samples, BNWN-Ton, Song-Spec und Writer's-Room-Vorlagen, Aqua-Texte als Format, Register V-2171.

**Nicht gefunden oder nicht lesbar (bewusst nicht erfunden):**
1. **Stand-up-Routinen als eigene Datei:** nur der allgemeine Handwerksbericht (`STANDUP_RESEARCH_DIGEST_R1.md`). Der KFB-spezifische Bericht „Schritt 2“ (Opener mit `{title}`, Tropes-Tabelle) liegt laut Digest nicht vor.
2. **Aquarium-Writers-Room bei WS1:** Brief und Runden nicht im lokalen Kanal-Arbeitsbaum (`comms-wt` steht auf Stand 08.11., N-250); nur Register-Zeilen V-2080, V-2142, V-2144 und die Dateien `replies/AQUA_TEXTE_R1/` und `replies/META_TEXTE/`.
3. **Perplexity- und NotebookLM-Quellen** (43 Operatoren, 8 Beat-Grammatiken, Grok-Memo) nur als Inventur, Originale nicht zugänglich.
4. **KayfabeTips-Korpus** (`media/prompts/KAYFABE_TIPS_corpus_v1.md` auf main) und Zweig `ws-song/workshop-r1` (Opener-Pool nach Haltung, tr1-CSV je Deck, Signatur-Decks im Original) sind nicht lokal ausgecheckt; das Spiel-Repo trägt Kopien.
5. **H&D-Cockpit Live-Dialog-Engine** (in den Projektinstruktionen als Reference-Implementation genannt): kein Dialogtext im Bestand gefunden.
6. **Gesprächstexte zwischen Figuren** (Debatten, Spekulation) existieren nur als Konzept und als Stufe-0-Protokoll aus Triplets plus Rufen; keine handgeschriebenen Gespräche.
7. **Begrüßungszeilen** (`greet.cure`, `greet.fight`, `greet.known`): leer, Auftrag liegt ausdrücklich beim Writers Room.
8. **Figuren-Persönlichkeit und Dialogmuster** je Figur: `personality` und `dialogue` im Register großteils leer; Besetzung (Stimme, Tratsch-Art) vorhanden.
9. **Opener je Karte und Ort** (Situations-Opener, V-325 Anekdoten) als eigene Sammlung: nicht vorhanden (siehe C2).
10. **Georgs Freiheits-Beispiel (drei Beats „Freiheit ist …“ / „letztendlich …“ / „die größte Freiheit …“):** im Bestand nicht gefunden, als Georgs Beispiel vom 24.11. zitiert.
10b. **Georgs Wunsch-Zeilen für Dialog** (Georg-Texte außerhalb Songs): nur die Goldens aus `TRIPLET_SET_SPEC_R2.md`, den Golden-Song, die Aqua-Sprüche und seine ECHO-Beispiele in V-2144.
11. **Rick-and-Morty-, South-Park-, Simpsons-Referenzmaterial:** keine Datei im Bestand; der Benchmark ist Haltung und Handwerk, nicht Quellentext.
