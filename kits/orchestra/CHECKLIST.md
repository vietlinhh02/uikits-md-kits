# CHECKLIST.md — Orchestra Pre-Flight Verification Gate (v2.2.0)

Verify every binary gate below before shipping any page, workbench, or component library built with `uikit-orchestra`.

---

## 1. Visual Tokens, Typography & Geometry (`DESIGN.md`)
- [ ] `Inter` (`200`, `300`, `400`, `500`, `600`, `--font-inter`) and `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`) are loaded via `next/font/google` and attached to `<html>` with `.oc-root` on `<body>`.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) renders `#090d12` void canvas, `#111822` elevated decks, `#edf2f7` ink, `#38bdf8` ice-blue primary paired with `#07131c` AAA ink (`8.76:1`), `#10b981` emerald active steps, and `rgba(237, 242, 247, 0.10)` hairlines.
- [ ] Light mode (`[data-theme="light"], .light`) renders `#f7fafc` ice-paper canvas, `#ffffff` decks, `#0f172a` slate ink, `#0284c7` accent, and `#0369a1` AA primary buttons (`5.93:1` with `#ffffff`).
- [ ] Hero headlines use ultra-light `Inter` (`weight 200`, `-0.03em` tracking); all buttons, nav items, eyebrows, span IDs, latencies, and token tallies enforce `.oc-mono` (`font-mono tabular-nums`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `bg-slate-900`, `bg-indigo-600`, `shadow-2xl`, `blur-3xl`, vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 motion profiles (`trace-edge-flow`, `span-bar-expand`, `node-ring-pulse`, `drawer-crisp-slide`, `log-line-append`) plus `.oc-skeleton` are active via `tokens.css`.
- [ ] Above-the-fold hero headings and primary shells render immediately without `opacity: 0` blocking gates.
- [ ] Below-the-fold `<ScrollReveal />` blocks resolve cleanly with **zero** stuck `.oc-reveal:not(.is-in)` nodes after full scroll.
- [ ] Ambient repeating animations (`.oc-trace-edge`, `.oc-node-ring`, `.oc-skeleton`) pause offscreen via `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all animations/transitions in CSS and short-circuits `ScrollReveal.tsx` in React; `@media (scripting: none)` preserves full visibility.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<AgentGraphShell />` wires environment switching (`prod`/`stage`), active nav (`aria-current="page"`), collapsible mobile drawer (`Esc` + focus restore), and a single primary `Run Graph` CTA.
- [ ] `<TraceWaterfallPanel />` supports parent expand/collapse, span-kind filter tabs, click-to-inspect payload drawer, live log appending, plus styled Loading, Empty, and Error states.
- [ ] `<ToolConnectorMatrix />` supports category tabs, search filtering, live connector bind/unbind toggles (`aria-pressed`), and SVG `.oc-trace-edge` routing header.
- [ ] `<CommandPalette />` opens on `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and implements nested `Escape` (clears non-empty query first, then closes and restores focus).
- [ ] Settings mutations visibly update target workspace screens (workspace title, environment, theme polarity, guardrail badges).

## 4. Accessibility, Icons & Brand Safety (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every page opens with `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated app.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token compliance check
npx uikits-md check orchestra --dir .

# 2. Strict TypeScript type check
./node_modules/.bin/tsc --noEmit
```
