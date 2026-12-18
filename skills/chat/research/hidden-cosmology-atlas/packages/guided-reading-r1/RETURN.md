## R8 · 16.12.2026 · WSA Atlas übergibt an Fable 5.2 auf WS1

[ATLAS_UEBERGABE_FABLE.md](../../ATLAS_UEBERGABE_FABLE.md) · [Privater Prüfstand](https://github.com/georg-doc/interactive-explainer/tree/e0a9ed89fe60b98d06b51be06b43aa911d76a248/atlas-r7) · [Draft #394](https://github.com/georg-doc/kayfabizarro/pull/394) · [Chrome-Belege R7](BROWSER_R7.md)

**Maßgeblich ist R7.** Der Auftrag vom 16.12. löst die Planung zur Sprachregie vom 15.12. ab. Fable übernimmt ab 17.12. um 01:00 Uhr MEZ den gemeinsamen Reader für DocCheck/CME und anschließend das Game-Wiki. In dieser Runde blieben Laufzeit, Wiki und Hosting v30 unverändert. Kein Presenter und keine Freigabe oder Veröffentlichung.

- **Sicherung.** `georg-doc/interactive-explainer` · `weiter/atlas-r7` · `e0a9ed89fe60b98d06b51be06b43aa911d76a248`. Kein PR oder Merge im privaten Repo. `atlas-r7/` enthält 121 Dateien mit Quellmodulen, Medien, fertigem Reader, Tests und Historie. `docs/UEBERGABE.md` zeigt darauf. Alle 122 Dateien am Remote-Stand verifiziert. R7 lässt sich ohne Chat-Anhang bauen.
- **R7.** Der erneute Build aus 0.6.1 und dem Atlas-Quellstand stimmt mit dem Original überein. 143 Reader- und 79 Modultests bestanden. Beim Wanderhaus kamen 11 Prüfungen mit den beiden Originaltexten von Studio hinzu. Der Weg vom Inventar nach D2 und zurück erhielt Stopp, Textanker, Scrollposition, Lesezeit und Entwurf. Die Rückkehr bleibt pausiert. Die Zuordnung ist kuratiert. Reale Wortposition und Wiki-Rechte bleiben offen.
- **Git.** Die GitHub-API bestätigt den privaten Branch. `git bundle verify` und `git ls-remote` am von GitHub zurückgelesenen Bundle bestätigen `atlas/guided-reading-r1` bei `37a15e14080094c99a8ce8b6843b3673f665a2cf`. Das ist der historische Site-Ref im Bundle. Der direkte GitHub-Aufruf scheiterte mit `Could not resolve host: github.com`. Beide GitHub-Refs auf WS1 direkt nachprüfen.
- **Nächster Schritt.** An einer freigegebenen mehrseitigen CME-PDF bei 390 und 1440 Pixeln Leserposition, Beleg und Rückweg messen. Der frühere Sprachversuch ist separat archiviert. Geräteprüfung von Stimme und Mikrofon steht aus.

**Wiederanlauf.** Die neun historischen Site-Commits basieren auf v30 `f2f7073c7f65d2308df72387813da0eb114a295d`. Der R7-Reader hat SHA-256 `e8bf121bb013d371fa618c704bc3fd39a7ce882877898b0a655edbb4d296f1a5`. Der bestehende Sprachversuch `fbe823c63142f0d1164937a76135e9760576d578` liegt separat in `history/pre-handoff.bundle`. Sein Mikrofon-/Senden-Wechsel bleibt eine Referenz für WS1. [Pilot mit Studio](https://github.com/georg-doc/interactive-explainer/blob/e0a9ed89fe60b98d06b51be06b43aa911d76a248/atlas-r7/wanderhaus.test.mjs).

<details>
<summary>Frühere Rückgaben bis 15.12.2026</summary>

## Reader R8 · Speech and local questions · 15 December 2026

**Private candidate. Audible device validation remains open.** Full donor parity remains the objective. Same owner on `research/hidden-cosmology-atlas-2026-10-13`, [draft 394](https://github.com/georg-doc/kayfabizarro/pull/394). [Neutral helpers](https://github.com/georg-doc/kayfabizarro/commit/1a8faffc2621d2f492dd3dadc48df9d73e77802a) · [Test and evidence commit](https://github.com/georg-doc/kayfabizarro/commit/8bde347b87e805c259681a6851e201d1e583738f) · [Observed behavior and limits](BROWSER_R8.md).

- The existing speech clock drives chapter transitions and the camera. The local adapter handles word cues, pause, seek by word and late callbacks. A premature native end without word progress is measured against actual elapsed time. The same sentence gets one alternate local voice before the reader switches to reading time. Chrome reported 2 ms and 0 ms on both attempts. The corrected fallback held chapter one. The local audio file probes were empty and the system-output recording timed out. No verified audible playback.
- An empty question field offers a microphone. Text shows a send arrow. On-device dictation is explicitly initiated and remains editable. Sending searches the local dossier and remembers a text question. A separate local memo is optional when no offline recognition pack is available. The memo stays in the session. No external model, transcription, auto-send or service write. The target microphone was not activated during QA. No presenter assets were added.
- 163 simulated reader tests and 90 module tests passed. Repeated on the restored build. Chrome verified the control swap, local source lookup, a held question position, the document round trip at 31/1000 and a reading-time end at 1000. See the evidence note for actual versus simulated coverage.
- Local private `atlas/guided-reading-r1` head `fbe823c63142f0d1164937a76135e9760576d578`. Only `dist/guided.html` changed since R7. SHA-256 `66f441925fb769b516b92c64e9fa04ba41c520cfce4a1588728f9d01cd236d6e`. Atlas-R8-Recovery.zip retains the verified cumulative patch and bundle, build sources, WS1 input note, tests and a failure record. Five files matched byte-for-byte before and after the rebuild. The private Site service reported v30. Source Git DNS failed before transfer. No publication, owner change, routing change or merge.
- **Next proof** · Run the supplied two-line listening and dictation check on a standalone device with a working local voice. Verify word progression, physical output, interrupted return, cancellation and natural end before claiming the voice integration complete. Keep the existing R7 full-issue gap open.

## Reader R7 · Inspecting original documents · 15 December 2026

**Private working candidate.** The full functionality of the original export remains in scope. This milestone brings document views into the existing viewer and preserves the same tour, clock and source exclusions. [Draft 394](https://github.com/georg-doc/kayfabizarro/pull/394) remains open on `research/hidden-cosmology-atlas-2026-10-13`. [Reusable routines](https://github.com/georg-doc/kayfabizarro/commit/dcced68e0fc07751cb85efb8dfaf38811abdf0a8) · [Test and evidence commit](https://github.com/georg-doc/kayfabizarro/commit/2c590552bb6f5955bd5616d03fe6d3aa225b29c9) · [Browser checks and limitations](BROWSER_R7.md).

- Open the private Atlas-R7.html comparison to start with deck sheet 9. Move through the card, the depicted server, printed text and the report reference. The parallel article is a reading projection of the existing Atlas page. A registered layer supplies selectable text on the image-only original. Open its PDF for a separate search test. The reader also supports local files. The attachment sidecar is independent of evidence, with version-bound comments and overview thumbnails.
- Return to the edition tour. The two dates, the definition, the absent paragraph and the price argument have separate anchors. The public issue scan could be read but not exported as local bytes. The two witnesses here remain linked excerpts. The embedded original sheet and its article are a separate case within the same reader. No automated conclusion about a 1938 issue.
- Private `atlas/guided-reading-r1` local head `37a15e14080094c99a8ce8b6843b3673f665a2cf`. Only `dist/guided.html` changed since R6. SHA-256 `e8bf121bb013d371fa618c704bc3fd39a7ce882877898b0a655edbb4d296f1a5`. The private package Atlas-R7-Recovery.zip retains the bundle, cumulative patch against the existing base, modules, sources, tests, reproduction steps and failure record. Use only the final candidate. All five outputs matched after patch and rebuild. 143 reader checks plus 79 module checks passed, repeated after recovery. No new runtime owner or routing change.
- Service still reported v30. DNS for the private Site Git host prevented source synchronization. No upload, merge or promotion. The local browser preview is independent of the hosted product. Voice remains opt-in and unverified for uninterrupted playback.
- **Next proof** · Open the complete September issue in the local PDF path. Confirm page indices, text-layer identity, jumping and return against the full transcript. Retain the source gap if the input cannot be verified. Then continue the planned R8 speech-clock isolation.

## Reader R6 · Spatial tour · 15 December 2026

**The full neutral functionality of the original export remains the goal.** This is a private working candidate. The earlier label and layout checks were insufficient to establish feature parity. The existing camera now frames related panels, moves in depth, approaches readable text and emphasizes a quote inside a stop. Dossier identifiers, source selection, six routes and 44 stop identities are retained.

- [Reusable direction and JSON Canvas projection](https://github.com/georg-doc/kayfabizarro/commit/8f7afa00e6816ce7e7c882cd738569977a07f639) · [Checks and limits](BROWSER_R6.md) · [Test commit](https://github.com/georg-doc/kayfabizarro/commit/69310aca7f158123718599c96bfc117a0209484e).
- Existing Atlas owner, `research/hidden-cosmology-atlas-2026-10-13`, [draft 394](https://github.com/georg-doc/kayfabizarro/pull/394). The private branch `atlas/guided-reading-r1` is local at `1c5b76b81d347201c82fac1b957e2a721b623328`. Only `dist/guided.html` changed since R5.1. Reader SHA-256 `2c5c140f754125115e310023bd12295b02d5757f8771d5702b5e826e6eae66db`. No private materials, screenshots or host code in this public change.
- Reused the original synchronized image inspector. The private candidate also includes a local question archive, portable work state and opt-in voice adapter. The flat Canvas file is a projection. Personal notes are kept separate from source evidence.
- 137 reader and 69 module tests passed. Repeated after rebuilding the recovery candidate. Chrome verified the perspective move, animated text, mobile return, image inspection and 162 labels in settled layouts. Voice advancement remains unresolved on a real device. Keep reading time as default.
- Private recovery package `Atlas-R6-Recovery.zip` contains the cumulative bundle and diff, source changes, tests and a separate failure record. The current R1–R10 module plan tracks parity and later research/review use. Interactive comparison `Atlas-R6.html` includes the old and new readers.
- The private Site service still reports version 30. The Git host failed DNS resolution before transfer. No new owner, alternate host, deployment or merge. Check the existing private Site source before any upload, preserve later changes and verify the actual hosted reader independently.
- **Next product proof** · Take the two original edition pages through source preparation, selectable text, a region move, comparison and precise return. Keep voice recovery isolated. The original presenter must be inspected before connecting it to the same camera. No completed AI, animated presenter or game integration is claimed.

## Reader R5.1 · Browser refinement · 15 December 2026

**Chrome verification completed for the private reader comparison. Hosted integration pending.** Existing Editorial Research Atlas owner, branch `research/hidden-cosmology-atlas-2026-10-13`, [draft PR #394](https://github.com/georg-doc/kayfabizarro/pull/394). [Implementation](https://github.com/georg-doc/kayfabizarro/commit/36c61d483c4e45cb41e36ed6e444dab0a390b826) · [Browser results](BROWSER_R51.md) · [Evidence commit](https://github.com/georg-doc/kayfabizarro/commit/49c58e23c40e5518aa0f44789877658250d95bf4).

- The three dossiers, six tours, 44 stops, comparisons, discoveries and graph key retain the R5 payload. The current reader owns framing, playback and navigation. The changes affect the private `dist/guided.html` file only relative to R5. Public additions are [framing.mjs](framing.mjs), [tests](framing.test.mjs), [refinements.css](refinements.css) and the [browser record](BROWSER_R51.md).
- In the first mobile overview eight of nine labels overflowed. Measuring title dimensions and fitting each rendered label eliminated the overflow. The updated view marks the current station. Text, source and question now share a document reading boundary. Clipping the outer container prevents a 36 px scroll jump. The return action sits outside the expandable path editor. The context display presents the passages without serialized camera data.
- 162/162 overview labels passed across three dossiers and six sizes in Chrome. Twelve private screenshots cover the old mobile map and the refined playback, pause, questions, map, chapters, table and continuous reading views. 119/119 simulated reader checks and 61/61 module checks passed in both builds. A physical phone, the complete scripted HTTP run, actual speech and a model session remain unverified.
- Private project `atlas/guided-reading-r1` has local commit `8b8e3c02a40963a7df1058858300a00a9fe99861`. Reader SHA-256 `3a795caa62f1f6a04a28c2f5935a8ecc1ad4faac138be79d6bb383eeb69efc98`. The Site helper exited at Git DNS resolution. The service still reports version 30 at `f2f7073c7f65d2308df72387813da0eb114a295d`. The isolated console could not resolve the Site Git host or two unrelated hosts. The authenticated Chrome session and GitHub connector worked independently.
- Private Library handoff includes `Atlas-Leseprobe.html`, `Atlas-Browsercheck.html` and `Atlas-Site-R51.zip`. A bundle verified against the v30 prerequisite and an alternative patch are included. Patch restoration from v30 and an independent rebuild both produced five matching files out of five. All 67 archive entries were read back. The separate optional guide brief and motion tests have no runtime import in this build. No new Site, public route, merge or promotion.

**Next step** — Use the existing private Site in a Git-enabled workspace with working DNS. Reconcile its source before packaging and verify the hosted reader, including the return to the parent Atlas, after the private upload succeeds.

## Immersive reader R5 · 15 December 2026

**Private implementation candidate. Browser acceptance and Site transfer pending.** Existing Atlas Editorial Research owner · `research/hidden-cosmology-atlas-2026-10-13` · Draft PR #394 · [public module and tests](https://github.com/georg-doc/kayfabizarro/commit/b3045c6031d93ecf02b47048fb4f4de2bfbc878b). The [R5 plan](IMMERSIVE_READER_R5.md) is the acceptance reference. Existing access, source corpus and central routing are unchanged.

### Reading experience

- The private build replaces the permanent header, deck and numbered row with contextual controls. The original controller supplies the camera, play state, read clock and stop navigation. Playback hides controls after about three seconds of inactivity. Pointer, touch or focus reveals them. The minimap is opt-in while exploring. Chapter names, reading paths and transcripts share a sheet. The presentation includes light and dark styling, type size, optional paragraph focus, captions and reading speed.
- [Focus geometry](focus.mjs) uses available width, height, measured overlays and a scrollable anchor-aware fallback. [Icons](glyphs.mjs) are embedded vectors. Active status is derived from the reader. A held cursor can be recovered after asking a question, previewing a route or crossing dossiers. Selection allows a note, a question or discovery. Annotation storage is scoped to the current packet fingerprint and unambiguous text anchors.
- Try “Das spätere Transkript” in the edition tour. Select the phrase about publication in 1938, open the question control and resume. Check the original source and the second version of the tour. Test the table on the nudging dossier in portrait and landscape.
- Answers shown by the offline search are source passages. A compatible on-device model may rank known stops on explicit request. Free-form model answers and voice playback are not connected. No provider changes. The optional presenter remains deferred until the actual module is supplied.

### Verification and recovery

- 118/118 reader tests using a simulated DOM and controlled clocks. 57/57 module tests, including 12 geometry, mode, cursor, note and icon checks. Run `node --test *.test.mjs` in this package with sibling Atlas data. All 175 checks passed again on the rebuilt recovery candidate. The three prior content packs, source records, 13 authored comparisons, 76 discovery pairs and graph key matched the R4 build.
- The [browser suite](browser-qa.mjs) is syntax-checked only. It is prepared for a private HTTP preview with Playwright, including widths 1440, 1280, 390 and landscape 844. Local HTTP binding returned EPERM. An installed isolated Chromium test process exited at launch. No actual screenshots, measured visible-area percentages, verified contrast, live model results or visual pass. The optional game CLI was unavailable.
- The private Site checkout is clean on `atlas/guided-reading-r1` at `343e991483e798b75a555019f487b3ef0f954481`. Only `dist/guided.html` changed over R4. Git DNS failed for the central mirror and Site transfer. The authenticated GitHub connector succeeded. Site version readback stayed at v30 `f2f7073c7f65d2308df72387813da0eb114a295d`. No second Site or promotion.
- The owner's Library contains **Atlas-Fokus-R5.html** and **Atlas-Site-R5.zip**. The private archive includes the five-commit bundle, cumulative diff, patch series, source, R4 baseline, tests and instructions. Bundle verified. All five affected files matched the candidate byte for byte both after patching the relevant v30 base files and after regenerating. Standalone SHA-256 `103e392b13fdc2f64b835defb09168e1605e23a7fd30eeaaeec7d0aa3bf4a675`.

**Next gate** · Run the browser suite in an enabled environment against the existing private preview, inspect visual frames, real touch and keyboard behavior, and reconcile with the private Site before transfer. Verify each of the three established R3 entry routes against the actual hosted revision.

---

## Discovery R4 · 15 December 2026

**Private reader candidate. The existing hosted Site is still v30.** Atlas Editorial Research · `research/hidden-cosmology-atlas-2026-10-13` · Draft PR #394 · [implementation and tests](https://github.com/georg-doc/kayfabizarro/commit/e4357589d61a32836da4283811bd36cf0fc37673). No corpus changes, new host, audience changes or merge.

### Reading experiment

From “1937 oder 1938?” stop 2, choose “Querlesen” and then “Entdecken”. Try “Bedeutet „Veröffentlichung“ hier dasselbe?”. The reader places a reference to a printed edition next to the use of the same word for publication of results or a later version of a study. The reader can inspect both passages, visit either stop, return or keep a question. A selected passage opens discovery directly. The search covers only the three included dossiers.

- [Discovery module](discover.mjs) derives candidates at build time from uncommon shared terms and [nine configurable reading questions](signals.json). The [existing resolver](compare.mjs) verifies unique passages, tour targets and supporting references. Known editorial pairs, ambiguous text, missing support and same-topic matches are excluded. The current input yields 76 additional pairs across the three topic combinations. These are exploratory questions. None becomes an editorial, historical or causal edge.
- Up to six suggestions at a time, with paging and direct text highlights. Source exclusions affect both sides. A local language model, when available, can prioritize up to three visible IDs after a click. Invalid or late responses cannot create or save links. The discovery index works without a model.
- “Merken” stores approved IDs locally. “Mein Netz” groups saved edges by dossier, filters by topic and reopens the passages. Exact-edition JSON export and import move references between browsers. No storage means the collection is held only in the open window. Personal graph data is separate from editorial content and personal tours.
- No added permanent reader control. See the [R5 implementation plan](IMMERSIVE_READER_R5.md) for the later UI changes and presenter interface. Neither the full UX overhaul nor the presenter is part of R4.

### Verification and private recovery

- 45/45 module tests, including 16 [discovery tests](discover.test.mjs). Run `node --test selection.test.mjs paths.test.mjs compare.test.mjs discover.test.mjs` with the sibling Atlas data. 106/106 Node checks of assembled HTML, with simulated DOM, history and optional local model. Includes all 152 new jump directions and returns, all 76 pairs reachable through the UI, missing evidence, selection, storage, import, state and delayed model rejection. All three R3 packs, model records and 13 authored comparisons matched the prior reader. No browser paint or real model verification. Local HTTP binding failed with EPERM. Optional game CLI unavailable.
- The private Site branch `atlas/guided-reading-r1` is clean at `2a91bd841ef127459c51fe987be28eb2241ee312`. Only `dist/guided.html` changed over R3. DNS resolution blocked direct mirror refresh and Site Git transfer. Public GitHub work used the authenticated connector. Hosted version readback stayed at v30 `f2f7073c7f65d2308df72387813da0eb114a295d`.
- **Atlas-Entdecken-R4.html**, **Atlas-R5-UX.md** and **Atlas-Site-R4.zip** are in the owner's Library. Verified the four-commit Git bundle, cumulative diff and regeneration against the five relevant v30 files. All five matched byte for byte both times, and both test suites passed again on the rebuilt reader. SHA-256 of the HTML is `d8a12e82996f7b7e1e8ff030888152fb28ef9d897da78aadbccbf699dc3fffc6`. No private runtime source is published here.

**Next gate** · Reconcile the candidate on the existing private Site after Git transport recovers. Verify discovery, source selection, saved graph, mobile and keyboard return, and capture the R4 baseline for R5 at the three R3 routes below.

---

## Cross-dossier reading R3 · 15 December 2026

**Private candidate ready for browser QA. Hosted version remains v30.** Atlas owner branch `research/hidden-cosmology-atlas-2026-10-13` · Draft PR #394 · [implementation and tests](https://github.com/georg-doc/kayfabizarro/commit/b11518be64b07cdecc3b5618efe232e042774a2f). No deployment, merge, changes to access, central routing or modifications to the source corpus.

### What to try

At stop 2 in “1937 oder 1938?” choose “Querlesen”. “Wann darf ich eine Zahl ersetzen?” contrasts a disputed publication date with an explicit correction to a published estimate. “Hier weiterlesen” opens the marked sentence of “Wirkt ein Nudge?”. From there, inspect the methodological dispute or compare the field result to the AI debate experiment in “81 Prozent wovon?”. Return once per jump with “Zurück” or Escape. “Atlas” closes the embedded reader at its original host entry.

- Three dossiers, 27 panels, six paths, 44 authored stops, nine personal path suggestions. Eleven editorial comparisons across the three topic pairs plus two comparisons within the nudging dossier. Each one works in both directions. Local filters suppress the conclusion where evidence is excluded. A draft can carry both passages, links, excluded references and a follow-up question. No automated submissions or inference of historical links. Manual dossier selection starts a new journey. Session return state is separate from the existing personal path storage.
- [Comparison data](comparisons.json) and [resolver](compare.mjs) require an unambiguous passage, registered support and a valid target on an existing tour. [New dossier](nudge.md), [reference adapter](nudges.mjs) and [presets](nudge-presets.json) project INF13–17, including the [published correction](https://pmc.ncbi.nlm.nih.gov/articles/PMC9171817/), [reanalysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501/), [response](https://pmc.ncbi.nlm.nih.gov/articles/PMC9351449/), [later synthesis](https://onlinelibrary.wiley.com/doi/abs/10.1002/bdm.70053) and [field results](https://onlinelibrary.wiley.com/doi/abs/10.3982/ECTA18709). Comparisons quote the Atlas panels. Primary records are linked separately.
- [Entry handler](atlas-guides.js) adds a third launch point. The private Site build updates `dist/atlas-guides.js`, `dist/guided.html` and `dist/influence.html` over R2. Existing fingerprints for both earlier dossiers were rechecked against R2. The private engine remains in its original project.

### Checks and recovery

- 29/29 module tests in the package including [nine cross-reading checks](compare.test.mjs). Run `node --test selection.test.mjs paths.test.mjs compare.test.mjs` with the sibling Atlas data packages. The built reader passed 93/93 Node tests with a simulated DOM, history and optional model responses. These include all 26 directions, exact target text and return position, a two-hop excursion, exclusions, personal routes, draft export, host identity and compact view state. HTTP binding failed locally. No real browser layout, camera or live model test. The optional game CLI was unavailable.
- Existing private Site checkout branch `atlas/guided-reading-r1` is clean at `ca014bf861fa6023a184f5456f651fbfa082ee0f`. DNS resolution failed for the Site Git endpoint during upload. Version list read back v30 at `f2f7073c7f65d2308df72387813da0eb114a295d`. Do not deploy the partial public site/ copy.
- **Atlas-Querlesen-R3.html** is the standalone reader. **Atlas-Site-R3.zip** contains the three-commit recovery bundle, cumulative diff, patch series, source, checks and runbook. Both private files were saved to the owner's Library. Verified the bundle and restored the five affected files against v30. All five matched after patching and after regeneration. Both suites passed again on the restored build. SHA-256 of the reader is `2f9a129f31cb2702c18ae73b472dae6f165bd12ce8d695058da99897494c14a4`.

**Next gate** · Reconcile the candidate with the existing private Site after Git transport recovers. Check “Querlesen”, forward and return focus, scroll and source filters at 390 and 1440 px. Use the original audience and verify the actual hosted revision through `/?guide=edition#chain/C03-CHAIN-05`, `/influence.html?guide=salvi` and `/influence.html?guide=nudge`.

---

## Personal reading paths R2 · 15 December 2026

**Private candidate retained. Existing Site still at v30.** No new model provider service, new Site or corpus change. Public implementation and tests [1d78649](https://github.com/georg-doc/kayfabizarro/commit/1d7864916f73cf185f2556ede21027f508a0bd2d) in Draft PR #394. The previous R1 handoff below remains the basis for restoration.

### Reading interaction

At either case, select a passage or choose “Vertiefen”. The reader offers six authored questions across the two cases. It can insert or move up to three eligible stops after the selected anchor. Preview reports previous and new positions. The actual tour can be tried, edited, discarded or saved under a personal name. The original remains available. The saved plan contains references and an input fingerprint, without question or quote text. Local storage is scoped per packet and edition. Missing storage or a detected concurrent change leaves the new path in memory. Up to 24 paths per packet version. The research action keeps unresolved questions as local drafts.

[paths.mjs](paths.mjs) restricts returned choices to supplied IDs, validates the path, and restores personal versions. [presets.json](presets.json) carries the authored suggestions. The optional local [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) is used only after an affirmative German text availability check and a user click. The material is inspectable before asking. No model download is requested and free-form factual text is not accepted. The model path was exercised with test doubles only. The six authored questions work independently.

### Verification and recovery

- 45/45 Node checks on the private build using simulated DOM/history and model responses, plus 10/10 [module checks](paths.test.mjs) via `node --test paths.test.mjs`. Includes rejection of unexpected model content, aborted requests, exclusions, revision scope, focus, cancellation, reload of a second personal route, and a competing-tab write. No browser, camera alignment or real model verification. Local HTTP binding failed with EPERM. Optional game tooling unavailable.
- The private Site branch `atlas/guided-reading-r1` is at `8a1eaeb804fa1a2fb6ca8c1de70d38bb16ccbaf1`. R2 changes only `dist/guided.html` beyond R1. The cumulative patch against v30 (`f2f7073c7f65d2308df72387813da0eb114a295d`) was applied to the relevant base files and regenerated. All five outputs matched byte-for-byte both times. Same 55 checks passed after recovery.
- Native source checkout refresh and upload failed on DNS resolution for the Site Git endpoint. Version readback still showed v30. The verified two-commit bundle, cumulative diff, rebuild sources, tests and instructions are in the private recovery packet **Atlas-Site-R2.zip**. **Atlas-Lesepfade-R2.html** is the standalone reader. Neither private payload is in the public repository. No merge or public promotion.

**Next gate** · In a Sites-enabled environment with working Git transport, verify the existing private candidate at both entry points on desktop and mobile, including a real local ranking pass if available. Publish to the current audience and check “Vertiefen” at both exact routes.

---

# Guided reading R1 · Implementation and recovery

15 December 2026 · Atlas only · Draft PR #394 · **Private Site candidate retained locally. Version 30 is unchanged.**

The Atlas now has a [projection for two packet types](selection.mjs), [contextual launch handler](atlas-guides.js) and [repository tests](selection.test.mjs). Public source checkpoint `f3a36c857973e28d9593ecd1011123570378b163`. The private reader and complete Site source stay outside this repository. Do not deploy the partial public site/ directory.

## What's in the private candidate

- Two authored cases, 18 panels, 4 paths, 29 stops. Follow an edition claim from C03-CHAIN-05 / JT3-C04 or compare INF18 and INF19 in the Influence reader. A shared panel remains selected when changing path. If absent, the nearest shared stop is selected and identified.
- In the evidence panel a reader can temporarily exclude the date page independently of the text page, or exclude one version of a study. The affected panels lose their quote highlight and display missing references. Original evidence and published assessments are never edited.
- The research action prepares a local JSON draft with question, leading panel, revision, review status, included and excluded sources. No model, speech service, automated research, remote notes or editor writes. The reader does not load other topic packages. The existing private authoring engine was not changed upstream.
- Two contextual entry points, focus and scroll restoration, browser-history support, document mode for small screens and reduced-motion handling. The parent stays mounted. The standalone delivery opens the original Atlas online when returning.

## Evidence

- 10/10 Node adapter tests against the GitHub packets. Run `node --test selection.test.mjs` from this folder. All three input JSON hashes matched their actual counterparts in the private Site.
- C03 repository validator passed for 6 chains, 16 sources, 18 claims, 14 relations and 28 endpoints.
- 25/25 Node checks on the private build covering source validation, paths, targets, marker strings, selection combinations, draft contents, case isolation, and simulated parent navigation via button and deep link. These include simplified DOM and history doubles. No browser, rendered text metrics, camera motion, audio or device verification. Local HTTP binding was denied. Optional game tooling was unavailable, repository checks used.
- Verified bundle prerequisite and tip. Applied the change set to the relevant files from the exact base, compared all five resulting files byte-for-byte, regenerated and compared all five again. Reran 25/25 checks after recovery.

## Continue on the existing Site

The complete previous Site source is v30, `f2f7073c7f65d2308df72387813da0eb114a295d`, 184 tracked files. The locally committed candidate `6e1ce7ab5bd0c98259328c1b60d0647a162780af` on `atlas/guided-reading-r1` has 186. The five changes are `dist/index.html`, `dist/reader.js`, `dist/influence.html`, `dist/atlas-guides.js` and `dist/guided.html`. The Site Git endpoint could not be resolved on remote open and push. No new Site version or public promotion.

Private recovery packet **Atlas-Site-R1.zip** contains a one-commit bundle, alternative patch, build sources, tests and a runbook. The independent reading file is **Atlas-Lesemodus.html**. No private source is attached to this public branch.

**Next gate:** a Sites-capable run with working Git transport should restore the candidate onto the current complete Site, check both return paths at 390 and 1440 pixels, publish to the unchanged audience and verify the edition and study entries in the authenticated Site. Candidate paths are `/?guide=edition#chain/C03-CHAIN-05` and `/influence.html?guide=salvi`. Do not present them as hosted until verified.

</details>

## Aufgeräumt · 16.12.2026

Acht nachweislich reproduzierbare Vorschau- und Testverzeichnisse sowie neun lokale ZIP-Exportkopien entfernt. Die Dateien in der Library, Quellstände, Git-Arbeitskopien und ein abweichender Entwurf blieben erhalten. Die entfernten Dateien belegten 0,089 GB. Während der Bereinigung stieg der freie Plattenplatz laut `df` um **0,082 GB** auf 17,82 GB. Das ist eine Momentaufnahme bei laufendem Betrieb.

**Modell-Vorschlag** · Fable 5.2 auf WS1 für die Übernahme des Readers und den ersten CME-Gerätetest.
