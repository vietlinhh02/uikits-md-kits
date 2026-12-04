# MOTION.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Motion Personality

Coffeehouse motion is **warm, tactile, and unhurried**—inspired by ceramic cups settling on oak tables, espresso tampers locking cleanly, and loyalty star meters filling with steady poise. Every transition animates compositor-friendly properties (`transform`, `opacity`, `clip-path`) with zero layout thrash.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Pill button press (`scale(0.95)`), hover elevation, chip focus |
| `--duration-base` | `260ms` | Modifier toggle spring, bag badge pop, warm tab crossfade |
| `--duration-slow` | `400ms` | Menu card scroll reveal, FAQ accordion expansion |
| `--ease-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Measured café deceleration for reveals, drawers, and meters |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Clean color/border shifts on interactive controls |
| `--ease-spring` | `cubic-bezier(0.32, 1.56, 0.61, 1)` | Friendly overshoot bounce on checked pills and bag counter pops |
| `--ease-press` | `cubic-bezier(0.2, 0, 0, 1)` | Tactile detent press compression (`scale(0.95)`) |

---

## 3. Registered Motion Profile (5 Primitives)

| Primitive | Keyframe / Mechanism | Duration & Curve | Target Element |
| :--- | :--- | :--- | :--- |
| `star-meter-fill` | `cf-star-meter-fill` (`scaleX(0) -> scaleX(1)`) | `560ms var(--ease-out)` | Loyalty star progress track on load & tier unlock |
| `menu-card-rise` | `cf-menu-card-rise` / `.cf-reveal.is-in` (`translateY(12px) -> 0`) | `400ms var(--ease-out)` | Staggered menu & subscription cards (`45ms` stagger, max `225ms`) |
| `pill-toggle-spring` | `cf-pill-toggle-spring` (`scale(0.92) -> 1.04 -> 1`) | `260ms var(--ease-spring)` | Size (`Tall/Grande/Venti`) and milk modifier selection pills |
| `bag-badge-pop` | `cf-bag-badge-pop` (`scale(0.76) -> 1.16 -> 1`) | `280ms var(--ease-spring)` | Header pickup bag item counter when adding a beverage |
| `warm-fade-in` | `cf-warm-fade-in` (`opacity 0, translateY(6px) -> 1, 0`) | `260ms var(--ease-out)` | Screen switches, customizer feedback toasts, and receipt drawers |

---

## 4. Stagger Matrix

- **Menu Grid Cards**: `45ms` per visible column index, capped at `225ms` so rows below index 5 enter promptly.
- **Rewards Tier Cards**: `60ms` across the 3 status tiers (`Green Leaf`, `Roasted Gold`, `Reserve Roaster`).
- **Above-the-Fold Hero**: Never delay hero typography or `/media/coffeehouse-hero-pour.webp` behind an `IntersectionObserver`; hero content renders visibly on initial paint (`LCP` unblocked).

---

## 5. Offscreen Pause, No-JS & Reduced-Motion Guarantees

1. **Offscreen Pause**: Any repeating ambient SVG/canvas progress ring or steam shimmer MUST attach an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport so `[data-offscreen="true"] * { animation-play-state: paused !important; }` saves CPU/battery.
2. **No-JS Safety**: `.cf-reveal` defaults to `opacity: 1; transform: none;` unless `.js-ready` is applied by hydrated JS, backed by `@media (scripting: none)` forcing immediate visibility.
3. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables all keyframe animations, removes `scale(0.95)` / hover translate shifts, snaps star meters directly to target width, and ensures every panel and reveal renders immediately at full opacity.
