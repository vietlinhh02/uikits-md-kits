# Erpgrid — Enterprise Suite — Quality & Automated Evaluation Assertions (v2.2.0)

Run all 6 evaluation assertions before accepting any generated Erpgrid application or preview:

## Eval 1 — Warm Neutral Ladder & `0.25rem` Application-Frame Lint Gate
- **Check**: Run `npx uikits-md check erpgrid --dir .` and inspect surface tokens.
- **Pass Criteria**: `summary.errors === 0`; zero occurrences of `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, `bg-black`, `bg-slate-900`, or vibecode gradients; Light canvas is `#f8f7f5` with `#ffffff` operational panels.

## Eval 2 — Flagship Hero Card Precision SVG & Zero Collision Audit
- **Check**: Inspect the Executive Finance & Supply Hero Card on `Home` across Light and Dark modes and switch active entities (`Consolidated`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`).
- **Pass Criteria**: Specular hairline framing is present, entity buttons dynamically update radial Close-Readiness gauges and telemetry curves, every SVG annotation sits inside an opaque `rx="4"` pill with zero overlapping text/lines, and zero clipart `<svg>` factories/buildings exist.

## Eval 3 — Dual-Mode WCAG 2.2 AA/AAA Contrast & Token Parity
- **Check**: Switch between Warm Light (`[data-theme="light"]`) and Dark Charcoal (`[data-theme="dark"]`).
- **Pass Criteria**: All text pairs pass `>= 4.5:1` (`#1a1918` on `#f8f7f5` = `16.40:1`, `#ffffff` on `#0a6ed1` = `5.04:1`, `#ffffff` on `#c73828` = `5.22:1`, `#121211` on `#60a5fa` = `7.37:1`); zero hardcoded `#hex` fills exist inside reusable TSX templates.

## Eval 4 — Responsive Drawer Header & Zero Overflow Audit
- **Check**: Verify layout across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` container widths.
- **Pass Criteria**: `scrollWidth <= clientWidth` at every width; zero overlapping or clipped navigation links or action buttons; clean 2-row header reflow below `1160px`.

## Eval 5 — Live Procurement Workflow, Keyboard & Settings Propagation
- **Check**: Approve and Hold purchase orders on `Ledger`, create a new PO, verify `Home` KPIs and `Audits` update live. Test `⌘K` palette nested `Escape` and `ErpgridSelect` capture-phase `Escape`. In `Settings`, switch Row Density to `Compact`, toggle `Show GL Account Codes`, change `Default Entity`, save, and verify observable changes on `Ledger` and `Audits`.
- **Pass Criteria**: Every workflow control and saved setting visibly affects its target screens immediately.

## Eval 6 — Motion Safety, Offscreen Pause & Brand-Safety Hygiene
- **Check**: Verify `prefers-reduced-motion: reduce`, `@media (scripting: none)`, offscreen `[data-offscreen="true"]` pause rules, `.toLocaleString("en-US")` formatting, and brand-safety grep across all 31 kit + preview files.
- **Pass Criteria**: Zero banned third-party brand hits, zero external placeholder URLs, zero plain button resets without `:where()`, and `tsc --noEmit` exits `0`.
