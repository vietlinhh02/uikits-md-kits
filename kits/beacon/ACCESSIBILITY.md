# ACCESSIBILITY.md — Glass Launcher WCAG 2.2 AA Contract (v2.0.0)

1. **Skip Link & Landmarks (All Pages)**: Every page MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Glass Contrast**: `.rc-glass` maintains >= 4.5:1 text contrast on `#ffffff` / `#a1a1aa` over `rgba(20, 21, 26, 0.78)` (dark) and `#111215` / `#52525b` over `rgba(255, 255, 255, 0.85)` (light).
3. **Keyboard & Launcher Nav**: `GlassLauncher` supports arrow-key / `Tab` filtering, `Esc` reset, and visible focus rings (`2px solid var(--focus-ring)`).
4. **Reduced Motion & Forced Colors**: Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
5. **Data-Viz Fallback**: `Sparkline` and telemetry charts include descriptive `aria-label` attributes and a `<table className="sr-only">` summary.
