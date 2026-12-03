# ACCESSIBILITY.md — Obsidian Precision WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks (All Pages)**: Every page—including standalone Marketing/Landing pages without `WorkspaceShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Active Navigation**: Current nav items carry `aria-current="page"`.
3. **Mobile Drawer & Command Palette**: Mobile drawer and `CommandPalette` use `role="dialog"`, `aria-modal="true"`, `Esc` close, backdrop click close, and restore focus to the trigger on close.
4. **Contrast**: Dark mode maintains >= 4.5:1 on `#f7f8f8` / `#8a8f98` against `#08090a` / `#0f1011`; Light mode maintains >= 4.5:1 on `#111214` / `#5c606b` against `#fafafa` / `#ffffff`.
5. **Focus & Reduced Motion**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#5e6ad2`). Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Data-Viz Fallback**: `Sparkline` and cycle charts include descriptive `aria-label` attributes and a `<table className="sr-only">` summary for full charts.
