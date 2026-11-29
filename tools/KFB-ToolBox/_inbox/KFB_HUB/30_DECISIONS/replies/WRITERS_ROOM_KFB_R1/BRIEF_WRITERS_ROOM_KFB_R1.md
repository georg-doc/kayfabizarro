# Brief · Fable 5 Writers Room KFB-Dialoge R1 (WS0, 24.11.2026, Georg, V-2171)

**ABSICHT:** Die gesprochenen und gelesenen Texte der KFB-Welt (Triplets, Opener, Bridges, Gespräche der Figuren über Karten, Begrüßungen, Rufe-Reaktionen) sollen auf AAA-Comedy-Niveau kommen. Die Pointe eines Triplets entsteht aus Auswahl, Reihenfolge, Opener und Schnitt des Kartenmaterials, nicht aus erfundenem Inhalt (DETAIL §3). Heute stimmt die Mechanik (Triplet-SSOT, Karten-Tratsch Stufe 0, Opener-Pool, Chatterbox-Familien), aber die Zeilen selbst sind zu oft Kartenlore in Satzform und kaum Pointe. Georg zum Tratsch: „Der Tratsch ist okay, aber die Triplets sind falsch.“ Ein Writers Room bringt Handwerk in genau diese Schicht, so wie der Aquarium-Writers-Room bei WS1 die Aqua-Texte gehoben hat (V-2080, V-2142, V-2144).

**BEGRIFF (Georg 24.11., Korrektur):** **Chatterbox heißt die Triplet-Logik**, also das Modul, mit dem sich NPCs miteinander unterhalten (und mit dem Karten in Songs als Triplet erscheinen). Die wortlose Plapperstimme der Dark-Fluffer-Monster ist nur ein Rest bzw. eine Stimmvariante davon. Dass `CHATTERBOX_SPEC_R2.md` und `CHATTERBOX_VOICE_KONZEPT_R1.md` „Chatterbox“ für die Stimme ohne Worte verwenden, ist ein Drift in der Benennung; in diesem Brief und im Raum gilt: Chatterbox = NPC-Triplet-Dialoge, die Fluffer-Sprache bleibt eine Stimmvariante.

**KERN DES AUFTRAGS:** die **Triplet-Pools, die Opener und die Bridges.** Genau dort gab es extrem viele Fails; ein ganzer Writer-Stream ist beim Versuch verbrannt, aus Kartendecks vernünftige Suno-Songs zu machen (Kontext und Chronik in DETAIL §3b). Der Raum soll das nicht wiederholen: erst das Deck verstehen, dann aus dem Verständnis schreiben.

**GENRE:** Satirische Comedy-Dialoge im Kayfabe-Kanon, Stimme und Register nach dem Skill `frizzlebob-kayfabizarro` (Layer Zero). Benchmark in dieser Reihenfolge: **1. Rick and Morty** (Figur-gegen-Figur, trockene Wendung, absurde Prämisse mit eigener Logik), **2. South Park und Simpsons** (Gesellschaftsbeobachtung, Running Gags mit Bauplan, Satz-Rhythmus), **Nebenreferenz GTA-Humor** (Format-Satire mit ernstem Gesicht, wie die Aqua-Startbild-Sprüche, V-2035). **Stand-up-Routinen** (Beobachtung, Anekdote, Geständnis, Hot Take, harter Schnitt) tragen die kurzen Opener und die anekdotischen Bridges. Alles bleibt in der KFB-Welt: Karten, Decks, Figuren, Orte, Rufe.

**OWNER:** Fable 5 Writers Room unter WS1. Rückgabe als Q-### im Kanal `comms/ws0-ws1`, Dateien als Ordner mit der Rückgabe, jede Nachricht bestätigt. Merge in die Quellen (Triplet-SSOT, Pools, Spieldaten) macht WS0. Der Raum ändert keine Spieldateien und keine Specs selbst, er liefert Text, Regelvorschläge und Begründung.

