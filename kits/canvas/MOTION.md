# MOTION.md — Canvas — Multiplayer Studio Motion Primitives (v2.2.0)

**Mandate:** Every gallery stage, editor workspace, and preview built with `uikit-canvas` MUST ship with fluid, GPU-composited motion wired on the first pass. Canvas motion communicates tactile spatial precision—gliding collaborator cursors, staggered artboard entry, crisp prompt overlay pops, marching selection outlines, and snappy Auto-Layout inspector switches—never heavy bounce physics or layout-thrashing `filter: blur()` transitions.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Studio Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Tool & Swatch Snap** | `150ms` (`--duration-fast`) | `--ease-glide` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform`, `opacity` | Tool dock activation, swatch selection, button press feedback |
| **Prompt Overlay Pop** | `180ms` (`--duration-180`) | `--ease-glide` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d + scale`, `opacity` | `⌘K` `<CommandPalette />`, mobile nav dialog, context menus |
| **Chevron & Axis Snap** | `200ms` | `--ease-snap` (`cubic-bezier(0.25, 1, 0.5, 1)`) | `transform: translate3d` | `.cv-arrow-cta` `+3px` chevron nudge & Row/Column toggle snaps |
| **Panel & Stage Shift** | `250ms`–`260ms` (`--duration-base`) | `--ease-swift` (`cubic-bezier(0.8, 0, 0.2, 1)`) | `transform`, `opacity` | Slide-over inspector drawers, modal backdrop fade, artboard switches |
| **Artboard Stagger Reveal** | `420ms` (`--duration-slow`) | `--ease-glide` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity` | Below-the-fold hero frames, gallery cards, and KPI strips |
| **Selection Marquee** | `900ms` | `linear infinite` | `stroke-dashoffset` | `.cv-selection-march` dashed SVG selection bounding outlines |
| **Skeleton Shimmer** | `1600ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.90`) | `.cv-skeleton-shimmer` artboard & layer tree loading placeholders |
| **Collaborator Cursor Glide** | `4800ms` / `5600ms` | `--ease-glide` infinite | `transform: translate3d` | `.cv-cursor-float` & `.cv-cursor-float-delayed` live presence tags |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Below-the-Fold Artboards & Cards** | Compositor-only vertical settle (`10px -> 0`) staggered `+50ms` to `+80ms` across grid siblings | `<ScrollReveal delayMs={idx * 65}>` + `.cv-reveal.is-in` |
| **Horizontal Artboard Galleries** | Entire track reveals cleanly together—never individual off-screen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` track |
| **Collaborator Cursor Tags** | Gentle multi-cursor orbital drift across bounded stage; pauses automatically offscreen | `.cv-cursor-float`, `.cv-cursor-float-delayed` + `data-offscreen` |
| **`⌘K` Command Palette & Mobile Drawer** | Crisp `6px` vertical + `0.985 -> 1` scale pop on open (`180ms`) | `.cv-prompt-pop` (`@keyframes cvPromptPop`) |
| **Primary Arrow Links & Docs CTAs** | Smooth `+3px` horizontal chevron nudge on hover | `.cv-arrow-cta` (`--ease-snap`) |
| **Active Selection Bounding Box** | Subtle marching dashed SVG outline around draft regions | `.cv-selection-march` (`@keyframes cvSelectionMarch`) |
| **Auto-Layout Inspector Preview** | Smooth radius interpolation (`150ms`) when dragging corner slider | `transition-[border-radius] duration-150` in `TokenInspectorPanel.tsx` |
| **Sync Sheen & Loading Skeletons** | Compositor-only `opacity` pulse or horizontal sweep sheen, paused offscreen | `.cv-skeleton-shimmer` / `@keyframes cvSweep` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implement via `templates/ScrollReveal.tsx`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` hides `.cv-reveal` ONLY under `html.js-ready .cv-reveal`, and `@media (scripting: none)` forces `opacity: 1; transform: none;`. Content remains 100% readable if JavaScript or observers fail.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, verify `el.getBoundingClientRect().top < window.innerHeight - 24`. If already inside or above the viewport (including hash-anchor jumps and mid-page reloads), reveal immediately (`setVisible(true)`).
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }` and call `io.disconnect()` as soon as the element intersects or sits above the viewport bottom.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside an `overflow-x-auto` carousel or artboard strip in `<ScrollReveal>`—cards positioned beyond the right edge of the viewport never intersect during vertical scroll and would stall at `opacity: 0`. Always wrap the **outer horizontal track container**.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
Infinite ambient animations consume battery and main-thread scheduling budgets when scrolled out of view:
- Attach an `IntersectionObserver` (`threshold: 0.05`) to any container hosting `.cv-cursor-float`, `.cv-cursor-float-delayed`, `.cv-selection-march`, or `.cv-skeleton-shimmer` (built directly into `templates/MultiplayerStage.tsx`).
- Toggle `data-offscreen="true"` whenever `!entry.isIntersecting`.
- `tokens.css` automatically enforces `animation-play-state: paused` on all ambient primitives inside `[data-offscreen="true"]`.

### C. Compositor-Only CSS Keyframes (`tokens.css`)
All 6 keyframes in `tokens.css` strictly animate compositor-safe properties (`transform: translate3d`, `scale`, `opacity`, `stroke-dashoffset`):
- `@keyframes cvFadeRise`: `translate3d(0, 10px, 0)` + `opacity: 0` → `translate3d(0, 0, 0)` + `opacity: 1`
- `@keyframes cvCursorGlide`: `translate3d(0, 0, 0)` ↔ `translate3d(8px, -5px, 0)`
- `@keyframes cvPromptPop`: `translate3d(0, 6px, 0) scale(0.985)` + `opacity: 0` → `translate3d(0, 0, 0) scale(1)` + `opacity: 1`
- `@keyframes cvSelectionMarch`: `stroke-dashoffset: 0` → `-16px`
- `@keyframes cvSweep`: `translate3d(-100%, 0, 0)` → `translate3d(100%, 0, 0)` with peak `opacity: 0.9`
- `@keyframes cvSkeletonPulse`: `opacity: 0.45` ↔ `0.90`

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1; transform: none; transition: none; animation: none;` across `.cv-reveal`, `.cv-btn-primary`, `.cv-arrow-cta`, `.cv-cursor-float`, `.cv-cursor-float-delayed`, `.cv-prompt-pop`, `.cv-selection-march`, and `.cv-skeleton-shimmer`.
- **React Hooks**: `templates/ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` without transition delay while preserving instant selection and tool feedback.
