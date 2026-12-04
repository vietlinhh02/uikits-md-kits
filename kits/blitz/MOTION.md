# MOTION.md — Blitz Motion Choreography Specification (v2.2.0)

**Mandate:** Every browser game portal, theater stage, and multiplayer lobby built with `uikit-blitz` MUST ship with responsive, tactile, **strictly GPU-composited** motion wired on the first pass. Because Blitz chrome frames active WebGL, Canvas 2D, and WebAssembly game loops, portal UI animations may only animate `transform` and `opacity` (never `filter: blur()`, `box-shadow` layout repaints on scrolling grids, or CPU-bound JS spring loops on idle tiles).

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **3D Button Compress** | `120ms` (`--duration-fast`) | `var(--ease-elastic)` (`cubic-bezier(0.34, 1.2, 0.64, 1)`) | `transform: translateY(3px)` | `.bz-btn-3d` / `.bz-btn-cyan` / `.bz-btn-lime` physical arcade button depression |
| **Card Hover Pop (`card-hover-pop`)** | `180ms` (`--duration-base`) | `var(--ease-elastic)` | `transform: scale(1.03)` | `.bz-squircle-card` snappy arcade lift on pointer hover |
| **Theater Frame Snap (`theater-frame-snap`)** | `180ms` (`--duration-base`) | `var(--ease-out)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `opacity`, `transform: scale(0.985 -> 1)` | `@keyframes bzTheaterSnap` (`.bz-theater-enter`) for 16:9 stage swaps & `⌘K` mount |
| **Lobby Drawer Slide (`lobby-drawer-slide`)** | `180ms` (`--duration-base`) | `var(--ease-out)` | `opacity`, `transform: translate3d(16px -> 0)` | `@keyframes bzDrawerSlide` (`.bz-drawer-enter`) for squad consoles & mobile category rail |
| **Instant-Play Reveal (`instant-play-reveal`)** | `380ms` (`--duration-slow`) | `var(--ease-out)` | `opacity`, `transform: translate3d(0, 12px -> 0)` | `<ScrollReveal />` (`.bz-reveal.is-in`) & `@keyframes bzFadeRise` for discovery rows |
| **Loot-Drop Pulse (`loot-drop-pulse`)** | `1600ms` | `ease-in-out infinite` | `opacity`, `transform: scale(1 <-> 0.84)` | `@keyframes bzPulseDot` (`.bz-pulse-dot`) for live match badges, active pings & XP boosts |
| **Arcade Skeleton Sweep** | `1400ms` | `ease-in-out infinite` | `transform: translate3d(-100% -> 100%)` | `@keyframes bzShimmer` (`.bz-shimmer-track::after`) for loading tile placeholders |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Squircle Game Discovery Tiles** | Elastic `scale(1.03)` hover pop + crisp `var(--highlight)` border snap | `.bz-squircle-card` (`card-hover-pop`) |
| **Primary Play / Ready Up CTAs** | Solid `4px` base ledge depresses `3px` on `:active` in `120ms` | `.bz-btn-3d`, `.bz-btn-cyan`, `.bz-btn-lime` |
| **Below-the-Fold Discovery Rows** | Compositor-only `12px` vertical rise (`40ms`–`75ms` sibling stagger) | `<ScrollReveal delayMs={idx * 55}>` (`instant-play-reveal`) |
| **Horizontal Genre / Trending Carousels** | Entire rail reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` track |
| **16:9 Play Stage & `⌘K` Launcher** | Crisp micro-scale snap (`0.985 -> 1`) on open or game swap | `.bz-theater-enter` (`theater-frame-snap`) |
| **Multiplayer Lobby & Mobile Rail** | Horizontal slide-in (`16px -> 0`) with backdrop blur | `.bz-drawer-enter` (`lobby-drawer-slide`) |
| **Live Match / Server Ping Badges** | Gentle compositor pulse when visible; paused automatically offscreen | `.bz-pulse-dot` (`loot-drop-pulse`) + `[data-offscreen="true"]` |
| **Async Loading Game Tiles** | Horizontal light sweep matching `16px` squircle skeleton geometry | `.bz-shimmer-track` (`@keyframes bzShimmer`) |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Tiles)
Implement via `templates/ScrollReveal.tsx`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` hides `.bz-reveal` ONLY when `html.js-ready` is present, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Discovery grids remain 100% visible if JavaScript or observers are unavailable.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, test `el.getBoundingClientRect().top < window.innerHeight - 24`. Any above-the-fold hero or mid-page hash-anchor target transitions to `visible = true` immediately with zero delay.
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, trigger when `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, attach a passive `scroll` fallback for fast programmatic jumps, and call `io.disconnect()` the moment the tile reveals.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontal `overflow-x-auto` game carousel in `<ScrollReveal>`. Cards positioned past the right viewport edge will not intersect during vertical scrolling and would stay invisible. Always wrap the **outer track container**.

### B. Tactile 3D Button Physics (`.bz-btn-3d` / `.bz-btn-cyan` / `.bz-btn-lime`)
- Resting buttons sit flush above a `4px` solid depth base (`box-shadow: 0 4px 0 var(--violet-depth)` / `var(--accent-depth)` / `var(--highlight-depth)`).
- On `:active`, the button translates downward `3px` (`transform: translateY(3px)`) while the base compacts to `0 1px 0`, preserving zero layout shift on neighboring buttons.

### C. Offscreen Ambient Pause (`[data-offscreen="true"]`) & WebGL Frame-Budget Protection
- Attach an `IntersectionObserver` to any portal section housing `.bz-pulse-dot` badges or `.bz-shimmer-track` loaders and set `data-offscreen="true"` when outside the viewport.
- `tokens.css` automatically sets `animation-play-state: paused !important;` on all descendants of `[data-offscreen="true"]` so offscreen chrome never consumes idle GPU cycles while an embedded WebGL canvas runs at `60fps`–`120fps`.
- Pause ambient telemetry polling and hide decorative pulse loops whenever the user engages **Theater Mode** or **Fullscreen** inside the 16:9 game stage.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` sets `opacity: 1; transform: none; transition: none; animation: none;` across `.bz-reveal`, `.bz-squircle-card`, `.bz-btn-3d`, `.bz-btn-cyan`, `.bz-btn-lime`, `.bz-pulse-dot`, `.bz-shimmer-track::after`, `.bz-theater-enter`, and `.bz-drawer-enter`.
- **React Hooks**: `ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` without attaching observers or scroll listeners, keeping hover border color changes and `:focus-visible` cyan outlines sharp and accessible.
