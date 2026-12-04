# EVALS.md — Hypercar — Bespoke Cathedral (v2.2.0)

Run these 6 deterministic and visual assertions before approving any application built with `uikit-hypercar`.

## Eval 1 — Zero-Radius Monolithic Geometry Gate
- **Check**: Run `npx uikits-md check hypercar --dir .` and inspect rendered computed `border-radius` across buttons, cards, inputs, modals, and badges.
- **Pass Criteria**: `0` errors from `lint.json`, and `border-radius === "0px"` across all architectural containers and buttons.

## Eval 2 — Dual-Mode Token & Contrast Integrity
- **Check**: Toggle `[data-theme="dark"]` (Cinema Black) and `[data-theme="light"]` (Limestone Gallery) while verifying zero hardcoded `#hex` utilities in template TSX.
- **Pass Criteria**: Primary CTA maintains `>= 10.1:1` (`#050506` on `#d4af37`) in dark mode and `>= 5.7:1` (`#ffffff` on `#7c6112`) in light mode; body ink exceeds `17:1`.

## Eval 3 — Bespoke Studio Media & Zero Cartoon Vehicle SVGs
- **Check**: Inspect the hero stage DOM and network load state.
- **Pass Criteria**: Hero renders `<img src="/media/hypercar-hero-cathedral.webp" fetchPriority="high" ...>` with `complete === true && naturalWidth > 0`, locked `aspect-ratio` (`CLS === 0`), calibrated scrim, and zero vector-polygon car drawings.

## Eval 4 — Aerodynamic SVG Collision & Offscreen Pause Audit
- **Check**: Toggle `Vmax`, `Corsa`, and `Track` modes inside `AeroDownforcePanel` and scroll the panel offscreen.
- **Pass Criteria**: All curve paths and metric values update smoothly; opaque `rx="0"` label pills have zero overlap with plotted lines or axes; scrolling offscreen sets `data-offscreen="true"` pausing ambient animation.

## Eval 5 — Drawer & Mobile Header Zero-Overlap Check
- **Check**: Render at container widths `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping header controls, clean 2-row drawer header at `<= 1160px`, and compact wordmark/action strip at `<= 520px`.

## Eval 6 — Nested Escape & Live Settings Propagation
- **Check**: Open Command Palette or Provenance Drawer, open a custom `HypercarSelect`, press `Escape` once; then toggle Units (`Imperial`) and Theme (`Limestone`) in Settings and save.
- **Pass Criteria**: First `Escape` closes only the select dropdown and restores focus to its trigger; saved Settings immediately recalculate speeds/weights (`mph`, `lb`, `lbf`) and switch the theme across Home, Commission, and Registry.
