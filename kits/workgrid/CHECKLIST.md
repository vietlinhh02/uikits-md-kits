# CHECKLIST.md — Workgrid — Multi-Status OS Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`400–800`) and `JetBrains Mono` (`400–600`) loaded via `next/font/google` and attached to root CSS variables.
- [ ] **Dual-Mode Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f6fa` / `#4f46e5`) and Dark (`#0f111c` / `#181b2b` / `#818cf8` with `#0f111c` ink) verified.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively (`var(--background)`, `var(--primary)`, `var(--wg-status-*)`).
- [ ] **Clickable Multi-Status Triage**: Status column cells cycle `Working -> Stuck -> Done -> Review` live with WCAG AA contrast and recalculate stacked group progress bars immediately.
- [ ] **Inline Add Item & Multi-View Toolbar**: Operators can switch views (`Table / Kanban / Timeline`) and append new items inline with validation.
- [ ] **Tabular Numerals & Locale Grouping**: Item IDs, budgets, sprint points, and completion percentages use `.wg-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **5 Motion Profiles & Safeguards**: `status-pill-flip`, `grid-row-insert`, `view-tab-glide`, `cell-focus-snap`, and `progress-bar-fill` implemented; `[data-offscreen="true"]` pauses repeating animations; `prefers-reduced-motion: reduce` and `@media (scripting: none)` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` opens Command Palette, custom Select stops `Escape` in capture phase.
- [ ] **Settings Affect Target Screens**: Saving `Show owner avatars`, `Compact row height`, and `Default status filter` visibly updates `Boards` and `Updates`.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check workgrid --dir .` returns `0` errors; zero third-party trademarks or external placeholder URLs anywhere.