**ZIEL (in dieser Reihenfolge):**
1. **Konzept und Regeln zuerst.** Ein kurzes Konzeptpapier (höchstens zwei Seiten) mit: Was ist ein Triplet als Comedy-Einheit (Show it, Spin it, Sell it plus eine echte Pointe), wie arbeiten Opener und Bridges als Stand-up-Gelenke, wie läuft ein Gespräch zweier Figuren über eine Karte (Aufbau, Konflikt, Kipppunkt, Ruf), wie sind die Pools gebaut (Größe, Abwechslung, Verbrauch). Dazu eine Liste der Regeln aus dem Bestand, die der Raum bestätigt, und Änderungsvorschläge mit Grund, jeweils markiert als Vorschlag.
2. **Probe-Runde klein.** Wenige Karten und wenige Gespräche (Umfang unter FERTIG), nicht mehr. Georg urteilt an der Probe.
3. **Erst nach Georgs PASS die Pools** in Batches, im Format der bestehenden Daten.

**FERTIG:**
1. **Konzeptpapier** `KONZEPT_R1.md` (höchstens 2 Seiten) plus eine Tabelle „Regel bleibt, Regel Vorschlag zur Änderung“ mit Verweis auf die Quelle der Regel.
2. **Probe** (nur nach dem Konzept, ein Durchgang plus eine Überarbeitung):
   - 6 Karten aus 3 Decks (Vorschlag: `frizzlebob_s_mission_control`, `the_bards_barnyard_beatdown`, `symphonic_savagery`; Karten wählt der Raum aus `SAMPLE_TRIPLETS_UND_POOLS_R1.json`, mindestens eine mit gutem und eine mit schwachem Ausgangstext) mit je einem Triplet in der Dialogform und einem Opener-Vorschlag;
   - 4 Opener und 4 Bridges als Stand-up-Gelenke mit Angabe der Haltung (Beobachtung, Anekdote, Geständnis, Hot Take, harter Schnitt) und der Familienabstand (mindestens 10 Zeilen, Bogen statt Verteilregel nach V-325);
   - 2 Gespräche zweier Figuren über eine fremde Karte, je 6 bis 10 Beats, mit mindestens einem Ruf nach V-699 und einem Kipppunkt; Figuren aus den Signatur-Decks (Quelle `SIGNATURE_DECKS_R1.json`, Auszug in der Beispieldatei);
   - 1 Begrüßungs-Set für die Gründe `greet.cure`, `greet.fight`, `greet.known` mit je 3 bis 5 Varianten (Schema `kfb.npc-greet-lines/1`, noch leer);
   - Eine Selbstprüfung gegen die Check-Regeln (Tabelle in der Beispieldatei) und gegen `GOLDEN_SAMPLES_AQUA_R1.md` und `ANTI_SAMPLES_R1.md`.
3. **Abnahme:** WS0 legt die Probe Georg als Hub-Karte (q) mit PASS, TUNE oder FAIL vor. Erst bei PASS folgt Schritt 3 des Ziels.
4. **Pools** nach PASS: je Batch höchstens 3 Decks, Rückgabe pro Batch, Georg-Stichprobe je Batch. Kein Massen-Umschreiben vor dem PASS.

