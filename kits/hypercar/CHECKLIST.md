# CHECKLIST.md — Hypercar — Bespoke Cathedral (v2.2.0)

Complete every verification item before shipping a build using `uikit-hypercar`:

- [ ] **Fonts Loaded**: `Barlow Condensed` (weights 400–800), `Inter`, and `JetBrains Mono` loaded via `next/font/google` with CSS variables attached to `<html>`.
- [ ] **Dual-Mode Tokens Active**: `tokens.css` and `tokens/tailwind.css` imported; both Cinema-Black (`#050506`) and Limestone Gallery (`#f7f6f2`) modes render cleanly with zero hardcoded `#hex` classes in JSX.
- [ ] **0px Geometry Enforced**: Zero `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or heavy drop shadows (`shadow-xl`, `shadow-2xl`).
- [ ] **Champagne-Gold Contrast**: Primary `#d4af37` dark-mode buttons use `#050506` ink (`10.1:1` AAA); light-mode `#7c6112` buttons use `#ffffff` ink (`5.7:1` AA).
- [ ] **Studio Hero Plate Verified**: `/media/hypercar-hero-cathedral.webp` rendered via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio`, and dark readability scrim. Zero clipart vehicle `<svg>` drawings.
- [ ] **Telemetry SVG Integrity**: Coordinate grid, tabular figures, opaque `rx="0"` label backdrops, zero label collisions, and offscreen pause via `IntersectionObserver`.
- [ ] **Keyboard & Nested Escape**: Skip link present, `Cmd/Ctrl+K` palette functional, capture-phase `Escape` closes custom select before modal/drawer, visible focus rings on every interactive element.
- [ ] **Settings Propagation**: Changing units (Metric/Imperial), serial display, default series filter, or theme visibly updates target screens.
- [ ] **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` flattens all animations; `.hc-reveal` remains visible if JavaScript is unavailable.
- [ ] **Brand-Safety & CLI Gate**: Zero third-party trademarks or stock placeholder URLs; `npx uikits-md check hypercar --dir .` and `tsc --noEmit` exit with `0` errors.
