# ACCESSIBILITY.md — Fintech Ledger WCAG 2.2 AA Contract (v2.0.0)

1. **Skip Link & Landmarks (All Pages)**: Every page—including standalone Marketing/Landing pages without `LedgerAppShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Active Navigation**: Current nav items carry `aria-current="page"`.
3. **Mobile Drawer & Modals**: Mobile drawer uses `role="dialog"`, `aria-modal="true"`, `Esc` close, backdrop click close, and restores focus to the menu toggle on close.
4. **Form & Currency Clarity**: All financial inputs bind `<label htmlFor>` + `aria-invalid` + `aria-describedby` inline error messages (`#ea2261` light / `#ff5c8d` dark).
5. **Focus & Reduced Motion**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#635bff` light / `#00d4ff` dark). Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Data-Viz Fallback**: `Sparkline` and revenue charts include descriptive `aria-label` attributes and a `<table className="sr-only">` summary.
