# CHECKLIST.md — Coffeehouse — Craft Retail (v2.2.0)

Pre-flight verification checklist before shipping any `coffeehouse` build:

- [ ] **Manifest Integrity**: All `27` UTF-8 files exist and match `meta.json → files` 1:1 (zero binary assets listed in `meta.json`).
- [ ] **Machine Tokens Valid**: `tokens/tokens.json` (>= 55 leaf `$value` tokens), `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, Light + Dark modes), `tokens/tailwind.css`, and `tokens.css` parse cleanly.
- [ ] **Dual-Mode WCAG 2.2 AA Contrast**: Light oat-cream (`#f7f5f0` / `#1e3932` / `#00754a`) and Dark roasted-pine (`#111c19` / `#f4f1ea` / `#34d399` with `#0c1a16` ink) both exceed `4.5:1` body contrast.
- [ ] **Zero Cartoon Coffee SVGs**: Hero banner embeds verified local `/media/coffeehouse-hero-pour.webp` (`fetchPriority="high"`, `object-fit: cover`, contrast scrim, `CLS === 0`).
- [ ] **Zero Hardcoded Hex in Templates**: All 7 templates in `templates/` use CSS variables exclusively and pass `tsc --noEmit` with `0` errors.
- [ ] **CLI Anti-Vibecode Gate**: `uikits-md check coffeehouse` exits `0` with zero errors.
- [ ] **Brand-Safety Scan**: Zero mentions of third-party coffee chains, trademarks, or stock placeholder domains across every doc, token, and component.
- [ ] **Motion & Accessibility**: All 5 motion primitives implemented, offscreen pause connected via `data-offscreen="true"`, `prefers-reduced-motion: reduce` disables motion cleanly, and keyboard `⌘K` + nested `Escape` verified.