**GRENZEN:**
- **Spieler-Anrede geschlechtsneutral:** kid, fluffhead, visitor. Nie man, sir, mon ami oder gegenderte Anrede.
- **Keine Gedankenstriche** (weder lang noch kurz) in irgendeinem Spieltext, keine Emojis.
- **Keine Toaster- und Geräte-Gags**, keine Gegenstände, die sich wie Menschen verhalten (Object-acting), keine System-Glitch-Gags.
- **Keine KI-Meta-Witze**, kein Durchbrechen der vierten Wand über „as an AI“ und Ähnliches. Vierte Wand nur im Kayfabe (Erzähler, Kayfabe-Ausrutscher).
- **Keine Theologie- und Weihnachtsparodie.**
- **Keine erfundenen Bürokratie-Regeln als Gag**, kein Compliance-, KPI-, Office- oder Software-Witz als Pointe, keine Ministerium-Namen (BNWN-Ton-Regel, Georg 06.11.; Anti-Samples R1).
- **Keine eigenen Geschmacks- oder Sensibilitätsverbote erfinden.** Heikle Decks nur nach den bestehenden Deck-Hinweisen (Gesperrte Karten in der Beispieldatei, `blockedCards`; Tonfall-Notizen in `SONG_SPEC_R3.md` §E16b). Wo der Raum unsicher ist, fragt er über WS0 nach, statt zu streichen oder zu verbieten.
- **Georgs eigene Texte bleiben wörtlich.** Dazu zählen seine Goldens und Zeilen (Quellen in `KONZEPT_UND_BESTAND.md`), die Loren der gedruckten Karten und die Golden Samples. Der Raum darf sie schneiden und einsetzen, nicht umschreiben.
- **Texte entstehen nicht aus dem Nichts (V-2098).** Jeder neue Satz hat Anker in Kartentitel und Lore, in der Figur, im Ort oder in einem Golden Sample. Der Raum ist ausdrücklich die Stelle, an der auf Georgs Auftrag (V-2171) Pointen geschrieben werden, aber nur mit Anker und Blind-Kritik. Fehlt Material, fragt er nach 3 bis 5 Kernzeilen, statt zu erfinden.
- **Sichtbar alles Englisch** (Sprechblasen, V-650). Kartentitel fett, höchstens eine kursive Stelle je Blase, Rufe fett in genau der Schreibweise **Bingo!** · **Boggle...?** · **Bongo.** · **Blödsinn!** · **Humbug?!** (V-699, V-712). In Suno-Lyrics und Sprachausgabe kein Markup.
- **Keine Titel-Etiketten mit Doppelpunkt am Zeilenanfang, keine Semikolons, kein Telegramm** (V-700). Power höchstens als Seitenhieb (V-1180), Würfelwerte und Regel-Etiketten fallen weg.
- **Kein Spielcode, keine Specs, keine Pool-Dateien im Spiel-Repo ändern.** Nichts in `src/private/`. Keine Medien.
- **Kein Mehrfach-Kritiker-Zirkus:** höchstens ein Kritiker je Runde, auf dem Endstand (siehe DETAIL, Rundenlimit).

**DETAIL:**

### 0 · Paket und Fundort
Alles, was der Raum braucht, liegt im privaten Repo `georg-doc/KFB-Stunt-Car-Race`, Zweig `design/writers-room-kfb-r1`, Ordner `writers-room-kfb-r1/` (nur lesen). Inhalt: dieser Brief, `KONZEPT_UND_BESTAND.md` (dichte Zusammenfassung aller Konzepte mit Quellpfad), `QUELLEN.md`, `SAMPLE_TRIPLETS_UND_POOLS_R1.json` (Stichprobe der Pools, Prüfregeln, Signatur-Decks) und der Unterordner `bestand/` mit Kopien der Pflicht- und Bedarfsdateien (Triplet-SSOT, Golden und Anti-Samples, BNWN-Ton-Regel, Stand-up-Digest, Weltwissen-Modell, Karten-Spekulation, Karten-Tratsch-Konzept, Triplet-Set-Spec R2, Wrinkle-Methode, Drift-Analyse R3, Skill `frizzlebob-kayfabizarro`). Pfade in den Texten sind relativ zum Ordner `KFB_HUB/30_DECISIONS` des Registers; was nicht im Paket liegt, ist in `QUELLEN.md` benannt und wird nur bei Bedarf über WS0 angefragt. Kartentexte stehen in der Beispieldatei (Auszug) und vollständig in der Druckfassung der Karten im Spiel-Repo (Datei `cards.json`).

