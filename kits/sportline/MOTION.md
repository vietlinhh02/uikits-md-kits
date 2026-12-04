# MOTION.md — Sportline — Athletic Retail (v2.2.0)

## 1. Motion Philosophy

Athletic retail motion should feel **explosive yet tightly disciplined — like a carbon sprint plate snapping off the track**. Campaign headlines land decisively (`420ms` impact curve), studio product frames scale subtly on hover (`1.03`), size tiles snap cleanly (`140ms`), black pill CTAs give a physical press detent (`120ms`), and the shopping bag glides in smoothly (`240ms`).

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Size chip snap, US/EU toggle, black pill press detent |
| `--duration-base` | `240ms` | Bag drawer glide, product tile zoom, spec drawer reveal |
| `--duration-slow` | `420ms` | Monumental uppercase headline slam and scroll reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Deceleration for slide-over bag and drawers |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instant size tile and filter selection |
| `--ease-impact` | `cubic-bezier(0.16, 1, 0.3, 1)` | Decisive athletic deceleration for display lockups |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `headline-impact-slam` | `sp2HeadlineImpactSlam` | `.sp2-headline-slam` | `420ms var(--ease-impact)` | Tight `translateY(14px) scale(0.985) -> 1` arrival for uppercase campaign titles |
| `drop-tile-zoom` | `sp2DropTileZoom` | hover transform | `240ms var(--ease-out)` | Crisp `scale(1 -> 1.03)` studio frame zoom inside `overflow: hidden` plinth |
| `size-chip-snap` | `sp2SizeChipSnap` | `.sp2-size-snap` | `140ms var(--ease-snappy)` | Tactile micro-snap when selecting a `US` or `EU` shoe size tile |
| `pill-black-press` | `sp2PillBlackPress` | `.sp2-pill-press` | `120ms var(--ease-snappy)` | Confident `scale(0.97 -> 1)` click detent on black full-pill CTAs |
| `bag-drawer-glide` | `sp2BagDrawerGlide` | `.sp2-bag-glide` | `240ms var(--ease-out)` | Smooth `translateX(16px) -> 0` entrance for slide-over shopping bag drawer |

---

## 4. Safeguards (Offscreen Pause, Reduced Motion, No-JS)

- **Offscreen Pause**: Pause repeating drop countdown dot pulses inside `[data-offscreen="true"]` via `IntersectionObserver`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, disables hover image scaling and headline slams, and guarantees immediate `.sp2-reveal` visibility.
- **No-JS Visibility**: `.sp2-reveal` remains fully visible without `.js-ready` and under `@media (scripting: none)`.
