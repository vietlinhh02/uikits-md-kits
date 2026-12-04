# CHECKLIST.md — Newswire Pre-Flight Verification Gate (v2.2.0)

Verify every item before shipping any application built with `uikit-newswire`:

- [ ] **Fonts Loaded**: `Inter`, `Instrument Serif`, and `JetBrains Mono` are loaded and wired to `--font-sans`, `--font-display`, and `--font-mono`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` are imported directly after `@import "tailwindcss";` with both Light (`:root`) and Dark (`[data-theme="dark"]`, `.dark`) modes active.
- [ ] **Flat Broadsheet Surfaces**: Article cards and columns stay flat with `1px` hairlines (`--border`) and `2px` top ink rules (`--nw-rule-ink`)—no decorative drop shadows or `backdrop-blur-xl`.
- [ ] **Crimson Discipline**: Live crimson (`#c81e1e` light / `#ef4444` dark) appears exclusively on LIVE badges, breaking bands, and active timeline pulses.
- [ ] **Amber Section Markers**: Every major section opens with the `8px` warm amber eyebrow lockup (`.nw-section-eyebrow`), and filled amber badges always pair with `#111111` dark ink (`>= 5.9:1` AA).
- [ ] **Tabular Precision**: All UTC timestamps, bureau IDs, Most Read numerals (`01`–`05`), and reader counters use `.nw-tabular` and `.toLocaleString("en-US")`.
- [ ] **Hero Telemetry Craft**: Hero telemetry SVG uses labeled UTC gridlines, opaque rounded `<rect rx="4">` pill backdrops, zero overlapping text, and interactive desk filters—zero cartoon SVGs.
- [ ] **Keyboard & Skip Link**: Skip link targets `<main id="main-content">`, `Cmd/Ctrl+K` command search traps/restores focus, and custom `Select` handles capture-phase `Escape`.
- [ ] **Motion Safety**: Animations use compositor properties (`transform`, `opacity`), pause when `[data-offscreen="true"]`, honor `@media (prefers-reduced-motion: reduce)`, and remain visible with `@media (scripting: none)`.
- [ ] **Quality Gates**: `tsc --noEmit`, ESLint, `uikits-md check newswire`, and brand-safety scans all return `0` errors.
