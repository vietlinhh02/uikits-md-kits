# CHECKLIST.md — Modelhub — Open ML Registry Pre-Flight Verification Gate (v2.2.0)

Verify every item below before shipping any application or preview built with `uikit-modelhub`.

## 1. Tokens & Dual-Mode Polarity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly below `@import "tailwindcss";` in `globals.css`.
- [ ] Default `:root` / `[data-theme="light"]` renders pure white `#ffffff`, surface `#f7f8fa`, hairline `#e5e7eb`, jet ink `#111827`, and warm amber `#d97706` (paired with `#111827` dark ink or `#92400e` on `#fffbeb` washes).
- [ ] `[data-theme="dark"]` / `.dark` renders `#0c0e12` canvas, `#141820` surface, `#f3f4f6` ink, and `#f59e0b` luminous amber (`#0c0e12` ink).
- [ ] Zero hardcoded `#hex` colors or static palette classes (`bg-indigo-600`, `bg-purple-600`) exist inside reusable TSX templates.

## 2. Geometry & Typography
- [ ] Default cards, buttons, inputs, and chips use `0.375rem` (`6px`, `var(--radius)`); primary action buttons and CLI pull snippets use `var(--radius-pill)`.
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or neon rainbow gradients (`npx uikits-md check modelhub --dir .` exits with `0` errors).
- [ ] `Inter` (`400`, `500`, `600`, `700`) carries headings and body copy; `IBM Plex Mono` (`font-mono tabular-nums`) carries every repo slug, SHA-256 digest, CLI snippet, quantization tag, download count, and throughput metric.

## 3. Motion & Performance
- [ ] All 5 registered motion primitives (`repo-row-highlight`, `token-counter-tick`, `tab-rail-slide`, `badge-snap-in`, `terminal-pull-fade`) animate strictly `transform` and `opacity`.
- [ ] `.mh-stream-pulse` and `.mh-skeleton` pause automatically via `[data-offscreen="true"]` when scrolled out of view.
- [ ] `@media (prefers-reduced-motion: reduce)` disables transforms, slides, ticks, and pulses without hiding content.
- [ ] `.mh-reveal` renders visible when JavaScript or `IntersectionObserver` is unavailable (`@media (scripting: none)`).

## 4. Accessibility & Keyboard Ergonomics
- [ ] Skip link (`<a href="#main-content">Skip to catalog</a>`) is the first focusable DOM node.
- [ ] `:focus-visible` renders `2px solid var(--focus-ring)` with `2px` offset across every button, tab, filter chip, and input.
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` selects; nested `Escape` clears query before closing and restores trigger focus.
- [ ] Every status pill pairs semantic wash color with Phosphor iconography and text; `@media (forced-colors: active)` preserves borders and focus outlines.

## 5. Brand Safety & Build Hygiene
- [ ] All icons import strictly from `@phosphor-icons/react` with `aria-hidden="true"` on decorative icons and `aria-label` on icon-only controls.
- [ ] Zero third-party trademarks, competitor company names, or external stock placeholder URLs appear anywhere in copy, code, or metadata.
- [ ] `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse as valid JSON, and `tsc --noEmit` exits cleanly with `0` errors.
