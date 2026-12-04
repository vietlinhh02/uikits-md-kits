# EVALS.md — Automated & Visual Evaluation Assertions for `uikit-vault` (v2.2.0)

AI coding agents and QA pipelines building trading or custody UIs with **Vault — Crypto Exchange** MUST pass all 6 evaluation assertions below before completing delivery.

---

## Eval 1 — Bullion-Gold AAA Dark-Ink Lock & Dual-Mode Contrast

- **Assertion**: Every element styled with `var(--primary)` (`#f0b90b` dark / `#c99400` light) as its background MUST resolve computed text color to `#0b0e11` (`rgb(11, 14, 17)`), achieving `10.74:1` dark and `7.11:1` light WCAG AAA contrast. In Light mode, zero body or link text may render raw `#f0b90b` over `#ffffff` or `#fafafa` (use `var(--vt-gold-ink)` `#8a6400`, `5.38:1` AA).
- **Verification**: Inspect computed `backgroundColor` and `color` across `[data-theme="dark"]` and `[data-theme="light"]` snapshots for every primary button, VIP badge, and gold link.

## Eval 2 — Zero Hardcoded Hexes & Instant Dark/Light Parity

- **Assertion**: Every TSX template and application component MUST consume semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--border)`, `var(--vt-bid)`, `var(--vt-ask)`, `var(--vt-*)`) with ZERO hardcoded `#hex` strings inside JSX `className` or `style` props. Toggling `data-theme="light"` switches canvas from `#0b0e11` to `#fafafa` and modules from `#161a1e` to `#ffffff` with zero unreadable panels.
- **Verification**: Regex check for `#[0-9a-fA-F]{3,8}` across `.tsx` files returns `0` hits; visual diff confirms complete surface inversion.

## Eval 3 — Crisp 4px Geometry & CLI Anti-Vibecode Zero-Error Pass

- **Assertion**: Running `runCheck({ kitId: "vault", targetDir, registryDir })` (`packages/cli/lib/check.mjs`) MUST return `summary.errors === 0` and `summary.warnings === 0`. Zero banned classes (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, `bg-black`, `text-black`, generic indigo/purple/pink gradients) and zero placeholder media URLs exist anywhere in the codebase.
- **Verification**: Execute `runCheck` and assert `exitCode === 0` and `summary.errors === 0`.

## Eval 4 — Live Orderbook-to-Ticket Linkage & Keyboard Interactions

- **Assertion**: Interactive exchange controls MUST produce observable state and accessibility updates:
  1. Clicking any bid or ask row in `<OrderBookDepthPanel />` injects its exact price into `<SpotTradeTicket />`, recalculates estimated notional and fee, and triggers a `.vt-tick-flash` visual cue.
  2. Toggling precision (`0.1` / `1.0` / `10.0`) or book mode (`Both` / `Bids` / `Asks`) updates visible orderbook rows with `.vt-book-row` and `.vt-depth-bar` scaling.
  3. Switching `Buy`/`Sell` or `Limit`/`Market`/`Stop-Limit` updates ticket accent CTA (`.vt-btn-bid` / `.vt-btn-ask`), triggers `.vt-tab-shift`, and submitting a valid order displays a `.vt-fill-toast` receipt inside an `aria-live="polite"` region.
  4. Pressing `⌘K` / `Ctrl+K` opens `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` navigation, and pressing `Escape` closes only the topmost overlay while restoring focus.
- **Verification**: Automated browser interaction test or interactive DOM verification script.

## Eval 5 — Compositor-Only Motion, Offscreen Pause & No-JS Visibility

- **Assertion**: All 5 signature profiles (`depth-bar-scale`, `price-tick-flash`, `order-fill-toast`, `book-row-snap`, `ticket-tab-shift`) animate strictly via `transform` and `opacity` (never CSS `width` or `height` on orderbook depth bars). Under `prefers-reduced-motion: reduce`, computed `animationName` is `none`. With JavaScript disabled (`@media (scripting: none)`), every `.vt-reveal` section renders at `opacity: 1`.
- **Verification**: Inspect `tokens.css` rules and evaluate computed properties under emulated `reducedMotion: 'reduce'` and disabled scripting.

## Eval 6 — Tabular Alignment, Mobile Containment & Brand Hygiene

- **Assertion**:
  1. Every price tick, spread, size, fee, and balance resolves `fontVariantNumeric: "tabular-nums"` in `JetBrains Mono`.
  2. Viewport audits at `390×844` (mobile) and `1440×900` (desktop) confirm `scrollWidth <= innerWidth` (zero unintended horizontal overflow).
  3. Brand-safety grep across all 27 files finds ZERO third-party exchange/competitor names, trademarks, or external design-audit links.
- **Verification**: Automated layout + brand-safety grep exiting with 0 violations.
