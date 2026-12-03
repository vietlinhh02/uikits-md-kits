# ACCESSIBILITY.md — Kiosk — Commerce Platform WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<MerchantConsoleShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Dark-Ink Mint Contrast**: ALWAYS use dark `#02090a` ink over `#5fd5b6` mint primary buttons (`10.2:1` AAA) — never white text over mint.
3. **Navigation, Checkboxes & Dialogs**: Active nav tabs set `aria-current="page"`; order selection checkboxes include `aria-label="Select order ..."`; mobile drawer and `<CommandPalette />` implement `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.
4. **Checkout & Quantity Accessibility**: Quantity `-`/`+` triggers include explicit `aria-label` attributes and `tabular-nums` currency alignment.
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Semantics**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