### 1 · Rollen im Raum
Ein Modell (Fable 5) spielt die Rollen nacheinander, mit getrennten Durchgängen, nicht als Gespräch.
- **Showrunner:** hält Ziel, Reihenfolge und Grenzen, entscheidet bei Konflikten, schreibt das Konzeptpapier, ist der einzige Kontakt zu WS0.
- **Head Writer:** schreibt Triplets und Gespräche (Mini-Story je Karte, Konflikt je Gespräch).
- **Punch-up:** zieht jede Zeile auf eine Pointe am Satzende („funny word“ ans Ende, kein Witz im Setup, Dreierregel: zwei setzen, das dritte bricht), streicht Füllwörter.
- **Stand-up (Opener und Bridges):** schreibt die kurzen Gelenke. Haltung wählen (Beobachtung, Anekdote, Geständnis, Hot Take, harter Schnitt), Opener muss grammatisch und inhaltlich zur Karte passen (V-266, Pool V-218, V-229, Opener-Bogen V-325).
- **Kontinuität und Kayfabe-Kanon:** prüft Karte, Deck, Figur, Ort, Weltwissen (V-1066, V-1070), Signatur-Deck und Tratsch-Art gegen den Bestand. Hält Georgs Texte wörtlich.
- **Harter Kritiker gegen AI-Slop:** liest blind (ohne Entwürfe und Dossier), urteilt nur, schreibt keinen Ersatztext (V-411). Prüft gegen `GOLDEN_SAMPLES_AQUA_R1.md` und `ANTI_SAMPLES_R1.md`: gleiche Frage wie dort, „könnte der Satz in einem anderen Spiel stehen?“, dazu die Slop-Wortliste (SONG_SPEC_R3 §C13b, `tapestry`, `testament`, `echo(es)`, `symphony`, `journey` und Ähnliches). Ein Slop-Marker ist ein FAIL der Zeile.

### 2 · Benchmark und was davon übersetzt wird
- **Rick and Morty:** zwei Figuren mit verschiedenem Wissen prallen über eine Prämisse, die eine eigene absurde Logik hat; der Kipppunkt kommt aus der Figur, nicht aus dem Autor. Übersetzung: zwei Bewohner, jeder mit eigenem Signatur-Deck, vor einer fremden Karte (V-702, Paarung nach Spannung „Conflict is king“).
- **South Park und Simpsons:** Beobachtung über das, was Figuren im Spiel schon tun (Filterblase, Gerücht, schneller Konsens), Rhythmus, Running Gag mit Bauplan (nicht Wiederholung). Der Mismatch zwischen den Karten zweier Figuren ist gewollt (kognitive Dissonanz, Satire auf Filterblasen).
- **GTA:** Satire auf Formate mit ernstem Gesicht, nie auf Menschen (Golden Samples Aqua).
- **Stand-up:** Wortökonomie, Dreierregel, Callbacks und „Hammock“ (Material mit weniger Gewicht zwischen zwei starken Beats) für die Reihenfolge der Karten in einem Gespräch. Die Stand-up-Recherche ist Handwerk, kein Prüfraster für Triplets (Abgrenzung Georg 14.10., `STANDUP_RESEARCH_DIGEST_R1.md`).

### 3 · Das Triplet-Modell (kurz, Quelle ist `replies/TRIPLET_SSOT_R1.md`)
- Eine Zeile je Karte, Englisch, in einem Atem (etwa 8 bis 20 Wörter), **ein ganzer Satz mit Fluss**, der Titel steht im Satz, die Karte spricht in eigener Sache (V-410, Show it, Spin it, Sell it).
- Inhalt: **Titel und Lore** (V-1180), Power höchstens Seitenhieb, kein Regelvorlesen, keine Erklärung der Karte (Closure).
- **Wörter der Karte, streng:** Nur Wörter der Karte (Titel, Power, Lore). Erlaubt sind Grammatik (Endungen, Pronomen, Artikel, „and“, Satzzeichen), Weglassen und sparsam ein Fluff-o-lect-Wort. **Keine neuen Verben, Nomen, Bilder oder Erzählung.** FAIL-Beispiele aus dem Bestand: „scrubs off“, „throws away“, „feels normal“, „until he noticed“ (Georg 14.10.). Karteninhalt 90 bis 95 Prozent im Triplet, mit Opener mindestens 70 bis 80 Prozent der Karteninhalte im gesprochenen Satz, als Schutz vor AI-Slop (V-266, V-277). Schlägt der Raum eine Lockerung vor, steht sie als Regeländerungs-Vorschlag mit Beleg in der Rückgabe; bis Georg entscheidet, gilt die strenge Regel.
- **Zwei Formen:** Dialog-Set (Intro, Kartenzeilen, Outro „Stay Fluffy!“) und Deck-Song (Seite = Strophe, Best-of nach V-528). Dieser Brief behandelt vor allem Dialog, Tratsch und Opener; die Songs bleiben bei `SONG_SPEC_R3.md` und `SUNO_SSOT_R1.md`.
- **Dialog-Ablauf Tratsch:** A = Pool-Opener plus Triplet (ein Satz), B = Ruf oder Erwiderung, danach Nachlegen mit der bereinigten Lore (Check D1, D2). Rufe tragen die Haltung (V-712, V-1070).

