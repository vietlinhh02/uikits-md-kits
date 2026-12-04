# CHECKLIST.md — Scuderia — Chiaroscuro Auto (v2.2.0)

Complete every verification item before shipping a build using `uikit-scuderia`:

- [ ] **Fonts Loaded**: `Cormorant Garamond` (weights 300–700), `Inter`, and `JetBrains Mono` loaded via `next/font/google` with CSS variables attached to `<html>`.
- [ ] **Dual Polarity Tokens Active**: `tokens.css` and `tokens/tailwind.css` imported; both Chiaroscuro Dark (`#0a0a0a`) and Gallery White (`#ffffff`) polarities render with zero hardcoded `#hex` utilities in template JSX.
- [ ] **0px Geometry Enforced**: Zero `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or heavy drop shadows (`shadow-xl`, `shadow-2xl`).
- [ ] **Extreme-Sparseness Crimson**: Racing crimson (`#d61f1f` dark / `#c41818` light with `#ffffff` ink) rationed strictly to primary CTAs, chapter rule sweeps, and active telemetry highlights.
- [ ] **Studio Hero Plate Verified**: `/media/scuderia-hero-heritage.webp` rendered via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio`, and dark readability scrim. Zero clipart vehicle `<svg>` drawings.
- [ ] **Sector Telemetry Integrity**: Labeled coordinate grid, `tabular-nums`, opaque `rx="0"` callout boxes, zero collisions, and offscreen animation pause via `IntersectionObserver`.
- [ ] **Keyboard & Nested Escape**: Skip link present, `Cmd/Ctrl+K` editorial index working, capture-phase `Escape` closes custom select before modal/drawer, visible crimson focus rings.
- [ ] **Settings Propagation**: Changing Polarity, Units (Metric/Imperial), Crimson Rules, or Default Paddock Category visibly updates target screens.
- [ ] **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` flattens all animations; `.sd-reveal` remains visible when JavaScript is absent.
- [ ] **Brand-Safety & CLI Gate**: Zero third-party trademarks or stock placeholder URLs; `npx uikits-md check scuderia --dir .` and `tsc --noEmit` return `0` errors.
