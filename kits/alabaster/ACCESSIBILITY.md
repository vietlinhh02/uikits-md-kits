# ACCESSIBILITY.md — Warm Alabaster WCAG 2.2 AA Contract (v2.0.0)

1. **Skip Link & Landmarks (All Pages)**: Every page—including standalone Marketing/Landing pages without `ChatArtifactShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element and `<main id="main-content">`.
2. **Reading Width & Contrast**: Long-form prose stays within `62ch`–`68ch` (`line-height: 1.65`) with >= 4.5:1 contrast on `#141413` / `#5e5d59` over `#faf9f5` (light) and `#f5f3ec` / `#a8a49b` over `#1a1917` (dark).
3. **Interactive Controls**: Artifact drawer toggle exposes `aria-expanded`; `PromptComposer` binds accessible labels and keyboard submit (`Enter` / `Shift+Enter`).
4. **Focus & Reduced Motion**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#d97757` light / `#e08868` dark). Honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
5. **Data-Viz Fallback**: `Sparkline` and evaluation charts include descriptive `aria-label` attributes and a `<table className="sr-only">` summary.
