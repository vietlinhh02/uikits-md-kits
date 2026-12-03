# ACCESSIBILITY.md — Aether Weightless Frontier WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks (All Pages)**: Every page MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Dual-Mode Ink Contrast**: Light mode `#121317` / `#45474d` over `#ffffff` / `#f8f9fc` and dark mode `#f8f9fc` / `#b2bbc5` over `#121317` / `#18191d` exceed 4.5:1 body contrast and 3:1 display contrast.
3. **Keyboard & ARIA Tabs**: `AgentSurfaceSwitcher` implements `role="tablist"` / `role="tab"` with `aria-selected` and ArrowLeft/ArrowRight focus support; `UseCaseFilterGrid` provides labeled checkboxes and live count announcements.
4. **Reduced Motion & Forced Colors**: `<OrbitalParticleCanvas />` detects `prefers-reduced-motion: reduce` and draws a calm static frame; CSS honors `@media (forced-colors: active)`.
5. **Data-Viz Fallback**: `<Sparkline />` and quota telemetry widgets include descriptive `aria-label` attributes and a `<table className="sr-only">` summary.
