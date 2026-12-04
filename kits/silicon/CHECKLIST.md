# CHECKLIST.md — Silicon Pre-Flight Verification Gate (v2.2.0)

Verify every item before marking a `uikit-silicon` build or pull request complete:

## 1. Tokens, Fonts & Geometry
- [ ] `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`), `Inter`, and `JetBrains_Mono` loaded via `next/font/google` and attached to root container.
- [ ] `tokens.css` imported with both dark carbon default (`:root, [data-theme="dark"], .dark`) and light paper (`[data-theme="light"], .light`) scopes intact.
- [ ] Sharp `0px–2px` geometry (`--radius: 0.125rem`) applied consistently; zero `rounded-lg` / `rounded-xl` / `rounded-2xl` / `rounded-3xl` / `shadow-xl`.
- [ ] Zero hardcoded `#hex` utilities in reusable templates (`templates/*.tsx`).

## 2. Contrast & Accessibility
- [ ] `#76b900` kinetic lime fills ALWAYS pair with `#0a0c0a` dark ink (`8.6:1` AAA); NEVER white text on `#76b900`.
- [ ] Light-mode `#4d7c0f` primary fills pair with `#ffffff` ink (`5.1:1` AA).
- [ ] Skip-to-content link is the first focusable element on the page.
- [ ] All custom dropdowns (`SiliconSelect`), inspector drawers, and `⌘K` Command Palette handle `Escape` cleanly without colliding with outer panels, and restore focus on close.
- [ ] Every `<img>` has a descriptive `alt` attribute and every benchmark chart exposes a `<table className="sr-only">` summary.

## 3. Media, Motion & Craft
- [ ] Hero hardware visual embeds `/media/silicon-hero-gpu.webp` with `fetchPriority="high"`, locked `aspect-ratio`, and calibrated dark scrim (`CLS === 0`).
- [ ] All five motion primitives (`benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, `tab-block-shift`) implemented with `@media (prefers-reduced-motion: reduce)`, `[data-offscreen="true"]` pause, and `@media (scripting: none)` safety.
- [ ] All icons imported exclusively from `@phosphor-icons/react`.
- [ ] All large numbers formatted with `.toLocaleString("en-US")` in `font-mono tabular-nums`.

## 4. Brand Safety & Automated Gates
- [ ] Zero third-party semiconductor trademarks, borrowed benchmarks, or external stock placeholder URLs anywhere in code or docs.
- [ ] `npx uikits-md check silicon --dir .` returns `0` errors.
- [ ] TypeScript (`tsc --noEmit`) and ESLint report `0` errors.
- [ ] Verified clean zero-overflow layout at `390px`, `768px`, and `1440px`.
