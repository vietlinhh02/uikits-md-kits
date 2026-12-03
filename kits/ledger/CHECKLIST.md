# CHECKLIST.md — Ledger Fintech Studio Quality Gate

1. **Zero Pure Black `#000000` Ink**: Confirm headings/copy use `#0a2540` and `#425466`.
2. **Readable Hero Contrast Over Silk Ribbons**: Verify H1 and subcopy stay cleanly on `#ffffff` left clearance with crisp contrast (`>= 4.5:1`).
3. **Strict `tabular-nums` Financial Figures**: Confirm all currency amounts, counters, and usage bar metrics align vertically without layout jitter.
4. **Interactive Checkout & SDK Tabs**: Verify switching `Node` / `Python` / `cURL` tabs, copying snippets, selecting payment methods (`Card` / `Affirm`), and submitting checkout validation work cleanly.
5. **Mandatory Media & Logo Verification Gate**: Verify every product/hero visual slot renders a real `<img>` (`complete === true && naturalWidth > 0`), zero OAuth/wallet buttons use plain text characters (`"G"`, raw `"A"`, `"✳"`), and zero CSS gradient rectangles masquerade as missing product photos.
6. **App States & Zero Stuck Reveals**: Confirm Ready ledger, Loading skeleton, and Card-declined error state render properly and `.st-reveal` finishes cleanly on scroll.
7. **Responsive Mobile (`390x844`)**: Ledger table scrolls inside its wrapper with `0px` page overflow.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check ledger --dir .` and resolve all errors before marking the task complete.
