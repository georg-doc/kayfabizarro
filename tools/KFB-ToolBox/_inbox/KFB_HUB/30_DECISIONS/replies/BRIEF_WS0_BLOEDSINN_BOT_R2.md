# WS0 → Bot-Sitzung · Blödsinn Bot R2: Rezitieren und Performen, dann LLM mit Charakter und Text- oder URL-Vorlage · 02.12.2026

PFAD: Stamm › 5 Figuren (Mimik, Display) + 8 Text/Stimme/Dialog + 12 Web/Artefakte + 14 Video + 4 Belege
ABSICHT: Georg (02.12.): Als Proof of Concept soll der (Brave New) Blödsinn Bot Klassiker-Texte und News vortragen und performen. Danach wird das Regiepult ein Artefakt mit LLM, das aus dem Charakter (SSOT, Dramatis Personae) und einer Text- oder URL-Vorlage selbst eine Performance schreibt. Später moderiert und kommentiert der Bot wie Alpha und Omega die Karten, als Zensur- und Propaganda-HyperNorm-Bot. R2 baut Stufe 1 und 2; Stufe 3 ist Ausblick.
GENRE: Satirische Nachrichten-Show im Max-Headroom-Stil, KFB-Theater.
OWNER: Bot-Sitzung, Zweig `ws0/bloedsinn-bot-r1` (nach R1b weiter darauf oder `ws0/bloedsinn-bot-r2`), Artefakt THwfkfi2X9oK4sCsJvgTSy. Erst nach R1b (Bühne, Wally R3b, Writers-Room-Zeilen) beginnen. WS0 integriert.
ZIEL: R1 (V-2531, `replies/BLOEDSINN_BOT_R1.md`), R2.1-Spezifikation (georg-doc/kayfabizarro @4fc1cd3b, Abschnitt 1 und 5: Satire getrennt von Fakten, Quellen genannt), Display-Kern `src/modules/displayFace`, Zeitleiste `kfb.performance/1` + Display-Sidecar, Kokoro im Pult (V-2522), Figuren-SSOT-Format `KFB_HUB/30_DECISIONS/CHARACTERS_R1/index.json` und `replies/FIGURES_R1/figures/*.figure.json`, BNWN-Moderatoren Alpha/Omega (V-2022).
FERTIG: Prüfmatrix §5 bestanden; Gates Ast 5, Ast 8 (Text) und Ast 4 (Belege nach V-2532: aus dem Pult, ohne Debug-Text, groß, ein Bild pro Aussage).
1. **Stufe 1, Rezitieren:**
   - Klassiker wörtlich nur aus gemeinfreien Texten, z. B. Hamlets „To be or not to be“, Poe „The Raven“, Kafka (Auszug), Carroll (Grinsekatze). Quelle im Pult angeben.
   - News gehören zu Stufe 2 (LLM), nicht als fester Stand: Der Bot trägt nie einen Artikel wörtlich vor, er fasst zusammen und kommentiert, mit Quelle und Datum; Satire ist als Satire erkennbar.
   - Aus dem Text entsteht eine Zeitleiste: Sätze, Pausen, Betonung, Posen und Stufen aus dem Bestand, Gesten aus den Bot-Clips, Display-Modi, Glitches; dazu Kokoro-Stimme und Lippensync über die echte Spur. Je ein mitgelieferter Stand für zwei Klassiker.
2. **Stufe 2, LLM im Artefakt:**
   - Das Pult nutzt die Artefakt-Fähigkeit `sample` (Claude fragen). Eingabe ist Text oder URL plus Rolle (Rezitator, Kommentator, Moderator). Der Rezitator spricht wörtlich nur gemeinfreie Texte; bei URL oder eingefügtem Fremdtext erzwingen Prompt und Schema-Prüfung Zusammenfassung und Kommentar. Ausgabe ist JSON nach dem Zeitleisten-Schema mit Sätzen, Pose, Stufe, Geste, Display-Modus und Pausen, vor dem Abspielen gegen das Schema geprüft. Ungültiges wird verworfen, nicht geflickt.
   - Der Prompt besteht aus dem Charakterblatt des Bots, den Ton-Regeln aus R2.1 und den Grenzen unten.
   - URL: Prüfe, wie ein Artefakt eine Seite lesen darf: mit `mcp` und `host:claude_browser` (`get_page_text`) in der Claude-App, sonst Text einfügen. Was geht, steht im Rückweg; nichts umgehen.
   - **Charakterdatei** `bloedsinn_bot` nach CHARACTER_SCHEMA_R1 (kfb.character/1.1), mit Eintrag in `CHARACTERS_R1/index.json`: Rolle, Ton und Grenzen in `personality`/`dialogue`, Stimme in `voice` (Kokoro laut Pult), Gesten in `performance` (nur Clip-Namen aus dem Katalog); jeder Wert mit `v`, `src`, `status`; `appearance.figureRef` verweist auf die Wally-Figurenkarte (nicht kopieren); Display statt Augen nach V-2515. Inhalte nur aus R2.1, Georgs Worten und dem Writers Room (Z-012); Fehlendes als `todo`, nichts erfunden.
   - Die LLM-Texte laufen vor dem Abspielen durch die Blind-Text-Kritik gegen `replies/META_TEXTE/GOLDEN_SAMPLES_AQUA_R1.md` und `replies/META_TEXTE/ANTI_SAMPLES_R1.md` (Ast 8); ein Slop-Marker heißt verwerfen.
3. **Ausblick Stufe 3** (nicht bauen): Kartenmoderator wie Alpha und Omega. Die Schnittstelle so lassen, dass statt Text oder URL eine Karte (deckId, Nummer, Titel, Power, Lore) die Vorlage sein kann.
4. **Belege:** Video je mitgeliefertem Stand (zwei Klassiker) auf der Bühne; je ein Video einer LLM-Performance aus einer eingefügten gemeinfreien Textvorlage und aus einem News-Text, den Georg im Pult einfügt (sonst nur das Erste); Liste Vorlage → erzeugte Zeitleiste; erneute blinde Kritik (Bild und Text).
GRENZEN:
- Wörtlich nur Gemeinfreies; News nur zusammengefasst mit Quelle; keine echten Personen verunglimpfen; keine KI-über-sich-Witze; Satire von Fakten trennen.
- Keine Schlüssel im Browser, Medien privat, `src/private` nicht committen, kein Merge in den Stamm.
- Spieltext Englisch, als Daten; Ruf-Namen nach V-334/V-699.
DETAIL: Rückweg als Abschnitt R2 oben in BLOEDSINN_BOT_R1.md in replies/ (bzw. neue Datei BLOEDSINN_BOT_R2.md), beginnend mit dem Block FÜR GEORG nach replies/RUECKMELDUNG_FUER_GEORG_R1.md; Bilder und Videos im gleichnamigen Ordner.
