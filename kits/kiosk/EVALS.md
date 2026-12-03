# EVALS.md — Kiosk — Commerce Platform Acceptance Suite (v2.1.0)

1. **Theme & Contrast Parity**: Render `<MerchantConsoleShell>`, `<StorefrontConversionCard>`, and `<MerchantOrderFulfillment>` across dark obsidian-teal (`#02090a`/`#061a1c`) and `[data-theme="light"]` (`#ffffff`/`#008060`).
2. **Express Checkout Flow**: Increment/decrement item quantity, test `KIOSK20` promo discount math, and trigger Express Pay confirmation.
3. **Merchant Order Fulfillment**: Filter `Unfulfilled`/`Ready`/`Shipped`, pick checkboxes, and click `Dispatch Labels`.
4. **Accessibility**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active tabs carry `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check kiosk --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
