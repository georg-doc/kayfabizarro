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
