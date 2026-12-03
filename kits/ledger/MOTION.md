# MOTION.md — Ledger Silk Ribbon & Micro-Elevation (v2.1.0)

Motion in Ledger uses **compositor-only properties** (`transform`, `opacity`, SVG `stroke-dashoffset`) paired with authentic ease-out curves—never sluggish `blur()` transitions or linear UI snaps.

## 1. Extracted Timing & Easing Curves

| Interaction | Duration | Curve | Token | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| Primary Hover & Chevron Slide | `220ms–320ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `--ease-snap` | `.st-arrow-cta` shifts chevron `+3px` right; card lifts `-2px` |
| Bento Scroll Reveal | `480ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--ease-bento` | Crisp `12px -> 0` upward settle via `templates/ScrollReveal.tsx` |
| Dropdown & Panel Open | `420ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `--ease-expo` | High-velocity expo entrance for menus & command palettes |
| FAQ & Disclosure Toggle | `360ms` | `cubic-bezier(0.65, 0.05, 0.36, 1)` | `--ease-accordion` | Symmetric accordion height/opacity collapse |
| SVG Flow Connector | `1100ms` | `linear` (infinite) | `.st-dash-flow` | Continuous `stroke-dashoffset` pulse along payment flow rails |

## 2. Canvas Silk Ribbon Discipline (`templates/MeshHeroBackdrop.tsx`)

- Render atmospheric diagonal gradient waves on `<canvas>` with `devicePixelRatio` capped at `2`.
- Attach `IntersectionObserver` so offscreen canvases pause `requestAnimationFrame` automatically.
- Apply bottom edge feathering (`mask-image: linear-gradient(to bottom, black 68%, transparent 100%)`) so ribbons never terminate in a hard horizontal seam.

## 3. Reduced Motion Policy

Under `@media (prefers-reduced-motion: reduce)`:
- `<MeshHeroBackdrop />` renders a single crisp static frame and stops `requestAnimationFrame`.
- `.st-reveal`, `.st-dash-flow`, and `.st-arrow-cta` reset to instant transitions (`transition: none; animation: none`).
