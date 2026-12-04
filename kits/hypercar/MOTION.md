# MOTION.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Motion Character: Heavy-Mass Architectural Precision

Motion in **Hypercar — Bespoke Cathedral** evokes machined carbon-titanium shutters and gallery stage lighting—measured, unhurried, and zero-bounce. Avoid playful springs or elastic overshoot; every transition decelerates cleanly into a rigid mechanical stop.

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Application |
| :--- | :--- | :--- |
| `--hc-ease-cathedral` | `cubic-bezier(0.16, 1, 0.3, 1)` | Monolith curtain rises, drawer entrances, hairline draws, aero curve traces |
| `--hc-ease-machined` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Button inversions, option detents, tab switches |
| `--hc-dur-fast` | `160ms` | Austere button inversion, focus ring snap, badge confirmation |
| `--hc-dur-base` | `320ms` | Select list reveal, provenance drawer slide, telemetry metric updates |
| `--hc-dur-slow` | `680ms` | Below-the-fold plinth reveals and SVG aerodynamic path tracing |

---

## 3. Named Motion Primitives (`motionProfile`)

1. **`monolith-curtain-rise`** (`hc-monolith-curtain-rise`): Vertical `18px` translation + opacity `0 -> 1` over `680ms` with `--hc-ease-cathedral`. Used on below-the-fold section plinths via `<ScrollReveal>` (`45ms`–`90ms` sibling stagger, capped at `270ms`).
2. **`gold-hairline-draw`** (`hc-gold-hairline-draw`): `scaleX(0 -> 1)` from `left center` over `520ms` illuminating chapter dividers and active header accents.
3. **`aero-curve-trace`** (`hc-aero-curve-trace`): `stroke-dashoffset: 620 -> 0` tracing wind-tunnel downforce curves when the aerodynamic card enters view or when the operator switches between `Vmax`, `Corsa`, and `Track` modes.
4. **`chassis-serial-reveal`** (`hc-chassis-serial-reveal`): Subtle tracking compression (`0.34em -> 0.18em`) on stamped chassis serial headers (`#VA-016`) over `420ms`.
5. **`cta-austere-invert`** (`hc-cta-austere-invert`): Crisp `160ms` surface/ink inversion on outline buttons without scaling or playful bounce.

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **Above-the-Fold Rule**: Hero headlines, primary photography, and primary CTAs render at `opacity: 1` immediately on initial paint—never hide LCP elements behind scroll observers.
- **No-JS Visibility**: `.hc-reveal` defaults to `opacity: 1; transform: none;`. Scroll hiding applies only when `document.documentElement.classList.contains("js-ready")`.
- **Offscreen Ambient Pause**: Attach an `IntersectionObserver` to any continuously pulsing telemetry marker or live SVG animation container and set `data-offscreen="true"` when `isIntersecting === false`. CSS halts playback via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, all durations collapse to `0.01ms`, reveal offsets flatten immediately to `opacity: 1; transform: none;`, and telemetry curves render statically in their final state.
