# CHECKLIST.md — Bedrock — Carbon Infra (v2.2.0)

Complete every item before shipping any application or preview built with `uikit-bedrock`:

- [ ] **Fonts Loaded**: `Inter` (`300`, `400`, `500`, `600`, `700`) and `IBM Plex Mono` (`400`, `500`, `600`, `700`) imported via `next/font/google` and bound to `.bd-root`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported with both Light Grid (`#ffffff` / `#f4f4f4` / `#0f62fe`) and Dark Carbon (`#161616` / `#262626` / `#4589ff` with `#161616` ink) verified.
- [ ] **Strict 0px Geometry**: Zero `rounded-md` / `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` classes or soft blurred card shadows; architectural `1px` hairlines and dark carbon panels used instead.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates rely 100% on semantic CSS variables (`var(--...)`).
- [ ] **Hero Plan Workbench Verified**: Dark carbon `+4 add / ~2 change / -0 destroy` Hero Card renders specular top hairline, animated plan bars, live Approve Plan / Drift Check state mutations, `tabular-nums`, and zero SVG text collisions.
- [ ] **Motion & Reduced Motion**: All 5 keyframes (`grid-tile-snap`, `plan-bar-expand`, `hairline-sweep`, `status-square-pulse`, `drawer-rigid-slide`) active, offscreen animations paused via `[data-offscreen="true"]`, `prefers-reduced-motion: reduce` verified, and content visible with JS disabled.
- [ ] **Keyboard & Settings**: Skip link works, `⌘K` palette and custom provider select enforce capture-phase nested `Escape`, and Settings changes visibly affect `Plans` and `State`.
- [ ] **Responsive Drawer Clearance**: Zero header overlaps, zero clipped controls, and `0px` horizontal overflow at `390px`, `720px`, `960px`, `1080px`, and `1280px`.
- [ ] **Compliance Checks Passed**: `npx uikits-md check bedrock --dir .` returns `0` errors; `tsc --noEmit` exits `0`; brand-safety scan reports `0` third-party trademarks or stock placeholder URLs.
