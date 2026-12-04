# CHECKLIST.md — Monograph — Plain-Text DB (v2.2.0)

Complete every item before shipping any application or preview built with `uikit-monograph`:

- [ ] **Fonts Loaded**: `IBM Plex Mono` (`400`, `500`, `600`, `700`) imported via `next/font/google` (`--font-ibm-plex-mono`) and applied to `.mg-root`.
- [ ] **Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported with both Light (`#ffffff` / `#f5f5f4` / `#c2410c`) and Dark (`#101010` / `#191919` / `#fb923c`) themes verified.
- [ ] **Strict 0px Geometry**: Zero `rounded-md` / `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` classes or soft blurred shadows; orthogonal `1px` borders, double frames, and dotted rules used instead.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates rely 100% on CSS variables (`var(--...)`).
- [ ] **Hero Workbench Verified**: Interactive ASCII primary/replica topology renders with live node metrics, failover simulation, `tabular-nums`, and zero overlapping text.
- [ ] **Motion & Reduced Motion**: All 5 keyframes (`rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, `tab-underline-shift`) active, offscreen animations paused via `[data-offscreen="true"]`, `prefers-reduced-motion: reduce` verified, and content visible with JS disabled.
- [ ] **Keyboard & Settings**: Skip link works, `⌘K` palette and custom dropdown enforce capture-phase nested `Escape`, and Settings changes visibly affect target screens.
- [ ] **Responsive Drawer Clearance**: Zero header overlaps, zero clipped controls, and `0px` horizontal overflow at `390px`, `720px`, `960px`, `1080px`, and `1280px`.
- [ ] **Compliance Checks Passed**: `npx uikits-md check monograph --dir .` exits with `0` errors; `tsc --noEmit` exits `0`; brand-safety scan reports `0` third-party trademarks or stock placeholder URLs.
