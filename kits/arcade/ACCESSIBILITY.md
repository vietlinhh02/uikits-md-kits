# ACCESSIBILITY.md — Arcade — Creator Commerce WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<CreatorStoreShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Ink Contrast Over Bright Accents**: ALWAYS render `#000000` ink over `#ff90e8` pink, `#ffc900` yellow, and `#f1f333` acid fills (`>= 9:1` AAA) — never white text on pink/yellow.
3. **Navigation & Modal Semantics**: Active nav buttons set `aria-current="page"`; mobile drawer and `<CommandPalette />` expose `role="dialog"`, `aria-modal="true"`, and `Esc` close.
4. **Search & Table Headers**: Search input pairs accessible placeholder + reset trigger; ledger table uses semantic `<thead>`/`<th>` cells.
5. **Focus Rings & Forced Colors**: `:focus-visible` applies a clear `2px solid var(--focus-ring)` outline (`#ff90e8`) and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Semantics**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
