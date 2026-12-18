## 18.12.2026 · [ToolBox – Storytold, FigCraft und Lyria](https://github.com/georg-doc/kayfabizarro/tree/main/tools/KFB-ToolBox/storytold-r1)
19 kommentierte Einträge, lokaler Pitch-Helfer, 12/12 Node-Prüfungen mit synthetischen Daten. [Return und nächster Versuch](https://github.com/georg-doc/kayfabizarro/tree/main/tools/KFB-ToolBox/storytold-r1/RETURN.md). Recherche, keine Runtime- oder Produktfreigabe.

# KFB Production Hub

**Permanent URL:** https://kayfabizarro.pages.dev/kfb-hub/

Human-facing navigator for the wider KFB production scope. It is deliberately **not** a new SSOT.

Candidate playground: `https://kayfabizarro.pages.dev/kfb-hub/stage/`. Stage is publicly testable
but never implies Live promotion or Georg acceptance.

## What it contains

- recovery and current lead entry points;
- Asset Librarian and ToolBox links;
- KFB Town current start/session/living documents;
- Travel, Combat and Stunt implementation repositories and public previews where available;
- DocCheck project recovery through the central Registry/current lead checkpoint, including SimBlood and Doc Animation;
- central production skills and protocols;
- search and simple category filters;
- a small **Next actions** board for Georg's current working list.

## Recovery contract

The Hub is the human bookmark after a broken/ended chat.

The current recovery path is:

1. open the Hub;
2. open **Current Lead Checkpoint**;
3. follow the current dated pointer;
4. route through `skills/chat/REGISTRY.json` to the actual project SSOT;
5. inside the project, read its own recovery/current-WIP files.

### KFB Travel / World Builder

Human recovery page:
`https://kayfabizarro.pages.dev/kfb-hub/travel-world.html`

Current implementation SSOT:
`https://github.com/georg-doc/KFB-Travel-Globe`

Runtime / Ground Movement Lab:
`https://kayfabizarro.pages.dev/travel/wip/travel_globe_wsa/world-builder/?wb0=1`

GitHub Pages fallback:
`https://georg-doc.github.io/kayfabizarro/travel/wip/travel_globe_wsa/world-builder/?wb0=1`

Parallel authoring-UX POC:
`https://kayfabizarro.pages.dev/travel/wip/travel_globe_wsa/world/`

Recovery distinction is hard: `/world-builder/` is the productive Travel runtime proof; `/world/` is a candidate-authoring POC / donor and does not become a second runtime SSOT.

### DocCheck · SimBlood

Human recovery page:
`https://kayfabizarro.pages.dev/kfb-hub/sim-blood.html`

Current SSOT:
`https://github.com/georg-doc/doccheck/tree/main/sim-blood`

Recovery:
`https://github.com/georg-doc/doccheck/blob/main/sim-blood/RECOVERY.md`

Current WIPs:
`https://github.com/georg-doc/doccheck/blob/main/sim-blood/WIP_STATUS.json`

DocCheck project surfaces use `#cc0033` as a restrained accent color. This is a UI convention, not a medical-image tint.

### DocCheck · Doc Animation

Human recovery page:
`https://kayfabizarro.pages.dev/kfb-hub/doc-animation.html`

Current SSOT:
`https://github.com/georg-doc/doccheck/tree/main/doc-animation`

Current first module:
`https://github.com/georg-doc/doccheck/tree/main/doc-animation/eumel`

Clean vector sheet:
`https://github.com/georg-doc/doccheck/blob/main/doc-animation/eumel/assets/EUMEL_PARTS_CLEAN_VECTOR.svg`

Rig-guide sheet:
`https://github.com/georg-doc/doccheck/blob/main/doc-animation/eumel/assets/EUMEL_PARTS_RIG_GUIDE_VECTOR.svg`

Measurements / evidence boundary:
`https://github.com/georg-doc/doccheck/blob/main/doc-animation/eumel/data/measurements.json`

The Hub does not become animation truth. Source geometry, derived hidden completion, rig constraints and the additive changelog remain under the DocCheck repository.

## Next actions contract

The To-do board is a personal convenience layer, not project truth. Task definitions live inside the static page; checkmarks are stored only in the current browser via `localStorage` and never modify GitHub, project status, owner contracts or consumer runtimes.

## Contract

1. GitHub/project SSOT wins whenever a card or task on this page is stale.
2. The Hub may link to a status; it does not promote that status.
3. Project/runtime ownership does not move into the Hub.
4. Keep the page useful for Georg: prefer a small number of durable entry links over mirroring every file.
5. For chat recovery, prefer `skills/chat/RECOVERY_PATH.md` and the current lead checkpoint linked from the Hub.
6. A checked task is not a tested result or accepted implementation.

## Maintenance

The page is intentionally dependency-free and self-contained in `index.html`. Update links, labels and current task definitions only when they remain useful for daily work. Avoid turning it into a second registry, issue tracker or project dashboard with independently maintained truth.

For project-specific recovery pages such as Travel/World Builder, SimBlood and Doc Animation, the Hub should route to the project recovery/current-state files rather than duplicate implementation truth.


### 2D Animation Studio

Human recovery page:
`https://kayfabizarro.pages.dev/kfb-hub/2d-animation-studio.html`

Tool SSOT:
`https://github.com/georg-doc/kayfabizarro/tree/main/tools/2D%20Animation%20Studio`

First lab:
`tools/2D Animation Studio/labs/eumel-rig-lab/`

The current Eumel implementation uses source-exact visible vectors extracted from the DocCheck AD Illustrator/PDF-compatible source. Browser QA and Georg/AD visual acceptance remain pending; the Hub does not promote those gates.


#### Cross-render Eye Proof

Candidate:
`https://kayfabizarro.pages.dev/tools/2D%20Animation%20Studio/proofs/cross-render-eye-v1/`

Source:
`tools/2D Animation Studio/proofs/cross-render-eye-v1/`

Purpose: same semantic EyeRig sequence on source-exact Eumel 2D and the existing Rig_Medium / EyeRig-v6 ToolBox Graft actor. Static sanity PASS; browser visual proof pending.

Modifier Atlas:
`tools/2D Animation Studio/shared/eye-rig/modifier-atlas/`

## Live Board model · 2026-10-06

Canonical frequently-changing Hub coordination data now lives at:

`kfb-hub/current-board.json` on `main`.

The Production Hub shell is being migrated to fetch that file remotely on open/refresh and use its deployed local copy only as fallback.

After that one-time Site shell migration:
- Web Chat may update current jobs, briefing cards, open questions and quick links by writing the JSON on `main`;
- read back the exact file/head after each write;
- do **not** request Work/WSA or a Site publish for ordinary Hub content updates;
- publish the Site only when Hub shell/UI/loader code itself changes.

See:
`skills/chat/HUB_LIVE_BOARD_OPERATING_MODEL_2026-10-06.md`


### KFB REALITY REMIX / HACKABLE MULTIVERSE · 2026-11-22 · project routing only

Current implementing owner: `georg-doc/KFB-Stunt-Car-Race`, target `game/integration-r2`, [Draft PR #155](https://github.com/georg-doc/KFB-Stunt-Car-Race/pull/155). The PR is **docs-only**: KFB player-modifiable Reality Remix concept, 6 voluntary playstyle funnels, system/men-in-black/NPC emergence, crossovers, BYOM/CodePen-as-source, and an existing-owner R0 event→HyperNorm test plan. Canonical Return: `docs/konzepte/reality-remix-r0/RETURN.md` in PR branch. The Hub links the current owner; it is not the R0 implementation SSOT. **No public Stage/Live route is claimed**; WB2 R4 status remains STOPPED separately. See central `skills/chat/START_HERE.md` for routing.


### 2026-11-22 · CREATOR CREDITS / PROVENANCE ADDENDUM
The existing [KFB Creator Kit / Reality Remix Draft PR #155](https://github.com/georg-doc/KFB-Stunt-Car-Race/pull/155) now also documents dynamic in-game Creator Credits, portable `CREDITS.json`/`ATTRIBUTION.md`/third-party notices and rights-scoped public export. 15/15 legacy editorial credits indexed by ID, seven sourced pilot records (not publicly ready assets), 16 proposed tests. The original game credits file, individual vendor LICENSE/NOTICE and audio evidence stay the source; Hub is only the routing entry. No playable/demo public acceptance route, no automatic license release.


### 2026-11-22 · REALITY REMIX COMMONS DISCOVERY + COMMUNITY FORKS · GitHub routing only

New per-player source search, licensed community contributions and optional evidence-backed official adoption documented inside the existing KFB game [Draft PR #155](https://github.com/georg-doc/KFB-Stunt-Car-Race/pull/155), under `docs/konzepte/reality-remix-r0/`. The canonical internal Asset Librarian + its external-search federation are reused as discovery owners, not reproduced in the Hub. Latest planning checkpoint head `4e9b63efd0ed87596b4fdb9467292250bb75a208`. Docs-only; no imported model, gameplay runtime, browser proof, Stage/Live publication or universal CC license granted. No new human gate before current R0 event→HyperNorm test.


### 2026-11-22 · KFB REALITY REMIX COMPLETE WS0 CHAT META HANDOFF · official handoff routing

KFB current owner [Draft PR #155](https://github.com/georg-doc/KFB-Stunt-Car-Race/pull/155): [Complete Meta Summary](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/planning/reality-remix-multiverse-r0-2026-11-22/docs/konzepte/reality-remix-r0/META_HANDOFF_WS0_2026-11-22.md), [WS0 Start Prompt](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/planning/reality-remix-multiverse-r0-2026-11-22/docs/konzepte/reality-remix-r0/WS0_EXECUTION_PROMPT_2026-11-22.md), [Source Evidence Index](https://github.com/georg-doc/KFB-Stunt-Car-Race/blob/planning/reality-remix-multiverse-r0-2026-11-22/docs/konzepte/reality-remix-r0/SOURCE_EVIDENCE_INDEX_2026-11-22.md). This is the 2026-11-22 **full chat synthesis** for WS0 and not a shipped Creator Kit or a new production Site. Game integration branch `game/integration-r2` had head `9cfd61a6e83d9786b379ec35ad5591fa597763df` when routed; the next executor must re-fetch. Current single gate = real game event to existing HyperNorm with persistent reversible browser proof. No stage/link to preview was published, so no public Stage URL should be advertised. Hub current-board JSON holds a direct link to the handoff while PR contains all design/source/license/test details.
