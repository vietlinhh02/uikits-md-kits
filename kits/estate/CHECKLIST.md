# CHECKLIST.md — Estate — Real Estate & Property Pre-Completion Gate (v2.1.0)

1. **Clean Palette & Twilight Search Contrast**: Confirm `#ffffff`/`#f7f7f7` listing surfaces, `#222222` ink, `#dddddd` hairlines, `#1e2340` twilight search/summary cards, and dark ink over `#00deb6` mint CTAs.
2. **Token-Driven Light & Dark Parity**: Confirm `<PropertyPortalShell />`, `<PropertyListingFilterGrid />`, `<MortgageCalculatorCard />`, and `<CommandPalette />` switch cleanly under `.dark` (`#0f1219`/`#181d29`).
3. **Property Discovery & Mortgage Tools**: Test `All`/`Buy`/`Rent` mode switches, bedroom dropdown, coral heart bookmarking, empty filter reset, and mortgage price/down-payment/APR calculations.
4. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K`, `↑`/`↓`/`Enter`, `Esc` dismissal, and `aria-current="page"`.
5. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.es-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
6. **Complete 4-State Views**: Verify Loading skeleton, Empty search CTA, and `#da1249` Error alert with Retry.
7. **Brand-Safe Copy**: Confirm `Estate`, `North Hill District`, `Harbor Quays`, and `example.com` without third-party real-estate or travel trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check estate --dir .` and `tsc --noEmit` cleanly with zero errors.
