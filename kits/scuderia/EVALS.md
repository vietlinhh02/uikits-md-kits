# EVALS.md — Scuderia — Chiaroscuro Auto (v2.2.0)

Execute these 6 automated and visual assertions before approving any application styled with `uikit-scuderia`.

## Eval 1 — Zero-Radius Architectural Framing Gate
- **Check**: Run `npx uikits-md check scuderia --dir .` and inspect rendered `border-radius` across cards, buttons, selects, tables, and drawers.
- **Pass Criteria**: `0` CLI lint errors and `border-radius === "0px"` across all structural surfaces and buttons.

## Eval 2 — Sparse Racing Crimson & Polarity Contrast Audit
- **Check**: Switch between Chiaroscuro Dark (`#0a0a0a`) and Gallery White (`#ffffff`) and confirm zero hardcoded `#hex` utilities in template TSX.
- **Pass Criteria**: Primary crimson CTAs exceed WCAG AA (`5.3:1` dark `#d61f1f`, `5.9:1` light `#c41818` with `#ffffff` ink), and crimson occupies `< 8%` of viewport pixel area.

## Eval 3 — Bespoke Studio Photography & Zero Cartoon Vehicle SVGs
- **Check**: Verify hero image DOM and load state.
- **Pass Criteria**: Hero renders `<img src="/media/scuderia-hero-heritage.webp" fetchPriority="high" ...>` with `complete === true && naturalWidth > 0`, locked `aspect-ratio` (`CLS === 0`), calibrated scrim, and zero polygon car drawings.

## Eval 4 — Sector Telemetry SVG Collision & Offscreen Pause Audit
- **Check**: Switch era lap traces inside `TrackTelemetryCard` and scroll the telemetry section offscreen.
- **Pass Criteria**: Velocity trace, peak speed, and lap split update cleanly; opaque `rx="0"` pills have zero overlap with plotted curves or axes; offscreen scroll sets `data-offscreen="true"` pausing ambient pulse animations.

## Eval 5 — Drawer & Mobile Header Zero-Overlap Check
- **Check**: Inspect rendered layout across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` container widths.
- **Pass Criteria**: Zero horizontal overflow, zero colliding header controls, smooth 2-row drawer header below `1160px`, and tight masthead strip at `<= 520px`.

## Eval 6 — Nested Escape & Live Settings Propagation
- **Check**: Open `ScuderiaSelect` inside Paddock or Settings and press `Escape` once; then toggle Gallery White mode, Imperial units, and Crimson Chapter Rules in Settings and save.
- **Pass Criteria**: First `Escape` dismisses only the select popover and restores trigger focus; saved Settings immediately switch polarity, convert speeds/torque (`mph`, `lb-ft`, `lb`), and toggle crimson chapter rules across Editorial, Heritage, and Paddock.
