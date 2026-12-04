# Telecom — Global Carrier · Motion Specification (v2.2.0)

Carrier motion conveys **instant signal lock and mechanical precision**: crisp zero-overshoot deceleration curves (`cubic-bezier(0.215, 0.61, 0.355, 1)`), compositor-only `transform` and `opacity` keyframes, strict offscreen pausing, and complete `prefers-reduced-motion` fidelity.

---

## 1. Timing & Easing Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | CTA color inversion, toggle switches, focus border snaps |
| `--duration-base` | `220ms` | Chapter band entrance, accordion open, metric tick-in, drawer slide |
| `--duration-slow` | `360ms` | Signal capacity bar calibration (`scaleX`) and regional chart switch |
| `--ease-out` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Primary broadcast ease-out for reveals, bars, and metric entrances |
| `--ease-snappy` | `cubic-bezier(0.2, 0, 0.2, 1)` | Zero-overshoot snap for accordions, dropdowns, and button inversion |

---

## 2. Registered Motion Profile (5 Primitives)

Every `uikit-telecom` surface implements these 5 registered motion primitives from `tokens.css`:

| Profile ID | CSS Class / Keyframe | Properties Animated | Duration & Curve | Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `chapter-band-slide` | `.tc-chapter-slide` / `tcChapterBandSlide` | `opacity`, `translate3d(0, 14px, 0) -> 0` | `220ms` `--ease-out` | Screen transition & chapter band entrance |
| `signal-bar-calibrate` | `.tc-signal-bar` / `tcSignalBarCalibrate` | `scaleX(0.08 -> 1)`, `opacity` | `360ms` `--ease-out` | 5G coverage strip, plan capacity bar, region switch |
| `cta-invert-snap` | `.tc-cta-snap` / `tcCtaInvertSnap` | `translate3d(0 -> 2px -> 0)`, bg/ink swap | `110ms` `--ease-snappy` | Primary & secondary button press feedback |
| `accordion-crisp-open` | `.tc-accordion-open` / `tcAccordionCrispOpen` | `opacity`, `translate3d(0, -6px, 0) -> 0` | `220ms` `--ease-snappy` | FAQ answers & tower incident drawer sections |
| `metric-tick-in` | `.tc-metric-tick` / `tcMetricTickIn` | `opacity`, `translate3d(0, 8px, 0) -> 0` | `220ms` `--ease-out` | Monthly bill recalculation & region KPI updates |

---

## 3. Stagger Cadence

- **KPI & Coverage Strip**: `45ms` increment per tile (`0ms`, `45ms`, `90ms`, `135ms`), capped at `180ms` so dense carrier grids lock in rapidly.
- **Tower Status Rows**: Do not stagger long lists row-by-row; animate the container band once (`chapter-band-slide`) so filtering feels instantaneous.
- **Horizontal Scroll Tracks**: Always wrap the outer track in `<ScrollReveal>`, never individual off-screen cards.

---

## 4. Ambient Telemetry & Offscreen Pause Contract

- The live carrier status beacon (`.tc-signal-beacon`) and Hero Telemetry Card live scan bar pulse gently at `1.8s`–`2.4s` intervals.
- Attach an `IntersectionObserver` to any container holding ambient animations. When `entry.isIntersecting === false`, set `data-offscreen="true"` on the container so CSS immediately applies `animation-play-state: paused;` and burns `0%` background CPU/GPU.

---

## 5. Reduced Motion & No-JS Progressive Safety

1. **`@media (prefers-reduced-motion: reduce)`**: Disables all 5 keyframes and ambient pulses (`animation: none !important; transition: none !important;`) and pins `.tc-reveal` at `opacity: 1; transform: none;`.
2. **Above-Fold First Paint**: `<ScrollReveal>` checks `el.getBoundingClientRect().top < window.innerHeight - 24` immediately on mount so hero elements never flash hidden.
3. **No-JS Resilience**: `.tc-reveal` defaults to `opacity: 1` unless `document.documentElement.classList.add("js-ready")` runs, backed by `@media (scripting: none)` fallback rules.
