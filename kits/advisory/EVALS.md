# Advisory — Consulting Hub — Quality & Automated Evaluation Assertions (v2.2.0)

Run these 6 verification assertions before accepting any generated Advisory application or preview:

## Eval 1 — Strict `0px` Sharp Geometry Gate
- **Check**: Run `npx uikits-md check advisory --dir .` and inspect computed styles on buttons, report cards, inputs, dropdowns, and drawers.
- **Pass Criteria**: `summary.errors === 0`; zero occurrences of `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl`; computed `border-radius` is `0px` on all cards, CTAs, and drawers.

## Eval 2 — Bespoke Architectural Photography & Anti-Clipart Audit
- **Check**: Inspect the flagship Hero markup on Landing.
- **Pass Criteria**: Hero embeds `/media/advisory-hero-boardroom.webp` via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio` (`CLS === 0`), and `var(--av-scrim)` charcoal overlay. Zero `<svg>` clipart buildings or rooms exist anywhere in the DOM.

## Eval 3 — Dual-Mode WCAG 2.2 AA/AAA Contrast Parity
- **Check**: Toggle between Light default (`[data-theme="light"]`) and Dark Charcoal (`[data-theme="dark"]`).
- **Pass Criteria**: All text pairs pass `>= 4.5:1` (`#111315` on `#ffffff` = `18.62:1`, `#ffffff` on `#0d7a73` = `5.19:1`, `#f3f4f6` on `#0e1012` = `17.32:1`, `#0e1012` on `#2dd4bf` = `10.24:1`), and zero hardcoded `#hex` fills exist in reusable TSX templates.

## Eval 4 — Responsive Drawer Header & Zero Overflow Audit
- **Check**: Measure container widths at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- **Pass Criteria**: `scrollWidth <= clientWidth` at every breakpoint; zero overlapping or clipped header links/buttons; navigation cleanly transitions to a 2-row or menu layout below `1160px`.

## Eval 5 — Keyboard, Nested Escape & Live Settings Propagation
- **Check**: Open `⌘K` Command Palette, type a query, press `Escape` once (clears query), press `Escape` again (closes palette & restores focus). Open custom `AdvisorySelect`, navigate with `ArrowDown`, press `Escape` (closes dropdown without closing parent panel). Change Currency (`USD -> EUR`), Footnote Indices, and Default Practice Filter in `Settings`, save, and navigate to `Briefings`, `Research`, and `Engagements`.
- **Pass Criteria**: Every saved setting produces an immediate, observable change on its target screens.

## Eval 6 — Motion Safety, Offscreen Pause & Brand-Safety Hygiene
- **Check**: Verify `prefers-reduced-motion: reduce`, `@media (scripting: none)`, offscreen `[data-offscreen="true"]` pause rules, and grep all files against prohibited third-party trademarks and stock placeholder URLs.
- **Pass Criteria**: Zero banned brand matches, zero external placeholder URLs, zero unformatted large numbers, and TypeScript `--noEmit` exits `0`.
