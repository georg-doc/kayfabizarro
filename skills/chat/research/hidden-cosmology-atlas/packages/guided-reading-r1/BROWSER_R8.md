# R8 · Local speech, questions and safe return

15 December 2026 · Editorial Research Atlas · [Existing draft 394](https://github.com/georg-doc/kayfabizarro/pull/394) · private working candidate

## Reproduce

Open the edition case in the standalone reader. Open the question control. With an empty draft the action is a microphone. Meaningful text switches it to Send. A local search displays a passage with its source. Sending records the question at that reading point. Existing editorial paths, manual research requests, source filtering and the fallback reader remain available. No remote answering service is connected.

Use the speaker button to enable on-device narration. The settings sheet lists device-local German voices and a short event history with no speech text or audio samples. Advance to chapter two, pause, ask, resume, enter the document inspector, return and seek. Check actual sound, the word position and the chapter separately. An explicit local recognition check is performed only on a microphone action. If on-device German recognition is unavailable the text field remains usable. A separate voice memo can be recorded when supported, reviewed and retained in this session only. It never becomes an automated transcript.

## Observations

| Evidence | Result |
| --- | --- |
| Reader tests with simulated DOM | 163 passed. Includes 20 new R8 cases covering the three packets, interruptions, stale callbacks, word-based seeking, failure, alternate local voices, dictation and cancellation. Synthetic voices prove event handling only. |
| Module tests | 90 passed, including 11 new timing and input checks. Recovery repeats are excluded from totals. |
| Chrome · Library preview | Checked empty mic and text/send states at 390 × 844. Submitted an editorial test question. Its answer pointed at the transcript, the draft cleared and the mic returned. Improved the phrase ranking after a compound noun produced a weaker match. Verified the corrected question against the transcript and its date. |
| Chrome · reading fallback | A paused reading point remained at 267/1000 while composing. The same chapter resumed at 293 in the next sample. On the final build the point remained at 3 during a second question, followed by 19 after resuming. Original-document inspection held 31/1000 before and after. Chapter eight reached 1000 and the replay button. |
| Chrome · real speech | The first run exposed near-instant completion events with zero words. The first repair could still trust a fabricated 1100 ms from the host. The final adapter measured 2 ms and 0 ms of wall time for two local voices, retried the same sentence once and switched to reading time in chapter one. The local speech service provided no verifiable audible output. |
| Audio and microphone | The output recording attempt timed out. Native export and the native buffer probe both produced zero audio frames. No real microphone was opened. The device dictation, media permissions, replay of a real voice memo and audible word synchronization remain unverified. |

## Next proof

Use a standalone browser with a working local voice. Verify two audible lines, word events, pause, source inspection, seek, question and return, then an audible natural end. Check a short German dictation on the target device, correct one word, deliberately send it and verify cancellation on a second take. Preserve local-only behavior on unsupported hosts. Do not equate synthetic completion, word-count telemetry or elapsed reading time with a successful audio test.

The [on-device speech guidance](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API#specifying_on-device_recognition) and [boundary event reference](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/boundary_event) informed the capability checks. No new presenter, model, route, publication or runtime owner.
