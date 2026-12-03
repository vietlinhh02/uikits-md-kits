# ACCESSIBILITY.md — Stark Monochrome WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks (All Pages)**: Every page—including standalone Marketing/Landing pages without `DeploymentShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Active Navigation**: Current tab items carry `aria-current="page"`.
3. **Log Stream & Status Pills**: `DeployStatusPill` pairs color with explicit text labels (`Ready`, `Building`, `Error`) so status is never conveyed by color alone.
4. **Focus & Reduced Motion**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#0070f3` light / `#3291ff` dark). Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
5. **Data-Viz Fallback**: `Sparkline` and edge telemetry charts include descriptive `aria-label` attributes and a `<table className="sr-only">` summary.
