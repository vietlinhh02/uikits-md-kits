# Showcase — Masonry Gallery — Pre-Flight Checklist (v2.2.0)

- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` loaded; Light (`#ffffff`) and Dark (`#0d0d12`) themes toggle cleanly without contrast breaks.
- [ ] **Zero Hardcoded UI Hexes**: All reusable template JSX binds colors strictly via CSS variables (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--accent)`, `var(--border)`).
- [ ] **Typography Loaded**: `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono` loaded via `next/font/google`; all counters and hex codes use `.sh-mono` (`tabular-nums`).
- [ ] **Glossy Ink Pills & Scarce Rose**: Primary CTAs use `#0d0c22` (Light) / `#f5f5f9` (Dark); rose-crimson (`#d92b6b` / `#f472b6`) reserved for search submit, active hearts/saves, and single editorial word accents.
- [ ] **Verified Studio Media**: Hero exhibition sculpture uses local `.webp` media (`fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`); zero cartoon SVG polygons for physical subjects; zero external placeholder URLs.
- [ ] **All 5 Motion Profiles Active**: `shot-card-lift`, `like-heart-bounce`, `filter-pill-slide`, `overlay-scrim-fade`, and `modal-scale-settle` active with `[data-offscreen="true"]` pause and `@media (prefers-reduced-motion: reduce)`.
- [ ] **Keyboard & Escape Priority**: `Cmd/Ctrl+K` palette, custom keyboard `Select` with capture-phase `Escape`, skip link to `#main-content`, and `ShotInspectorModal` focus restoration verified.
- [ ] **Settings Live Propagation**: Grid column toggle (`3-col`/`4-col`), palette dots toggle, and default category select observably update `Explore`.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check showcase --dir .` returns `0` errors and `tsc --noEmit` exits `0`.
