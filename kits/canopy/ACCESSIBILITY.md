# ACCESSIBILITY.md — Forest Technical WCAG 2.2 AA Contract (v2.0.0)

1. **Skip Link & Landmarks (All Pages)**: Every page—including standalone Marketing/Landing pages that do not use `AppShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Active Navigation**: Current nav items carry `aria-current="page"`.
3. **Mobile Drawer & Modals**: Mobile drawer uses `role="dialog"`, `aria-modal="true"`, `Esc` close, `Tab`/`Shift+Tab` focus trap, body scroll lock, and restores focus to the menu toggle on close.
4. **Typewriter Headings**: Never place `aria-label` on a bare `<span>`. `TypewriterHeading` renders `<span className="sr-only">` for screen readers and `aria-hidden="true"` on the animated visual layer.
5. **Focus & Contrast**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#118d4f` light / `#4dea9c` dark). Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Data-Viz Fallback**: `NodeGraph` nodes are keyboard-focusable (`tabIndex={0}`) and include a `<table className="sr-only">` summary.