### 3a · Triplet-Logik: drei Beats
- **Ein Triplet sind drei Beats** (Georg 24.11.): Beat 1 setzt an, Beat 2 verbindet, Beat 3 dreht oder löst. Georgs Beispiel: Beat 1 „Freiheit ist …“, Beat 2 „letztendlich …“, Beat 3 „die größte Freiheit …“. Ein Beleg dieser Zeilen im Bestand wurde nicht gefunden; sie gelten als Georgs Beispiel vom 24.11. (`bestand/` ohne Quelle). Älteste Fassung im Bestand: `subject → connector → reframe`, Englisch, mit Quellenbezug auf Deck und Kartennummer (Memory-Regel vom 10.10.).
- **Das Triplet erzählt die Karte nicht nach.** Es stellt die Karte als drei Beats dar und gibt sie in eigener Sache wieder (Show it, Spin it, Sell it). Dieselbe Logik trug bei den Suno-Songs jede einzelne Karte.
- **Mikro-Geschichte je Karte:** ein Satz, zu 90 bis 95 Prozent aus Titel, Power und Lore der Karte, plus ein Stand-up-Opener als Kontext, damit es nicht wie ein verwirrender Vortrag klingt. Das Set endet mit „Stay Fluffy!“.
- **„Connector“ meint nur die grammatische Verbindung im Satz, keine Pointe.** Triplets werden **nie** nach Greg-Dean-Witzstruktur bewertet. Kriterien: Quelltreue (Anteil wörtlicher Kartenwörter, nichts Erfundenes) und ein passender Opener. Die Stand-up-Theorie ist Handwerk für Opener und Bridges, kein Prüfraster.
- **Georgs Goldens (14.10., wörtlich, Richtung):**
  - „[Welcome to] The Ordinary World stasis loop: nothing changes; Dysfunction is habit. Normalize pain – feels like home.“
  - „[Remember] Crossing the Threshold: hand new cards, old self dead. Fear becomes movement. You can't un-fluff the pill.“
  - „[You know] Jean-Jacques Rousseau, Natural Goodness: man born free, everywhere in chains.“
  - Muster: Opener in Klammern, Titel und Power verschmolzen, Telegrammstil, nur Kartenwörter, Fluff sparsam, Mechanik nur wenn sie ein Bild ist. Seit V-700 gilt die Form mit ganzem Satz und ohne Titel-Doppelpunkt am Anfang; die Goldens bleiben als Georgs Richtung (Gedankenstrich und Doppelpunkt darin sind sein Wortlaut, nicht Vorlage für neue Zeilen).
