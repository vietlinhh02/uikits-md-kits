# CHECKLIST.md — Spark Build Framework Pre-Flight Verification Gate (v2.2.0)

Verify every item below before declaring any `uikit-spark` landing showcase, benchmark workspace, module directory, or documentation portal complete.

---

## 1. Palette, Contrast & Typography (`DESIGN.md`)
- [ ] `Plus_Jakarta_Sans` (`400`, `500`, `600`, `700`, `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`) are loaded and configured on `<html>`; `.sp-root` applies semantic surfaces.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) uses `#101116` canvas, `#181a22` cells, `#f3f4f8` ink, `#34d399` mint primary with `#071c14` AAA ink (`9.22:1`), and `#8b5cf6` / `#a78bfa` violet highlights.
- [ ] Editorial Paper Light Mode (`[data-theme="light"], .light`) switches cleanly to `#fafaf8` paper, `#ffffff` surfaces, `#16181d` ink, `#047857` / `#059669` emerald accents, and `#6d28d9` deep-violet links.
- [ ] Zero white text on dark-mode `#34d399` fills anywhere in the codebase.
- [ ] Long-form documentation intro bands or manifesto callouts apply `.sp-serif-band` (`Georgia` serif) to contrast reading narrative from UI chrome.
- [ ] Every millisecond timing, bundle size, version tag, and install count enforces `font-mono tabular-nums` (`.sp-mono`).

## 2. Motion Choreography & Safety (`MOTION.md`)
- [ ] `tokens.css` defines all 6 compositor-only `@keyframes` (`spCellHairlineGlow`, `spHmrBarRace`, `spCodeTabGlide`, `spPillSpringSnap`, `spHeroHaloBreathe`, `spSkeletonShimmer`).
- [ ] Above-the-fold hero copy and CLI install tabs render immediately at `opacity: 1` with zero scroll-reveal gate.
- [ ] Below-the-fold bands wrap in `<ScrollReveal />` (`50ms`–`70ms` sibling stagger), outer-wrapping any `overflow-x-auto` track so `0` elements stay stuck at `opacity: 0`.
- [ ] Ambient animations (`.sp-hero-halo`, `.sp-cell-glow::after`, `.sp-skeleton`) pause when containers are offscreen (`[data-offscreen="true"]`).
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` are verified active.

## 3. Interactivity, Controls & 4-State Parity (`APP_PATTERNS.md`)
- [ ] Package-manager install tabs switch live commands with `.sp-code-tab` glide underline and `1.8s` `"Copied"` feedback.
- [ ] `<HmrBenchmarkPanel />` switches scenarios (`Cold Start`, `HMR Update`, `Prod Build`) and replays `.sp-hmr-bar` races cleanly.
- [ ] `<ModuleGraphGrid />` filters by category + search query, copies install commands, and opens/closes module details with `Escape`.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette />`, supports `ArrowUp`/`ArrowDown`/`Enter`, and restores focus on `Escape`.
- [ ] Saved Settings (theme polarity, package manager, compiler target) visibly update target Docs and Workspace views.
- [ ] Styled **Loading** (`.sp-skeleton`), **Empty** (filter reset), **Error** (`Retry build`), and **Toast** (`role="status"`) states are implemented.

## 4. Accessibility, Icons & Responsive Integrity (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] First focusable node on every route is `<a href="#main-content">Skip to content</a>`; `<main id="main-content">` wraps main content.
- [ ] Active navigation links expose `aria-current="page"`; drawers and command palettes enforce `role="dialog"`, `aria-modal="true"`, nested `Escape`, and focus restoration.
- [ ] Collapsible docs sidebar collapses horizontally on desktop and defaults closed on mobile (`390×844`) with `0px` horizontal overflow across `390px` and `1440px`.
- [ ] UI icons come exclusively from `@phosphor-icons/react`; zero external stock placeholder image URLs or bare empty media boxes exist.

## 5. Automated Anti-Vibecode, Typecheck & Brand-Safety Gate
- [ ] Zero hardcoded `#hex` color classes or styles appear in reusable templates (`templates/*.tsx`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-xl`, `blur-3xl`, `bg-slate-900`, `bg-zinc-950`, generic rainbow gradients) exist.
- [ ] Zero third-party trademarks, framework names, or borrowed ecosystem metrics appear in copy, templates, or fixtures.
- [ ] `npx uikits-md check spark --dir .` exits `0` with `0` errors.
- [ ] `tsc --noEmit` and `npm run build` exit `0` with zero errors.
