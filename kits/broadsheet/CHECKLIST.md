# CHECKLIST.md — Broadsheet Pre-Flight Verification Gate (v2.2.0)

Run every verification gate below before declaring any `uikit-broadsheet` magazine, StoryStream newsroom, or headless CMS storefront ready for release.

---

## 1. Tokens, Dual-Mode Parity & Flat Hairline Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`--font-space-grotesk`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded via `next/font/google`, attached to `<html>`, with `.bs-root` on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";` in `src/app/globals.css`.
- [ ] Every shell, StoryStream tile, color-block feature card, badge, palette, and sparkline binds strictly to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--bs-tile-*)`, `var(--chart-1..5)`) with zero hardcoded `#hex` utilities.
- [ ] Default `:root` / `[data-theme="dark"]` renders `#111114` dark canvas, `#1c1c21` slate tiles, `#3cffd0` acid-mint (`#0b0d0e` AAA ink), and `#6c2eff` violet; `[data-theme="light"]` cleanly flips to `#fafaf9` broadsheet paper, `#ffffff` cards, `#111114` ink, and `#0f766e` deep mint-teal.
- [ ] Zero white text placed over `#3cffd0` acid-mint or `#ffd60a` signal-amber surfaces.
- [ ] Zero soft drop shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`), zero vibecode gradients, zero `rounded-2xl` / `rounded-3xl`, and zero hardcoded `bg-zinc-950` / `bg-slate-900`.
- [ ] All timestamps, kickers, category tags, review scores, and telemetry figures render in `.bs-mono-caps` (`font-mono uppercase tabular-nums`).

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] Below-the-fold editorial sections wrap in `<ScrollReveal>` with immediate mount viewport check, passive scroll fallback, and **zero** nodes stuck at `opacity: 0` after scrolling.
- [ ] Horizontal `overflow-x-auto` review rails wrap only the outer container in `<ScrollReveal>` (never individual right-edge cards).
- [ ] Live-wire `.bs-ticker-track` exposes an interactive `Pause`/`Play` button (`aria-pressed`), pauses on hover, and toggles `data-offscreen="true"` via `IntersectionObserver` when out of view.
- [ ] Bookmark stars trigger `.bs-bookmark-snap` on save, active tiles trigger `.bs-tile-pop`, and active category pills trigger `.bs-pill-shift`.
- [ ] `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` halt all animations and keep every story immediately opaque.

## 3. Accessibility, Keyboard & Interactive Parity (`APP_PATTERNS.md`, `ACCESSIBILITY.md`)
- [ ] First focusable node is `<a href="#main-content">Skip to content</a>` targeting `<main id="main-content">`.
- [ ] Active navigation tabs set `aria-current="page"`; desk filters, saved filter, bookmark stars, and ticker toggle set `aria-pressed`.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette />` (`role="dialog" aria-modal="true"`), `ArrowDown`/`ArrowUp`/`Enter` selects rows, and nested `Escape` closes only the topmost overlay while restoring focus on mobile drawer dismissal.
- [ ] Saved settings (theme mode, ticker auto-scroll, default home desk) propagate visibly to target screens.
- [ ] Styled **Loading Skeleton** (`.bs-skeleton`), **Empty State** (`"Reset Stream Filters"`), **Error Banner** (`var(--destructive-border)` + `"Retry Sync"`), and **Toast** (`role="status"`) ship cleanly.
- [ ] `:focus-visible` (`2px solid var(--focus-ring)`) and `@media (forced-colors: active)` verified.

## 4. Media, Brand Safety & Responsive Overflow (`ASSETS.md`, `NOTICE.md`)
- [ ] All icons import exclusively from `@phosphor-icons/react` with `aria-hidden="true"` on decorative glyphs.
- [ ] Every `<img>` renders verified local assets (`complete === true && naturalWidth > 0`, `4px` radius, `1px` `var(--bs-image-frame)` border, static on hover) with descriptive `alt` text.
- [ ] Zero third-party trademarks, competitor brand names, or external stock placeholder image services anywhere in code, fixtures, or docs.
- [ ] Verified `0px` horizontal overflow at both `1440×900` desktop and `390×844` mobile.

## 5. Automated Pre-Flight Gate Commands

```bash
npx uikits-md check broadsheet --dir .
npx tsc --noEmit
npm run build
```
