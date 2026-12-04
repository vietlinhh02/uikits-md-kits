# EVALS.md — Slidecraft — AI Decks (v2.2.0)

Six verifiable assertions for automated and visual agents auditing any application built with `uikit-slidecraft`.

---

## Eval 1 — Token & Manifest Integrity
- `meta.json` lists all 27 UTF-8 files 1:1 with zero binary paths, `version: "2.2.0"`, and `radius: "1rem"`.
- `tokens/tokens.json` contains `>= 55` leaf `$value` tokens; `tokens/figma-variables.json` declares `schemaVersion: "1.0.0"`, modes `["Light", "Dark"]`, and `18–22` variables.

## Eval 2 — WCAG 2.2 AA/AAA Contrast Compliance
- Every `#38bdf8` luminous sky surface in Dark mode uses `#081521` dark ink (`8.60:1` AAA); Light mode primary switches to `#0369a1` with `#ffffff` ink (`5.93:1` AA).
- All primary and muted body text achieves `>= 4.5:1` contrast in both Dark and Light themes.

## Eval 3 — Zero Hardcoded Colors & Clean TypeScript
- Zero `#hex` literals in `templates/*.tsx`; all styling flows through semantic `var(--*)` CSS custom properties.
- `tsc --noEmit` exits `0` across all 7 templates and `@phosphor-icons/react` imports.

## Eval 4 — CLI Anti-Vibecode Check
- `npx uikits-md check slidecraft --dir .` returns `errors === 0` (no `rounded-3xl`, no vibecode purple/pink gradients, no placeholder media patterns, reduced-motion CSS present).

## Eval 5 — Responsive Zero-Overlap Drawer & Viewport Audit
- At `390px`, `720px`, `960px`, `1160px`, and `1440px` container widths, header controls show `0` overlapping bounding boxes and `0px` unintended horizontal page overflow.

## Eval 6 — Interactive Workflow & Motion Verification
- Switching themes (`Twilight`, `Dawn`, `Nebula`, `Ice`), selecting slides in the 5-slide outline, editing a slide title live, filtering decks with keyboard `SlidecraftSelect`, opening `⌘K`, and saving Settings (`16:9`/`4:3`, speaker notes, Light Paper mode) produce immediate observable updates across target views.
- Ambient sky drift pauses under `[data-offscreen="true"]` and stops cleanly under `prefers-reduced-motion: reduce`.
