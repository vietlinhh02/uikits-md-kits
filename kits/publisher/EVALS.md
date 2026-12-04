# EVALS.md — Publisher — Independent Press

Automated and visual verification assertions required before shipping any interface built with `uikit-publisher` v2.2.0.

## Eval 1 — Schema & Token Completeness
- `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse cleanly as valid UTF-8 JSON.
- `meta.json` lists all 27 UTF-8 files 1:1 with disk (zero binary files).
- `tokens/tokens.json` contains `>= 60` leaf `$value` tokens and `tokens/figma-variables.json` exports `schemaVersion: "1.0.0"` with `["Light", "Dark"]` modes and `>= 20` variables.

## Eval 2 — Dual-Mode CSS & Zero Hardcoded Hex in Templates
- `tokens.css` defines Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) palettes, `.js-ready` + `.pb-reveal.is-in`, `[data-offscreen="true"]` pauses, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)`.
- All 7 templates under `templates/` contain **0** hardcoded `#hex` color literals and pass strict `tsc --noEmit`.

## Eval 3 — WCAG 2.2 AA/AAA Contrast & Growth-Green Guardrail
- Light canvas `#ffffff` / ink `#15171a` measures `18.0:1` AAA; dark canvas `#111316` / ink `#f4f6f8` measures `17.4:1` AAA.
- Bright `#30cf43` NEVER appears as body text on `#ffffff`; light UI badges use `#15803d` with `#ffffff` (`5.14:1` AA) or `#14532d` on `#dcfce7` (`8.7:1` AAA).

## Eval 4 — Hero Card Craft & Zero SVG Text Collisions
- The Hero Revenue & Audience Telemetry Card mounts inside a specular-framed dark container (`inset 0 1px 0 rgba(255,255,255,0.14)`), responds live to Paid Member and Monthly Price sliders, formats all figures with `.toLocaleString("en-US")` and `tabular-nums`, and renders opaque `rx="4"` milestone pills with zero text-on-line overlaps.

## Eval 5 — Keyboard, Nested Escape & Live Settings Propagation
- Custom select closes on capture-phase `Escape` without closing outer drawers/modals.
- `Cmd/Ctrl+K` palette clears query on first `Escape` and closes on second `Escape`.
- Saving Settings visibly updates target screens (Sparklines visibility, Default issue access, Default tier filter, Dark studio theme).

## Eval 6 — Brand Safety & Anti-Vibecode Lint
- `uikits-md check publisher` reports `0` errors and `0` warnings.
- Strict brand-safety scan reports `0` third-party trademarks, `0` placeholder image URLs, and `0` banned classes (`rounded-3xl`, `bg-black`, rainbow gradients).
