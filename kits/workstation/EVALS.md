# EVALS.md — Workstation Automated & Visual QA Assertions (v2.2.0)

Run all 6 assertions before releasing any UI built with `uikit-workstation`:

1. **Token & CLI Lint Integrity**: `npx uikits-md check workstation` completes with `0` errors; `tokens.css` defines Light and Dark modes plus `@media (prefers-reduced-motion: reduce)`.
2. **Zero Hardcoded Hex & Brand Safety**: Reusable templates under `templates/*.tsx` contain zero hardcoded `#hex` color literals, zero banned vibecode gradients, zero external stock placeholder URLs, and zero third-party trademarks.
3. **Studio Media & Zero Clipart Hardware**: Hero stage renders `/media/workstation-hero-rig.webp` via `<img>` with `fetchPriority="high"`, explicit `aspect-ratio`, `naturalWidth > 0`, `CLS === 0`, and directional scrim maintaining >= 4.5:1 text contrast.
4. **Live Configurator & Settings Propagation**: Switching silicon/RAM/storage/display tiers recalculates total price, wattage, SKU, and ship date synchronously; toggling `Currency` (`USD`/`EUR`) and `Show acoustic dBA` in Settings updates Configure and Orders visibly.
5. **Nested Keyboard Escape Order**: With a `WorkstationSelect` open inside Orders, pressing `Escape` closes the Select without closing a parent modal or preview drawer; `⌘K` opens `[aria-modal="true"]` palette and closes on `Escape`.
6. **Responsive Container Zero-Overlap**: At `390px`, `720px`, `960px`, and `1440px` container widths, the sticky storefront header wraps cleanly onto 2 rows below `1160px` with zero overlapping links, clipped buttons, or unintended horizontal page scroll.
