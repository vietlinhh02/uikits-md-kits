# EVALS.md — Microfeed — Social Stream Automated & Visual Assertions (v2.2.0)

Run these 6 evaluation suites whenever verifying a new application or live preview built with `uikit-microfeed`.

---

## Eval 1 — Token Integrity & Dual-Mode Parity
- **Assertion**: `tokens.css` defines both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) scopes, `tokens/tokens.json` contains `>= 55` W3C DTCG leaf `$value` tokens, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) exposes `18–22` variables across `["Light", "Dark"]`.
- **Pass Criteria**: Switching `data-theme="dark"` flips canvas `#ffffff -> #101010`, composer `#fafafa -> #181818`, hairline `#e5e5e5 -> #262626`, and primary CTA `#0a0a0a -> #f5f5f5` with zero hardcoded `#hex` leaks in `templates/*.tsx`.

## Eval 2 — Hairline Layout & Responsive Drawer Clearance
- **Assertion**: Centered reading rail stays `<= 640px` on desktop with `1px` post row dividers (`border-top`) and zero individual post drop shadows; sticky header adapts cleanly at `1160px`, `768px`, and `390px` container widths.
- **Pass Criteria**: `scrollWidth <= clientWidth` (`0px` horizontal overflow) at `390px`, `768px`, `960px`, and `1440px`, with zero overlapping header controls.

## Eval 3 — End-to-End Composer & Stream Interaction Loop
- **Assertion**: Typing a note into the Home composer and clicking `Publish` prepends a new hairline post row immediately and increments telemetry counters; toggling `Heart` and `Repost` updates counts and `aria-pressed`; submitting an inline reply appends to the post's reply list.
- **Pass Criteria**: Zero console errors, live DOM updates reflect exact formatted numbers, and empty submissions trigger a visible `role="alert"` message.

## Eval 4 — Keyboard, Select & Nested Escape Hygiene
- **Assertion**: `Cmd/Ctrl+K` opens `[role="dialog"][aria-modal="true"]`; custom `<MicrofeedSelect />` supports `ArrowDown`/`ArrowUp`/`Home`/`End`/`Enter`; pressing `Escape` while the Select menu is open closes ONLY the Select menu and leaves parent panels open.
- **Pass Criteria**: Capture-phase `Escape` stops propagation cleanly and restores focus to the triggering button.

## Eval 5 — Live Settings Propagation Across Target Screens
- **Assertion**: Changing `Compact hairline density`, `Timestamp format (relative/exact)`, or `Dark mode` on `Settings` and clicking `Save preferences` visibly updates `Stream` and `Mentions`.
- **Pass Criteria**: Post padding switches immediately (`10px` vs `14px`), timestamps flip between relative (`14m`) and exact (`14:22 UTC`), and theme tokens switch instantaneously.

## Eval 6 — CLI Check, TypeScript & Brand-Safety Cleanliness
- **Assertion**: `npx uikits-md check microfeed --dir .`, `tsc --noEmit`, ESLint, and brand-safety regex scans run cleanly across the skill pack and application code.
- **Pass Criteria**: `0` CLI errors, `0` TypeScript errors, `0` ESLint errors/warnings, `0` banned brand mentions, and `0` placeholder media URLs.
