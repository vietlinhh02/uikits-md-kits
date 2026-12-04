# MOTION.md — Slidecraft — AI Decks (v2.2.0)

Slidecraft motion feels like turning crisp illuminated cards across an evening sky: quick to respond, smooth to settle, strictly GPU-composited (`transform` and `opacity` only), and immediately silent under `prefers-reduced-motion: reduce`.

---

## 1. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--sc-ease-glide` (`--ease-out`) | `cubic-bezier(0.22, 1, 0.36, 1)` | Slide card transitions, layout switches, scroll reveals |
| `--sc-ease-snap` | `cubic-bezier(0.16, 1, 0.3, 1)` | Outline selection highlight, theme swatch toggle, dropdown open |
| `--sc-ease-lift` | `cubic-bezier(0.34, 1.45, 0.64, 1)` | Primary sky pill CTA subtle lift and active chip settle |
| `--duration-fast` | `160ms` | Outline reorder snap, hover borders, swatch toggles |
| `--duration-base` | `260ms` | Slide card glide, layout mode swap, drawer open |
| `--duration-slow` | `440ms` | Below-fold section reveal and present curtain fade |

---

## 2. Signature Motion Profile

1. **`slide-card-glide` (`@keyframes scSlideCardGlide`)**: Active slide content glides upward `12px` from `scale(0.985)` to `scale(1)` over `260ms` when switching slides or layouts.
2. **`sky-gradient-drift` (`@keyframes scSkyGradientDrift`)**: Ambient twilight radial horizon breathes softly (`opacity 0.78 -> 1`, `translate3d(0, -6px, 0)`) over `7.2s ease-in-out infinite`, paused automatically whenever `[data-offscreen="true"]`.
3. **`outline-reorder-snap` (`@keyframes scOutlineReorderSnap`)**: Newly active or reordered outline rows settle from `-4px` horizontal offset in `160ms`.
4. **`present-curtain-fade` (`@keyframes scPresentCurtainFade`)**: Entering presentation preview mode fades from `scale(0.975)` to `1` over `260ms`.
5. **`pill-glow-lift` (`@keyframes scPillGlowLift`)**: Interactive sky pill actions lift `-1px` to `-2px` on pointer hover and compress to `scale(0.98)` on active press.

---

## 3. Stagger Matrix

| Group | Step Delay | Max Cap | Rule |
| :--- | :--- | :--- | :--- |
| Hero headline -> subcopy -> CTA -> stage | `60ms` | `180ms` | Above-fold hero renders immediately visible on first paint |
| Deck library cards (3-column grid) | `55ms` | `220ms` | Wrap rows or outer grid in `<ScrollReveal>` |
| Horizontal carousels (`overflow-x-auto`) | `0ms` | `0ms` | Wrap the outer track only—never wrap individual cards inside a horizontal scroll rail |

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **`prefers-reduced-motion: reduce`**: Disables every `@keyframes`, sets all `.sc-reveal` elements to `opacity: 1; transform: none; transition: none`, and halts ambient sky drift.
- **Offscreen Pause**: Attach an `IntersectionObserver` to the preview stage or ambient hero backdrop setting `data-offscreen="true"` whenever outside the viewport; `tokens.css` pauses all child animations via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **No-JS Visibility**: `html.js-ready .sc-reveal` only starts hidden after JavaScript hydration adds `js-ready`. Combined with `@media (scripting: none)` and an immediate `getBoundingClientRect().top < window.innerHeight - 24` mount check, content is never trapped invisible.
