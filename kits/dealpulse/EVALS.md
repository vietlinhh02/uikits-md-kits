# EVALS.md — Dealpulse — Community Deals (6 Verification Assertions, v2.2.0)

1. **Token & Anti-Vibecode Lint (`lint-zero-errors`)**
   - *Command*: `npx uikits-md check dealpulse --dir .`
   - *Pass Criteria*: `0` errors, `0` hardcoded `#hex` fills in reusable templates, `0` banned radii (`rounded-3xl`) or vibecode gradients, and `0` placeholder URLs.
2. **WCAG 2.2 AA Contrast Audit (`contrast-audit`)**
   - *Check*: Verify `#ffffff` on `#15803d` (`5.14:1 AA`) in Light mode, `#081a0e` on `#22c55e` (`8.9:1 AAA`) in Dark mode, and >= `5.0:1` across Hot crimson, Warm orange, and Cold cobalt temperature signals.
3. **Interactive Hot/Cold Voting & Post Deal (`vote-and-post-live`)**
   - *Check*: Clicking `Hot (+10°)` or `Cold (-10°)` updates temperature live with `.dp-vote-pop` and dynamically updates thermal badge polarity. Submitting the `Post Deal` modal validates `salePrice < msrp` and inserts a live card at the top of `Feed`.
4. **Settings Propagation (`settings-affect-targets`)**
   - *Check*: Saving `Sort Hottest/Newest`, `Hide expired deals`, or `Default category` in `Settings` visibly updates `Feed` and `Alerts` immediately.
5. **Keyboard & Capture-Phase Escape (`keyboard-nested-esc`)**
   - *Check*: Custom Select captures `Escape` before parent dialogs/drawers; `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette with nested `Escape` (clear query first, close second, restore focus).
6. **Responsive Drawer Header & Precision SVG (`responsive-zero-overlap`)**
   - *Check*: `0px` horizontal overflow and `0` overlapping header controls across `390px–1440px`, plus `0` colliding SVG text labels on the 30-day price curve.
