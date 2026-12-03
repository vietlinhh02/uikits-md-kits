# CHECKLIST.md — Kiosk — Commerce Platform Pre-Completion Gate (v2.1.0)

1. **Obsidian-Teal & Light Checkout Parity**: Confirm `#02090a`/`#061a1c` hero gradients (`290.7deg`) and `#ffffff`/`#f4f4f5` checkout cards bind cleanly to CSS variables.
2. **Mint-Emerald Button Contrast**: Confirm dark `#02090a` text on `#5fd5b6` buttons and `#ffffff` text on `#008060` buttons.
3. **Lightweight Display (`300`) & `tabular-nums`**: Verify `300`-weight tight-tracked display headings (`-0.02em`/`-0.03em`) and aligned currency totals/SKUs.
4. **Express Checkout & Order Queue**: Test quantity steppers, `KIOSK20` discount application, order filters (`Unfulfilled`/`Ready`/`Shipped`), and batch `Dispatch Labels`.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active links carry `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.kk-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty order queue, and `#ef4444` Payment Error alert with Retry.
8. **Brand-Safe Copy**: Confirm `Kiosk`, `Northstar Apparel`, `#KSK-4092`, and `example.com` without third-party commerce trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check kiosk --dir .` and `tsc --noEmit` cleanly with zero errors.
