# EVALS.md — Bedrock — Carbon Infra (v2.2.0)

Run all 6 automated and visual evaluation gates on any interface built with `uikit-bedrock`:

1. **Manifest & Machine Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary paths in `meta.json`.
   - Confirm `tokens/tokens.json` parses cleanly with `>= 55` leaf `$value` tokens and `tokens/figma-variables.json` exposes `schemaVersion: "1.0.0"` with `>= 18` Light/Dark variables.
2. **Strict `0px` Sharp Geometry & CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check bedrock --dir .` and assert `summary.errors === 0`.
   - Assert zero occurrences of `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or indigo/purple/pink vibecode gradients in template code.
3. **Dual-Mode Token & Contrast Parity**:
   - Confirm `tokens.css` defines Light (`:root`, `[data-theme="light"]`) and Dark Carbon (`[data-theme="dark"]`, `.dark`) variables plus `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)`.
   - Assert zero hardcoded `#hex` literals in reusable `.tsx` template files and verify primary contrast ratios (`#ffffff` on `#0f62fe` = `4.82:1 AA`; `#161616` on `#4589ff` = `5.39:1 AA`).
4. **TypeScript & Icon Export Verification**:
   - Run `tsc --noEmit` across all 7 templates under `templates/*.tsx` with zero errors.
   - Verify all icon imports come strictly from `@phosphor-icons/react` using valid exports.
5. **Interactive Plan Diff, Drift Check & Capture-Phase Escape**:
   - Verify `<StatePlanDiffPanel />` updates plan counters (`+4 add / ~2 change / -0 destroy`) live when clicking **Approve Plan** or **Run Drift Check** with zero SVG label collisions.
   - Verify `<CommandPalette />` (`Cmd/Ctrl+K`) and custom provider `<Select />` enforce capture-phase nested `Escape` without dismissing parent containers prematurely.
6. **Brand-Safety & Responsive Drawer Clearance**:
   - Confirm zero third-party vendor trademarks (zero mentions of legacy IaC or cloud brands), zero external stock placeholder URLs, and zero horizontal overflow or header overlap across `390px`, `720px`, `960px`, `1080px`, and `1280px`.
