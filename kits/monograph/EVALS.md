# EVALS.md — Monograph — Plain-Text DB (v2.2.0)

Run all 6 verification gates whenever generating or modifying interfaces with `uikit-monograph`:

1. **Manifest & Machine Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary entries in `meta.json`.
   - Confirm `tokens/tokens.json` parses cleanly with `>= 55` leaf `$value` tokens and `tokens/figma-variables.json` exposes `schemaVersion: "1.0.0"` with `>= 18` Light/Dark variables.
2. **Strict `0px` Sharp Geometry & CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check monograph --dir .` and assert `summary.errors === 0`.
   - Assert zero occurrences of `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or vibecode indigo/purple/pink gradients in template code.
3. **Dual-Mode Token & Contrast Parity**:
   - Confirm `tokens.css` defines both Light (`:root`, `[data-theme="light"]`) and Dark (`[data-theme="dark"]`, `.dark`) blocks plus `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)`.
   - Assert zero hardcoded `#hex` literals in reusable `.tsx` template files and verify Light + Dark primary ink pairs achieve `>= 4.5:1` WCAG 2.2 AA (`#c2410c` on `#ffffff` = `5.18:1`; `#fb923c` with `#101010` = `8.88:1`).
4. **TypeScript & Icon Export Verification**:
   - Run `tsc --noEmit` across all 7 templates under `templates/*.tsx` with zero errors.
   - Verify every icon import originates strictly from `@phosphor-icons/react` using valid exported symbol names.
5. **Interactive Hero Workbench & Keyboard Escape Discipline**:
   - Verify `<AsciiTopologyCard />` node switching and failover simulation update QPS, lag, and active primary role live without SVG/text collisions.
   - Verify `<CommandPalette />` (`Cmd/Ctrl+K`) and custom `<Select />` dropdowns handle `ArrowUp`/`ArrowDown`/`Enter` and capture-phase nested `Escape` without closing parent overlays prematurely.
6. **Brand-Safety & Responsive Drawer Clearance**:
   - Confirm zero third-party vendor trademarks, zero external stock placeholder URLs, and zero horizontal overflow or header button overlap across `390px`, `720px`, `960px`, `1080px`, and `1440px`.