- **Spender:** Georgs eigenes Wrinkle-Rumble-Skript mit 48 Zeilen („Title + card verb ; card image“), im Original in `bestand/KFB_Wrinkle_Rumble_Full_48_Card_Suno_Speech_R1.txt` (Vorrang vor der Rekonstruktion in `bestand/TRIPLET_METHOD_FROM_WRINKLE_R1.md`, die beschreibt es so): Die Karte ist eine Figur, die jetzt etwas tut; Power wird Handlung ohne Regeljargon; Lore schrumpft auf ihr konkretestes Bild; zwei Takte; kurz und sprechbar. „90 bis 95 Prozent“ heißt Inhalt von der Karte, nichts erfunden. Die strenge Fassung (nur Kartenwörter) steht über der Rekonstruktion.
- **Grundfehler hinter allen Song-FAILs (Georg 21.10.):** Niemand hat das Deck verstanden und respektiert. Die Pilot-Runden r4a bis r8a bestanden das Gate und fielen bei Georg alle durch, weil das Gate Form misst und kein Verständnis. Konsequenz: **keine neuen Regeln, Gates, Quoten oder Spec-Fassungen**, sondern das Deck lesen (Karten, Essay und Dossier nach V-363) und aus dem Verständnis schreiben.
- **Writer's Room nach V-361:** Deck-Dossier, dann Songwriter und Stand-up-Comedian in einer Person, dann blinder Reviewer ohne Regelwissen, eine Revision, dann Georg.
- **Opener-Formate:** Georgs goldene Intro-Vorlage (V-358, Take 05), kurze und wechselnde Opener-Verben und Mini-Anekdoten (V-354, V-325, V-339).

### 3b · Fail-Chronik (was scheiterte und warum, je Runde eine Zeile)
Quellen: Register-Zeilen, `replies/SONGS_R3/DRIFT_ANALYSIS_R3.md`, `replies/SONG_CRITICS_R1/SUMMARY.md`, Memory-Regeln. Georgs Worte stehen, wo im Bestand wörtlich belegt, in Anführungszeichen.
| Runde | Was falsch war | Georg |
|---|---|---|
| 12.10. bis 14.10., Triplet-Chats (frühe Regeln, abgelöst durch V-266) | Erst Definitionen („X is a … because …“), dann Erzähl-Kitt mit erfundenem Erkenntnismoment („until he noticed“), dazu Mechanik-Zusammenfassung plus „because“ | Triplet ist keine Definition und kein Schulaufsatz; strenge Fassung: nur Kartenwörter (V-266) |
| 14.10., Wrinkle-Methode und strenge Korrektur | Neue Verben und Bilder („scrubs off“, „throws away“, „feels normal“) | Repeated FAIL, nur Karten-Wörter; eigene Goldens als Richtung (V-266) |
| 14.10., NotebookLM-Witztheorie | Greg-Dean-Witzstruktur über die Triplets gelegt | „Connector“ ist nur Grammatik; Kriterium Quelltreue und passender Opener |
| 16.10., Opener (V-325) | Opener nach Heuristik auf gleichem Raster verteilt, keine Storytelling-Absicht | Opener sind Erzählmittel, keine Streuregel; Bogen statt Verteilregel (V-325, V-339) |
| 16.10., Suno-Format v3 und v4 (V-350, V-354) | Refrain und Abschnitte mit neuem Text, wechselnde Stimmen | „in die falsche Richtung korrigiert“ (V-354) |
| 16.10., Intros (V-344, V-366) | Wrestling-Ansager statt Stand-up, feste Formel, „Meta-Message“ als Notlösung | Intro ist ein Stand-up-Set, keine feste Formel (V-366) |
| 17.10., Songs R3 (V-410) | Kartenzeilen erfunden („Golden bone, baby!“), in Blöcken statt eine Zeile je Karte, 26 bis 51 songLines je Deck, „Blödsinn!“ als Dauerruf | „Texte verletzen die Regeln“, Alice-Song mit Blödsinn-Rufen FAIL (V-410); Ursache laut WS0: Basisspec fehlte im Brief |
| 18.10., Songs R4.4 (V-435) | Alle sieben Tracks gleiches Muster: Dinge handeln wie Menschen, kein Kaltstart, Outro ohne Satire | „AI slop galore“ (V-435) |
| 18.10., Songs R4.5 und R5.1 (V-472) | Gate bestanden (14 PASS), aber der externe Kritiker gab allen 13 geprüften Tracks „revise“: Zeilen zu lang, Opener als Etiketten, Karten verdreht | Gate misst Form, nicht Verständnis; Überarbeitung als Writers Room (V-472, V-474) |
| 21.10., Pilot-Runden r4a bis r8a | Alle bestanden das Gate und fielen bei Georg durch | Niemand hat das Deck verstanden und respektiert (Georg 21.10.) |
| 23.11., Aqua-Falkenstein (V-2098) | Frei geschriebenes Skript ohne Anker (Geräte-Gag, Aphorismus-Schablone, Baukasten-Bösewicht) | „übelster AI-Slop“ (V-2098); Texte nur aus Georgs Zeilen, Kartentexten, Golden Samples |
| 24.10., Tratsch Stufe 0 (Spiel-Repo README) | Triplets tr1 nicht abgenommen; Substantiv-Opener vor ganzen Sätzen ergaben Unsinn | „Der Tratsch ist okay, aber die Triplets sind falsch.“ |

