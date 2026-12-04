# Bankline — Agent Verification & Eval Gates (v2.2.0)

Run all 6 verification gates before certifying any Bankline implementation or release.

---

## Eval 1: Exact Registry & Machine Token Integrity
- Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary files referenced.
- Verify `tokens/tokens.json` parses cleanly with `>= 55` W3C DTCG leaf `$value` entries.
- Verify `tokens/figma-variables.json` specifies `"schemaVersion": "1.0.0"`, `"modes": ["Light", "Dark"]`, and `18–22` dual-mode variables.

## Eval 2: Dual-Mode WCAG 2.2 AA Contrast & Two-Color Action Separation
- Confirm Light default (`#ffffff` / `#f3f6fa` / `#0f1c2e`) and Dark companion (`#0b111c` / `#131c2e` / `#f1f5f9`) both pass `>= 4.5:1` on body text, muted text, and CTA buttons.
- Confirm dark-mode `#60a5fa` primary and `#34d399` open-green CTAs pair with `#0b111c` dark text (`>= 7.4:1 AAA`).
- Confirm Forest Green (`.bk-btn-open`) appears strictly on account-opening/commit actions, never on generic navigation links.

## Eval 3: Zero Hardcoded `#hex`, Zero Vibecode Gradients & Zero Clipart
- Run `npx uikits-md check bankline --dir <target>` and assert `errors === 0`.
- Confirm all 7 TSX templates in `templates/` contain zero hardcoded `#hex` color literals and import icons exclusively from `@phosphor-icons/react`.
- Confirm zero cartoon `<svg>` clipart of physical buildings/cards/people and zero external stock placeholder URLs.

## Eval 4: Strict TypeScript & Live Interactive Workflow
- Compile all 7 templates under strict TypeScript (`tsc --noEmit`) with `0` errors.
- Verify interactive balance masking, currency switching (`USD`/`GBP`), APY slider calculation, transfer validation + live balance debit, statement search + dropdown filter, and receipt drawer focus restoration.

## Eval 5: Keyboard, Nested Escape & Reduced-Motion Compliance
- Verify skip link (`#main-content`), custom `<BanklineSelect>` arrow/Home/End/Enter navigation, and capture-phase `Escape` closing dropdowns before modals/drawers.
- Verify `⌘K` Command Palette clears query on first `Escape` and closes on second `Escape`.
- Verify `prefers-reduced-motion: reduce` disables all animations while preserving full visibility.

## Eval 6: Responsive Container & Drawer Layout Clearance
- Verify `0px` horizontal overflow and zero header overlap at `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` container widths inside both full-tab and 50% slide-over drawer viewports.
