# R6 · Spatial reading and source inspection

15 December 2026 · Editorial Research Atlas · [Existing draft 394](https://github.com/georg-doc/kayfabizarro/pull/394) · Private candidate only

## Reproduce

Open the private comparison, choose R6, then the edition dossier at desktop width. The opening frames the claim, transcript and next question. Press play. Keep the default reading clock for this comparison. Look for perspective, lateral motion and the change of scale inside the transcript. Open chapter six to compare the order of passages. In settings, compare the two recorded versions of the mobile overview, first with the slider, then side by side and at 1:1. The source pictures are private.

## Checks performed

| Scope | Observed |
| --- | --- |
| Reader | 137 of 137 Node tests passed with simulated DOM, including controlled animation time, interruptions, a silent speech host and wrong-revision imports. |
| Modules | 69 of 69 Node tests passed, including eight camera and JSON Canvas checks. |
| Recovery | Applied the cumulative change to matching base files, rebuilt using the pinned donor, compared five output files byte for byte, ran the same two suites again. Repeat runs are excluded from the total. |
| Movement | All six authored routes reached completion under a controlled frame clock. Three dossiers, 44 original stops. Direction cues run within stops so existing bookmarks stay valid. |
| Chrome on macOS | Interactive private preview, 952 × 537 inner stage. Perspective opening, playback, a side move and highlighted transcript were visible. Playback advanced automatically from chapter 1 to 2 on reading time. At chapter 2 the marker spanned y=274–293 and the footer started at y=398. |
| Overview | 3 dossiers × 9 panels × 6 viewport sizes. All 162 titles fit after layout. Sizes 320 × 640, 390 × 844, 844 × 390, 952 × 663, 1280 × 720, 1440 × 900. On one immediate resize reading a label overflowed at 844 × 390. A settled recheck and a repeated matrix had no overflow. |
| Mobile return | At 390 × 844 the marked transcript measured x=32–340 and y=378–426 before and after the question panel. Footer began at y=704. Emulated frames, no physical phone. |
| Source comparison | Chapter 6 showed the inserted paragraph between definition and price. Excerpts linked to the transcript and pp. 2 and 3. PDF facsimiles and web text layers remain open. |
| Image inspection | Two original 390 × 844 Chrome captures. Slider, side-by-side, 1:1 at DPR 2 and A/B switch exercised. A CSS conflict restricted the viewer to 625 px. Verified 952/952 px after fixing. The earlier capture in this series preceded the final speech-only change. |

## Boundaries

Speech is experimental and off by default. Local German voice selection was available. Real playback did not demonstrate reliable advancement beyond the first spoken chapter. One observed position held at 120/1000. A simulated silent device now falls back to the reader. No audio signoff. Preserve the adapter and the tests for an isolated device check.

The host preview logged closed message channels on page reload. Their cause remains unconfirmed. Personal image import and saved pin restoration with physical files, PDF/web layers, cross-browser performance, model answers, presenter integration and hosted regression remain unverified. These checks are independent of the automated totals. Private Site version 30 was unchanged. No Stage or publication.

[Direction module](https://github.com/georg-doc/kayfabizarro/commit/8f7afa00e6816ce7e7c882cd738569977a07f639) · [Local module tests](direction.test.mjs)