### 4 · Pool-Regeln (Bestand, vom Raum zu prüfen, nicht zu brechen)
- Je Karte **ein festes Triplet**, Abwechslung läuft über den Opener (`OPENER_POOL_BY_STANCE_R1.json`, Auszug in der Beispieldatei).
- Kein Opener doppelt in einem Dialog oder Song, Familienabstand mindestens 10 Zeilen (Prüfregel S9, Bogen V-325), Frage und Behauptung wechseln.
- Opener bettet ein: Opener plus Zeile ergeben einen Satz, nie lose Wörter (S8). Substantiv-Opener nur vor dem Titel.
- Kartenpassung: „I once met“ nur vor Personen, „Ever tasted“ nur vor Essbarem, „You played“ nur vor spielbaren Karten.
- Die 25 gesperrten Karten werden nie gesprochen (`blockedCards`).
- Aufgabe an den Raum in der Probe: Größe und Abwechslung des Pools beurteilen (heute 530 tr1-Zeilen in 11 Decks, 6 Satz-Opener, 8 Titel-Opener) und vorschlagen, wie viele zusätzliche Opener, Bridges und Rückfall-Zeilen der Tratsch braucht, damit sich ein Bewohner über viele Spieltage nicht wiederholt.

### 5 · Reihenfolge der Arbeit
1. **Lesen** (nur `KONZEPT_UND_BESTAND.md`, `QUELLEN.md`, die Beispieldatei, die drei Pflichtdateien: `TRIPLET_SSOT_R1.md`, `GOLDEN_SAMPLES_AQUA_R1.md`, `ANTI_SAMPLES_R1.md`; Skill `frizzlebob-kayfabizarro`). Alles weitere nur bei Bedarf über QUELLEN.
2. **Runde 1, Konzept und Regeln.** Showrunner schreibt das Konzept, Kontinuität prüft, ein blinder Kritiker urteilt einmal, eine Überarbeitung. Rückgabe Q-### an WS0.
3. **Runde 2, Probe.** Nach WS0-Okay zum Konzept (kein Warten auf Georg für das Konzept allein, nur für die Probe). Head Writer, Punch-up, Stand-up, Kontinuität, ein blinder Kritiker, eine Überarbeitung. Rückgabe Q-###. WS0 legt Georg die Hub-Karte vor.
4. **Runde 3 ff., Pools** nur nach Georgs PASS, in Batches (Tratsch-Triplets, Opener und Bridges, Begrüßungen, Rückfall-Zeilen).

