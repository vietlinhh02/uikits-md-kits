# ACCESSIBILITY.md — Blitz — Browser Game Portal WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<GamePortalShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to games</a>` paired with `<main id="main-content">`.
2. **Dark-Ink Acid Accent Contrast**: ALWAYS render `#0f1a00` dark ink over `#c7ff5b` acid lime (`14.1:1` AAA) and `#0b0d14` dark ink over `#00e5ff` cyan (`12.9:1` AAA) — never white text on bright neon fills.
3. **Sidebar & Drawer Semantics**: Active category links set `aria-current="page"`; mobile navigation drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` close.
4. **Focus Management During Gameplay**: `⌘K` opens `<CommandPalette />` (`Esc` closes), and keyboard shortcuts yield cleanly when users focus text inputs or game canvases.
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#00e5ff`) and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Accessibility**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
