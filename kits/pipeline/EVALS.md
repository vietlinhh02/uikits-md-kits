# EVALS.md — Pipeline — Automation Studio (6 Verification Assertions, v2.2.0)

Run these 6 automated and visual assertions before approving any Pipeline implementation:

1. **Token & Semantic Purity (`lint-zero-hex`)**
   - *Command*: `npx uikits-md check pipeline --dir .`
   - *Pass Criteria*: `0` errors, `0` vibecode gradient tokens (`from-indigo-500`, `to-pink-500`), `0` banned radii (`rounded-3xl`), `0` hardcoded `#hex` fills in reusable templates, and `0` placeholder media URLs.
2. **Dual-Mode WCAG 2.2 AA Contrast (`contrast-audit`)**
   - *Check*: Verify Light (`#201e1a` on `#fffdf9` >= 16:1, `#ffffff` on `#d94300` >= 4.5:1) and Dark (`#faf7f2` on `#141210` >= 17:1, `#141210` on `#fb923c` >= 8.5:1) contrast pairs across buttons, badges, inputs, and disabled step cards.
3. **Live Workflow Causality (`interactive-test-run`)**
   - *Check*: Toggling step 2 (`Enrich`) off dims the step card, switches its connector to dashed, and reduces total calculated latency. Clicking `Run Test` executes enabled steps in sequence and appends a new traceable run entry into `History`.
4. **Settings Propagation (`settings-live-effect`)**
   - *Check*: Changing `Show step latency (ms)`, `Auto-retry on HTTP 429`, or `Default History filter` in `Settings` and saving produces immediate, observable DOM changes in `Builder` and `History`, plus a visible `.pp-toast-rise` confirmation banner.
5. **Keyboard & Nested Escape Hierarchy (`keyboard-nested-esc`)**
   - *Check*: Open a custom Select dropdown (`Status filter`), press `ArrowDown` -> `Enter` -> re-open -> press `Escape`. Confirm the dropdown closes WITHOUT dismissing an open Command Palette or host slide-over drawer. Open `Cmd/Ctrl+K`, type a query, press `Escape` once (clears query), press `Escape` again (closes modal and restores trigger focus).
6. **Responsive Drawer & Hero Craft (`responsive-zero-overlap`)**
   - *Check*: Audit `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px` viewports: `0px` horizontal overflow (`scrollWidth <= innerWidth`), `0` overlapping or clipped header controls, `0` SVG text collisions inside workflow diagrams, and `prefers-reduced-motion: reduce` disables sweeps cleanly.
