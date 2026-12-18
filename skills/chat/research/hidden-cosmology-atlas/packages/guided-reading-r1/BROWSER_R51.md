# Immersive reader R5.1 · Browser check · 15 December 2026

The existing Atlas reader was opened in Chrome on macOS inside a private HTML comparison frame. The R5 and R5.1 documents in the frame match their respective reader files. Sizes below describe the inner viewport in CSS pixels. No remote model, speech service, physical mobile device or hosted Site was exercised.

## Results

The first dossier at 390 × 844 initially had eight overflowing titles out of nine. With the new layout all nine fit. Each check below includes title scroll dimensions, visible card width, frame edges and clearance from the top and bottom controls. Minimap off for this matrix.

| Viewport | Edition | Persuasion | Defaults |
| --- | --- | --- | --- |
| 320 × 640 | 9/9 | 9/9 | 9/9 |
| 390 × 844 | 9/9 | 9/9 | 9/9 |
| 844 × 390 | 9/9 | 9/9 | 9/9 |
| 952 × 663 | 9/9 | 9/9 | 9/9 |
| 1280 × 720 | 9/9 | 9/9 | 9/9 |
| 1440 × 900 | 9/9 | 9/9 | 9/9 |

- At 1280 × 720, the paused reader exposed transport. During playback the controls disappeared and the subtitle remained. The question sheet paused chapter 2 with the quote and source. The direct resume button restored playback at chapter 2. The controlled-clock test covers the exact millisecond.
- At 390 × 844, next in document mode had moved the outer container by 36 px and placed the header at −29 px. After correction the outer offset stayed at zero and the header stayed at 7 px. The source and question both referred to the visible transcript. Scroll position before and after the question was 512 px.
- At 1440 × 900 the overview and optional minimap were visible together. The dark theme chapter list led to the third dossier’s table. At 390 × 844 the table spanned y=330–499, with the player and subtitle region starting at 725. At 844 × 390 it spanned y=62–214, with the lower controls starting at 331. The longer card permits vertical reading around the anchor. All rows, the emphasized conclusion and the source link were visible. No horizontal overflow in the table at 320, 390 or landscape 844.
- Private evidence includes twelve browser screenshots in `Atlas-Browsercheck.html` and the interactive two-version comparison in `Atlas-Leseprobe.html`. Neither the private source nor its screenshots are published here.
- The 162 label checks cover the overview. The complete scripted traversal of all 44 tour stops still needs a network-enabled HTTP preview and a compatible browser runner. The previous runner failed to start and local HTTP binding returned EPERM. The independently controlled Chrome session above was available.
- 119/119 simulated reader checks and 61/61 module checks passed, also after restoring the private package. The separate guide draft is excluded from all reader totals.

## Reproduction

Choose the edition dossier at 390 × 844. Select overview in each revision and compare the title wrapping. In R5.1 open the second stop in document mode, inspect its source, open the question and return. At 1280 × 720 start the tour, let the controls fade, move the pointer and open a question. Resume without expanding the editor. In the defaults dossier, choose the dark appearance and the chapter containing the three-row table. Switch between portrait and landscape while keeping the same anchor.
