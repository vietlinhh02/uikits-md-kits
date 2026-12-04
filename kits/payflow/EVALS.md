# Payflow — Agent Verification & Eval Gates (v2.2.0)

Run all 6 verification gates before certifying any Payflow build or release.

---

## Eval 1: Exact Registry & Machine Token Integrity
- Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary files referenced.
- Verify `tokens/tokens.json` parses cleanly with `>= 55` W3C DTCG leaf `$value` entries.
- Verify `tokens/figma-variables.json` declares `"schemaVersion": "1.0.0"`, `"modes": ["Light", "Dark"]`, and `18–22` dual-mode variables.

## Eval 2: Dual-Mode WCAG 2.2 AA Contrast & Monochrome Capsule Discipline
- Confirm Light warm cream (`#faf7f2` / `#ffffff` / `#111111`) and Dark espresso (`#121110` / `#1d1b19` / `#faf7f2`) both pass `>= 4.5:1` across body text, muted labels, and primary capsule CTAs.
- Confirm vermilion `#ea580c` and dark amber `#f59e0b` fills pair strictly with dark ink (`#111111` / `#121110`, `>= 5.3:1 AA` / `8.78:1 AAA`), and colored orange text uses `#c2410c` (`4.85:1 AA` on cream) or `#fb923c` (`7.59:1 AAA` on dark card).

## Eval 3: Zero Hardcoded `#hex`, Zero Vibecode Gradients & Zero Clipart
- Run `npx uikits-md check payflow --dir <target>` and assert `errors === 0`.
- Confirm all 7 TSX templates in `templates/` contain zero hardcoded `#hex` literals and use `@phosphor-icons/react` exclusively.
- Confirm zero cartoon `<svg>` clipart and zero external stock placeholder URLs.

## Eval 4: Strict TypeScript & Live Interactive Workflow
- Compile all 7 templates under strict TypeScript (`tsc --noEmit`) with `0` errors.
- Verify interactive card fan selection + instant freeze toggle, peer-to-peer send & group bill-split per-person calculation, instant fee preview toggle, searchable receipt filter + drawer, and USD/EUR settings propagation.

## Eval 5: Keyboard, Nested Escape & Reduced-Motion Compliance
- Verify skip link (`#main-content`), custom `<PayflowSelect>` arrow/Home/End/Enter navigation, and capture-phase `Escape` stopping propagation before modals/drawers.
- Verify `⌘K` Command Palette clears active query on first `Escape` and closes on second `Escape`.
- Verify `prefers-reduced-motion: reduce` disables all animations while keeping every surface visible.

## Eval 6: Responsive Container & Drawer Layout Clearance
- Verify `0px` horizontal overflow and zero header overlap at `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` container widths inside both full-tab and 50% slide-over drawer viewports.
