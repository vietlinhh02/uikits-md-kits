# CHECKLIST.md — Whiteboard — Infinite Canvas (v2.2.0)

Run this pre-flight verification checklist before shipping any Whiteboard UI surface:

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`--font-plus-jakarta-sans`) and `JetBrains Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported with both Light dot-grid (`#fbfbfa`) and Dark midnight (`#11121d`) scopes active.
- [ ] **Sunlit Yellow & Pastel Ink Verified**: Every `#ffd02f`, `#bff5e4`, `#ffd1cc`, and `#cde6ff` surface renders `#050038` ink (`>= 13.4:1` AAA).
- [ ] **Zero Hardcoded Hex in Templates**: Reusable TSX templates consume `var(--*)` variables exclusively.
- [ ] **Interactive Board Controls Active**: Add Sticky, color swatches, `+1` dot voting, tool dock switches, and `75%`/`100%`/`125%` zoom controls all update live state.
- [ ] **Keyboard & Nested Escape**: Skip link works; `Cmd+K` / `Ctrl+K` toggles Command Palette; custom `WhiteboardSelect` closes on `Escape` before parent dialogs/drawers.
- [ ] **Settings Propagate**: Toggling `Show dot grid`, `Show vote tallies`, `Default board filter`, or Dark mode updates Canvas and Boards live.
- [ ] **Motion & Reduced-Motion**: Spring/glide compositor keyframes, offscreen pause on ambient collaborator glides, and complete `prefers-reduced-motion: reduce` guard.
- [ ] **Zero Brand Leaks**: Zero third-party whiteboard trademarks or stock placeholder URLs anywhere across files.
- [ ] **Automated Gates Pass**: `npx uikits-md check whiteboard --dir .` (`0` errors) and `tsc --noEmit` (`0` errors).
