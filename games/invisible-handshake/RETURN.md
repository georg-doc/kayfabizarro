## 2026-12-06 · Rule Lab Site version 18 · Rune links and tower claim

- Published and verified on the existing private Site. [Try a turn](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=turn). Site source `6b8cc016249feb09afd8dcb1cda39a2f8e1cf0f8`, build `d7af93581f54`.
- Ring links, spoke links and route previews stop outside the rune artwork. The practice board highlights the destinations currently clickable and changes the pointer over them. The status attached to the tower reports reach the inner seal, gate closed, ready to claim, or claimed. The exercise can now resolve a legal tower claim after waiting for the gate.
- Changes: `lab/table-paths.js`, `lab/arena-first-turn.js`, `lab/app.js`, `lab/index.html`, `lab/style.css`. Build, whitespace, 2,137 engine assertions and 696 geometric link checks across all 16 ring/spoke sizes passed. The published test used a board click to move two steps inward, waited twice, then claimed and reset. Also checked locally that a click off the legal seals does not select a move and that the ring path and arena replay still complete. First-time human comprehension is not yet measured.

## 2026-12-06 · Rule Lab Site version 17 · Courtyard runes and shadows

- Published and verified on the existing private Site. [Try a turn](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=turn). Site source `72ace16139fec5ed6ecb09062234b2869221edc2`, build `31633a5a5e9f`.
- Courtyard walls receive firelight without casting broad directional shadows onto the board. The arena shadow camera covers the board, preserving smaller shadows. Transparent colored runes expose the paving, with bronze ring links, muted dashed closed spokes, mint open spokes, bright gold reachable fields, and a brighter selected route. Uses the existing field positions and hit testing.
- Changes: `lab/arena-runes.js`, `lab/table-paths.js`, `lab/table-light.js`, `lab/hex-arena-decor.js`, `lab/arena-first-turn.js`, `lab/index.html`, build fingerprint. Build, git diff check and 2,137 independent engine assertions passed. Checked both local cameras and the published board view. Clicked the inner rune on the published board, observed preview and gate closure, then reset. Next check is first-use legibility on Georg's device.

## 2026-12-06 · Rule Lab Site version 16 · First playable Tower Circuit turn

- Published and verified on the existing private Site. [Try a turn](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=turn). Site source `49dbfd8a114a998a02dbac81be67639ad4d426cc`, build `1375434f2f1e`.
- Starts from the legally replayed seed-42 checkpoint at command 33. Select one of four legal destinations on the 3D board or via a button, preview the actual path and confirm. Existing command application, hop rendering, gate rotation and bot policy play the move and the opponent reply. Reset and Back to arena restore their respective start states. This exercise runs for one player move plus one bot reply.
- Changes: `lab/arena-first-turn.js`, `lab/app.js`, `lab/table-paths.js`, `lab/index.html`, `lab/style.css`, build fingerprint. Build, git diff check and 2,137 engine assertions passed. Tested picking a gold field, all four options, reset and back locally. Verified the expected live build, executed the two-step tower route, then ran the original replay to the tower hit. Browser keyboard automation timed out locally. The first-time human comprehension check is next.

## 2026-11-30 · Rule Lab Site version 15 · Native KayKit eye surfaces

- Published and verified on the existing owner-private [Glow roster](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=glow). Site source `845cdfb1a5e06db924a4b094388fb3b12fb52d57`, build `2bef76b25932`.
- Removed the fabricated eye cores and halo sprites. Skeletons use their native Eyes meshes. The other figures apply emissive material groups to the verified eye triangles in each native skinned head. The original vertex locations, normals, UVs and skin weights are retained. Selective bloom uses the occluding surfaces of the figure. Body rim and local light levels were lowered.
- Changes: `lab/arena-glow-roster.js`, `lab/active-bloom.js`, optional ranking for the local copy of the donor eye finder, and the build fingerprint. Build, whitespace and 2,137 engine assertions passed. Visual check of Lorekeeper in Forbidden from front and three-quarter view and successful Tower Circuit replay locally. Verified the expected build and all 17 character selections on the published Site.

## 2026-11-30 · Rule Lab Site version 14 · KayKit glow roster

