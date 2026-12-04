# CHECKLIST.md — Slidecraft — AI Decks (v2.2.0)

Run this pre-flight gate before shipping any Slidecraft UI surface:

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`--font-plus-jakarta-sans`) and `JetBrains Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; toggling `[data-theme="light"]` / `[data-theme="dark"]` updates canvas, cards, borders, and primary contrast cleanly.
- [ ] **Sky Primary Ink Verified**: Dark mode `#38bdf8` primary buttons and active pills use `#081521` ink (`8.60:1`); Light mode `#0369a1` uses `#ffffff` ink (`5.93:1`).
- [ ] **Zero Hardcoded Hex in Templates**: Reusable TSX files reference `var(--*)` tokens exclusively.
- [ ] **Interactive Deck Controls Live**: Slide outline selection, layout mode tabs (`Hero`, `Split Metrics`, `Timeline`, `Quote`), inline title editing, and 4 theme swatches all update live state.
- [ ] **Keyboard & Nested Escape**: Skip link works; `Cmd+K` / `Ctrl+K` toggles Command Palette; custom Select closes on `Escape` before closing parent dialogs/drawers.
- [ ] **Tabular Telemetry**: Slide counters (`01 / 05`), completion rates, dwell seconds, and `.toLocaleString("en-US")` metrics use `tabular-nums`.
- [ ] **Motion & Reduced-Motion**: GPU-only transforms/opacity, offscreen pause on ambient sky drift, immediate above-fold visibility, and full `prefers-reduced-motion: reduce` guard.
- [ ] **Zero Brand Leaks**: Zero third-party presentation software trademarks or stock placeholder URLs anywhere in docs or code.
- [ ] **Automated Gates Pass**: `npx uikits-md check slidecraft --dir .` (`0` errors) and `tsc --noEmit` (`0` errors).
