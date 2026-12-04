# MOTION.md — Atelier — Luxury Gallery Choreography Specification (v2.2.0)

Motion in Atelier mimics the physical weight of tailored wool, gallery curtains, and machined anodized doors: slow, deliberate deceleration with zero bouncy overshoot and zero gratuitous spin. Every animation runs exclusively on GPU compositor properties (`transform`, `opacity`, and CSS `grid-template-rows` for accordions).

---

## 1. Timing & Easing Token Table

| Token | Value | Character | Assigned Interactions |
| :--- | :--- | :--- | :--- |
| `--duration-fast` | `180ms` | Immediate architectural settle | Primary/outline button polarity swap, input underline focus, swatch selection |
| `--duration-base` | `320ms` | Measured tactile reveal | Disclosure accordions, filter state updates, badge entrance |
| `--duration-drawer` | `380ms` | Weighted silk slide | Right-edge `<SlideOverBagDrawer />` and mobile menu entry |
| `--duration-slow` | `620ms` | Serene gallery unveil | `<ScrollReveal />` editorial curtain reveals on scroll |
| `--duration-zoom` | `700ms` | Optical lens creep | `4:5` packshot tile subtle hover scale (`1.00 -> 1.035`) |
| `--ease-silk` | `cubic-bezier(0.28, 0.11, 0.32, 1)` | Smooth frictionless glide | Packshot optical zoom, underline hairline draw, lookbook crossfade |
| `--ease-curtain` | `cubic-bezier(0.22, 1, 0.36, 1)` | Architectural exponential deceleration | Scroll-triggered curtain unveils (`editorial-curtain-reveal`) |
| `--ease-drawer` | `cubic-bezier(0.6, 0, 0.1, 1)` | Crisp release into calm stop | Slide-over bag drawer (`drawer-silk-slide`) |
| `--ease-settle` | `cubic-bezier(0.25, 0.1, 0.3, 1)` | Neutral calm transition | Button opacity feedback and ambient plinth skeleton pulse |

---

## 2. Five Signature Motion Profiles (`motionProfile`)

### 1. `editorial-curtain-reveal` (`.at-reveal` / `@keyframes atCurtainReveal`)
- **Behavior**: Content translates upward `16px` (`translate3d(0, 16px, 0) -> translate3d(0, 0, 0)`) while opacity rises `0 -> 1` over `620ms var(--ease-curtain)`.
- **Stagger Matrix**:
  - Hero campaign elements: `0ms` (eyebrow), `70ms` (`Cormorant Garamond` `<h1>`), `140ms` (subcopy + action).
  - Three-column packshot grid siblings: `60ms` column increment (`0ms`, `60ms`, `120ms` per row; cap total stagger at `240ms`).
  - Editorial monograph paragraphs & footers: `0ms`–`80ms` single block entrance.
- **Safety Rule**: For horizontal overflow rails (`overflow-x-auto`), always wrap the outer track in `<ScrollReveal>` rather than individual offscreen cards to the right.

### 2. `packshot-subtle-zoom` (`.at-packshot-tile` + `.at-packshot-media`)
- **Behavior**: Hovering or focusing inside `.at-packshot-tile` scales the interior `.at-packshot-media` (`overflow: hidden` parent) gently from `scale(1)` to `scale(1.035)` over `700ms var(--ease-silk)`.
- **Discipline**: Never lift the tile container with `translateY` or cast a hover drop shadow—motion stays wholly contained inside the sharp `0px` photographic aperture.

### 3. `drawer-silk-slide` (`.at-drawer-enter` / `@keyframes atDrawerSlide`)
- **Behavior**: Right-aligned `<SlideOverBagDrawer />` enters from `translate3d(100%, 0, 0)` to `translate3d(0, 0, 0)` over `380ms var(--ease-drawer)` above a calm `var(--backdrop)` veil.
- **Keyboard Sync**: Pressing `Escape` immediately dismisses only the topmost active overlay (`e.stopPropagation()`) and returns keyboard focus to the opening trigger control.

### 4. `underline-hairline-draw` (`.at-hairline-link` / `@keyframes atHairlineDraw`)
- **Behavior**: Navigation links, one-word editorial links (`DISCOVER`, `ARCHIVE`, `VIEW`), and active filter tabs reveal a `1px` `currentColor` underline scaling `scaleX(0) -> scaleX(1)` from `transform-origin: left center` over `260ms var(--ease-silk)`.
- **Active Persistence**: Setting `data-active="true"` locks the `1px` hairline at `scaleX(1)` so current route context remains unmistakable without pill fills.

### 5. `lookbook-crossfade` (`.at-lookbook-fade` / `@keyframes atLookbookFade`)
- **Behavior**: Switching edition colorway swatches, toggling Light/Dark gallery themes, or swapping detail angles crossfades cleanly (`opacity: 0 -> 1`, `420ms var(--ease-silk)`).
- **Ambient Skeletons**: Loading plinths use `.at-skeleton-plinth` (`@keyframes atPlinthPulse`, `opacity: 0.45 <-> 0.90` over `1.8s var(--ease-settle)` infinite) with zero harsh band sweeps.

---

## 3. Reduced Motion, Offscreen Pause & No-JS Policy

1. **`prefers-reduced-motion: reduce`**:
   - CSS media block disables all keyframe animations, transitions, hover zooms, and curtain transforms (`opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;`).
   - `templates/ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and resolves to visible immediately without observing scroll.
2. **Offscreen Ambient Animation Pause**:
   - Any section containing ambient `.at-skeleton-plinth` pulses attaches an `IntersectionObserver` setting `data-offscreen="true"` when outside the viewport (`[data-offscreen="true"] * { animation-play-state: paused !important; }`), eliminating offscreen GPU wakeups.
3. **No-JS & Hydration Visibility Guarantee**:
   - `.at-reveal` defaults to `opacity: 1; transform: none;` unless `html.js-ready` is applied by `ScrollReveal` on client mount.
   - `@media (scripting: none)` explicitly pins `.at-reveal` visible.
   - `ScrollReveal` performs an immediate bounding-rect check (`top < window.innerHeight - 24`), pairs `IntersectionObserver` with a passive `scroll` fallback listener, and disconnects after its first reveal so zero elements ever stall at `opacity: 0`.
