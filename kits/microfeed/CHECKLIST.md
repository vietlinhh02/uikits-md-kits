# CHECKLIST.md — Microfeed — Social Stream Pre-Flight Gate (v2.2.0)

Verify every item below before shipping a Microfeed interface or opening a preview to users.

## 1. Visual & Token Fidelity
- [ ] Light canvas is pure `#ffffff`, composer surface `#fafafa`, hairline dividers `1px solid #e5e5e5`, ink `#0a0a0a`, and verified highlights `#2563eb`.
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) transitions cleanly to `#101010` canvas, `#181818` surface, `#262626` hairlines, `#f5f5f5` ink, and inverted light primary pills (`#101010` text).
- [ ] Individual posts are hairline-separated inside one `640px` rail—never wrapped in separate drop-shadow cards.
- [ ] Zero hardcoded `#hex` values appear inside reusable `templates/*.tsx` components.
- [ ] All counts, timestamps, character budgets, and telemetry metrics use `font-mono tabular-nums` and `.toLocaleString("en-US")`.

## 2. Motion & Visual Craft
- [ ] All five signature motion profiles (`like-heart-pop`, `post-row-insert`, `repost-spin-snap`, `composer-sheet-rise`, `tab-underline-glide`) animate compositor-only `transform`/`opacity`.
- [ ] Above-the-fold hero content and feed rows are immediately visible without scroll triggers; `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` are verified.
- [ ] Ambient status pulses pause when scrolled offscreen via `[data-offscreen="true"]`.
- [ ] Hero telemetry SVG uses opaque rounded badge backdrops (`rx="4"`) with zero overlapping labels or line collisions.

## 3. Accessibility & Interactive Wiring
- [ ] Skip link to `#main-content` is the first focusable element; `:focus-visible` shows a crisp `2px` cobalt ring.
- [ ] Custom dropdowns support `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape`.
- [ ] `Cmd/Ctrl+K` command palette renders with `role="dialog" aria-modal="true"` and clean nested `Escape`.
- [ ] Settings controls (`Compact density`, `Timestamps`, `Dark mode`) produce observable changes on `Stream` and `Mentions`.

## 4. Verification Commands
- [ ] `npx uikits-md check microfeed --dir .` reports `0` errors.
- [ ] `tsc --noEmit` exits `0` on all templates and preview screens.
- [ ] ESLint reports `0` errors and `0` warnings.
- [ ] Brand-safety scan reports `0` third-party trademarks and `0` placeholder URLs across all files.
