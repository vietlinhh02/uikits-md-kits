# MOTION.md — Whiteboard — Infinite Canvas (v2.2.0)

Whiteboard motion captures the tactile snap of pinning sticky notes onto a sunlit studio wall—snappy spring entrance, smooth connector drawing, strictly GPU-composited (`transform`, `opacity`, `stroke-dashoffset`), and completely still under `prefers-reduced-motion: reduce`.

---

## 1. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--wb-ease-spring` | `cubic-bezier(0.24, 1.38, 0.44, 1)` | Sticky note placement tilt, `+1` vote pop, floating dock mount |
| `--wb-ease-glide` (`--ease-out`) | `cubic-bezier(0.22, 1, 0.36, 1)` | Connector curve draw, drawer slide, scroll reveal |
| `--wb-ease-snap` | `cubic-bezier(0.16, 1, 0.3, 1)` | Zoom step settle (`75%`/`100%`/`125%`), tool toggle, Select open |
| `--duration-fast` | `150ms` | Zoom switch, tool select, vote increment |
| `--duration-base` | `240ms` | Sticky note tilt entrance, floating toolbar reveal |
| `--duration-slow` | `420ms` | Below-fold section reveal |

---

## 2. Signature Motion Profile

1. **`sticky-note-tilt` (`@keyframes wbStickyNoteTilt`)**: Newly added sticky notes enter from `translate3d(0, 10px, 0) rotate(-1.8deg) scale(0.96)` to rest in `240ms` using `--wb-ease-spring`. Hover lifts `-3px` with a subtle `-0.6deg` tilt.
2. **`tool-dock-spring` (`@keyframes wbToolDockSpring`)**: Floating tool dock settles cleanly into place over `240ms`.
3. **`connector-curve-draw` (`@keyframes wbConnectorCurveDraw`)**: Studio cobalt SVG Bezier connectors draw along `stroke-dashoffset: 220 -> 0` over `640ms` on mount.
4. **`cursor-tag-glide` (`@keyframes wbCursorTagGlide`)**: Ambient collaborator presence tag gently drifts `10px, -6px` over `5.2s ease-in-out infinite`, paused automatically whenever `[data-offscreen="true"]`.
5. **`zoom-panel-settle` (`@keyframes wbZoomPanelSettle`)**: Changing canvas zoom (`75%`, `100%`, `125%`) settles cleanly over `150ms`.

---

## 3. Stagger Matrix

| Group | Step Delay | Max Cap | Rule |
| :--- | :--- | :--- | :--- |
| Hero copy -> CTA -> interactive board stage | `50ms` | `150ms` | Above-fold hero renders immediately visible |
| Sticky cluster cards (grid) | `45ms` | `180ms` | Wrap cluster container in `<ScrollReveal>` |
| Horizontal template rails (`overflow-x-auto`) | `0ms` | `0ms` | Wrap outer rail only—never individual cards |

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **`prefers-reduced-motion: reduce`**: Cancels all `@keyframes` including `wbCursorTagGlide`, sticky hover tilt, and connector draws; keeps all `.wb-reveal` nodes visible at `opacity: 1`.
- **Offscreen Pause**: `IntersectionObserver` sets `data-offscreen="true"` on the preview root when scrolled out of view; `tokens.css` pauses every animation via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **No-JS Visibility**: Progressive `html.js-ready .wb-reveal` + `@media (scripting: none)` guarantees every element remains visible without JavaScript.
