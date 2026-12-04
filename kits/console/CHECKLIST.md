# CHECKLIST.md — Console Pre-Flight Verification Gate (v2.2.0)

Verify every binary gate below before shipping any internal-tools workbench, CI automation portal, or landing page built with `uikit-console`.

---

## 1. Visual Tokens, Typography & Geometry (`DESIGN.md`)
- [ ] `Inter` (`300`, `400`, `500`, `600`, `--font-inter`) and `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`) are loaded via `next/font/google`, attached to `<html>`, and paired with `.cn-root` on `<body>`.
- [ ] Light default (`:root, [data-theme="light"], .light`) renders `#f5f4f0` warm bone canvas, `#ffffff` pure white inspector panes, `#1c1b19` warm charcoal top chrome & ink, `#d8d5ce` hairlines, and `#2563eb` decisive blue CTA (`#ffffff` ink, `5.17:1 AA`).
- [ ] Dark mode (`[data-theme="dark"], .dark`) renders `#141413` warm charcoal canvas, `#1e1d1b` panes, `#f3f2ee` warm bone ink, `#2e2d29` hairlines, and `#60a5fa` accent paired with `#141413` ink (`7.25:1 AAA`).
- [ ] Panes, inputs, code wells, and matrix cells use compact `4px` (`var(--radius)`) corners while primary and secondary action buttons use utilitarian pill radii (`rounded-full`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, `bg-slate-950`, `blur-3xl`, neon vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 registered motion profiles (`grid-panel-settle`, `query-run-pulse`, `row-select-snap`, `drawer-crisp-open`, `status-dot-fade`) plus `.cn-skeleton` are enabled through `tokens.css`.
- [ ] Above-the-fold hero headings and primary workbench shells paint immediately without `opacity: 0` gates.
- [ ] Below-the-fold `<ScrollReveal />` sections resolve cleanly with **zero** stuck `.cn-reveal:not(.is-in)` nodes after scrolling.
- [ ] Ambient animations (`.cn-query-pulse`, `.cn-status-dot`, `.cn-skeleton`) pause automatically when `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all motion in CSS and short-circuits `ScrollReveal.tsx` in React; `@media (scripting: none)` preserves full visibility.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<InternalOpsShell />` connects charcoal topbar chrome, environment switching (`production`/`staging`), active nav (`aria-current="page"`), collapsible mobile drawer (`Esc` + focus restore), and `Deploy Release` CTA.
- [ ] `<QueryBuilderPanel />` supports query switching, live editing, `Cmd/Ctrl+Enter` execution, `.cn-query-pulse` progress, `Results`/`JSON`/`Explain Plan` tabs, `.cn-row-snap` selection, and Loading/Empty/Error states.
- [ ] `<BuildPipelineMatrix />` supports status filters, text search, `Trigger Build`, `Re-run Job`, 4-stage pipeline cells, and slide-open `.cn-drawer-open` Job Log Drawer (`Esc` closes).
- [ ] `<CommandPalette />` opens via `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and enforces nested `Escape` (clears filter query first, then closes and restores trigger focus).
- [ ] Settings mutations visibly propagate to target workspace views (workspace title, environment, read-only guard, theme polarity).

## 4. Accessibility, Icons & Brand Hygiene (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every page includes `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated project.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token lint verification
npx uikits-md check console --dir .

# 2. Strict TypeScript compilation check
./node_modules/.bin/tsc --noEmit
```
