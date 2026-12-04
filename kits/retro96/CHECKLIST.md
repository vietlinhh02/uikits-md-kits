# Retro96 — Pre-Flight Verification Checklist (v2.2.0)

Complete every check before shipping any interface built with **Retro96 — 1996 Web Catalog**:

- [ ] **Exact 0px Geometry**: Every frame, ribbon card, button, input, select menu, table cell, and modal uses `0px` sharp corners (`rounded-none` / `var(--radius)`). Zero `rounded-md` through `rounded-3xl` classes exist.
- [ ] **Literal Black Page Frame**: `.r9-page-frame` (`8px` desktop / `4px` mobile) cleanly surrounds the catalog stage and responds to the user's frame preference toggle.
- [ ] **Pastel Ribbon Contrast**: `sage` (`#c8d3a8`), `salmon` (`#e09696`), `sky` (`#a9c4d6`), and `peach` (`#ebb084`) ribbon cards pair strictly with `#000000` ink in Light mode (`>= 9.3:1` AAA) and `#f4f4f0` ink on calibrated dark ribbon fills in CRT Dark mode.
- [ ] **Primary Crimson & Hypertext Blue**: Crimson (`#d61f2c` light / `#f87171` dark) is paired with `#ffffff` / `#141414` ink respectively; inline anchors use underlined `--r9-link` (`#0000cc` / `#8fb3ff`).
- [ ] **Zero Hardcoded Hex in TSX Templates**: All 7 templates in `templates/` use CSS custom properties exclusively.
- [ ] **Zero Clipart Hardware SVGs**: No primitive cartoon computer/CRT `<svg>` polygons; technical benchmark SVGs include labeled axes and opaque `0px` value boxes with zero text overlap.
- [ ] **Interactive Controls Connected**: Configurator hardware options recalculate live tabular totals (`.toLocaleString("en-US")`), Catalog search + custom keyboard `<Retro96Select>` filter SKUs, Spec modal opens/closes cleanly, and Settings visibly update Home, Configure, and Catalog.
- [ ] **Nested Escape & Keyboard Focus**: Custom select dropdown stops `Escape` in capture phase before enclosing dialogs; `Cmd/Ctrl+K` opens `<CommandPalette>`; skip link is first focusable element; `2px` focus rings are clearly visible.
- [ ] **Motion & Reduced-Motion**: `sticker-badge-pop`, `ribbon-row-snap`, `frame-border-flash`, `catalog-tab-shift`, and `<ScrollReveal>` animate cleanly, pause when `[data-offscreen="true"]`, remain visible without JS, and disable under `@media (prefers-reduced-motion: reduce)`.
- [ ] **Brand-Safety & Tooling Clean**: Zero third-party trademarks or stock placeholder URLs; `npx uikits-md check retro96 --dir .` returns `0` errors / `0` warnings; `tsc --noEmit` exits `0`.
