# Konzeptblatt · kfb-display-face R1 + Bot-Regiepult · WS0-Sitzung Blödsinn Bot · 02.12.2026 (V-2515, V-2516, V-2520)

**In einem Satz:** Ein reiner Auswerter (`evaluateAt`) zeichnet das LED-Gesicht des Blödsinn Bot aus einer Cue-Spur. Pult, Spiel und Remotion zeigen deshalb zur selben Zeit dasselbe Display.

**Grundlage:**
- Spezifikation R2.1 (georg-doc/kayfabizarro @4fc1cd3b, Issue #178);
- Brief `replies/BRIEF_WS0_BLOEDSINN_BOT_REGIEPULT_R1.md`;
- Georgs Vorlagen `75_REFS/BLOEDSINN_BOT_R1` (assets/private @7af20acc);
- Bestand: `ausdruck.js`, `lipsync-text.v1.js`, `talkDirector.js`, `engine/hypernorm`, `kfb.performance/1`.

## 1 · Was das Modul ist
| Teil | Datei | Aufgabe |
|---|---|---|
| Kern | `src/modules/displayFace/core/*.mjs` | Profil, Posen-Brücke, Mundformen, Raster, Zeitleiste, Auswerter; rein, ohne DOM/three/Netz/Uhr |
| Renderer | `render/canvas.mjs`, `render/svg.mjs` | ganze LED-Scheiben, gebündelt je Farbe |
| Lippensync | `adapters/lipsync.mjs` | Hüllkurve der echten Spur + Bestands-Textspur auf stimmhafte Abschnitte |
| Pult | `src/bot/pult/*.js`, `bot-pult.html` | Beats → eine Zeitleiste: Display, Bot-Clips, Vorhang, Coverflow, HN, Ton |
| Ports | `hnPort.js`, `humanPort.js`, `voice.js` | HyperNorm-Engine, Wireface offscreen, Kokoro im Browser |
| Pack | `scripts/bot/pack-pult.sh` | Bau + Pack R2 für das private Artefakt |

## 2 · Wie ein Bild entsteht
1. **Spur:** Cue-Spur `kfb.display-cues/1` (mimik, utterance, viseme, displayMode, blick, blink, wink, wange), validiert und sortiert.
2. **Zustand zur Zeit t:**
   - Pose: zeitliche Reaktion vor gehaltener Pose, mit Ein- und Ausblenden;
   - Mund: Rede vor Pose-Mund vor Ruhe;
   - Blick und Blinzeln: per Seed-Hash je Zeitschlitz;
   - Wangen.
3. **Raster:** Augen mit Lidern, Brauen mit Kontaktregel, Mund mit fester Mindestdicke, Wangen ohne Überlappung. Die Modi ersetzen das Gesicht durch Bildquelle, Lauftext oder Systemzustand.
4. **Einfärben:** eine Farbe je LED; Glitch am Moduswechsel.

**Darf:** Bestands-Posen und Bestands-Mundschlüssel zeichnen, Bildquellen über Ports sampeln, per Seed variieren.
**Darf nie:** eine neue Emotionsliste anlegen, Zufall oder Uhr im Kern nutzen, fremde Abrufe machen, Sätze erfinden.

## 3 · Prüfungen
- 16 Node-Tests (`npm run test:displayface`);
- Formen-Raster 48/72/96 und alle Stufen;
- Sprungtest im Pult, Video der PoC-Szene, Blind-Text-Kritik (Rückweg §5, §7).
