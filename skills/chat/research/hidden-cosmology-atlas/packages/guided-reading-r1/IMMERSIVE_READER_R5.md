# R5 · Immersive Research Atlas reader

Planned follow-up to [R4](RETURN.md) · 15 December 2026 · Atlas Editorial Research. This is a work plan. No visual acceptance is claimed.

## First implementation

Use the existing reader, command handlers, camera, tour and timing state. Derive controls from playback, free exploration, reading mode, selection, focus and the active dialog. Pause, reveal, return and question handling must all use the same commands as keyboard and touch.

1. Record the R4 baseline on the edition, AI debate and nudging tours. Keep the same stop, camera and viewport for before and after comparisons.
2. Replace permanent chrome during playback with a compact player. Reveal on pointer movement, touch and keyboard focus. Hide after about three seconds of inactivity. Stay visible while paused, focused, dragging, or using a menu. Keep the text readable when there is no narration.
3. Compute the usable camera rectangle from the measured viewport and occupied areas. Test the actual marked lines, source reference, captions and projected content bounds. A tall card needs an anchor-aware frame or a readable document view. Avoid camera movement caused solely by the player reappearing.
4. Save the active source, selection, camera, playhead and return focus before a question. Keep only one overlay open. Closing it restores the prior state. Resuming must preserve the exact playhead. Keep model and voice availability separate. Preserve local question drafts when no model is available.
5. Offer the minimap and zoom in free exploration. In the document view, prioritize type, source access, text selection and optional paragraph focus. Keep editing and review actions scoped to the current selection. Retain all three comparison views and private saved paths.

## Interaction targets

| User intention | Target |
| --- | --- |
| Pause, ask, return to tour, see overview or open the active source | One intentional action each |
| Select a named chapter, appearance or tour revision | At most two intentional actions each |
| Playback | Aim for 85–90% unobstructed area or better, with no critical overlap |
| Accessibility | Keyboard and touch parity, visible focus, 44 px hit areas and reduced motion |
| Appearance | Shared layout for dark and warm clean reading styles. Keep other products' branding separate |
| Feedback | Small confirmation on save, gentle reveal and focus transitions. No focus loss during an update |

## Optional 3D presenter

Await the supplied module and its actual controls. Inspect the approved character, rig and clips in isolation first. The presenter can read the existing active passage, cue and usable viewport. Manual character control must yield to text selection and the tour's camera owner. Keep the entire reader usable with the presenter hidden. Let the presenter move away or disappear before obscuring the source. No substitute character, reserved empty space, new timing loop or separate playback owner.

## Browser evidence required for R5

Capture playback after idle, pause, exploration, source selection, question and return, reading mode, unavailable providers, and a narrow mobile layout. Use 1440 × 900, 1280 × 720 and 390 CSS pixels wide. Include reduced motion, orientation change, keyboard-only navigation, a tall table and a multi-hop discovery return. Record viewport, actual unobstructed area and intersections with the active anchor and caption. Compare the same frames with the optional presenter on and off once supplied.
