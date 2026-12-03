# EVALS.md — Arcade — Creator Commerce Acceptance Suite (v2.1.0)

1. **Theme & Pop Contrast**: Toggle Light (`#ffffff`/`#f4f4f0` + black offset shadow) and `.dark` (`#141413`/`#1f1f1d` + `#ff90e8` offset shadow), ensuring `#000000` ink over bright pink/yellow buttons.
2. **Storefront Catalog**: Filter `Icons`/`Templates`/`Audio`, search empty -> click `Reset Filters`, and toggle `Buy Now` updating cart badge.
3. **Payout Ledger**: Switch `7d`/`30d`/`All` ranges, verify gross/10% fee/net recalculation, and click `Request Payout`.
4. **Accessibility**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active tabs carry `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check arcade --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
