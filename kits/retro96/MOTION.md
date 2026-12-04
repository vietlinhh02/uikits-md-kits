# Retro96 — Motion Specification (v2.2.0)

Motion in **Retro96 — 1996 Web Catalog** feels mechanical, instantaneous, and printed—like flipping through a crisp hardware binder or clicking an early desktop toggle. Never use floaty parallax, slow elastic bounces, or sluggish 800ms fades.

---

## 1. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--r9-duration-snap` | `90ms` | Mechanical button press detent, link underline weight toggle, row highlight |
| `--r9-duration-fast` | `140ms` | Ribbon row snap-in, catalog tab content swap, select dropdown open |
| `--r9-duration-base` | `220ms` | Angled `NEW!` sticker burst pop, below-the-fold scroll reveal |
| `--r9-duration-slow` | `360ms` | Outer frame border confirmation flash when saving configuration or settings |
| `--r9-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Decisive mechanical settle with zero mushy tail |
| `--r9-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Crisp deceleration for reveals and confirmation flashes |
| `--r9-ease-pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Controlled sticker stamp pop reserved strictly for `NEW!` badges |

---

## 2. Signature Motion Profile (`meta.json → motionProfile`)

| Motion Primitive | CSS Class / Keyframe | Behavior |
| :--- | :--- | :--- |
| **`sticker-badge-pop`** | `.r9-sticker-pop` / `@keyframes r9StickerPop` | Stamps `NEW!` stickers onto ribbon cards (`scale(0.76) rotate(-6deg)` → `scale(1) rotate(-3deg)` in `220ms`). |
| **`ribbon-row-snap`** | `.r9-ribbon-snap` / `@keyframes r9RibbonSnap` | Crisp horizontal `10px` snap-in for product ribbon cards and filtered catalog rows (`140ms`, `35ms` sibling stagger). |
| **`frame-border-flash`** | `.r9-frame-flash` / `@keyframes r9FrameFlash` | Brief `2px` inset crimson pulse around the active panel when a build is added to order or settings are saved (`360ms`). |
| **`link-underline-toggle`** | `.r9-hyperlink` | Instant `1px` → `2px` underline thickness shift (`90ms`) on hover/focus without shifting layout geometry. |
| **`catalog-tab-shift`** | `.r9-tab-shift` / `@keyframes r9TabShift` | Rapid `4px` vertical settle (`140ms`) when switching product families, screens, or benchmark presets. |

---

## 3. Stagger Matrix

| Group | Sibling Delay | Max Total Delay | Rule |
| :--- | :--- | :--- | :--- |
| Product ribbon stack (4 lines) | `40ms` | `160ms` | Use `--r9-reveal-delay` on `<ScrollReveal>` |
| Catalog SKU rows (visible fold) | `25ms` | `150ms` | Cap stagger at row 6 so deep tables feel instant |
| Benchmark bar updates | `0ms` | `180ms` | Animate bar `width` / `transform: scaleX()` together on preset switch |

---

## 4. Scroll Reveal, No-JS & Offscreen Discipline

1. **Above-the-Fold Immediate Visibility**: `<ScrollReveal>` inspects `getBoundingClientRect().top` on mount so hero ribbons and top controls render at `opacity: 1` immediately with zero flash of invisible content.
2. **Progressive `.js-ready` Gating**: `.r9-reveal` only starts at `opacity: 0` when `html.js-ready` is applied by client JavaScript. Under `@media (scripting: none)` or failed hydration, all catalog content remains `100%` visible.
3. **Offscreen Ambient Pause**: Any pulsing certification seal (`.r9-seal-pulse`) or stepped skeleton (`.r9-skeleton`) inside a container with `data-offscreen="true"` (tracked via `IntersectionObserver`) pauses immediately via `animation-play-state: paused`.
4. **Reduced-Motion Mandate**: Under `@media (prefers-reduced-motion: reduce)`, all keyframes, transitions, and transforms are disabled immediately (`animation: none !important; transition: none !important; transform: none !important;`) while preserving instant visual state feedback (border color and background highlight).
