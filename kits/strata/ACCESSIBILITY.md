# ACCESSIBILITY.md — Strata — Database Studio WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Semantic Landmarks**: First child of `<DatabaseStudioShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Active Navigation Semantics**: Active workspace/studio buttons set `aria-current="page"`.
3. **Mobile Drawer & Command Dialog**: Uses `role="dialog"`, `aria-modal="true"`, and `Esc` keyboard dismissal.
4. **High-Contrast Emerald & Slate Rules**: Ensure primary buttons use `#ffffff` text on `#168053` (**5.0:1 AA**) in light mode and `#091811` text on `#3ecf8e` (**9.6:1 AAA**) in dark mode — never `#ffffff` on bright `#3ecf8e`.
5. **Focus Rings & Forced Colors**: `:focus-visible` uses `2px solid var(--focus-ring)` and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Chart & Table Accessibility**: `<Sparkline />` sets `role="img"` + `aria-label`; schema tables use semantic `<th>` headers.
