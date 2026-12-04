# EVALS.md — Whiteboard — Infinite Canvas (v2.2.0)

Six verifiable assertions for automated and visual agents auditing any application built with `uikit-whiteboard`.

---

## Eval 1 — Token & Manifest Integrity
- `meta.json` lists all 27 UTF-8 files 1:1 with zero binary paths, `version: "2.2.0"`, and `radius: "0.75rem"`.
- `tokens/tokens.json` contains `>= 55` leaf `$value` tokens; `tokens/figma-variables.json` declares `schemaVersion: "1.0.0"`, modes `["Light", "Dark"]`, and `18–22` variables.

## Eval 2 — WCAG 2.2 AA/AAA Contrast Compliance
- `#ffd02f` sunlit yellow and all four pastel sticky colors ALWAYS use `#050038` midnight-indigo ink (`>= 13.4:1` AAA).
- Light mode `#3b5bfd` cobalt primary uses `#ffffff` ink (`5.12:1` AA); Dark mode `#60a5fa` primary uses `#081226` ink (`7.34:1` AAA).

## Eval 3 — Zero Hardcoded Colors & Clean TypeScript
- Zero `#hex` literals in `templates/*.tsx`; all colors flow through `var(--*)` CSS custom properties.
- `tsc --noEmit` passes with `0` errors across all 7 templates and `@phosphor-icons/react` imports.

## Eval 4 — CLI Anti-Vibecode Check
- `npx uikits-md check whiteboard --dir .` returns `errors === 0` (no `rounded-3xl`, no vibecode gradients, no placeholders, reduced-motion CSS present).

## Eval 5 — Responsive Zero-Overlap Drawer & Viewport Audit
- At `390px`, `720px`, `960px`, `1160px`, and `1440px` container widths, header controls have `0` overlaps and `0px` horizontal overflow.

## Eval 6 — Interactive Workshop & Motion Verification
- Adding a sticky note, switching sticky color (`Yellow`/`Mint`/`Coral`/`Sky`), clicking `+1` vote chips, changing zoom (`75%`/`100%`/`125%`), filtering Boards via keyboard `WhiteboardSelect`, opening `⌘K`, and saving Settings (`Show dot grid`, `Show vote tallies`, `Default board filter`, Dark theme) all produce immediate visible changes.
- Collaborator presence glides pause under `[data-offscreen="true"]` and stop under `prefers-reduced-motion: reduce`.
