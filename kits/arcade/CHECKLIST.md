# CHECKLIST.md — Arcade — Creator Commerce Pre-Completion Gate (v2.1.0)

1. **Neo-Brutalist Contrast & Pop Swatches**: Confirm `#ffffff` / `#f4f4f0` surfaces, `2px` crisp borders, `4px 4px 0` offset shadows, and `#000000` text over `#ff90e8` / `#ffc900` / `#f1f333` fills.
2. **Token-Driven Light & Dark Parity**: Confirm `<CreatorStoreShell />`, `<BrutalistProductCard />`, and `<CreatorPayoutLedger />` switch cleanly under `.dark` (`#141413`/`#1f1f1d` + pink shadows).
3. **Typography & Tabular Pricing**: Verify `"ss04", "ss11"` OpenType styling and `font-mono tabular-nums` on all prices, fees, sales counts, and net payouts.
4. **Storefront & Ledger Interactivity**: Test category filters, live search empty state reset, `Buy Now` -> `In Bag` counter, `7d`/`30d`/`All` filter, and `Request Payout`.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active links carry `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.ar-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty search state, and `#dc341e` Error alert with Retry.
8. **Brand-Safe Copy**: Confirm zero third-party storefront trademarks (`Arcade`, `studio_north`, `example.com` only).

## Automated Verification Gate
- [ ] Run `npx uikits-md check arcade --dir .` and `tsc --noEmit` cleanly with zero errors.
