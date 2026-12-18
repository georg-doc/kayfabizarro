# Atlas R8 · Übergabe an Fable 5.2 auf WS1

16.12.2026 · WSA Atlas · [Auftrag](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/c9532fda781c7d6689c7dac689be56bfc244fea8/docs/kfb-wiki/Auftraege/WSA/Atlas.md) · [Draft #394](https://github.com/georg-doc/kayfabizarro/pull/394) · [RETURN](RETURN.md)

**Übernahme am 17.12. um 01:00 Uhr MEZ.** Der gemeinsame Reader läuft ohne Presenter. Zuerst DocCheck/CME mit PDF und Atlas, danach das Game-Wiki. Fable übernimmt Tour, Fragen und Anmerkungen vollständig.

## R7 starten

Privater [Prüfstand mit Bauanleitung](https://github.com/georg-doc/interactive-explainer/tree/e0a9ed89fe60b98d06b51be06b43aa911d76a248/atlas-r7) · `weiter/atlas-r7` · `e0a9ed89fe60b98d06b51be06b43aa911d76a248`. Alle Pfade ab `atlas-r7/`. `dist/guided.html` ist der geprüfte Reader. `source/build.mjs` übernimmt zeilenweise Teile des Fable-Kerns 0.6.1 aus `../src/`. Die Hashprüfung bei Änderungen beibehalten.

| Aufgabe | Einstieg und Zweck |
| --- | --- |
| Reader | `source/reading.js`, `source/shell.html` und `dist/atlas-guides.js` öffnen ein Dossier aus dem Atlas und führen zurück. |
| Tour und Ansicht | `source/direction.js`, `source/framing.mjs` und `source/paths-ui.js` steuern Überblick, Raum, Dokument, Kamerafahrten und eigene Lesepfade. |
| Beleg und Suche | `source/originals.js`, `source/source-lens.mjs` und `source/discover-ui.js` zeigen Originale, verorten Text und unterscheiden kuratierte von vorgeschlagenen Vergleichen. |
| Anmerkungen | `source/focus-ui.js`, `source/pictures.js` und `source/folio.js` verankern Textnotizen, Bildkommentare und lokale Arbeitsstände. |
| Unterbrechen | `source/cross-ui.js` hält mit `snapshotAcross`, `followAcross` und `backAcross` den Rückweg fest. `source/focus-ui.js` sichert die Lesezeit. |
| Tests | `source/*.test.mjs` prüft Module, `source/test.mjs` den Reader und `wanderhaus.test.mjs` den Wiki-Leseversuch im Node-DOM. |

## Themenneutrale Schnittstellen

- **Quelle.** `packet` und `stamp` binden Dossier und Stand. `support[panel]` verweist auf `sources` mit `record, title, url, location`. PDF-Seite oder Atlas-Absatz an Hash, Text und Region binden. Für `docs/kfb-wiki` soll der Wiki-Owner nach Rechteprüfung `commit, path, sectionId, heading, text` liefern. Bei geänderter Fassung keinen Ersatzanker raten.
- **Tour.** `source/edition.md` enthält Board, Panels und benannte Touren. Auf `<!-- tour id=lesen title="Lesen" -->` folgen Stopps wie `<!-- stop shot=detail target=stelle quote="Anker" -->` mit Erzähltext. Ziel und Zitat müssen eindeutig sein.
- **Anmerkung.** `atlas.context/1` bündelt `packet, stamp, board, routes, notes, questions, comments, focus`. Textnotiz mit `stamp, panel, text, note`. Bildkommentar mit `id, source, sha, x, y, w, h, text, state, at` in normierten Koordinaten. Bildbytes bleiben in IndexedDB. Beim Import Stand und Bildidentität prüfen.
- **Chat.** `{panel,text}` ist die Frage. `captureReading` hält Zitat, Stand, Tour, Stopp, Zeit, Ausschnitt und Belege getrennt davon. R7 zeigt lokale Fundstellen und exportiert Entwürfe mit `PREPARED_ONLY`. Für WS1 ist der Wechsel zwischen Mikrofon bei leerem Feld und Sendepfeil bei Text vorgesehen. Diktat bewusst starten, korrigieren und bestätigen.
- **Dr. Cyclops, Entwurf.** `speak`, `lookAt`, `pointAt`, `pause`, `end` tragen Laufkennung, Stopp, Stand und Zeit. Blick und Hand teilen den Passagenanker. Sprache liefert Text, Wortgrenzen und Viseme `{startMs,endMs,id,weight}`. Ohne Viseme bleibt der Mund neutral.

## Sprachregie für WS1 · Spezifikation

Eine Uhr steuert Stimme, Kamera, Wortmarkierung und später Gesten. Bei Fragen pausieren, Wortoffset und Spielzustand sichern, auf bewusstes Fortsetzen warten. Alte Rückrufe verwerfen. Bei Stimmausfall mit Lesezeit am selben Stopp bleiben.

Bei 390 und 1440 Pixeln mitten im Satz und während einer Fahrt unterbrechen. Wort, Zeit und Ausschnitt vergleichen. Abbruch, Doppelklick, Stimmverlust, verspätetes Ende und verweigertes Mikrofon dürfen weder doppelt weiterschalten noch senden. Der [frühere Sprachversuch](packages/guided-reading-r1/BROWSER_R8.md) ist getrennt archiviert. Hör- und Mikrofonprobe offen.

## Wanderhaus mit WSA Studio

[Studio-Pilot](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/9d2957c520ca4add35de487487f8193d227cbbd3/docs/kfb-wiki/Studio/ATLAS_R8_WIKI.md) · [Inventar L92](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/5b75f2dd8efeed7eb17be1210ec6c0e7574df886/docs/kfb-wiki/Inventar/Home.md#L92) → [D2 L164](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/5b75f2dd8efeed7eb17be1210ec6c0e7574df886/docs/kfb-wiki/Inventar/SZENEN_ATLAS_DESIGN.md#L164) → dieselbe Lesestelle. [D4 L185](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/5b75f2dd8efeed7eb17be1210ec6c0e7574df886/docs/kfb-wiki/Inventar/SZENEN_ATLAS_DESIGN.md#L185) bleibt ein eigener Planungsbeleg.

„Kann ich das Wanderhaus betreten?“ ergab wörtlich keinen Treffer, der Name allein mehrere. Beide kuratierten Anker trafen D2. **11/11 Prüfungen** mit echten Git-Texten im Testgerüst. Tour, Stopp, Zitat, Scrollposition, Lesezeit und Entwurf blieben erhalten. Die Tour blieb bei der Rückkehr pausiert. Abbruch, Escape und Fassungswechsel geprüft. Keine generierte Antwort oder Wiki-Änderung. Reale Geometrie, Wortposition, Gastzugriff und Wiki-Entwurf bleiben ungeprüft.

## Grenzen und erster Schritt

- **222/222** erneut grün. [Frühere Chrome-Belege](packages/guided-reading-r1/BROWSER_R7.md). PDF-Suche seitenweise. Vollständige Funktionsgleichheit mit Fable bleibt ein Ziel.
- **Privat.** R7 lässt sich ohne ZIP und Site bauen. Die vollständige Site mit Daten, Zugriffsrechten und der für die Git-Historie benötigten v30-Basis bleibt bei ChatGPT. Nutzernotizen liegen im Browser.
- **Git.** 122 Dateien des privaten Zweigs über GitHub geprüft. `git bundle verify` und `git ls-remote` am zurückgelesenen Bundle bestätigen R7 `37a15e1`. Direktes GitHub-`ls-remote` scheitert lokal an DNS. Hosting bleibt v30.
- **WS1 zuerst.** Beide Remote-Refs direkt prüfen, R7 unverändert wiederholen und an einer freigegebenen mehrseitigen CME-PDF den Rückweg auf dem Gerät testen.
