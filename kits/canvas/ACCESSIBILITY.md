# ACCESSIBILITY.md — Canvas — Multiplayer Studio WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First focusable item in `<StudioCanvasShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Active Navigation Semantics**: Current workspace view triggers set `aria-current="page"`.
3. **Drawer & Command Dialog**: Mobile nav drawer and `<CommandPalette />` expose `role="dialog"`, `aria-modal="true"`, and `Esc` close.
4. **Range Slider & Swatch Labels**: Inspector sliders (`gap`, `radius`) and swatch buttons carry accessible labels (`aria-label`) and display exact numeric values via `tabular-nums`.
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#0d99ff`) and supports `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Semantics**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
