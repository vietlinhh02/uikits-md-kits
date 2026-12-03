# ACCESSIBILITY.md — Cipher — Developer API Craft WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Semantic Landmarks**: First element inside `<ApiConsoleShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Navigation Current State**: Active navigation items set `aria-current="page"`.
3. **Drawer & Modal Focus Discipline**: Mobile navigation drawer and `<CommandPalette />` implement `role="dialog"`, `aria-modal="true"`, and `Esc` close.
4. **High-Contrast Dark & Light Pairings**: Dark surfaces meet `>= 16:1` (`#f0f0f0` on `#000000` / `#141517`); status codes (`HTTP 200`, `HTTP 422`) pair color indicators with text labels + icons (`CheckCircle` / `WarningCircle`).
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#38bdf8` dark / `#0284c7` light) and supports `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Telemetry Sparkline**: `<Sparkline />` sets `role="img"` and descriptive `aria-label`.