- Published and verified on the existing owner-private Site. [Glow roster](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=glow). Site source `746b63a7f0b10ec8f358ce299c7a7827cd8139a0`, build `54b5a2c7a733`.
- Seventeen real KayKit figures: six Adventurers, four Skeletons, Vampire, two Mummies, Avian Swordsman, Plant Warrior with original bow as Plant Archer, Witch and Lorekeeper. Original rig geometry, vanilla head bones, measured eye locations, local bloom, colored rim light and moving sparks. All figures can preview each of the six canonical Fluff colors. [Pyre Warden](https://patch.gg/games/crytarcer/pyre-warden) is the visual reference. The KFB eye-rig comparison shows Mage and Barbarian in their existing close-up.
- Source changes: `lab/arena-glow-roster.js`, `lab/arena-stage.js`, `lab/app.js`, `lab/index.html`, `build-lab.mjs`, with the source-pinned KayKit models and credits under `donor/table-diorama/stage/kaykit/arena-roster`.
- Build, whitespace and 2,137 engine assertions pass. All 17 selections and all six colors loaded on the published route. Locally checked the KFB eye-rig comparison and return to the seeded Tower Circuit hit. New cast options are portrait previews. Next gate is the first interactive Tower Circuit onboarding move.

## 2026-11-30 · Rule Lab Site version 13 · Paved courtyard and readable movement

- Published on the same private Site. [Board view](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena) · [Court view](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=court). Site source `b2ee19b65d78bcdbdeff76e13a04d0e1d627df64`, build `e2a7b7eaadaa`.
- Rechecked [Bellfall world](https://patch.gg/games/joshxy/bellfall/source/files/src/world.js) and its model declarations. Reused the matching Kenney CC0 wall and square mid-tower module from the KFB donor mirror with their texture atlas. Fitted an original KFB layout with warm fire pools, cool light, continuous perimeter walls and separate solid floor slabs. Existing KayKit torch props remain in use.
- Six card stops, ring steps and radial steps keep the exact rule-derived positions. Walking fields use circles, with directional ring arrows, solid open spokes and dashed closed spokes. Active legal landing fills come from the existing legal-action path highlighting.
- Checked build, whitespace and 2,137 independent engine assertions. Read the published legend, played the Tower Circuit excerpt to “Tower hit · Mage claims The Doomsday Clock”, changed cameras, and verified the outcome remained. No repeat of the Kenney texture-load error on the published route. Next review: Georg checks legibility on the board overview.

## 2026-11-30 · Rule Lab Site version 12 · Courtyard lighting

- Published privately on the existing Rule Lab Site. [Board view](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena) · [Court view](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena&view=court). Site source `63e4b6f338c013f54bc8ea63b8a9dffbb33e875b`, build `eedc95c84ed7`.
- Dungeon courtyard now has four amber hearths with local light, flicker and sparks, a cool night key, and a perimeter gate and walls. The arena uses original KFB placement of five [Kenney Castle Kit](https://kenney.nl/assets/castle-kit) CC0 pieces and existing KayKit torch props. Source files include `lab/{hex-arena-decor,table-light,scene-host,arena-stage,app}.js`, `lab/index.html` and the Castle Kit folder with credits.
- Checked build and whitespace, plus 2,137 independent engine assertions. On the published court view the seeded Tower Circuit replay reached “Tower hit · Mage claims The Doomsday Clock.” Switching to Board view kept the outcome. The existing two-inward-hop example is the visual acceptance surface.
- Next visual gate: Georg reviews court lighting and field legibility in the two cameras. Full two-character combat clearance is tracked in the preceding WS0 follow-up.

## 2026-11-30 · WS0 follow-up · exact weapon profiles and two-character clearance

- Read KFB-Stunt-Car-Race `game/integration-r2` at `a560fff458aff7852862c07996561c4d8d3ae226`: K10 and K10 Kenney indexes, weapon-profile.v2, character records, K10 Wand and Orc Axe profiles. The shared profiles cover the KayKit Wand and the separate Orc Brute axe on the FrizzleBob reference rig. The selectable Grab3D staff is another model. The current arena uses the Adventurers 2.0 FREE `staff.gltf`, `axe_1handed.gltf` and `shield_round_barbarian.gltf`. The character records point to the B48 default props, but the exact Arena pairs do not have grip/contact profiles in the K10 folders checked. Request to WS0: the matching existing profile or receipt for Mage + KFB_mage_staff, Barbarian + KFB_barbarian_axe_1handed, and left-hand KFB_barbarian_shield_round_barbarian. Keep the v11 assembly pending an exact donor match.
- `ws0/boxen-r1` at `17414670104cabfb5150b3fb837b133965bedc8a` supplies named impact and reaction timings and hip-height reach for its Mixamo animation pairs. Use that contract once an approved Rig_Medium transfer exists. For the space study, use the actual Site's native KayKit clips.
- Clearance method: real v11 body and matching prop meshes, arena scale and equip transforms, skin-deformed vertices projected to the field at 120 samples/second. Tested one face-to-face placement with the v11 centre separation of 0.86 m, including attack recovery. Reported radius is the enclosing regular hexagon's centre-to-corner distance for that test orientation, before adding clearance. Current radius is 0.92 m.
  - Native one-handed axe chop, Mage equipped and idle: 130 samples, radius **1.049 m**, weapons alone 1.029 m.
  - Native unarmed punch, idle receiver: 141 samples, radius **1.049 m**.
  - Native unarmed punch with simultaneously started Hit_A as a separate envelope stress test: 141 samples, radius **1.126 m**. This run does not certify synchronised contact.
- Next review gate: a separate roughly 2.5 m corner-to-corner hex with measured attack/reaction sync, foot grounding and actual character/weapon clearance. Enlarging every v11 path field would bring neighbouring fields into conflict (minimum v11 centre spacing 1.847 m). WS0 owns the Dungeon rim exchange. Geometry Painter remains a separate WebGPU material probe awaiting Georg's go-ahead for any runtime integration. This follow-up only updates the GitHub Return; published Site remains v11.

## 2026-11-29 · Regellabor v11 · Hex arena, grip corrections and three skins

- Private Site [Hex arena](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena), source `faad84ba58f7a9d785e150f9fe2508f8227b966b`, build `c0470bc5e837`. Live shared-field Cast close-up and legal replay through the Mage trophy at 40/104.
- Weapon diagnosis: Version 10's isolated `lab/arena-cast.js` supplied the angles, with the staff flip taken from the alternate open-world donor's hand-item adapter and zero rotation for the axe. The shared KFB inputs are the clips and native hand anchors. Measured `handslotr` in Idle_A and at .30/.60 in Ranged_Magic_Shoot and Melee_1H_Attack_Chop. Mage staff drops the 180° flip; Barbarian axe rotates to put edge forward and axe head up. Its right-hand grip now has an edge origin. No shared combat regression established.
- Board: 23 m between opposite vertices, 1.84 m hex fields, 0.86 m between the two pawn centres when sharing a field. Two/three legal intermediate fields still possible on both ring and spokes. New stone board, smaller raised standees and emissive card states, same legal topology. Shared placement and 16 path configurations checked (minimum centre spacing 1.847 m). Seed 42 full hash still `63e3d256`; 2137 rule assertions, build, three skin changes in local browser, exact live replay in Chrome.
- Dungeon rim reuses KayKit Dungeon and Halloween GLTF assets from `f9dd7a64c4ae0907b8752717861eba065e557d9d`, mounted around the board only. Wrestling reuses the ropes on the same board. Voxel reuses three approved Kickoff arena donors from PR 172. The original board remains the original R24 view at the normal route.
- WS0 wishlist for reuse: shared per-archetype/weapon grip export and named effect/contact marker coordinates on KayKit Rig_Medium, plus a rim-only seed/export entry point from the Dungeon Generator. The [Geometry Painter](https://patch.gg/patch/geometry-painter) natively uses WebGPU and TSL. Start with an authored tower seam and one card-frame treatment, verify an export usable by the existing WebGL renderer, then test the animated character surface separately. Next gate: visual review of skins and separate measurement of the full two-character contact animation envelope if a duel is requested.

## 2026-11-29 · Regellabor v10 · KayKit Mage and Barbarian

- [Private Tower Circuit replay and Cast close-up](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena). Tracked Site source `57c21a1585b83579ec57f14cdcdb6d0f61bfe5fb`, build `78af04734575`.
- Arena cast uses the actual CC0 KayKit Adventurers 2.0 FREE Mage and Barbarian models and pack items, pinned to kayfabizarro `f9dd7a64c4ae0907b8752717861eba065e557d9d`. Original staff on the right handslot, axe on the right and round shield on the left. Profiles from KFB Adventurers cast, face setup through original FaceHost and EyeRig v6, pinned locally to avoid the CDN.
- Rig_Medium KFB game banks from KFB-Stunt-Car-Race `94c87df1b1e566335fca86e48020a4095860e1ef`. Both use Jump_Full_Short at the board's landing cadence. Mage uses Ranged_Magic_Shoot at the .30-second KFB combat reference, with the visual projectile emitted at the staff tip. Barbarian has Melee_1H_Attack_Chop configured at the .60-second combat reference, and moves in the demonstration. Replay intentionally features the Mage's claim.
- Light treatment: darker board, violet and amber edge light and eye halos, six Fluff gems, readable path markers, localized impact bloom and brief camera push on claim. Ordinary R24 and other variants still use their existing presentation.
- Checks: 2137 rule assertions, unchanged seed 42 / excerpt 33–40 / full replay hash `63e3d256`, isolated Cast close-up and successful v10 browser replay through the Mage trophy claim at 40/104. Next gate: Georg's visual review of the cast and staff strike.

## 2026-11-29 · Regellabor v9 · Tower Circuit arena replay

- Existing owner-private Site. [Arena replay](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=arena). Site source `7c7ee3f7477d1ca8f8fd819aa6427441d00f78ca`, build `ff029134b3a2`.
- The two original X/Y avatars stand on the legal fields in the arena treatment. The six original Amethyst Verdict crystals use brighter transparent glass with the KFB STORY_MODES Fluff palette. Warm tower key, low boxing-style perimeter, localized bloom during impact. Optional landing and hit cues synthesized in the browser.
- Seed 42, arena-two-step-v1, steps 33–40 of 104, final replay hash `63e3d256`. Alpha lands on the two spoke fields, waits during gate rotation, and claims The Doomsday Clock on the next eligible turn. The tower hit depicts the legal trophy claim. No rule engine changes.
- Checks: 2,137 rule assertions, deterministic position/claim proof for the excerpt and full replay hash, production build, local browser replay and sound toggle, plus authenticated Chrome replay on the exact live route through step 40/104.
- Source changes in the Site repo: `lab/arena-stage.js`, `lab/arena-replay.js`, renderer/controls in `lab/`, original hex spell's glass option, build fingerprint and output. Private donor models remain in the private package only. Next gate: review arena framing and hit readability before extending to other actions.

## 2026-11-28 · Regellabor v8 · Playable walking fields and clearer board

- Owner-private release on the existing Site. Site source `5b92b0d693473a4cb3c1e82183c2d4695cfad88c`, build `b1c53368f8c0`. [Tower Circuit live replay](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=spoke) opens just before the first move inward. Step forward from 13/104 to 14/104.
- Tower Circuit defaults to two intermediate fields on each of six ring edges and each of six spokes. Ring and spoke settings independently support three. The same board configuration drives legal moves, simulation, replay and print. The existing two-card visit and open-gate requirements still apply.
- Six card positions have more space, the tower trophy is in the side panel during traversal, and translucent diamonds are brighter. Idle spell overlays are removed, with bloom confined to the active effect.
- Verification: 2,137 rule assertions passed. Seed 42 finished with the trophy in 104 commands with two fields and in 125 with three. Checked a live replay step onto a spoke and a local move that stops on an intermediate field without adding a card visit.
- Next gate: review readability of the card positions, pawn positions and routes on the published board.

## Control room selected · 28 November 2026

Published and verified privately on the existing Site, version 7. Site source `cd57fe2c12735ff43e30039829dc2c49c47641c3` and live build `77ebdf07ff37`. [The live HATE move](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/?moment=hate) opens the same legal Quick Claim replay as the matched A/B still, seed 42 step 5, and offers Replay this move. [Default route](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/) selects Tower Circuit B and Control room lighting.

Blue steel room and table from the B study. Warm spotlight on the r10b front, the same reduced-contrast printed board in both rule variants, no stationary die halos. Only the current eye-to-die arc contributes bloom. Alpha/Omega are positioned using their posed feet relative to the room floor. Rules and replay data are unchanged. All 2,137 existing engine assertions passed. Checked both bots in the wide preview, the live default selector, live R24 source proof `missing: []`, replay step and bloom. On a narrow window the camera crops the outer edges of the table. Wider game layout remains the better view for reviewing both bots together.

## r10b tower and tabletop lighting · 28 November 2026

[Private Rule Lab](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/) version 6 published and checked live. Site source `0a3ec2b96b1fc3bb8c02aa4050ddd09ef4b44f86`, build `e771cba55070`. R24 source proof reported `missing: []`. Quick Claim accepted a HATE placement and Tower Circuit accepted a one-step move. Story Night and Focus light were exercised live. The Day and Golden Hour looks were checked in preview. All 2,137 existing engine assertions passed. Visual review is the next acceptance step.

The exact WS0 r10b GLB matches SHA256 `bafcfdfc7b5c98c2214e93ecb45e2308a1b1b17de5e7f86db3b99a39d15b8dcf`. The private runtime archive contains r10b and the three Orb_r6c eye files. Its model directory has no prior tower revisions. Both close-ups were exported from the checked R24 preview. [Front](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-r10b-front.png) · [Angle](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-r10b-oblique.png).

Stands reduced from 1.15 to 0.76 m with matte darkened seat colours. Spell lines use a contrast pass against printed paper. Crystals use tinted transmission on the donor geometry. Day, Golden Hour and Story Night reuse the KFB LIGHT_ANCHORS values from `src/stageLight.js` at `94c87df1`, with a tabletop-only focus spotlight. Prior A/B screenshots and replay are historical. Rules and linked replay data are unchanged.

## R10 correction · WSA Return · private Site v5 LIVE · 26 November 2026

**Published and exact-host checked:** [Rule Lab](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/) on the same owner-private project `appgprj_6afc38fcfc5c8191beb9ffc978208e6c`. Version **5**, Site source branch `main`, exact source **`317661989524b64b7777f73c7085f9b5c556dbed`**, build **`0454e4908174`**. Source fetched back after push; exact live DOM build and source proof match. Source owner design branch / Draft PR #475 retained; no game-stem merge, new Site, Cloudflare or access change.

**Tower correction:** supplied `KFB_R24_turm_r10.zip` passed3/3 checksum entries. Exact r10 SHA256 `dddc8e541566be6525f241112a4f97c2d1c1adac65924a6ce3afe6d4ebaa83d3`;5 required anchors and6 embedded image textures verified. `layout.r24.json:tower.url` is now the authority read by the loader. Fresh deployment private/r24 contains r10 and3 Orb_r6c eye files only; no r7f model. Existing Orb mounting retained. Material setup reuses current game `src/npc/mibEvent.js` idle state: portal black and rim emission0, preventing bright frame/back-plane glare. Tower-front proof uses original rest-eye rotation0; ordinary eye tracking remains unchanged. Private model bytes remain ignored and untracked.

**Load correction:** app scene is assigned only after meeple, marker and all6 pawn objects exist; the newest legal state is rendered when ready. Card textures preload and commit7 together with request-generation protection. This removes the reported undefined.visible race, without changing the rule core. Image export also snapshots its filename before asynchronous capture, avoiding mislabelled A/B images during a switch.

**Actual checks:** independent narrow10check suite PASS (actual initializer with deferred mount/meeple/marker,5A/Bswitches,2legal moves and latest-state preservation), plus separate4concurrent-card-request checks PASS. Local Chrome server delayed meeple12s: Play entered while Loading, repeated A/B switches and legal moves before readiness, then latest state rendered; no undefined.visible TypeError. Extension-style message-channel errors appeared in the local tab and are not represented as an empty-console PASS.

**Live v5 smoke:** opened exact /lab/ while loading; Play→B→A→B while the loading caption remained visible; waited for complete scene readiness; B legal clockwise1 move recorded a visit/advanced seat. Switched to A after loading and legally SET HATE at1 on The Manufactured Crisis; pressure1/seat2 observed and bot continued FEAR. Live-origin error-log filter empty in bounded check. Actual DOM proof: build0454e4908174,missing:[],Alpha/Omega,eye loaded,6anchors,base33/33+r10 3/3. Live front camera shows the corrected door and pupil. This is a smoke check, not a new full human-match or balance claim.

**Visible evidence:** [r10 tower front close-up](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-r10-front.png), [Quick Claim](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-A-table.png), [Tower Circuit](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-B-table.png), [complete B seed42 replay video, regenerated with r10](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-B-seed42.webm). New images/video replace the prior r7f evidence in v5; historical v4/archive remain historical. Independent blind image critic PASS: complete tower/base/door/eye fit, original sculpted design recognizable, broad white glare absent; thin source blue accents remain and door detail is dark.

**Changed source:** `lab/app.js`,`lab/scene-host.js`,`lab/index.html`,`donor/table-diorama/stage/boardgame/{layout.r24.json,scene.js}`,`build-lab.mjs`,`serve-preview.py` (test-only delay),`SOURCE.json`,`RETURN.md`,`tests/r10-loading-regression.mjs`,`tests/{R10_LOADING_RESULT.json,R10_CORRECTION_REPORT.md}` and rebuilt lab output. `lab/engine.js` unchanged SHA2562932087f9889308f807cdbb8bc9d1375b027d2a07de2d0453af2fa5224e241d8. Earlier23groups/2137assertions, A/B replay parity and separately attributed simulation reports retained, not rerun/claimed as new.

**Publication:** saved version `appgprj_6afc38fcfc5c8191beb9ffc978208e6c~appgver_fe563a91512c8191b83fd900977a4bda`; deployment `appgdep_6b08625aa6488191be2c0f7c3e6340db` SUCCEEDED. Native private archive40,898,560bytes/124files, hash3ab74b5115dfe1b2cff6cd8ed7c76778b351fe25af458d8cf331a1f42fa485e3; local `invisible-handshake-r27/r27-r10-private-release.tar.gz`. No remaining publication blocker.

**One next gate:** WS0 reviews this corrected live r10 front and A/B interaction; prior experimental-topology censoring and human balance limits remain unchanged. No new build or source collection is required from Georg.

---

## WS0 – private Site version 4 live check · 26 November 2026

Sites confirmed publication of saved v4 on the existing private project. Source commit `e1e38fe5de86f0b88c324dbd3718747077a82612`. The previous authentication failure was cleared by retrying the same saved version. [Live Rule Lab](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/).

- Quick Claim: in Play, placed HATE on The Manufactured Crisis. Pressure increased to 1 and the turn advanced to Seat 2. Repeated with the 3D table loaded. [Quick Claim image](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-A-table.png).
- Tower Circuit: moved one field clockwise, saw the visit recorded and the turn advance. After the bot's turn, the open spokes rotated from 1/4 to 2/5. [Tower Circuit image](https://the-invisible-handshake.frizzlebob.chatgpt.site/lab/evidence/IH-B-table.png).
- The live Source Proof panel displayed build `e75f30b0ceac`, original scene `f65b69a7`, `missing: []`, Alpha/Omega, eye loaded, six card anchors and 33/33 checksums for private packet `d94d5844`. The table and tower were visible in both variants.
- A console TypeError occurred during scene loading while switching variants. The scene later loaded and both variants accepted moves. This was a live smoke test, with manual opening moves rather than full live matches. Published images are the existing private evidence files.

## R27 WSA implementation Return · 26 November 2026 · SAVED V4 / PUBLICATION BLOCKED

**Built and tested, not deployed.** Existing private Site `appgprj_6afc38fcfc5c8191beb9ffc978208e6c` retained. Saved **version 4**, exact source **`e1e38fe5de86f0b88c324dbd3718747077a82612`**, Site source repository branch `main`; remotely fetched back and engine/version files checked. Expected build `e75f30b0ceac`; engine SHA256 `2932087f9889308f807cdbb8bc9d1375b027d2a07de2d0453af2fa5224e241d8`. Existing game-design owner remains this branch / Draft PR #475. No game-stem merge or Cloudflare work.

**Delivered:** original R24 scene isolated first, then A Quick Claim and B Tower Circuit under `/lab/`; experimental D1a/D1b/D2 follow in same engine. Short EN rules, optional click browser speech, always-present captions, complete legal guided demo, pause/step/back/seek/takeover, manual/bot/hotseat, strict JSON variants/replays, save, worker compare, printable rules/seven-card layout. Ring and spoke fields independently0–3 and visible immediately. Four future arena anchors reserved, no arena built. Root legacy engine/board/learn/save keys unchanged, only lab entry link added.

**Scene proof:** supplied private ZIP @d94d5844,33/33 SHA256 entries verified. Exact source `KFB-Stunt-Car-Race@f65b69a74c9894726cb1ba6e52783fa3367f041c` buildBoardgameScene; Chrome observed `missing: []`, six slots, B40 r7f/Orb_r6c, Alpha/Omega X/Y r1f, KayKit stands/D6/meeple, actual card faces/back, MIT Ability Casting. Actor extraction prunes unused families, retains original face-mount logic. Logical clockwise sectors map original counterclockwise source anchor(6-sector)%6 consistently. Private raw assets and emitted bot GLBs ignored/absent from Git. Existing50-card art/manifest names reused; no invented dialogue or tag powers.

**Actual evidence:** current-engine23 groups,2137 assertions PASS;500 varied-topology audit/replay traces;200 rotated-start A/B audit/replay matches,0caps. Separate older-engine A/B baseline20,000 matches,1,785,830 transition audits,200 sampled replay checks,0caps (its earlier SHA is explicit; do not attribute that batch wholesale to final engine). Actual browser worker200 matches/200 full replay checks/0caps, seeds1–10,2–6 seats,two policies, rotated starts. Browser-export A62 commands final349a4d38 and B30 commands final5d455ab5 reproduce exactly headlessly. Independent blind critic A/B mean8.0, all applicable axes8; audio N/A. Separate Guard conditional GO for private candidate.

**Visible artifacts:** Quick Claim and Tower Circuit PNGs plus complete B seed42 WebM (1280×900,52.923523s, per-turn subtitles) generated and reopened in Chrome. Included in saved private archive under `dist/lab/evidence/`; local delivery folder `invisible-handshake-r27/delivery/`. Screenshot/video files are private artifacts, not public GitHub assets. Detailed source files: `lab/{engine,app,scene-host,sim-worker}.js`, `lab/{index.html,style.css,cards.json}`, original `donor/`, `SOURCE.json`, `build-lab.mjs`; tests/reports under `tests/`, source Return `RETURN.md`.

**Publication failure:** saved-version ID `appgprj_6afc38fcfc5c8191beb9ffc978208e6c~appgver_6a8bce13d7388191a49c28b69398403a`. Private archive remotely stored:42,659,840bytes,123files, SHA256 `52a73a6f9bd04e797be0075b4b88a50b9ed973eaf0dc8c05f94991fb8302c3de`, sediment file `file_0000000081f481f48690d6e9412b12ae`. Save+deploy attempt `appgdep_6b085631eaec8191b2de89358fadc656`, then exact-version retry `appgdep_6b08565182cc8191ad90d09643e22088`: both terminal FAILED, **Unable to authenticate request**, provider `release---6afc3d27bba081919727443237b63da1`. Site reread still owner-only/custom. Guard: stop publication seam only after two identical failures. Exact existing `/lab/` browser navigation also failed HTTP response; no host revision verified. Do not save another version or create another Site to retry.

**Limits/deferred:** no human fun/balance acceptance. B greedy repeats deterministic mechanical trajectories across seeds; not independent fairness samples. Varied-topology stress caps: B33/100,D1a74/100,D1b78/100,D283/100, kept censored, never wins. Optional A PUBLISH, DE,C/Calvinball, arena layer, remote multiplayer deferred.390px Chrome no horizontal overflow; physical phone/Safari/GPU performance untested. Speech completion/mute lifecycle observed, audible output quality not independently accepted. Paper preview inspected, native physical/PDF pagination unverified. Source alone cannot restore private deployment; retain supplied private ZIP and stored release archive.

**ONE NEXT GATE — WS0 / Sites provider:** restore hosting authentication, redeploy exact already-saved v4, then open existing private `/lab/` and confirm build e75f30b0ceac plus original scene. No source repair or new product decision required for that gate. Only after publication, WS0 reviews actual A/B comparison and video with Georg.

---

## R27 WSA recovery Return · 26 November 2026

**Result: SITE_SOURCE_RECOVERED; R24_SOURCE_ISOLATION_BLOCKED.** Existing Site identity verified through Sites: `appgprj_6afc38fcfc5c8191beb9ffc978208e6c`, The Invisible Handshake, active version 3, owner-only custom access. Platform reports https://the-invisible-handshake.frizzlebob.chatgpt.site ; exact live browser revision NOT_VERIFIED. Existing source opened with the Sites workflow helper at source head `475642c78625d404a3add0b0be77abaebbbcc7b0`, branch main. Tracked hosting manifest matches this project. Existing dist includes engine, board, cards, learn-state/learn and research; no source changes, push, saved version or deployment.

**Recovery evidence:** R27/R27.1 brief read at owner branch head b7ede2119b9c80b74f8d3444195ebfb8595f218a. R24 handover and private-fetch script read through GitHub connector at f65b69a74c9894726cb1ba6e52783fa3367f041c. Exact entry buildBoardgameScene and B.at/update/event/anchors confirmed from handover, not rendered. Private branch metadata accessible via connector at d94d5844d3a94443d7260ba59dd6a5b1bd71f558. Local central mirror fetch of claude/boardgame-scene-r24 and game/integration-r2 failed: Git could not read Username for https://github.com (Device not configured); gh unavailable. Lazy blob read also failed. Therefore fetch-private-r24.sh cannot retrieve exact B40 r7f/Orb_r6c and bot assets in this executor. Search across local .codex/.chatgpt-projects and /private/tmp found only other r10 tower builds, no required r7f or eyes_rest; no substitution made.

**Scope preserved:** one Site, one builder; no second Site, replacement tower, new models, private asset publication, paid calls, game-stem merge or Cloudflare work. No invented card text. R27 A/B implementation, narrated tutorial, replay video, simulation and print remain NOT_RUN / NOT_BUILT. No independent scene acceptance or gameplay PASS. Recovery checks are not game tests.

**One next gate (WS0):** restore authenticated Git transport for the existing central KFB-Stunt-Car-Race mirror, or supply the exact R24 assembled private scene package through an authorized private channel. WSA then isolates the original R24 scene before implementing A Quick Claim and B Tower Circuit with shared legal replay/headless parity; D1a/D1b then D2 follow. No new product decision or new Site required.

---

## R25 Return · Dice-Sum CLAIM + 50-card collection economy · 22 November 2026

**Current user-directed game direction:** capture of the die-free central FOCUS through a probability roll against **S = visible HATE+FEAR+HOPE faces (3..18)**; early claims difficult, later claims easier, but another human can claim first. Georg prefers **collecting trophy cards** over emptying three-card hands. Public narrative cards on six constant faction seats should turn over regularly, especially after a capture. R23 spoken accusation-as-MOVE+TURN survives; no automatic role-based reward.

[Complete R25 mechanics comparison](R25_NARRATIVE_CAPTURE_SUM_PRESSURE_CARD_ECONOMY_2026-11-22.md): **A D20≤S** linear15%..90%, or **B separate 3D6≤S** nonlinear0.46%..100%; original three colored shared pressure dice never rerolled. Optional CLAIM after completed die beat, one real hand card as named stake, center trophy to acting HUMAN only on success. **Failure A:** discard staked card (real cost), or **B:** discard-and-draw one replacement (softer card cycling); extra free draw on fail is *not* inherently punishment under trophy victory. Optional PUBLISH of a hand narrative on one's own outer faction slot, no new permanent printed powers. **Capture refresh A:** replace center and exactly **one** die-bearing outer narrative, keeping six occupied and three dice legal/reset1; **B:** replace all **three** dice-bearing outer narratives plus center. Stock exhaustion closes no-phantom case, none of these design options silently accepted. First to three center trophies is a candidate finite finish, not yet balanced. R23 fixed beat19 TILT does not remain universally true once optional DRAW/capture resets exist.

[Reproducible R25 fixture](R25_CAPTURE_CARD_LEDGER_PROBE.js) fetched from GitHub and run in Code Mode V8 with Node assert shim: **20 constructed scripts, 150 fifty-card conservation audits, 120 asserted legal transitions, 5 stock-shortage guards, all PASS**. Independent smaller Node sanity performed with equivalent transitions, not repository source under Node. **No full games, no player tests, no browser/Stage/Site, no independent balance acceptance.** Original R19 HTML preserved. Project/source/draft PR remain `georg-doc/kayfabizarro` / `design/invisible-handshake-paper-r0-2026-11-17` / #475; no merge.

**Parallel scene route corrected:** Georg put R24 **directly into existing Claude Design**, not WSB. Blender MCP delegation remains only conditional on a verified missing source/rig gap; no claim WSB is implementing anything. [R24 earlier brief](WS0_WSG_WSB_BOARDGAME_SCENE_BLENDER_MCP_BRIEF_R24_2026-11-22.md) now carries an explicit actual-executor override.

**ONE NEXT GATE:** real-card 2H+4NPC short test: D20 vs 3D6 choice clarity, hand stake lose-vs-cycle, Focus trophy with 1 vs3 outer narrative replacements, then brief 6H tempo/seat check; Georg KEEP/TUNE/FAIL on Capture+Hand+Refresh, not on the 3D scene.

---

## R24 Return · 3D tabletop / boardgame scene briefing · 22 November 2026

**Georg authorization:** Create a reusable physical **KFP cutting-mat tabletop scene** for R23's six-faction hex and center black eye-tower, with landscape 1.74:1 cards, standees/slots, red/yellow/blue six-sided clay Domination dice, subtle eye tracking/energy paths and **actual Alpha/Omega** robot die manipulation for tutorial/karaoke. **WS0 coordinates; WSG (Claude Design) visualizes; WSB (Blender MCP) implements — NOT WSP.** This is scene production planning, **not** acceptance of new rules or a second game runtime.

[Complete R24 WS0→WSG→WSB brief](WS0_WSG_WSB_BOARDGAME_SCENE_BLENDER_MCP_BRIEF_R24_2026-11-22.md) and [source audit](R24_3D_BOARDGAME_SCENE_SOURCE_AUDIT_2026-11-22.md) are on the existing game branch/PR. Verified actual repo inventory includes KayKit BoardGameBits `playerstand` and `D6_A_red/yellow/blue.gltf` sources, plus a known generic boardgame marker consumer. **NOT verified**: original KFP cutting mat source, black emblem eye tower, Alpha/Omega original **3D rigs**, actual Patch geometric FX source/licensing; mandatory source-isolated screenshots before integration. No placeholder substitutes, cloned visual canon, or raw Mixamo FBX in public repo.

**Evidence/status:** two docs authored and GitHub read-back verified; source filenames checked; **0 Blender renders, 0 GLB exported, 0 source visual isolation proofs, 0 R24 automated scene tests, 0 human games, 0 public Stage/browser verification**. Existing R23 mechanism, R19 HTML, runtime and Site untouched. No fresh Cloudflare Stage route; proposed direct `https://kayfabizarro.pages.dev/games/invisible-handshake/boardgame-scene/` **NOT DEPLOYED**. Existing owner and Draft PR #475 retained, no merge.

**ONE NEXT GATE:** WS0 locates and isolates the KFP mat, original eye tower, the two bots and one Patch effect; WSG produces verified 3D composition; WSB returns one source-faithful Blender/GLB scene candidate with animation and camera proof for later human KEEP/TUNE/FAIL; do not change R23 scoring.

---

## R23 Return · Milners Kindergarten Karaoke · 22 November 2026

**User intent / proposed mechanism:** the six faction outer narrative cards are publicly introduced in SHOW/SPIN/SELL style; the central FOCUS is the shared case/end panel. Consecutive humans SET Problem/HATE, Reaction/FEAR, Solution/HOPE to1 on separate outer narratives while speaking an **assertive specific in-character accusation/retort/claim**. Thereafter each human speaker must connect to the immediately prior story beat and MOVE the corresponding die to a different occupied die-free outer card **while TURNing its visible face +1** in the same action. This is [R23's new stripped-down candidate](R23_MILNERS_KINDERGARTEN_KARAOKE_2026-11-22.md), not a silent R22 or R19 replacement. No compulsory recital of every historical sentence, no SWAP in first baseline, and no new die on Focus.

**Actual tests:** [Node static probe](R23_KARAOKE_GEOMETRY_PRESSURE_PROBE.js) executed locally, [report](R23_KARAOKE_STATIC_TEST_REPORT_2026-11-22.md): 120 distinct ordered initial placements, 360 opening SET checks, 5,400 candidate target-move checks and invariant assertions. Faces fixed at6/6/6 after beat18; first TILT on beat19 always PROBLEM/HATE if uninterrupted. Of20 distinct triangles,2 strictly contain center,12 touch center on boundary,6 exclude it. **0 complete games, 0 human tests, 0 browser Stage/Live or public Site verification; no independent balance PASS.** Risk choice/claim resolution and case winner are specifically **UNRESOLVED**. Existing R14, R17 B, R19 and R22 evidence remains historical, no double counting.

**Owner/route:** `georg-doc/kayfabizarro` · `games/invisible-handshake/` · `design/invisible-handshake-paper-r0-2026-11-17` · Draft PR [#475](https://github.com/georg-doc/kayfabizarro/pull/475), still unmerged. Existing original KFB, Atlas, R19 HTML, root `index.html`, runtime and Site retained unchanged. KFB Hub current-board briefing metadata on same branch is a **NOT LIVE** source pointer, not a deployed Hub or Cloudflare route. **ONE NEXT GATE:** short physical 2H/4H/6H round-table with six real named cards + FOCUS, actual accusation and MOVE+TURN gestures; Georg KEEP/TUNE/FAIL before locking the special Claim risk, exact captured card or center TILT payout. No automatic merge/Live.

---

## R22 Return · Assertive Kayfabe accusation moves with three shared dice · 2026-11-20

**Georg's corrected play intent:** The R20/R21 example “Hate because information was leaked” is **not** a valid theatrical/gameplay move. A real player makes an **assertive, specific accusation, counter-accusation or defense**, points to the actual outer public faction/narrative card, and **physically modifies** the shared HATE/FEAR/HOPE die in the same action; the next player must continue, contradict or co-opt the preceding claim under Problem→Reaction→Solution. [R22 mechanics & real Kayfabe dialogue](R22_KAYFABE_ACCUSATION_DICE_BEATS_2026-11-20.md) keeps six existing public outer faction narratives, one central Quest/FOCUS and one shared emotion die per public outer card. Human turn order simply flows clockwise (2H A/B/A, 4H A/B/C then D/A/B, 6H A/B/C then D/E/F); NPC factions are public subjects, not additional human turns. Optional original Story D6 (Tragic/Comic/Absurd/Heroic/Mystical/Forbidden) is distinct and non-punitive.

**Prototype alternatives:** A target position determines SET at 1, TURN same cube up one, MOVE to free card retaining face, or SWAP against another die preserving faces. B same actions but advances active die one face even on MOVE/SWAP, avoiding endless shuffle. **Quest resolution, first tilt winner/loser, inversion of cube, card renewal and NPC pulse are openly undecided**, not silently coupled to old R14/R17 rewards. R21's printed-symbol unique-match solution is separate/not adopted. No numbered card values or gag referee.

**Static evidence:** [R22 report](R22_KAYFABE_DICE_BEAT_TEST_REPORT_2026-11-20.md) 25,920 in-session V8 action fixtures (4,320 TURN, 12,960 MOVE, 8,640 SWAP), 36 initial SET cases, all one-die-per-card invariant PASS. A constructed 60-MOVE loop had **0 TILT** in A versus **9** in B: progress defect of A is real. **0 human tests, 0 full matches, 0 published R22 Stage/Site**, no runtime/merge or new art. Existing R19 lab remains intact.

**One next productive gate:** short physical six-outer+Quest 2H/4H/6H scripted Kayfabe accusation/counterclaim/defense demonstration comparing A and B; Georg KEEP/TUNE/FAIL on whether a concrete spoken allegation physically changing public blame is actually fast and fun. Then decide Quest win/lose without recreating 5→6 guaranteed gift.

---

## R21 Return · Story-D6 triplet and seventh-card claim · 19 November 2026

Georg's new direction: take R20 fast one-card turns but organize them in **PROBLEM → REACTION → SOLUTION** triplets, use the actual existing KFB **Tragic/Comic/Absurd/Heroic/Mystical/Forbidden Story D6** as a common emotional/tonal instruction, and let the Solution beat **trigger** the claim of the seventh center card. [R21 game candidate](R21_STORY_D6_TRIPLET_SEVENTH_CARD_CLAIM_2026-11-19.md) proposes one original D6 roll **per triplet** (an explicit simplification of the original once-per-turn KFB rule), six exterior spaces holding the latest two triads, one common FOCUS, and 5 human hand cards. No numeric stats/printed numbers, three additional dice, NPC turns or R19 capture economy.

**Separated payout alternatives:** A the three-card story jointly resolves seventh card to a shared resolved pile, no automatic solver prize; B optional one nonnumeric proxy mark per card, **exactly one** of the three cards matching center mark personally captures seventh card, other match counts leave it in place. The third player triggers resolution, not a positional trophy guarantee. [R21 static report](R21_SEVENTH_CARD_CLAIM_TEST_REPORT_2026-11-19.md) and [V8 probe](R21_SEVENTH_CARD_CLAIM_STATIC_PROBE.js): 27 symbolic layouts, 12 unique, 4 possible unique matches per beat position under uniform marks; five opening/five after-claim 50-card ledgers PASS. **Hard counterexample:** automatic solver awards lock trophies to seat3 in 3H and seats3/6 in 6H. Zero full R21 games, no humans, timing or public Stage. **Single next gate:** physical 2H and 6H A/B paper trial for speed, strategic symbol choice, actual story tension and Claim resolution; Georg KEEP/TUNE/FAIL. R19 preserved and not overwritten.

---

## R20 Return · Fast UNO-style HATE/FEAR/HOPE chain · 19 November 2026

**Georg feedback / new candidate:** R19 interactive tabletop is comprehensible but too complex for many players. He wants rapid UNO-like card play without printed numbers, where players explain in seconds why a particular card causes **HATE, FEAR or HOPE**, and discover only afterward the contradiction they jointly created. [R20 rules candidate](R20_EMOTION_CHAIN_UNO_KISS_CANDIDATE_2026-11-19.md) provides a **separate, simpler core**: five-card human hands, one common face-up trail, fixed HATE→FEAR→HOPE rotation, one specific causal sentence per card, automatic third-card PRIVATE INCENTIVE reveal and first to empty hand wins. No dice, capture, NPC, Focus payout or judged performance in R20's main loop. Optional seven-card Tarot hex only as postgame interpretation. Six faction identities +50 narratives retained as tentative shared content budget, not an obligation to keep R19 setup mechanics.

**Evidence:** Written rule concept and example only. **0 R20 games, 0 R20 timing trials, no new runtime/browser implementation, no Stage/Live**. R19 38/38 browser checks remain historical evidence for *R19 only*, not R20. **One next gate:** short 2-human and 5–6-human paper timing microtest against R19 complexity, Georg KEEP/TUNE/FAIL on the simpler core. No automatic replacement, merge or promotion.

---

## R19 Return · Interactive seven-card round lab · 19 November 2026

**Actual result:** A self-contained, operable [R19 HTML tabletop](r19-interactive-turn/turn-lab.html) now demonstrates R18's six outer + central die-free Focus Tarot layout; 2 humans (Round Table, Technocracy), 4 NPCs, 3 D6, real named proxy cards, upright claim / reversed private incentive, setup choice from four cards per person, HATE→FEAR→HOPE spoken title chain, **exactly one action per human**, immediate 6→7 capture or 1→0 burn and die re-placement, **one** R16 NPC A editorial pulse per full human circuit, stock/hand/trophy/discard ledger, first-human rotation and later human re-entry. Standard 3/3/3 start and **clearly marked prepared** 6/4/3 and 3/1/3 examples. R17 A Focus is default; isolated R17 B award is opt-in **unbalanced** experiment, not new R18 canon. No finalized card art or extra tarot deck.

**Verified evidence:** [R19 browser test report](r19-interactive-turn/TEST_REPORT_R19_2026-11-19.md): **38/38 Playwright assertions PASS**, Chromium 1260×960 and responsive 390px, JS syntax PASS, zero JS exceptions; screenshot previews made and viewed in sandbox but not GitHub binary assets. Supply invariant50 upheld through documented transitions. No complete 2–6 human match, no human play sessions/acceptance or actual hosted Stage test. No new KFB game runtime, no donor art, no new branding; source is an independent tabletop lab within the existing owner.

**GitHub:** georg-doc/kayfabizarro · design/invisible-handshake-paper-r0-2026-11-17 · Draft PR #475. Exact final HEAD is resolved from the branch after writing all handoff files; no claim in this text of a future hash or hosted deployment. **UNRESOLVED:** published Stage/GPT Site is absent; R16 NPC/reentry policy and R17 B center payout remain candidates; 3–6 player gameplay, finite ending and 50 final card identities unresolved. **One next gate:** Georg uses the working 2H+4NPC tabletop to compare R17 A narrative reading versus R18 position labels, then KEEP/TUNE/FAIL on understandable play, actual card meaning and fun; no merge/Live.

---

## R18 Return · Seven-card Tarot Hex reading candidate · 19 November 2026

**Outcome:** Georg's supplied seven-position “Spiral of Self-Mastery” card spread is mapped onto the already existing **six outer narratives + one die-free central Focus**, without adding a seventh faction, card, die, resource, runtime owner or new automatic payout. [R18 source](R18_TAROT_HEX_SEVEN_CARD_READING_2026-11-19.md): six hex vertices marked Returning Crisis / Mask / Resistance / Boundaries / Structure / Gift; center “Who defines reality?”. Existing R17 HATE=Problem → FEAR=Reaction → HOPE=Solution and one-action turn remain untouched. Upright/reversed are PUBLIC CLAIM/PRIVATE INCENTIVE reading lenses, not new cards or hidden powers. R17 A plain control compared to R18 B prompt overlay; optional **R17 B Focus payoff stays a separate, risky experiment**, not silently accepted.

**Static proof:** [R18 probe](R18_TAROT_HEX_STATIC_PROBE.js) executed in V8 and source read back; [report](R18_TAROT_HEX_TEST_REPORT_2026-11-19.md): 600 legal die placement states over n=2–6, 5,400 legal MOVE outcomes, 1,800 SWAP outcomes, 1,800 post-collapse legal relocation checks, 720 six-faction seat permutations, 20 card conservation ledgers, 0 dice on Focus. Reconfirmed R17 B potential human eligibility 1/6 (2H) vs 5/6 (6H). **0 human tests, 0 full R18 games, 0 timed rounds, 0 published Stage/Site evidence.** No UI, art, original KFB game or Atlas changes.

**Owner:** georg-doc/kayfabizarro · design/invisible-handshake-paper-r0-2026-11-17 · Draft PR #475. Return of R17 and all older trials preserved below. **Unresolved:** does location improve strategy/fun rather than merely offer more words; card identity; NPC replacement and 5→6 incentives; finite endgame and R17 B human-count bias. **Exactly one next gate:** same seven real named proxies at the table, compare R17 A vs R18 B with **2 humans+4 NPC (NPC editor A if used)**, then brief 6-human comprehension/time trace; Georg KEEP/TUNE/FAIL for the reading overlay. No merge or Live promotion.

---

## Interrupted Webchat recovery · 18 November 2026

[Recovery and resume point](RECOVERY_WEBCHAT_2026-11-18.md). User Google Doc describes R16 at09d7174; actual recovered branch head2f1cd5d59948a8e996a97ba3f8660bed36cc7311 already contains R17. Source readback confirms design and static reports are preserved; no demonstrated loss of the supplied R16 content. No claim to recover unexported chat text. R16 printed icons and R17 dynamic roles remain separate candidates; corrected six-outer/single-die/die-free-Focus layout overrides old R14 model. Static checks are not full games or human play.

Recovery only: no new rules, simulation, research, Site update or merge. Resume at R17 A named-card narrative microtest, B separate challenger with player-count caveat; exact NPC policy must be explicit. All prior history below retained.

## R17 Return · KFB causal three-card story and Focus role · 2026-11-18

**User outcome:** Georg identified that public narrative cards still feel like interchangeable stickers; suggested fixed `Problem → Reaction → Solution` storytelling with the real three Fear/Hope/Hate dice and pointing physically at actual card titles (existing KFB Therefore/But and Finger Rule donors). [R17 design source](THREE_DIE_NARRATIVE_CHAIN_R17_2026-11-18.md) maps HATE to PROBLEM, FEAR to REACTION and HOPE to SOLUTION, irrespective of numeric face; one short causal spoken line, title-only novice fallback, no improv scoring or new game action. Six outer cards n humans+6−n NPC, one die/card, center die-free; same 6 faction +50 ordinary narrative cards, no fourth Quest die, existing R14 action economy. Original KFB source texts read on default branch: `media/prompts/KAYFABE_TIPS_corpus_v1.md`, `media/prompts/narrator/bunny_carny.md`.

**Two unaccepted choices:** A guided causal narrative only, center stays context. B center payout follows the different HUMAN outer card carrying HOPE die on an outer positive collapse (not automatically the contributor of removed card); NPC Hope reframes center without NPC trophy, actor under Hope avoids double-payout; negative collapse discards/reframes Focus. If centre removed, next HUMAN round only replenishes from original stock, limiting center churn to one per round. R16 fixed printed Fear/Hope/Hate icons are separate design hypothesis and not stacked with dynamic die-position roles.

**Evidence:** [R17 JS probe](THREE_DIE_NARRATIVE_CHAIN_R17_PROBE.js) committed and read back, [static report](THREE_DIE_NARRATIVE_CHAIN_R17_TEST_REPORT_2026-11-18.md) 14,400 deterministic legal 3-dice/actor/outer-collapse scenarios, **not full games**. Uniform positions imply serious optional B HOPE human payout bias: 2 humans 1/6 versus6 humans5/6. Actual full games 0, human narration timing 0, physical tests 0, stage/browser acceptance 0, published art 0. Previously measured R14 game uses obsolete layout and is not R17 balance evidence.

**Next single gate:** a physical 2-human+4-NPC test of *actual named three-card pointing script* A first, B as optional challenger, brief six-human table; assess satirical image/title relevance, clarity, real choice on PLAY/REWRITE, one-turn burden and B count disparity. Georg KEEP/TUNE/FAIL, no automatic merge or Live. Existing repo `georg-doc/kayfabizarro`, branch `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475, no second owner. Existing KFB game, Atlas, Site and Hub untouched.

---

## Additive R16 Return · NPC editorial pulse and nonnumeric card agency · 2026-11-17

**Outcome/design:** Georg requested thinking through actually useful NPC actions and the *complete round* of The Invisible Handshake, with optional KFB-style SHOW/SPIN/SELL and cards whose role is more than a pictorial die dock. [R16 design candidate](NPC_TURN_AND_NARRATIVE_CARDS_R16_2026-11-17.md) is saved in existing `games/invisible-handshake/`, branch `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475. It **does not override tested R14 or the corrected R15C physical six-outer/single-die invariant**. Six outer narrative cards normally always at setup (n human and 6−n randomly revealed NPC), one die-free Focus, human start 4 dealt/1 choose to publish/3 in hand, 3 shared F/H/H D6 on distinct cards; stock `43−3n`, from 50 original ordinary cards.

**Human turn candidate:** Optional 10s Show/Spin/Sell or simply read card lines; mandatory reentry to one's own cleared public slot is treated as Georg-directed design but still lacks full game test. Normal one-action R14 choices or an optional REWRITE that replaces own public card with one hand card (old card goes discard, one action); no mandatory acting performance points.

**NPC A/B:** At most **one public NPC PULSE after every complete circuit of human turns** (not one full autonomous turn per NPC faction); selected NPC determined by clockwise rotating pointer with vacancy priority. A fills one empty NPC slot or replaces one occupied NPC narrative from shared stock (discarding the old). B likewise fills vacancy, but if selected occupied NPC position has a die, MOVEs it clockwise to first valid occupied die-free position, retaining face (no 7/0 collapse or NPC score); otherwise replaces NPC narrative. Both deterministic selection plus random actual card identity, no NPC hand/deck/scoring. NPC-as-contributor Focus ownership and final payout are separate, not settled.

**C1 card identity hypothesis:** Existing 50 cards have **no per-card numeric values**. Propose one qualitative F/H/H icon per future narrative card with one of three *common* human on-PUBLISH/REWRITE operations: FEAR die+1 capped6 (no free harvest), HOPE draw one from shared stock to hand (cap6), HATE exchange one selected own hand card with one uniformly random human opponent card (both hand totals unchanged; no NPC hand). Alternative C0 cards stay mathematically interchangeable and are the zero-complexity control. No icons assigned to final 50 or completed copy/illustration; no extra resource/stat/reroll/trigger chain. Later outright stealing, choosing capture-as-hand/trophy and swapping different public cards are **deferred** until minimal card agency is validated.

**Evidence:** [JS source](NPC_TURN_AND_NARRATIVE_CARDS_R16_PROBE.js) committed/read back; independent **V8 static fixture run 46 scenario groups, 51/51 grouped assertions**, including all five human counts, NPC A/B basic transitions, one-slot/die conservation, REWRITE/PLAY and FEAR/HOPE/HATE lens cases. The checked-out Node source itself was **not run**; no full-game R16 simulations, human turns/tempo measurements or Stage/browser proof. Original R14 full simulations and R15C state counts are not retroactively balance proof for R16. No KFB game runtime, Research Atlas owner, Site/Cloudflare Stage, KFB Hub Live tile or merged PR changed.

**Open:** if NPC pulsing once per human cycle leads to enough six-seat occupancy or too-fast random card churn; whether card category (one icon) improves decisions and does not create free exploit cycles; HATE random-hand swap frustration; six-human game lacks NPC-driven turnover; 5→6 gift and central Focus collapse payout unresolved; exhaustion/endgame. **Exactly one next gate:** 2 human+4 NPC short paper round A vs B NPC pulse, plus one small C1 card-effect trace; then six-human no-NPC comparison for card churn. Georg KEEP/TUNE/FAIL before a 50-card editorial tag assignment, full game sim/solo, art or publishing.

---

## R15C correction · six outer NPC narratives and exclusive dice · 2026-11-17

**Georg corrected the model twice:** (1) **At most one Fear/Hope/Hate D6 on any outer narrative card** and (2) **six outer public faction narrative cards are present even with two human players**, with `6−n` randomly revealed NPC narratives on remaining faction positions. Empty slots occur only transiently after a narrative is cleared. The shared FOCUS card stays separate and die-free. MOVE targets another occupied die-free outer narrative; SWAP trades two die-held positions, preserving cube faces. Old R14/older R15 used only n outer positions and allowed dice to stack at n=2, **not what Georg specified**. The R15B proposed "remaining two dice on different cards" trigger is automatically true in legal fully placed positions and **REJECTED**; it must not appear as next A/B candidate.

**New owner source:** [SIX_OUTER_NARRATIVES_SINGLE_DIE_R15C_2026-11-17.md](SIX_OUTER_NARRATIVES_SINGLE_DIE_R15C_2026-11-17.md); [static JS probe](SIX_OUTER_SINGLE_DIE_STATIC_PROBE_R15C.js); [test evidence](SIX_OUTER_SINGLE_DIE_TEST_REPORT_R15C_2026-11-17.md). Fixed same 50 narrative cards: 6 outer +1 focus +3*n humans' starting hands + `43−3n` remaining stock (2 humans/4 NPC: 37 stock; 6 humans:25). **Independent V8 enumerated** 600 setups, 5,400 legal moves, 1,800 swaps, 600 single collapses and 1,800 relocations; source JS committed/read back but not executed as a checked-out Node file. **0 human games, 0 full-game simulations with corrected board**, no balance acceptance. Prior R14 6,000 games and previous R15B 51 fixtures do NOT validate the corrected board.

**Open, not invented:** Whether/how NPCs receive autonomous turns; whether/when cleared NPC narratives automatically refill; what actor/contributor Focus reward means when a randomly revealed NPC narrative is removed; exhaustion/forced human re-entry; 5→6 preparation, cascade behavior and finite-stock end condition. The six positions do not authorize fabricated AI policies. Existing 56-card product, 2–6 human priority, no secret missions and source/fiction split intact. No game runtime, Atlas, KFB main rules, Site or Hub mutated; no auto-merge/Live.

**One next gate:** select a minimal explicit NPC participation/refill policy and NPC-as-contributor Focus handling, then paired **2 humans + 4 NPC narratives vs 6 humans + 0 NPC** simulation with exact one-die-per-card MOVE/SWAP, then a physical 2-player microtest. Repo `georg-doc/kayfabizarro`, existing branch `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475; check current head before next edit.

---

## Additive R15B Return · central FOCUS only reacts to outer collapse · 2026-11-17

**Georg correction:** the center is not a seventh narrative to occupy with dice. All three shared Fear/Hope/Hate dice stay on *outer, currently occupied player narratives*; the central FOCUS is one ordinary game card whose state changes through a boundary **COLLAPSE** elsewhere. [R15B design](FOCUS_COLLAPSE_R15B_CANDIDATE_2026-11-17.md) replaces the prior direct-center-dice R15 option B, documented as rejected (original proposal retained as history). Main product remains 2–6 players, 6 faction cards + 50 narrative cards, starting stock `49−4n` if central focus exists; Solo, mission goals, extra cards/tokens, art and site are deferred.

**Two mutually exclusive candidate activation rules:** A = every deliberate outer 6→7/1→0 triggers the focus grammar; B = only when the other two non-triggering dice were on **distinct occupied outer narratives before the collapse**, including possible two-player setups. R14 6→7 actor takes outer trophy. A different **contributor** of the affected narrative can receive the central card as a distinct co-benefit; no center bonus when actor==contributor. R14 1→0 burns outer narrative; triggered center is also discarded/replaced, with no trophy. Center refills only from original stock; no die ever moves to the center. Prior unapproved empty-slot **PLAY/DRAW entry gate** remains assumed in both variants; its balance is not retroactively proven by R14.

**Evidence:** [JS source probe](FOCUS_COLLAPSE_PROBE_R15B.js) committed/verified; [independent V8 static fixture run](FOCUS_COLLAPSE_R15B_TEST_REPORT_2026-11-17.md) checks **51 constructed scenarios and 149/149 explicit assertions** across 2–6, high/low, split/stacked survivors, actor-vs-contributor, self-harvest and exhausted-stock state. These are **NOT 51 complete games**; the committed script itself wasn't executed as a Node process in this report. No human play, no full R15B A/B simulation, no measured player time, no independent balance acceptance. R14 6,000 old sim games remain historical results, not proof of current center.

**Critical risks:** bilateral trophy farming, recipient not necessarily the 5→6 preparer, repeated public-card loss/re-entry lockout, depleted focus/stock and missing endgame, accidental ownership confusion; neither model solves every R14 preparation case. Research Atlas and main KFB rules untouched. Owner `georg-doc/kayfabizarro/games/invisible-handshake/`, branch `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475; exact branch ref must be fetched before further implementation. **No Stage, GPT Site update, KFB Hub live tile, merge or Live promotion.**

**One next gate:** paired R14-derived 2/6 player A-vs-B simulations with mandatory entry and identical policies/seeds, then 2-player physical table A/B/FAIL on payout clarity and tactical/moral ambiguity. Do not add secret missions or art yet.

---

## Additive proposal · own-slot entry gate and central focus card · 2026-11-17

**New Georg design clarification:** one own public narrative card is **mandatory to participate**, not an optional gift to rivals. The existing R14 game still allows empty-slot actors to manipulate dice, so [candidate R15 rule note](CENTRAL_FOCUS_ENTRY_GATE_R15_PROPOSAL_2026-11-17.md) adds a strict action gate: empty own slot → PLAY from hand; when hand empty → DRAW first; no Fear/Hope/Hate dice operations or harvest while empty. This must be *tested*, not retroactively treated as already present in R14.

**New center:** one extra ordinary card from existing shared fifty becomes neutral FOCUS issue at center of six-faction hexagonal *table arrangement* (only n=2–6 actual player positions active; no NPCs). A = permanent thematic story anchor, no new scoring. B = shared open trophy/discard target for existing three dice, **only centre automatically refills from stock** after capture/burn; outer cards still require contributor's re-entry. Starting stock `49−4n`: 41 at two seats, 25 at six. Same three communal Fear/Hope/Hate dice, no R/A/F bonus economy, no missions, no new stats or 57th card. Optional Show/Spin/Sell stays non-scoring. Geometric Power Pyramid/eye is design concept, not rendered art.

**Tested evidence:** [38/38 deterministic conservation/entry fixtures](CENTRAL_FOCUS_R15_TEST_NOTES_2026-11-17.md), including all n=2..6, centre capture and burn/refill, outer capture and one-turn forced re-entry; **0 games using new mechanic, 0 human games, 0 timed turns**. R14 6,000 simulations remain historical, NOT gate/center balance evidence. Model-level risks: repetitive player lockout, centre farming, and no re-entry at empty hand + empty stock. The 5→6 next-player harvest gift is **not** solved by introducing a central FOCUS.

**Publishing and owner:** `georg-doc/kayfabizarro` / `games/invisible-handshake/` / `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475. Additive docs-only proposal, no Site/Cloudflare `kayfabizarro.pages.dev` Stage route or Hub tile, no code integration into existing runtime, no merge or Live promotion. Research Atlas and KFB rules owners remain untouched. **One next gate:** 2-player first A vs B microtest, then six-seat lockout/centre-farming stress; Georg A/B/FAIL before introducing missions or solo/NPC gameplay.

---

## Consolidated Webchat handoff · 17 November 2026

Georg requested consolidation and lower-cost, bounded Webchat continuation later. [CURRENT_STATE](CURRENT_STATE.md) is the new game-owner entry point, with [copy-ready Webchat brief](WEBCHAT_HANDOFF.md), [prioritized Atlas research queue](RESEARCH_QUEUE.md) and [manifest](HANDOFF_MANIFEST.json). Source/evidence snapshot d8ceb4156081ba06220f63266a66ad92e6c1b33d. Same branch and draft PR475; all previous evidence preserved. R14 is the current tested candidate, not a balanced or deployed game. R09 Site remains historical and was not reverified.

Game-rule decisions, superseded chips/holding, optional flip/private missions, finite-card assumptions, tested limits and preparation/public-supply problems are now in one place. Existing Atlas branches were ref-verified; dossier completeness was not newly audited. No new external research required for handoff; future author/lens/institution packets are PLANNED, not executed. No background schedule, agent fan-out, auto-merge or Site publication created.

Next action when Georg resumes: paste the Webchat brief and compare at most two small preparation-incentive variants, using existing R14 evidence. Larger conceptual synthesis and necessary Atlas cross-checks remain available here on request.

## R14 · Open harvest and finite draw/play · 17 November 2026

Same owner, branch and draft PR475. [Report](r14-open-harvest/REPORT.md), method, source, results and independent checks saved. 6,000 games across2–6 players,24 rounds. Actor crossing7 wins any contributor's card; crossing0 discards.50-card conservation, own-slot play and draw as full actions, no chips/hold. All-builder tables yield about4.5 trophies/player, but every one of43,839 resolved deterministic5→6 preparations in harvest-first groups goes to the NEXT player, none to its preparer. Lone builders among waiters score less than opponents under these scripts. Not optimal-play proof.

Basic hand economy passes; voluntary refill is hard-coded, so public-card supply incentives remain unresolved. Independent9fixture groups/30narrowruns include a legal non-scoring relocation cycle. Hidden goals are an explicitly UNTESTED proposal; random allocation alone does not balance them. No Site/runtime changes, merge or gameplay acceptance. Next bounded experiment: a risky same-turn harvest opportunity versus guaranteed next-player capture, before adding private missions. Existing Site remains older prototype.

## R13 · Free actions reveal denial loop · 17 November 2026

Same owner, design branch and draft PR475. [Report](r13-action-choice/REPORT.md), method, source, results and independent review saved. 5,000 games plus 5,000 illustrative snapshots. Free adjust/reroll/move/swap with min(2,n−1) hold: six-player denial policy uses move 84.8%, swap 13.7%; 99.9% of resolved claims destroyed, 90/100 games entirely scoreless. Mixed policy yields 1.76 trophies/player over 18 turns. All four actions have local uses, but the unrestricted menu is NOT accepted as balanced. Optional opposite-face flip does not repair the loop. Focal omissions reveal heuristic fragility, not optimal-strategy proof.

User's draw-as-action and intentional-tipping reward ideas recorded as untested proposals. Next step: define and compare a stability-versus-tipping claim resolution with a coherent draw/play hand loop. No Site/runtime changes, merge or human acceptance. Existing Site remains older prototype.

## R12 · Shorter claims and distinct dice actions · 17 November 2026

Same owner, branch and draft PR 475. [Report and evidence](r12-hold-time/REPORT.md). 7,200 controlled holding runs plus 1,200 exploratory slot runs; independent timing/accounting review passed. Six-player mixed-policy trophies per player: full round 1.18, two opposing turns 3.21, one opposing turn 4.59. Resolved claims destroyed: 79.3%, 46.9%, 27.1%. Candidate: two opposing turns, capped at return to own turn. Three public cards per faction brought only modest measured gains.

Safe +1 OR −1, random reroll, relocation and swapping are distinct proposed actions. This new choice menu is NOT covered by the holding simulations. Separate exhaustive swap probe is included. No human enjoyment, finite deck or faction balance established. No Site/runtime changes; current Site remains the older prototype. Next gate: paper-test the two-turn countdown, then compare one-action-per-turn options before implementation.

## R11 · Directed emotions / two-sided breaks · 17 November 2026

Concept-only continuation, same owner/branch/PR475. [Candidate and evidence](r11-directed-fhh/REPORT.md). No Site/runtime edits or balance promotion. One public emotiondie each has location plus1..6 strength; oddactionroll redirectsselectedemotion, evenchanges±1. Commonclaim: ownsignaturehasatleastone3..5die,no1/6die; holdcontinuouslytoownnextstart.0/7replacesstory,noprize,resets trigger3; otherdicepersist. No signedaddition ofHopeandHate.

1200sixactor/18round topologyruns plus5boundaryassertions; unlimitedreplacement, nofinite50cardhandsemantics, no2–6combinationvalidation. Randommean1.47 trophies/person; ownclaim/denialheuristicsboth0.81 (identicalresults, notdistinctevidence);8/400 heuristicrunsnoonewins. Randomvsheuristicrollstreamsnotpaired despiteequalinitialseeds. Humanfun/strategicbalanceunproven.

Constructed18turntrace verified: BellclaimbreaksHope6, BelldiscardedHope7; AlienclaimbreaksHate2, signaturediscardedHate0; RoundTablewinsatturn8, Alienswinnewsignatureturn18. Reaching3againneverrevivesoldchip. Intentionalbreakcanhelpopponentnextturnbecause reset3opensnewclaim.

Nextgate: pickone holding-window/eligibility adjustment before anyUIwork; currentfullroundholdingstillfragilewithsixactors. Keepmechanism/readabletrace, don'tclaimresolvedblockade.

---

## R10 · Chip timing concept stress test · 17 November 2026

Same owner/branch/PR475. No game/Site changes: R09 does not implement new FHH concept. [Report](r10-chip-test/REPORT.md), reproducible Python and full aggregate results persisted.50,000 bounded claim-system runs (400seeds/configuration,12rounds); NOT full56card/narrative simulations, finite deck/powers/player utility unmodeled. This test does not select a balanced finalgame.

Claimend/cashnextstart with onechip/card allows legal infinite zero-score attackloops at every2–6 count. Threecards becomes congested4–6; max(3,n)slots improves mixedbehavior throughput butnot deliberate denial. Sixhomepositions+randomNPCs breaks some patterns butadds overhead anddoesnotcure6humanlock. NPCwins excluded fromhumanthroughput. Attack-no-claim hypothesis FAILS asanti-lock: tested sixslots/free/block yields0humancashouts2–6; someNPCwins at2–3. Free ±1diechoice alwaysallowsstablemove, removingforcedbacklash; synthetic3cardmodifierhands do notcuredenial either.

One next gate: choose an actual conflict incentive/restriction or capturetiming change beforeimplementing more UI. Scaling/publicchip intent is promising butnotapproved. ExistingSiteleftunchanged, noautomatic rulepromotion.

---

## R0.9 · Restored power triangle and interactive first game · 17 November 2026

Georg rejected R08 matrix and novice accessibility. Same owner games/invisible-handshake, same branch design/invisible-handshake-paper-r0-2026-11-17, Draft PR475. [R09 description and tests](r09/README.md). Implementation checkpoint f1f0e764760795ca5171a8cd8a4a2e8339a3189b;12 files exact-readback verified. R08 engine unchanged.

[Private game Site](https://the-invisible-handshake.frizzlebob.chatgpt.site) version3, source475642c78625d404a3add0b0be77abaebbbcc7b0, deployment appgdep_6afc677ecc0881918da2fd13ab443c5f succeeded; saved version provenance verified. Browser owner login remains required; authenticated live canvas not observed. Actual local same-source desktop/mobile opening and five-step traversal verified.

Restored three corner fields, original R/A/F dice, contested/focus centre and selectable four-card market. Five-stage English learning flow uses actual engine actions: recruit, reversible Frame preview, explicit commit, animated connection/points receipt, continue actual round3 state or fresh Solo/2–6. Dark green/cream/gold paper theatre, readable primary action, reduced-motion support and text controls. Replay/Skip/reload preserved actual7-bank savedgame; explicit replacement label when continuing lesson over an existing save.

Independent tester:10 fixtures,40 complete continuations,681 transitions, conservation and8 deposits each; lesson produces1 then6, bank7, legal human round3 continuation. Critic disposition CONTINUE bounded prototype, human acceptance open; final source fixes for eye contrast, preview retaining market, selection-before-confirm and replacement warning verified. Browser complete lesson + restored state checked by integrator; no human fun/comprehension claim.

Known boundaries: curated two-player opening includes two disclosed opponent passes; not a balanced opening. Tutorial covers first decisions, not every Plot. Outside lesson dependencies remain textual. No full artwork or mathematical Borromean-topology claim, no new scoring rules, no second runtime, no KFB Hub routing change.

One next gate: Georg tries Learn by playing without opening Rules and judges whether the triangle, first two decisions and reason to continue are understandable. No auto-merge or audience expansion.

---

## R0.8 · End-turn scoring and market-board repair · 17 November 2026

Owner/branch unchanged: georg-doc/kayfabizarro, design/invisible-handshake-paper-r0-2026-11-17, Draft PR475. Implementation checkpoint d90c34c04007d3e15368017ad09bf5dcba9c4325; all15 intended files fetched and byte-compared after write. Runtime remains r07/site/dist (version8), evidence r08/.

[Private game Site](https://the-invisible-handshake.frizzlebob.chatgpt.site) updated to version2; source2d32b43115d0c523920670dcbcfa409d69a761e2; deployment appgdep_6afc642dd5048191849a1e198345f96a succeeded. Saved-version provenance read back. Exact live URL opens owner login; authenticated live canvas not observed. Local same-source desktop/mobile and interaction checks recorded in [R08](r08/README.md).

Small rule selected: bank active base network after each own completed turn; exactly8 deposits; agenda once final. Multiplayer Favor/shared tiebreak unchanged; equal solo scores mean System wins regardless of Favor (UI/help now consistent). [1944-game comparison](r08/tests/SCORING_COMPARISON_REPORT.md) and144-game production-equivalence PASS. Multiplayer shared wins10.2%→3.5%; terminal winner changes357→113/648. Early-lead persistence rises42.7%→71.6%; fixed proxy policies, not human balance/fun.

UI: decorative triangle removed; selectable three-channel/four-column market matrix, explicit confirmation, cost and recruitment production preview, visible zoom/top/reset, orbit/pan, original dice. English copy. State/save version8 separate from R07. No changes to existing KFB game code outside this owner.

Critic permits reviewable private prototype, not human acceptance. Dependencies remain text-only; no graphical relationship layer, no post-Frame cost preview. Small-screen full detail uses text cards. No remote multiplayer, final artwork or entertainment proof. Current UI fixes the critic's solo wording issue; remaining seams recorded.

One next gate: Georg plays one solo and one two-person game, judges whether mid/late turns remain interesting and early leads recoverable. No auto-merge or public promotion.

---

## R0.7 · Playable private prototype · 17 November2026

User authorized parallel research, simulations and online modular3D prototype; earlier paper-only gate superseded for this candidate. Existing owner/PR475 retained. [Play private Site](https://the-invisible-handshake.frizzlebob.chatgpt.site) · Site v1 source040b5b22f6bb6c93220e1d8a51c99658023499c7, deployment appgdep_6afc3d27bba081919727443237b63da1 succeeded. Browser live view reaches login; authenticated live canvas not observed. Local actual full6-seat demo and soloWindow turn tested.

Delivered: solo and2–6 shared-screen humans/computer policies; complete56-slot mechanical set; original KFB dice on modular3D table; exclusive pyramid/window; English fictional institution copy; rules, save/resume and source reader. No remote multi-browser multiplayer, final card artwork or existingKFB rule/runtime change. StuntRace was read-only palette/declarative-scene reference; Git transport unavailable there, connector used.

[Independent tests](r07/tests/TEST_REPORT.md):1800 complete synthetic games,51,200actions,90,539invariant checks,10fixtures. Same engine SHA c7bd234135545cc3d40ac67ed0a34aa4de7a9141261cdc4a42347ea0ab1b38c3. Six roles reach11 but unequal accessibility; final-seat advantage/raw-score ties remain. Lightweight bulk policies differ from Site chooser; no superiority/balance/fun claim. [Browser evidence](r07/tests/BROWSER_REPORT.md), [independent guard](r07/tests/CRITIC_GUARD.md), [provenance](r07/PROVENANCE.json).

Research38source/findmittel records: Yurchak/Curtis/Overton, Hughes, Desmet, empirical persuasion/nudging/NLP/AI, historical operation distinctions. Also persisted in existing Atlas package influence-r07; no full Hughes video corpus/Desmetbook/Curtisfilm audit. Original/interpretation/fiction separate.

One next gate: Georg plays one solo and one2-person round, checks whether dependencies and framing create worthwhile decisions; address endgame/seat-order issue before treating this as balanced. No merge/Live promotion.

---

## Additive handoff · R0.6 RAF borromean pyramid and Atlas research · 2026-11-17

**Outcome:** One **design candidate** for a tactile three-D6 R/A/F power pyramid; extended **source-critical WSA Research Atlas requirements**. Owner `georg-doc/kayfabizarro/games/invisible-handshake/`, branch `design/invisible-handshake-paper-r0-2026-11-17`, Draft PR #475. No runtime/new game owner, no additional game currency or extra card; no Site/Cloudflare Stage (text-only design) and no new KFB Hub live tile.

**Design/source:** [R0.6 candidate](BORROMEAN_RAF_PYRAMID_R06_2026-11-17.md) reuses verified source/code donors `travel/travel-v16/terrain-v16/sky-dice.js` and legacy KFB Pinball R/A/F audio, without pretending a 3D source object/image has been isolated. Triangle corners current RESOURCES/RULES/INFLUENCE; three dice remain distinct R/A/F; highest die face foregrounds a corner, tie = central Eye contested; normal RECRUIT 0 or 1 FAVOR, and one optional PLOT may rotate ±1 or swap two cubes before recruiting. Future B issue/POI triangle and barycentric coordinates **deferred**. R0.5 aperture and R0.6 triad **A/B alternatives**, not combined. Existing 2–6 player priority and optional Solo untouched, 6+30+12+8=56 total intact.

**Evidence:** [JS probe](BORROMEAN_RAF_PROBE_R06.js) committed and read back; **independent equivalent Node.js enumeration** recorded in [TEST_REPORT_R06_2026-11-17.md](TEST_REPORT_R06_2026-11-17.md) successfully checked **1,296** abstract states, **15,552** cost cases, **6,480** legal ±1 rotations and **3,888** legal swaps. Results are **NOT** full games or proof of balance. Actual human games 0, new print masters 0, actual source dice visually isolated 0, human Stage verification 0, autonomous research jobs 0.

**Research handoff:** [R0.6 source-depth work packages](ATLAS_PSYCHOLOGICAL_INFLUENCE_ADDENDUM_R06_2026-11-17.md) extend the existing [WSA Atlas request](ATLAS_RESEARCH_HANDOFF_R05_2026-11-17.md), with user links to Chase Hughes's YouTube channel and Mattias Desmet's official website. Distinguish author/course claims, documented historical operations, empirical tests/meta-analyses, contested allegations and satirical game fiction. Existing Research Atlas PR #394 and MKULTRA/Monarch psychology donor PR #408 remain **read-only**, no commissioned/running job claim.

**Unresolved:** die identity R/A/F is narrative in A (might lack mechanical differentiation), random scarcity of P04, whether three-channel focus represents a true Overton political-issue continuum, potential 74.54% 1-FAVOR cost among equally weighted abstract state/card samples, solo fairness and 5–6 player downtime. Current printed R0.4 PDF and R0 rules are not modified to R0.6.

**One next gate:** two-person paper A/B using existing cross-sphere 12-card proxy set with a provisional P03↔P04 replacement: old R0.5 2/4 Market window versus R0.6 3-D6 Power Pyramid, optionally one Solo turn. Georg A/B/FAIL on narrative intelligibility and tactical agency before any full deck or illustrated pyramid. No auto-merge/Live.

---

## Additive handoff · R0.5 Simulation + Overton/HyperNormalisation · 2026-11-17

**Outcome:** Added a bounded, playable *proposal* for a shared movable Overton Window, separating objectively visible game-state from publicly asserted story, with Kayfabe/Bizarro, PsyOps/False Flags and fictional "MKUltra 4.0" as narrative skins on existing actions. Existing R0.4 2–6-player first, optional Solo remains product priority; no new owner, no fourth resource, no mandatory improv scoring.

**Implementation/design files:** [Overton/HyperNormalisation proposal](OVERTON_HYPERNORMALISATION_R05_2026-11-17.md) (Window spans 2/4 Market slots, 0 vs 1 FAVOR recruit, P04 shifts ±1 and recruits one card; experimental and NOT in R0.4 print rules); [exhaustive executable probe](OVER_TON_WINDOW_PROBE_R05.js); [bot simulation report](SIMULATION_R05_REPORT_2026-11-17.md), [compact machine results](SIM_R05_COMPACT_RESULTS.json); [WSA Research Atlas handoff](ATLAS_RESEARCH_HANDOFF_R05_2026-11-17.md) for Junta!, Machiavelli, Sun Tzu, Hegel, Overton, HyperNormalisation, psychology, institutional power, geopolitics, and source tiers. Source owner research Atlas PR #394 and MKULTRA/Monarch PR #408 are read-only; **Atlas research handoff NOT RUN** and not a new scheduled task.

**Actual checks:** baseline R0.4 (without Overton change) Python bot simulation **3,500 complete eight-round games** over 14 × 250 seeded variants; main R0 model comparisons for 2/4/6 players and Solo; no human action/time measurement. Results: a 2-player always-VETO game yielded **5.6% successful POACH**, 4-player 18.6%, six-player 29.5%; changing opponent policy matters. Solo R0.4 System human wins **73.6%** with always-VETO and **23.6%** with human never-VETO (System still auto-VETOs): **not balance-approved**. All 56 slots are proxy, four role agendas missing and left neutral. Final PUBLIC HEARING probability 50% can harshly affect scoring. Overton independent probe: **48 legal affordability combinations, 24 free + 24 one-FAVOR, four valid shifts and eight shift+free-recruit pairs**, checked by Node.js; NOT a full-game Overton A/B simulation. Reproducible code/results exist as this chat's sandbox attachments; GitHub has the compact case summary and Overton source probe.

**Public/test status:** no human games, no published new 12-card Overton/HyperNormalisation PDF, no art, no measured turn times, no browser Stage or Live route, no new KFB Hub tile. Existing printable R0.4 Quickstart and cards are unchanged, no silent rule promotion; single 56-card proposed shared deck remains 6+30+12+8.

**Unresolved:** does a random 4-card Market row convey true political Overton acceptance or only an arbitrary attention tax? (Issue-spectrum B is alternate only.) Does window cost temper veto lock, how much does final-round suspension dominate, is Solo excessively easy/hard by veto policy, 5–6 player turn fatigue, paper-improv optionality, and real human fun.

**One next gate:** 2-player physical A/B microtest with same 12 cross-sphere cards **WITHOUT vs WITH** movable window; observe POACH/VETO, discourse agency, last-round score shocks, Kayfabe/Bizarro description and optional one Solo System turn. Georg KEEP/TUNE/FAIL before adding 56 full texts, final visual assets, Overton cards or runtime. Branch/PR status must be re-fetched; do not merge/publish.

---

## Additive Return · R0.4 Cross-Sphere / BGA donor audit / Solo optional · 2026-11-17

**Outcome:** Text-only 12-card, six-sphere physical microtest candidate ready; **2–6 players are primary**, Solo is optional same-56-card sidecar. Exact owner remains `georg-doc/kayfabizarro` / `games/invisible-handshake/` · branch `design/invisible-handshake-paper-r0-2026-11-17` · Draft PR #475 · source donors Atlas PR #394 and MKULTRA research PR #408 read-only.

**Files:** [Cross-sphere 12-card proxy + deterministic Solo B](PROXY_12_AND_SOLO_R04_2026-11-17.md), [BGA mechanics and Reddit audit](BGA_MECHANICS_DONOR_AUDIT_R04_2026-11-17.md), [R0.4 test/evidence](TEST_REPORT_R04_2026-11-17.md). Scope remains 56 cards (6+30+12+8), three channels, FAVOR 0–3, RECRUIT/POACH/VETO/PLOT; 12 is a deliberately non-full-game print fixture. R0 legacy Solo A remains candidate; B is not accepted until tested. R0.3 POACH 10-point relative swing remains open.

**Actual checks:** 8/8 structural assertions and 5/5 PDF pages generated/extracted/rendered; cards: 12 IDs once each on 3 PDF pages; English Quickstart + optional Solo B in 2 PDF pages. Images/overlaps/crops inspected in local PDF renders. PDFs live in this ChatGPT conversation, not in GitHub binaries or any public URL. BGA comparison = **11 rules-summary pages**, no games played there. Human tabletop sessions 0, timed turns 0, complete 56-card plays 0, independent gameplay critic 0; No Cloudflare Stage or Hub live surface, no merge.

**Decision:** 2–6 standard first, solo a small separable sidecar. Reject now: additional factions, new solo deck, dozens of game phases, published real-person conspiracy claims. **One next gate:** Georg tests 12-proxy 2-player cross-sphere game, optionally one solo System turn and decides KEEP/TUNE/FAIL on network/control tension and clarity; only then authorize a full 56-proxy timing test or an A/B mechanic change. The next executor fetches the exact PR head before touching the branch.

---

## Additive handoff · R0.3 six power spheres · 2026-11-17

**Owner:** `georg-doc/kayfabizarro` / `games/invisible-handshake` · branch `design/invisible-handshake-paper-r0-2026-11-17` · Draft PR #475, not merged. **Outcome:** Georg's scope correction from narrow media actors to full power/ecosystem network persisted as [R0.3](POWER_SPHERES_KAYFABE_BIZARRO_R03_2026-11-17.md). Six thematic spheres × five original fictional institution seeds = 30 candidate slots; five occurrences each of six directed RESOURCES/RULES/INFLUENCE pairs. Kayfabe (public/private), Bizarro (double satire), Foucault/Derrida/Hartmann and cross-domain reference rules; existing MKULTRA/Monarch donor PR #408 and Research Atlas PR #394 reused read-only. The 56-slot deck budget (6+30+12+8) and R0 action model remain unchanged; R0.2 media candidates are retained as options, not deleted.

**Evidence:** [R0.3 static test](TEST_REPORT_R03_2026-11-17.md) reports **8/8** assertions, 30 distinct node titles and 6/6 directed pair counts; one constructed POACH scoring swing A 9→4 / B 4→9, **risk not a PASS on balance**. No human games, turn timing, actual 12-card R0.3 print master, browser render or Stage/Hub acceptance. Current old R0 PDFs still contain MONEY/VOICE and are not current themed proof. No second owner, new gameplay code, real-world defamation treated as sourced, auto-merge or Live promotion. Central START_HERE and additive changelog should link this exact R0.3; KFB Hub remains unchanged/no live tile for a docs-only candidate.

**Open:** actual fun, game length and six-seat downtime, swing vulnerability, wording RESOURCES, aesthetic/ideological double inversion, claims vs source metadata. **One next gate:** 12-proxy-card physical microtest spanning six spheres, including a 3-sphere POACH/VETO cascade and competing ideology framings; Georg KEEP/TUNE/FAIL. Do not expand 56-card copy or art before gate. Fetch exact PR/head before further action.

---

## Additive handoff · R0.2 media ecosystem · 2026-11-17

**Outcome:** Georg's requested media/cognitive-warfare layer documented as **design only, not accepted or game-tested**. [R0.1 taxonomy](SEMANTICS_R01_2026-11-17.md) replaces VOICE with INFLUENCE and proposes RESOURCES for MONEY; [R0.2 media ecosystem](MEDIA_ECOSYSTEM_R02_2026-11-17.md) includes sponsored podcasts, mainstream media, platforms, NGOs/front organizations, fact-checkers, cultural studios, covert influence, lawfare, public NATO ACT cognitive-warfare concepts and historical MKULTRA as clearly separated reference sources. No new rule owner or fourth resource; original R0 RECRUIT, POACH, VETO, PLOT and 0–3 FAVOR remain.

**Evidence:** R0.1 and R0.2 design notes added, R0 SSOT cross-linked, owner/central changelogs routed. Ten institution **seeds** only, three existing Plot effect families re-themed, one **unapproved** Event alternative. R0 PDFs still say MONEY/VOICE and are not R0.2 print masters. **0 human games, 0 timed turns, 0 updated printed cards, 0 visual/playable Stage tests**. No Site/Cloudflare route or KFB Hub Live tile should be created for docs-only tuning; existing KFB, Atlas and Dropbox source owners unchanged. No merge or Live promotion.

**Unresolved:** whether RESOURCES is the clearest label, balance of INFLUENCE flip play, possible runaway `THE FEED TURNS` event, six-person downtime. **One gate:** Georg's physical 1–2-person microtest using the new labels and the podcast POACH scenario, then KEEP/TUNE/FAIL; only thereafter update print masters and consider full slots. Owner/branch: `georg-doc/kayfabizarro` / `design/invisible-handshake-paper-r0-2026-11-17` / Draft PR #475; check exact branch head before execution.

---

# THE INVISIBLE HANDSHAKE · Bounded Paper Prototype R0 · Return

**Date:** 2026-11-17
**Outcome:** TEXT-ONLY PAPER PROTOTYPE READY FOR A FIRST MICROTEST · **NOT** a completed/accepted 56-card game.
**Mode:** BOUNDED_SLICE · original analog game design, no runtime.
**Existing source owner:** Research Atlas PR #394 on `research/hidden-cosmology-atlas-2026-10-13`; read-only donor.
**Receiving owner:** `georg-doc/kayfabizarro` / `games/invisible-handshake` (separate game-design lane).
**Working branch:** `design/invisible-handshake-paper-r0-2026-11-17`, review PR tracked on GitHub; do not merge without Georg.
**Reference:** `skills/chat/research/hidden-cosmology-atlas/packages/historical-texts/GAME_MECHANICS_BRIEF.md`.
**Actual owner branch head:** fetch `refs/heads/design/invisible-handshake-paper-r0-2026-11-17` immediately before review; the HEAD in a Return cannot cite the commit which writes the Return itself.

## Delivered
- [PROTOTYPE_R0.md](PROTOTYPE_R0.md): A/B comparison, English one-page Quickstart, 12 original textual cards, two adversarial turn dry runs + one deterministic solo example, 56-card/14-page budget, separate cover and source/compatibility limits.
- [TEST_REPORT_R0.md](TEST_REPORT_R0.md): 4/4 player-count capacity calculations, 4/4 Plot allocation/turn-count calculations, 3/3 constructed-turn accounting checks, PDF structure/visual checks and unmeasured human gates.
- **Printable PDFs prepared in current ChatGPT conversation only** (not GitHub binary assets): one English A4 Quickstart page and three A4 sheets with 12 cut-out original text cards, four per sheet. They are not published/KFB Stage surfaces.
- Project additive changelog in this folder plus central router/changelog routing as candidate evidence.

## Constraints honored
A single future starter has 56 cards total: 6 Roles +30 Institutions +12 Plots +8 Events. Cover is separate fifteenth content page. KFB is a possible theme/source compatibility layer, **not** compulsory storytelling, performance or game-rules import. Power/Source/Claim provenance is not scored. English copy is fictional. Existing KFB main game, Deck Registry and Research Atlas site are unchanged. No images or unauthorized replacement logo were created. Dropbox accessed read-only to locate legacy rules; no Dropbox files changed.

## Evidence status
- 12 distinct printed card IDs, 3 A4 sheets and one A4 rules sheet verified by local PDF extraction; source PDFs rendered locally and visually inspected; **4/4 document pages**.
- Capacity arithmetic checked for 1, 2, 4 and 6 players; no fictional hands or unbounded deck requirement.
- 3 examples are **paper dry-run calculations**, not actual games.
- Human gameplay: **0**. Timed turns: **0**. Independent critique: **not run**. Live browser Stage: **not published and not verified**. No valid `kayfabizarro.pages.dev` test URL; do not claim public live.
- Official Illuminati/INWO direct PDFs returned 403; do not claim complete original rules comparison.

## Unresolved / deferred
Actual fun, completion time, six-player downtime, possible persistent veto stalemate, leader lock, kingmaking, score ceiling and solo difficulty. R03–R06 Roles, N07–N30 Institution names, P04–P12 and E02–E08 production copies remain conceptual slots. Full text/layout, art, licensed logos and QR links are deferred. Current printed card sheets are short-form mechanical test pages, **not** an Artscape asset pack.

## Site/Hub handoff
No browser product was built or published. As this is a text-only paper test, **no public Cloudflare Stage route and no playable KFB Hub tile were manufactured**. Hub and router must not suggest live availability. Update actual KFB Hub route only after a separately authorized publishable product milestone.

## One next gate
**Georg: physically play the printed 12-card microloop with 1–2 people and report KEEP / TUNE / FAIL on the decisions RECRUIT, POACH/VETO and the dependency scoring.** Only after that test consider mechanically numbered 56-slot proxies for complete 1/2/4/6-person eight-round timing; do not jump to final cards or Artscape.
