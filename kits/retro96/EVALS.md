# Retro96 — Automated & Visual Evaluation Suite (v2.2.0)

Run all 6 evaluation assertions whenever generating, updating, or auditing an application using **Retro96 — 1996 Web Catalog**.

---

## Eval 1 — Strict `0px` Sharp Geometry Gate

- **Check**: Scan all `.tsx`, `.ts`, and `.css` files for banned radius utilities (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) and blur shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`).
- **Command**: `npx uikits-md check retro96 --dir .`
- **Pass Criteria**: `0` errors and `0` warnings; `lint.json` enforces `"geometry": "sharp"` and `"maxCornerRadiusRem": 0.125`.

## Eval 2 — Dual-Mode Token & Contrast Integrity

- **Check**: Verify `tokens.css` defines both Light (`:root`, `[data-theme="light"]`, `.light`) and CRT Dark (`[data-theme="dark"]`, `.dark`) modes, all 7 TSX templates contain `0` hardcoded `#hex` strings, and WCAG contrast meets `>= 4.5:1` everywhere (`>= 9.3:1` AAA on all four pastel ribbons in Light mode; `7.6:1` AAA on `#f87171` / `#141414` in Dark mode).
- **Pass Criteria**: Instant Light ↔ CRT Dark switch with zero unreadable controls or stuck white panels.

## Eval 3 — Brand-Safety & Anti-Clipart Hygiene

- **Check**: Run trademark/brand scan across all pack and preview files; inspect all `<svg>` elements to confirm zero cartoon hardware clipart polygons and zero SVG text overlaps.
- **Pass Criteria**: `0` third-party brand hits, `0` stock placeholder URLs, `0` colliding SVG text labels.

## Eval 4 — Responsive Container & Drawer Reflow

- **Check**: Inspect the rendered layout at `390px` (mobile), `720px` (narrow drawer), `960px` (wide drawer), and `1280px` (desktop).
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping header buttons or navigation links, and readable ribbon cards across every width.

## Eval 5 — Keyboard, Nested Escape & Live Settings Propagation

- **Check**: Open custom `<Retro96Select>`, navigate with `ArrowDown`/`ArrowUp`/`Home`/`End`, press `Escape` while inside a drawer/page; open `⌘K` palette and dismiss with `Escape`; toggle Settings (`Show NEW burst seals`, `Show black page frame`, `Default line`, `CRT Dark mode`) and verify visible updates on Home, Configure, and Catalog.
- **Pass Criteria**: Capture-phase `Escape` closes only the dropdown first; every saved setting produces an observable change on its target screen.

## Eval 6 — Reduced-Motion, No-JS & TypeScript Build Gate

- **Check**: Enable `prefers-reduced-motion: reduce` and verify all animations halt while content remains at `opacity: 1`; run `tsc --noEmit` and ESLint against all templates and preview components.
- **Pass Criteria**: `0` TypeScript errors, `0` ESLint errors/warnings, `100%` above-fold and below-fold content visibility with motion disabled.
