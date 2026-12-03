# CHECKLIST.md — Ledger Fintech Studio Quality Gate (v2.1.0)

1. **Zero Pure Black `#000000` Ink**: Confirm headings/copy use `#061b31` / `#0a2540` and `#50617a` (never `#000000`).
2. **4-Column Dashed Grid & Single-Voltage CTA**: Verify marketing sections sit inside `.st-grid-frame` with `1px dashed` rails and one primary filled CTA (`#533afd` or active vertical accent).
3. **Canvas Silk Ribbon Backdrop**: Verify `<MeshHeroBackdrop />` renders an animated `<canvas>` ribbon with `IntersectionObserver` pause, edge feather mask, and readable contrast (`>= 4.5:1`) under left typography.
4. **Token-Driven Light & Dark Parity**: Verify `<LedgerAppShell />`, `<BentoFlowCard />`, and `<SplitPricingCards />` read `var(--card)`, `var(--surface)`, `var(--border)`, and `var(--foreground)` cleanly under `[data-theme="dark"]` / `.dark`.
5. **Strict `tabular-nums` Financial Figures**: Confirm all currency amounts, rates (`2.9% + 30¢`), counters, and usage bar metrics align vertically without layout jitter.
6. **Interactive Checkout, Flow Cards & SDK Tabs**: Verify switching `Node` / `Python` / `cURL` tabs, copying snippets, `.st-arrow-cta` chevron slides, and `.st-dash-flow` SVG motion.
7. **Mandatory Media & Logo Verification Gate**: Verify every product/hero visual slot uses `@phosphor-icons/react`, clean multi-path `<svg>`, or verified `<img>` (`complete === true && naturalWidth > 0`)—zero text-letter fake logos or CSS gradient rectangles pretending to be photos.
8. **Responsive Mobile (`390x844`)**: Ledger table scrolls inside `.overflow-x-auto` with `0px` page overflow.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check ledger --dir .` and resolve all errors before marking the task complete.
