# CHECKLIST.md — Leafdb Pre-Flight Verification Gate (v2.2.0)

Verify every binary check below before shipping any cloud document database console, aggregation studio, or landing page built with `uikit-leafdb`.

---

## 1. Visual Tokens, Typography & Contrast (`DESIGN.md`)
- [ ] `Inter` (`400`, `500`, `600`, `--font-inter`), `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`), and `Instrument_Serif` (`400`, normal + italic, `--font-instrument-serif`) are loaded via `next/font/google`, attached to `<html>`, and paired with `.lf-root` on `<body>`.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) renders `#001e2b` evergreen-slate ground, `#062a3a` canopy cards, `#f2f8f5` ink (`15.99:1 AAA`), `#00684a` deep forest badges, and `#00ed64` spring-leaf pills paired **exclusively** with `#001e2b` ink (`10.89:1 AAA`).
- [ ] Light mode (`[data-theme="light"], .light`) renders `#ffffff` canvas, `#f5f9f7` surface cards, `#001e2b` ink (`17.20:1 AAA`), and `#00684a` accessible forest primary pills (`#ffffff` ink, `6.82:1 AA`).
- [ ] Cards, inputs, and pipeline wells maintain `0.5rem` (`8px`, `var(--radius)`) corners while primary and secondary buttons remain crisp full pills (`rounded-full`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, `bg-slate-950`, `blur-3xl`, neon vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 registered motion profiles (`stage-pipe-flow`, `leaf-pulse-glow`, `doc-tree-expand`, `shard-bar-calibrate`, `drawer-smooth-slide`) plus `.lf-skeleton` are active via `tokens.css`.
- [ ] Above-the-fold hero headings and studio shells paint immediately without `opacity: 0` gates.
- [ ] Below-the-fold `<ScrollReveal />` sections resolve cleanly with **zero** stuck `.lf-reveal:not(.is-in)` nodes after scrolling.
- [ ] Repeating ambient animations (`.lf-pipe-flow`, `.lf-leaf-pulse`, `.lf-skeleton`) pause automatically when `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all motion in CSS and short-circuits `ScrollReveal.tsx`; `@media (scripting: none)` keeps content visible.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<DocumentDbShell />` connects evergreen topbar chrome, tier switching (`Dedicated M40`/`Serverless`), active nav (`aria-current="page"`), collapsible mobile drawer (`Esc` + focus restore), and `Deploy Shard` pill CTA.
- [ ] `<AggregationPipelineCard />` supports preset switching, adding/toggling stages, live JSON editing, `Cmd/Ctrl+Enter` execution, `.lf-pipe-flow` rail, expandable JSON trees (`.lf-doc-expand`), `Documents`/`Raw JSON`/`Explain Stats` tabs, and Loading/Empty/Error states.
- [ ] `<ClusterTopologyGrid />` supports status filters, text search, `.lf-shard-bar` storage/memory gauges, `Rebalance Shards`, `Step Down Primary`, and slide-open `.lf-drawer-slide` Node Inspector Drawer (`Esc` closes + restores focus).
- [ ] `<CommandPalette />` opens via `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and enforces nested `Escape` (clears filter query first, then closes and restores trigger focus).
- [ ] Cluster settings mutations visibly propagate to target studio views (cluster title, deployment tier, slow query threshold, strict JSON validation, theme polarity).

## 4. Accessibility, Icons & Brand Hygiene (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every route includes `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated project.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token lint verification
npx uikits-md check leafdb --dir .

# 2. Strict TypeScript compilation check
./node_modules/.bin/tsc --noEmit
```
