# EVALS.md — Sportline — Athletic Retail (6 Verification Assertions, v2.2.0)

1. **Token & Anti-Vibecode Lint (`lint-zero-errors`)**
   - *Command*: `npx uikits-md check sportline --dir .`
   - *Pass Criteria*: `0` errors, `0` hardcoded `#hex` fills in reusable templates, `0` vibecode gradients or `rounded-3xl`, and `0` placeholder media URLs.
2. **Mandatory Studio Photography Hero (`studio-hero-media`)**
   - *Check*: Confirm `/media/sportline-hero-runner.webp` renders via `<img>` with `fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio` (`CLS === 0`), descriptive `alt`, and AAA dark contrast scrim (zero cartoon shoe SVGs).
3. **Interactive US/EU Size Grid & Bag Subtotal (`size-grid-and-bag`)**
   - *Check*: Selecting a size tile snaps cleanly and clicking `Add to Bag` updates header bag counter and slide-over bag subtotal formatted with `.toLocaleString("en-US")`.
4. **Settings Propagation (`settings-affect-targets`)**
   - *Check*: Switching `Size system` (`US` ↔ `EU`) or toggling `Show drop countdown badges` and `Dark mode` in `Settings` immediately updates `Drops`, `Releases`, and `Home`.
5. **Keyboard & Capture-Phase Escape (`keyboard-nested-esc`)**
   - *Check*: Custom Select captures `Escape` before parent modals/drawers; `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette with nested `Escape` restoring trigger focus.
6. **Responsive Drawer Header & Zero Overflow (`responsive-zero-overlap`)**
   - *Check*: `0px` horizontal overflow and `0` overlapping header controls across `390px`, `720px`, `900px`, `960px`, `1080px`, `1280px`, and `1440px`.
