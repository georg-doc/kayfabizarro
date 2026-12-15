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
