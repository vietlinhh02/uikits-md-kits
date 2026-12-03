# EVALS.md — Estate — Real Estate & Property Acceptance Suite (v2.1.0)

1. **Theme & Contrast Parity**: Render `<PropertyPortalShell>`, `<PropertyListingFilterGrid>`, and `<MortgageCalculatorCard>` across Light (`#ffffff`/`#f7f7f7`) and `.dark` (`#0f1219`/`#181d29`).
2. **Property Filtering**: Filter `Rent` or `3+ Beds`, toggle bookmark hearts (`#ff385c`), trigger an empty query, and click `Clear Search Filters`.
3. **Mortgage Calculation**: Slide Home Price, select `25%` Down Payment and `15 yr` term, and verify dynamic monthly P&I + stacked bar recalculation.
4. **Accessibility**: Test `↑`/`↓`/`Enter`/`Esc` inside `<CommandPalette>` and `Esc` inside mobile drawer `role="dialog"`.
5. **CLI Gate**: `npx uikits-md check estate --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
