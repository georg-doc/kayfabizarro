# Quellen für den Writers Room KFB R1 (24.11.2026, WS0)

Pfade relativ zu `KFB_HUB/30_DECISIONS/` (Register-Ordner). `Spiel:` = Spiel-Repo `nahkampf-wt` (Stand @5896e7e3). Stufe P = Pflicht, B = bei Bedarf. Dateien mit `Kopie` liegen im Paket unter `bestand/`.

## Stufe P (Pflicht)
| Pfad | Inhalt |
|---|---|
| `replies/TRIPLET_SSOT_R1.md` (Kopie) | Eine Stelle für Triplets: Kartenzeile, Opener, Rufe, Satzbild, Tratsch, Weltwissen, offene Punkte (V-698) |
| `replies/META_TEXTE/GOLDEN_SAMPLES_AQUA_R1.md` (Kopie) | Goldstandard für Meta-Texte aus dem Aqua-/GTA-Startbildschirm und ECHO-Tafeln (V-2035) |
| `replies/META_TEXTE/ANTI_SAMPLES_R1.md` (Kopie) | So klingt KFB nie: Slop-Marker, Regel „Texte nie aus dem Nichts“ (V-2098) |
| `bestand/SKILL_frizzlebob-kayfabizarro.md` (Kopie des Plugin-Skills) | Stimme, Register, Layer Zero (keine Gedankenstriche, keine Appliance-Gags, kein KI-Meta) |
| `SAMPLE_TRIPLETS_UND_POOLS_R1.json` (Paket) | Stichprobe: tr1-Triplets mit Karte, Opener-Pools, Prüfregeln, gesperrte Karten, Signatur-Figuren, Begrüßungs-Schema |

## Stufe B (Bedarf), Triplet und Dialog
| Pfad | Inhalt |
|---|---|
| `replies/TRIPLET_SET_SPEC_R2.md` | Kartenzeile, Verdichtung, Goldens (Georg 14.10.), Set-Aufbau, Takes-CSV-Spalten (Form teils überholt durch V-700) |
| `replies/triplet_set_check.py` | Prüfskript für Kartenzeilen |
| `replies/OPENER_RESEARCH_INVENTORY_R1.md` | Inventur der Opener-Recherche (43 Operatoren, 8 Beat-Grammatiken, Lücken) |
| `replies/STANDUP_RESEARCH_DIGEST_R1.md` (Kopie) | Stand-up-Handwerk, Abgrenzung zum Triplet |
| `replies/OPENER_ARC_R2/` | Opener-Bogen R2, Takes-CSV, Golden-Song von Georg (`epistemic_sabotage.take05.final.suno.txt`) |
| `replies/BNWN_TON_R1.md` (Kopie) | Ton-Regel für BNWN, Radio und Reactive-Texte (Georg 06.11.) |
| `replies/BNWN_SOURCE_R1.md` | Quellenlage Brave New World News, Alpha und Omega |
| `replies/SUBSTACK_GEMS_R1.md` | Inventur des Substack-Archivs (305 Posts), Fundus der FrizzleBob-Stimme |

## Stufe B, Tratsch, Weltwissen, Gespräche
| Pfad | Inhalt |
|---|---|
| Spiel: `docs/ws-npc/KARTEN_TRATSCH_KONZEPT_R1.md` (Kopie) | Konzept Karten-Tratsch: Ruf-Grammatik, Datenmodell, Dramaturg, Stufen, Prüfkriterien |
| Spiel: `docs/ws-npc/tratsch/README.md`, `protokoll_*.md`, `kennzahlen_*.json` | Stufe-0-Läufe: Protokolle mit echten Austauschen, Kennzahlen |
| `replies/WELTWISSEN_MODELL_R1.md` (Kopie) | Weltwissen der Figuren (V-1066, V-1070) |
| `replies/BACKLOG_CARD_SPECULATION_R1.md` (Kopie) | Figuren erschließen fremde Karten (V-702) |
| `replies/BACKLOG_KAYFABULIEREN_R1.md` | Story-Zug vor King Kayfabian, Dropdown-Verknüpfung (V-703) |
| Spiel: `src/data/spoken/ssot-lines.r1.json` | Schema `kfb.spoken-lines/1`: Opener A und T, gesperrte Karten, tr1 je Deck |
| Spiel: `src/data/npc/tratsch/tratsch-data.r1.json` | Schema `kfb.tratsch-data/1`: Prüfregeln R1.3, Opener-Regeln, Signatur-Figuren |
| Spiel: `src/data/npc/greet.lines.json` | Schema `kfb.npc-greet-lines/1`, Schlüssel leer, Vertrag an den Writers Room |
| Spiel: `src/data/cards.json` | Karten, Druckfassung `[deckIndex, nummer, cardName, power, lore]` |
| Spiel: `src/data/npc/ra_scenes.r1.json`, `residents.r1.json` | Szenen und Bewohner der Residenten (Kontext) |

