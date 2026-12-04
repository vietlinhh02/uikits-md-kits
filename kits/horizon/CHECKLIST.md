# CHECKLIST.md — Horizon Pre-Flight Production Gate (v2.2.0)

Verify every item before marking a Horizon UI build complete:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f6f8` / `#0066cc`) and Dark (`#0b0d10` / `#151920` / `#38bdf8` with `#0b0d10` ink) themes toggle cleanly with zero leftover hex overrides.
- [ ] **Fonts Loaded**: `Space Grotesk` (display), `Inter` (body/UI), and `JetBrains Mono` (telemetry/firmware IDs) loaded via `next/font/google` and attached to root CSS variables.
- [ ] **Studio Media Verified**: `/media/horizon-hero-drone.webp` rendered via `<img>` with `fetchPriority="high"`, locked `aspect-ratio`, calibrated `--hz-scrim`, descriptive `alt`, and zero clipart hardware SVGs.
- [ ] **Motion & Reduced Motion**: `horizon-level-glide`, `tile-studio-lift`, `spec-bar-calibrate`, `pill-blue-press`, and `telemetry-pulse` implemented; offscreen ambient animations pause via `IntersectionObserver`; `@media (prefers-reduced-motion: reduce)` locks all elements visible with `0.01ms` transitions.
- [ ] **Tabular Precision**: Every currency total uses `.toLocaleString("en-US")`; every metric, bitrate, and duration applies `font-variant-numeric: tabular-nums`.
- [ ] **Accessibility & Keyboard**: Skip link present, `<main id="main-content">` connected, `Cmd/Ctrl+K` palette has `role="dialog" aria-modal="true"`, custom Select handles arrows/Home/End/Enter/Space and capture-phase `Escape`.
- [ ] **Container Responsiveness**: Preview/app header adapts cleanly at `<= 1160px` (2-row drawer layout) and `<= 520px` (compact mobile) with zero overlapping controls or horizontal scrollbars.
- [ ] **Brand Safety & Lint**: `runCheck` reports `0` errors; TypeScript `--noEmit` and ESLint pass with `0` errors; zero third-party trademarks or external placeholder URLs appear in any file.
