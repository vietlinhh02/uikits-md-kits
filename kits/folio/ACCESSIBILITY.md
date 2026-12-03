# ACCESSIBILITY.md — Folio — Block Workspace WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmark Structure**: Every page renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` first in DOM order paired with `<main id="main-content">`.
2. **Active Navigation State**: Active page/workspace tabs MUST set `aria-current="page"`.
3. **Mobile Drawer & Slash Popover Semantics**: Mobile drawer and `<CommandPalette />` use `role="dialog"`, `aria-modal="true"`, `Esc` dismissal, and backdrop close.
4. **Form & Editor Inputs**: Search fields, slash inputs, and auth forms pair accessible `<label>` / `aria-label` attributes with inline `#eb5757` (`#f87171` dark) validation alerts.
5. **Focus Visibility & Forced Colors**: `:focus-visible` renders a `2px solid var(--focus-ring)` outline (`#2383e2` light / `#4493f8` dark). Supports `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Data-Viz Accessibility**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`; database rollups pair visual board views with full semantic `<table>` structure.
