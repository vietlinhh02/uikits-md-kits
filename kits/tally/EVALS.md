# EVALS.md — Automated & Visual Evaluation Assertions for `uikit-tally` (v2.2.0)

AI coding agents and QA pipelines implementing interfaces with **Tally — Corporate Spend** MUST pass all 6 assertions below before marking work complete.

---

## Eval 1 — Acid-Lime AAA Ink Lock & Contrast Compliance

- **Assertion**: Every element styled with `var(--primary)` (`#d9f018` light / `#e4f222` dark) as its background MUST resolve computed text color to `#0c0a08` (`rgb(12, 10, 8)`), achieving `>= 15.4:1` WCAG AAA contrast. Zero text elements may render `#d9f018` as foreground color on `#ffffff` or `#f4f2f0`.
- **Verification**: Inspect computed `backgroundColor` and `color` across Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) DOM snapshots for every primary button, featured tier badge, and approval action.

## Eval 2 — Zero Hardcoded Hexes & Full Dual-Theme Parity

- **Assertion**: All reusable TSX components under the target app and `registry/kits/tally/templates/*.tsx` MUST reference semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--border)`, `var(--tl-*)`) with zero hardcoded `#hex` colors inside JSX classNames or inline `style` objects. Toggling `data-theme="dark"` flips canvas from `#ffffff` to `#0e0e0d` and cards from `#f4f2f0` to `#181816` with zero washed-out white boxes.
- **Verification**: Regex scan across `.tsx` files for `#[0-9a-fA-F]{3,8}` returns `0` matches; visual screenshot diff between Light and Dark confirms full polarity swap.

## Eval 3 — Anti-Vibecode Geometry & Linter Zero-Error Pass

- **Assertion**: Running `runCheck({ kitId: "tally", targetDir, registryDir })` (`packages/cli/lib/check.mjs`) MUST return `summary.errors === 0` and `summary.warnings === 0`. Zero banned classes (`rounded-3xl`, `bg-black`, `text-black`, `bg-zinc-950`, `shadow-2xl`, indigo/purple/pink rainbow gradients) and zero external placeholder image hosts or empty mock-image text blocks exist anywhere in the project.
- **Verification**: Execute CLI check command and confirm `exitCode === 0`.

## Eval 4 — Live Interactive Spend & Card State Persistence

- **Assertion**: Interactive controls MUST produce observable DOM and accessibility updates:
  1. Filtering `<SpendPolicyLedger />` by `Pending`, `Approved`, or `Flagged` updates visible rows and triggers `.tl-ledger-row` snap.
  2. Clicking **Approve** on a pending transaction flips its `<StatusBadge />` to `Approved`, triggers `.tl-approval-pop`, increments the approved count, and announces the change in an `aria-live="polite"` region.
  3. Toggling **Freeze card** on `<VirtualCardWidget />` updates card status badge to `Frozen`, dims active limit bar, and adjusts button label to `Resume card`.
  4. Opening `<CommandPalette />` via `⌘K` / `Ctrl+K` supports `ArrowDown`/`ArrowUp`/`Enter`, and pressing `Escape` closes only the topmost overlay.
- **Verification**: Automated Playwright interaction test or interactive DOM verification script.

## Eval 5 — Motion Safety, Offscreen Pause & No-JS Visibility

- **Assertion**: All 5 motion profiles (`ledger-row-snap`, `policy-bar-fill`, `card-metallic-tilt`, `sheet-crisp-reveal`, `approval-check-pop`) animate compositor-only properties (`transform`, `opacity`). Under `prefers-reduced-motion: reduce`, computed `animationName` is `none` and `transitionDuration` is `0s`. With JS disabled (`@media (scripting: none)`), every `.tl-reveal` section renders at `opacity: 1`.
- **Verification**: Inspect `tokens.css` media rules and evaluate computed opacity with `emulateMedia({ reducedMotion: 'reduce' })` and `javaScriptEnabled: false`.

## Eval 6 — Tabular Precision, Responsive Layout & Brand Hygiene

- **Assertion**:
  1. Every currency value, APY, limit, and card number uses `tabular-nums` (`fontVariantNumeric === "tabular-nums"`).
  2. Viewport checks at `390×844` (mobile) and `1440×900` (desktop) confirm `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow).
  3. Brand-safety grep across all source files finds zero third-party competitor names, trademarks, or external design-dossier references.
- **Verification**: Automated layout + brand grep script returning 0 violations.