### 6 · Ausgabeformate (gleich den bestehenden Datenformaten)
- **Triplets und Opener für Tratsch und Dialog:** `kfb.spoken-lines/1` (Felder `openersA`, `openersT` mit `id, text, stance, q, family, slot`, `tr1` je Deck als Karten-Nummer auf Zeile) und `kfb.tratsch-data/1` (Satz-Opener `clause_ok`, Familien).
- **Dialog-Set und Takes:** `.takes.csv` mit den Spalten `set, line_no, kind, card_number, card_title, opener, triplet, spoken_text, start_seconds, end_seconds, sync_status`.
- **Deck-Songs (nur wenn berührt):** `songlines.json`, `.suno.txt`, Kritiker-Datei `kfb.song-critic.v1`.
- **Begrüßungen:** `kfb.npc-greet-lines/1` mit den Schlüsseln `greet.cure`, `greet.fight`, `greet.known` (Blase nur mit geprüften Zeilen; Vorgabe des Schemas „je Grund 3 bis 5 kurze Varianten“, Sprache Englisch nach V-650, pro Figur färbbar).
- **Gespräche als Spielszene (später, nur wenn WS0 es anfordert):** `kfb.scene/1` innerhalb `kfb.scene-set/1`.
- **Figurendaten:** Felder `dialogue` und `chatter` im Charakter-Register `kfb.character/1` bleiben beim Register; der Raum schlägt Inhalt vor, schreibt aber nicht ins Register.
- **Überarbeitbare Textlisten:** Zeilen als `{id, section, where, text, new}` wie `aqua_texte_r1.rows.json` (Rückgabe mit gleichen IDs, Spalte `new`), damit Georg und WS0 gezielt diffen können.
- **Satzbild in Anzeige-Texten:** Kartentitel fett, höchstens eine kursive Stelle je Blase, Rufe fett in der festen Schreibweise (V-699).
- **Chatterbox (Begriff, siehe BEGRIFF):** Chatterbox = die NPC-Triplet-Dialoge. Die Ausgabeformate dafür sind die oben genannten (`kfb.spoken-lines/1`, `kfb.tratsch-data/1`, `kfb.npc-greet-lines/1`). Die wortlose Sprachmelodie der Fluffer (Stimmvariante, `CHATTERBOX_SPEC_R2.md`, Familien V-678, V-693) bleibt eine Stimmschicht darunter: Der Raum liefert Wörter und je Zeile eine Haltung (froh, traurig, genervt, aggressiv, introspektiv, staunend), den Klang liefert das Audio-System.

### 7 · Abnahme
- **Georg urteilt an der kleinen Probe** (Hub-Karte, Bilder nicht nötig, Text im Klartext, ein Vergleich je Folie, nicht mehr als 4 Folien). Optionen PASS, TUNE (mit seinem Satz) oder FAIL.
- Bei TUNE oder FAIL macht der Raum **eine** Überarbeitung nach Georgs Wortlaut, dann erneut Probe. Kein Pool wird vor PASS umgeschrieben.
- Mechanische Prüfung vor der Abgabe: `triplet_set_check.py` für Kartenzeilen, `song_gate.py` bei Songs. Gate-PASS ist kein Qualitätsbeweis (Check S13); die Qualität urteilt Georg.

### 8 · Rundenlimit und Token-Sparsamkeit
- **Höchstens 3 Raum-Runden vor Georgs Probe-Urteil** (Konzept, Probe, eine Überarbeitung). Danach nur nach Georgs Wortlaut.
- **Ein Kritiker je Runde**, auf dem Endstand, dazu ein eigener Blick des Showrunners. Keine Kritiker-Ketten.
- Kein Hin und Her mit WS0 innerhalb einer Runde; eine zusammengefasste Rückgabe je Runde, offene Fragen gesammelt in der Rückgabe.
- Lesen nach Bedarf: die Quellenliste ist gestuft (Pflicht, Bedarf), nichts aus Dropbox weit suchen, keine Voll-Scans.
- Probe klein halten (Umfang oben). Pools nur in Batches, nicht auf einmal.
- Keine eigene Recherche im Netz zu Rick and Morty, South Park oder Simpsons nötig; der Benchmark meint Handwerk und Haltung, keine Zitate. Kein Wortlaut aus diesen Serien in die Texte übernehmen.

### 9 · Rückgabe
Q-### im Kanal mit: Pfad der Dateien, 5 Zeilen Zusammenfassung (was bleibt, was ändert sich, wo hakt es), Liste der Regeländerungs-Vorschläge mit Quelle der alten Regel, offene Fragen an Georg (als Frage, nicht als Verbot), Zahl der benutzten Runden.
