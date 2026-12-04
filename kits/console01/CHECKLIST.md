# CHECKLIST.md — Console01 — Y2K Chrome Web (v2.2.0)

Pre-flight release gate for `console01`:

- [ ] **Manifest Integrity**: All `27` UTF-8 files exist and match `meta.json → files` 1:1 (zero binary assets listed in `meta.json`).
- [ ] **Machine Tokens Valid**: `tokens/tokens.json` (>= 55 leaf `$value` tokens), `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, Light + Dark modes), `tokens/tailwind.css`, and `tokens.css` parse cleanly.
- [ ] **WCAG 2.2 AA / AAA Contrast**: Carbon Dark (`#151724` / `#f2f5ff` `15.8:1`, `#f59e0b` / `#120d00` `9.9:1`) and Brushed Chrome Light (`#dce1f2` / `#151724` `13.6:1`, `#b45309` / `#ffffff` `5.02:1`) verified.
- [ ] **Zero Hardcoded Hex in Templates**: All 7 TSX templates in `templates/` use CSS variables exclusively and pass `tsc --noEmit` with `0` errors.
- [ ] **Precision Circuit HUD**: Zero cartoon gamepad SVGs; opaque `rx="4"` hardware pills have generous separation from all PCB traces.
- [ ] **CLI Anti-Vibecode Gate**: `uikits-md check console01` returns `0` errors and `0` warnings.
- [ ] **Brand-Safety Scan**: Zero mentions of third-party console makers, copyrighted game brands, or external placeholder domains anywhere in docs, tokens, or code.
- [ ] **Motion & Keyboard Safety**: All 5 Y2K motion primitives implemented, offscreen pause active via `data-offscreen="true"`, `prefers-reduced-motion: reduce` disables motion cleanly, and `⌘K` + nested `Escape` verified.