## Stufe B, Chatterbox und Stimme
| Pfad | Inhalt |
|---|---|
| `replies/CHATTERBOX_SPEC_R2.md` | Maßgebliche Spec: acht Genome, Familien, Emotion, Interaction (V-663, V-678, V-693) |
| `replies/CHATTERBOX_VOICE_KONZEPT_R1.md` | Konzeptpapier R1.3: Emotion als Musiktheorie, Stimmen, Musical, Fuge |
| `replies/CHATTERBOX_RESEARCH/` | Master-Konzept und Recherche R1 bis R4 |
| `replies/BRIEF_RESEARCH_CHATTERBOX_R1.md` | Recherche-Auftrag Chatterbox |
| `replies/SPEC_FLUFF_O_LECT_R1_DRAFT.md` | Fluff-o-lect: Melodie, Dekodierung, Blasen-Stufen (Entwurf) |
| `replies/voice_casting.r1.json` | Kokoro-Stimmen je Figur (V-285, V-308) |

## Stufe B, Fail-Chronik und Methode
| Pfad | Inhalt |
|---|---|
| `replies/TRIPLET_METHOD_FROM_WRINKLE_R1.md` | Triplet-Methode aus Georgs Wrinkle-Rumble-48-Zeilen-Spender, strenge Korrektur |
| `replies/SONGS_R3/DRIFT_ANALYSIS_R3.md` | Drift-Analyse Songs R3 mit Ursachenkette (V-410) |
| `replies/SONG_CRITICS_R1/SUMMARY.md` (R1 bis R3) | Blinde Kritiker-Urteile je Track |
| `replies/TRIPLET_SETS_R2/`, `replies/OPENER_ARC_R1/` | Frühere Triplet-Sets und Opener-Bogen R1 samt Prüfausgaben |
| Memory-Regeln (Georg 10.10., 14.10., 21.10., 24.11.) | Chatterbox = Triplet-Logik, strenge Kartenwort-Regel, Goldens, Grundfehler „Deck nicht verstanden“ (nur im Brief zitiert, keine Datei im Paket) |

## Stufe B, Songs und Writer's-Room-Format (Vorbild)
| Pfad | Inhalt |
|---|---|
| `replies/SONG_SPEC_R3.md` | Die eine Song-Vorgabe, R3.4 (V-411) |
| `replies/SONGS_R3/WRITERS_ROOM_BRIEF_R3.md` | Writer's-Room-Brief für Deck-Songs R3 |
| `replies/BRIEF_WSA_WRITERS_ROOM_PLUGIN_R1.md` | Writer's Room als ChatGPT-Plugin (V-374, V-376) |
| `replies/SONG_CRITIC_PROMPT_R1.md` | Vorlage für den blinden Kritiker |
| `replies/song_gate.py` | Prüfskript für Songs |
| `replies/SUNO_SSOT_R1.md` | Suno-Regeln, Stems, Ernte (V-689) |
| `replies/AQUA_TEXTE_R1/aqua_texte_r1.rows.json` | Arbeitsformat der Aqua-Texte `{id, section, where, text, new}` (V-2080) |

## Stufe B, Figuren, Decks, Register
| Pfad | Inhalt |
|---|---|
| `CHARACTERS_R1/characters/<id>/character.json` | Figuren-Register `kfb.character/1`, Abschnitte `dialogue`, `chatter`, `voice` |
| `replies/FIGURES_R1/CHARACTER_SCHEMA_R1.md` | Schema des Figuren-Registers |
| `replies/DECK_DOSSIER_ARCHITECTURE_R1.md` | Deck-Dossier, Verdichtungsstufen (V-363) |
| `DECISIONS.md` (Zeilen V-218, V-229, V-266, V-275, V-277, V-280, V-325, V-361 bis V-377, V-410, V-411, V-424, V-435, V-528, V-602, V-650, V-678, V-693, V-698 bis V-704, V-712, V-1066, V-1070, V-1171, V-1180, V-2035, V-2080, V-2098, V-2142, V-2144, V-2171) | Beschlüsse zu Triplets, Dialog, Tratsch, Stand-up, Writers Room |

## Nicht lokal vorhanden (nur bei Bedarf über WS0 anfragen)
- Zweig `ws-song/workshop-r1`: Opener-Pool nach Haltung, tr1-CSV je Deck, Signatur-Decks im Original.
- `media/prompts/KAYFABE_TIPS_corpus_v1.md` (main).
- Perplexity-Doc, NotebookLM-Bericht und Grok-Memo (Drive bzw. nicht im Original).
- Aquarium-Writers-Room-Brief und Runden von WS1 (nicht im lokalen Kanal-Arbeitsbaum).
- Deck-PDFs und MD-Booklets (Dropbox, Ordner „PACKAGES & BOOKLETS“).
