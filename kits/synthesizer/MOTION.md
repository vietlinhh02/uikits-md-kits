# MOTION.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. Acoustic Motion Philosophy

Motion in **Synthesizer — AI Voice Lab** mirrors real studio hardware: damped fader detents, smooth playhead progress, responsive harmonic waveforms driven by audio playback state, and calm editorial page reveals. Every CSS animation runs exclusively on compositor properties (`transform`, `opacity`), and procedural `<canvas>` loops automatically throttle when paused or offscreen.

---

## 2. Easing Curves & Durations

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero deck entrance, drawer glides, scroll reveals |
| `--ease-snappy` | `cubic-bezier(0.22, 1, 0.36, 1)` | Slider detent snaps, voice chip selection, pill press |
| `--ease-smooth` | `cubic-bezier(0.33, 1, 0.68, 1)` | Waveform oscillation damping and playhead progression |
| `--duration-fast` | `150ms` | Pill press, mute toggle, tab underline shift |
| `--duration-base` | `240ms` | Voice persona card lift, slider detent feedback, command palette |
| `--duration-slow` | `420ms` | Editorial section reveal, waveform inspector drawer glide |

---

## 3. Registered Motion Profile (5 Primitives)

| Profile ID | Keyframe / Utility | Duration | Trigger | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `waveform-oscillate` | `syWaveformOscillate` / `<WaveformSynthesisCanvas />` | `60fps` active / `1.2s` CSS bar | Playback active | Modulates harmonic bar amplitude along the active playhead |
| `playhead-smooth-flow` | `syPlayheadSmoothFlow` / `.sy-playhead-in` | `260ms` | Track load / scrub | Slides playhead indicator cleanly into active timecode |
| `slider-detent-snap` | `sySliderDetentSnap` / `.sy-detent-snap` | `180ms` | Slider value commit | Tactile micro-scale confirmation on Stability / Clarity / Pace readouts |
| `voice-card-lift` | `syVoiceCardLift` / `.sy-voice-lift` | `240ms` | Persona render / switch | Crisp `8px` vertical settle when switching voice decks |
| `pill-invert-press` | `syPillInvertPress` / `.sy-pill-press` | `150ms` | Primary CTA press | Subtle `0.96` scale detent on inverted ivory pill triggers |

---

## 4. Stagger Cadence

- **Voice Persona Cards**: `40ms` incremental `--sy-delay` per card, capped at `160ms` so the Voice Lab never feels sluggish.
- **Generations Archive Rows**: `28ms` per visible row, capped at `140ms`.
- **Above-the-Fold Rule**: Hero headline, prompt textarea, and `<WaveformSynthesisCanvas />` are immediately visible at `t = 0` without waiting for scroll observers.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause (`IntersectionObserver`)**: `<WaveformSynthesisCanvas />` attaches an `IntersectionObserver` (`threshold: 0.05`) to its host container. When `isIntersecting === false`, `requestAnimationFrame` is cancelled immediately and `data-offscreen="true"` pauses any CSS animations inside the region.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - `<WaveformSynthesisCanvas />` checks `window.matchMedia("(prefers-reduced-motion: reduce)")` and renders a single crisp, deterministic static harmonic profile with clear played vs. unplayed contrast instead of oscillating bars.
   - `tokens.css` forces `.sy-reveal { opacity: 1; transform: none; transition: none; }` and disables all decorative keyframes.
3. **No-JS Visibility (`@media (scripting: none)`)**: `.sy-reveal` remains fully opaque (`opacity: 1`) unless `html.js-ready` is applied by client hydration, guaranteeing zero blank sections if JavaScript is unavailable.
