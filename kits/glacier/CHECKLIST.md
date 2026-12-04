# CHECKLIST.md — Glacier Pre-Flight Verification Gate (v2.2.0)

Verify every binary gate below before shipping any enterprise data cloud console, SQL analytics workbench, pricing site, or landing page built with `uikit-glacier`.

---

## 1. Visual Tokens, Typography & Geometry (`DESIGN.md`)
- [ ] `Space_Grotesk` (`500`, `600`, `700`, `--font-space-grotesk`), `Inter` (`400`, `500`, `600`, `700`, `--font-inter`), and `JetBrains_Mono` (`400`, `500`, `600`, `--font-jetbrains-mono`) are loaded via `next/font/google`, attached to `<html>`, and paired with `.gl-root` on `<body>`.
- [ ] Light default (`:root, [data-theme="light"], .light`) alternates `#ffffff` canvas and `#f2f6fa` cool ice-grey bands with `#0f1d2e` deep slate ink (`17.00:1 AAA`), `#071828` arctic navy footer/SQL well, `#0284c7` sky-blue primary pills, and `#0369a1` small blue links (`5.93:1 AA`).
- [ ] Dark mode (`[data-theme="dark"], .dark`) renders `#09111a` arctic night canvas, `#111d2c` midnight-slate surfaces, `#edf4fb` frost-white ink, `#1f3247` hairlines, and `#38bdf8` sky-blue accent paired with `#09111a` ink (`8.86:1 AAA`).
- [ ] Cards, SQL wells, and inputs use `0.5rem` (`8px`) radii while decisive CTAs and filter tabs use pill radii (`9999px`).
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `text-black`, `bg-zinc-950`, `bg-slate-950`, `blur-3xl`, neon vibecode gradients) appear in any file.

## 2. Motion, Offscreen Pause & Reduced Motion (`MOTION.md`)
- [ ] All 5 registered motion profiles (`credit-meter-fill`, `band-cool-rise`, `query-tab-snap`, `schema-row-fade`, `pill-hover-lift`) plus `.gl-status-pulse` and `.gl-skeleton` are declared in `tokens.css`.
- [ ] Above-the-fold two-tone display headers and primary workspace shells paint immediately without `opacity: 0` gates.
- [ ] Below-the-fold `<ScrollReveal />` bands resolve cleanly with **zero** stuck `.gl-reveal:not(.is-in)` nodes after scrolling.
- [ ] Ambient animations (`.gl-status-pulse`, `.gl-skeleton`) pause automatically under `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all motion in CSS and short-circuits `ScrollReveal.tsx` in React; `@media (scripting: none)` preserves full visibility.

## 3. Application Patterns & Interactive Controls (`APP_PATTERNS.md`)
- [ ] `<DataCloudShell />` links topbar role/region switches, collapsible ice-grey rail (`aria-current="page"`), live sidebar compute credit meter, mobile dialog drawer (`Esc` + focus restore), and `New Worksheet` CTA.
- [ ] `<WarehouseCostTable />` supports status filters, text search, `.gl-meter-fill` credit bars (`role="progressbar"`), live `Resume`/`Suspend` and `Scale Up` actions, `.gl-row-fade` inspector details, and Loading/Empty/Error states.
- [ ] `<SqlQueryWorkbench />` supports multi-tab `.gl-tab-snap` switching, live editing, `Cmd/Ctrl+Enter` execution, `Results`/`Query Profile`/`JSON` output tabs, `"Copied"` live confirmation, and Loading/Empty/Error states.
- [ ] `<CommandPalette />` opens via `Cmd/Ctrl+K`, supports `ArrowUp`/`ArrowDown`/`Enter`, and enforces nested `Escape` (clears query first, then closes and restores trigger focus).
- [ ] Saved settings visibly affect target screens (account title, role/region context, credit warning threshold, auto-suspend default, theme polarity).

## 4. Accessibility, Icons & Brand Hygiene (`ACCESSIBILITY.md`, `ASSETS.md`)
- [ ] Every page includes `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Zero hardcoded `#hex` colors appear in reusable TSX templates; all icons import exclusively from `@phosphor-icons/react`.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile.
- [ ] `@media (forced-colors: active)` maps borders and focus rings to `CanvasText` and `Highlight`.
- [ ] Zero third-party brands, trademarks, or external stock placeholder URLs exist anywhere in the pack or generated project.

## 5. Automated Verification Commands
```bash
# 1. Anti-vibecode & token lint verification
npx uikits-md check glacier --dir .

# 2. Strict TypeScript compilation check
./node_modules/.bin/tsc --noEmit
```
