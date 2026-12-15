# Guided reading in the Research Atlas

15 December 2026 · Research and integration proposal · [Draft PR 394](https://github.com/georg-doc/kayfabizarro/pull/394) · No runtime or deployment change

A reader selects a sentence, follows the passage behind it, checks the strongest relevant alternative and returns to the same sentence. An unresolved point can become a research request with a concrete next source. The existing Atlas retains its source records, assessments, typed relations, corrections and queue.

## Start with one editorial decision

**May an editor change the year 1938 to 1937?** Start in [C03-CHAIN-05](https://kfb-research-atlas.frizzlebob.chatgpt.site/#chain/C03-CHAIN-05), next to JT3-C04. Offer one contextual action, “Check the edition”. Keep the reader route and navigation intact. Show each actual source on its own before comparing.

1. [Chapter 13](https://thepyramidofpower.net/chapter-13-the-technocratic-state/) introduces a publication dated 1938. This does not establish a first publication date. JT3-S05 is a transcript, with no audiovisual verification in this check.
2. [The Technocrat, vol. 3, no. 4, printed p. 2](https://truthunmuted.org/wp-content/uploads/2024/12/TheTechnocrat-September1937.pdf#page=2) supplies the September 1937 date and contents. [Printed p. 3](https://truthunmuted.org/wp-content/uploads/2024/12/TheTechnocrat-September1937.pdf#page=3) contains the definition. Both page images were inspected for this proposal, PDF indexes 1 and 2. This is a separate access copy. The Archive.org object in JT3-S02 was inaccessible during this check. Retain the original receipt and record the new observation separately.
3. The 1937 page discusses artificial scarcity between the definition and the price discussion. The quoted sequence in the transcript moves directly to price. This offers a useful comparison point for identifying an edition. It does not settle the origin of the difference.
4. Keep JT3-E05 as a noncausal editorial comparison. The earlier formulation is supported. The exact 1938 publication remains open. Ask for the title page and passage in that edition, then compare the intervening paragraph. No silent change to the author record.

An alternative path starts with the dated issue and reaches the same evidence in publication order. A path changes reading order only. It never writes historical relations.

## Test a second topic immediately

[Influence](https://kfb-research-atlas.frizzlebob.chatgpt.site/influence.html) already includes INF18 and INF19 in the same section. [The preprint, v1](https://arxiv.org/abs/2403.14380v1) reports 820 participants. [The journal article](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367540/) reports 900. Preserve the existing INF19 → INF18 relation, `later_publication_not_independent`. The two records do not supply two independent replications. Preserve the comparator, endpoint, time horizon and effect measure when shortening a claim. Compare the personalized AI with a human, then with the unpersonalized AI. These contrasts answer different questions.

**A useful interaction.** Let the reader temporarily withhold one source. With INF18 withheld, C-INF18 loses its linked support in this packet and C-INF19 retains its own source. A statement that loses displayed support is not thereby false. Withhold an entire evidence family separately. Restore the exact previous state in one action. No change to the ledger. For claims that require two passages together, distinguish required pairs from alternative support before presenting this interaction.

## Reuse the current reader

| Existing input | Project to the guided view | Boundary |
| --- | --- | --- |
| [C03 receipts and chain view](../journalistic-source-chains-c03/) | Resolve by chain, claim, source and edge IDs. For JT3-C04 take JT3-S02 and JT3-S05 from the claim. | The chain is wider than the claim. Do not fetch every author by association. |
| [Influence records](../influence-r07/influence.json) | Map snake_case IDs and source pairs. Derive a stable local relation key from the record type and both endpoints when no edge ID is supplied. | Keep version, rights and status on each record. Never infer independence from URL count. |
| [Existing reader](../../site/reader.js) and [evidence desk](../../site/app.js) | Reuse the selected chain and source links. Preserve route, query, filters, open disclosures, scroll offset and invoking control. | The existing essay export is specific to one example. Do not substitute it for arbitrary input. |
| [Fed pilot](../fed-conversation-pilot/), [competing readings](../competing-readings/), [open tests](../maletti-flip/) | Reuse authored routes, alternative readings and falsifying tests. | Prepared responses stay labelled as editorial. An unanswered question becomes a draft. |
| [Provenance contract](../../ATLAS_GRAPH_PROVENANCE_QUALITY_AND_VERSIONING_CONTRACT_R1_2026-11-01.md) | Carry the relation layer, direction, source location, reviewer status and next test on inspection. | Keep documentary links, attributed statements, comparisons and conjecture distinct. |

**Build boundary.** Use a derived read-only packet containing the owner ref, per-record revision, scoped IDs, source selectors, permitted display mode, independent-source groups, ordered stop references and unresolved questions. Keep reading order and user choices separate from evidence. Use the existing presentation engine in the authorized private build. No new public runtime or replicated corpus. Restrict material of uncertain reuse to pointers and permitted summaries. A local note, original quotation, translation and generated interpretation must have visibly different origins.

**Deployment precaution.** The GitHub `site/` snapshot alone does not include every resource used by the private Site. For example, the reader requests C03 JSON under `site/data/`, while the package files are in `packages/journalistic-source-chains-c03/`. The hosted reader displayed the chain. Start with the existing complete Site source and compare a route and asset manifest before adding any screen. Preserve unrelated routes and the existing audience.

## Patterns worth testing

| Reference | Adopt one behavior | Test for failure |
| --- | --- | --- |
| [Layered](https://github.com/aartoghrul/layered) and [Sensecape](https://sensecape.github.io/) | Open depth at a sentence, keep its parent visible, offer keyboard and tap navigation. | Return lands at a different sentence. |
| [Graphologue](https://github.com/foundation-interface/graphologue) | Show only the local relationship around the current statement. | A generated edge appears as a verified documentary link. |
| [Canvas Chat](https://github.com/ericmjl/canvas-chat) | Reveal the selected context before asking about two passages. | Other sources silently enter the request. |
| [Ai2 ScholarQA](https://allenai.org/blog/ai2-scholarqa) and [PDF components](https://github.com/allenai/pdf-component-library) | Each cell in a comparison should reopen its passage or show a gap. | The number survives while its comparator vanishes. |
| [Sozi](https://sozi.baierouge.fr/pages/tutorial-first.html) and [IIIF alternative sequences](https://iiif.io/api/cookbook/recipe/0027-alternative-page-order/) | Use several orders over the same source objects. | A route duplicates or changes an original. |
| [W3C selectors](https://www.w3.org/TR/annotation-model/#text-quote-selector) and [Hypothesis issue 7571](https://github.com/hypothesis/client/issues/7571) | Pair an exact normalized passage with context, position and revision. | Two matches or a changed source produce a silent jump. Require reattachment instead. |

These are design references. No third-party project was installed or benchmarked.

## Implementation order and pass criteria

1. **One round trip.** Open JT3-C04 from its existing chain. Show the transcript, the dated issue, both locators and the open bibliographic question. Return to the exact claim with keyboard focus restored. Existing routes must keep working. No model needed.
2. **Transfer.** Run the same view on INF18/19 by switching adapters. Confirm one evidence family, two version-specific figures, two comparison groups and a reversible source exclusion. An unseen optional field must not break reading.
3. **Anchors and review.** Missing, changed, duplicated or unauthorized material must never produce a confident passage highlight. Keep changes in a private preview until selected. Require zero dangling references and isolate revisions across packets. Export one proposed gap through the current desk without writing the research master.
4. **Only then evaluate model suggestions.** Accept only known source references. Require passage-level support or an explicit gap. Reject invented IDs, altered quotations, stale proposals, undeclared context and unattended writes. Keep the two authored tours usable without a model.

For implementation use the Atlas integrator as sole writer. Separate source checks, independent critique and production routing per [the project contract](../../../../KFB_INDEPENDENT_EXECUTION_GUARD_CONTRACT_2026-10-05.md). No new approval for a routine technical check.

## Evidence for this planning pass

Input revision `cf510373bb7290b182c3f3a5467c5766acfcb149`. The existing private Site showed C03-CHAIN-05, JT3-C04, JT3-E05 and both INF18/19 disclosures. No new hosted revision. C03's existing validator passed on the pinned inputs, with 6 chains, 16 sources, 18 claims, 14 relations and 28 endpoints. For influence, 20 unique source IDs, 18 claims and 8 relations resolved. Influence and discourse package JSON matched their respective GitHub Site data copies. One source-withholding check isolated C-INF18. This checks references, not scientific replication. No automated full Site regression, new integrated browser proof, audio test, merge or publication. Optional game tooling was unavailable. Repository checks were used.

**Next step** — prove the round trip from JT3-C04 in the existing private reader, then repeat against the influence packet before expanding the interface.
