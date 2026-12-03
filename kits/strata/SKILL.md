---
name: uikit-strata
description: Implements cohesive landing pages, Postgres cloud database studios, SQL schema explorers, Row Level Security policy builders, command palettes, auth flows, and data-viz using the Strata — Database Studio design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "strata"
  version: "2.1.0"
  category: "devtools-database"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/strata-hero.webp"
---

# uikit-strata — Master Execution Protocol (v2.1.0)

You are building UI with the **Strata — Database Studio** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the Postgres-first dual-luminance system (`#fcfcfc`/`#f4f5f4` light <-> `#121212`/`#1c1c1c` dark studio), `#168053`/`#3ecf8e` emerald CTA & highlight tokens, `inset 0 0 0 1px` panel hairlines (`--st-inset-hairline`), `Manrope` display headings (`46px` -> `34px`) paired with `Inter` & `JetBrains Mono` SQL, interactive schema inspection (`SqlSchemaExplorer.tsx`), interactive RLS DDL generation (`RlsPolicyMatrix.tsx`), and strict `tabular-nums` alignment **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Platform Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Database Studio & SQL Console** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/DatabaseStudioShell.tsx`, `templates/SqlSchemaExplorer.tsx`, `templates/CommandPalette.tsx` |
| **Auth & Row Level Security (RLS)** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `ACCESSIBILITY.md`, `tokens.css` | `templates/RlsPolicyMatrix.tsx`, `templates/StatusBadge.tsx` |
| **Telemetry & Query Throughput** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Manrope` (display weight `500`/`600`), `Inter`, and `JetBrains_Mono` via `next/font/google`, attaching `.st-db-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--card`, `--primary` (`#168053` / `#3ecf8e`), `--st-inset-hairline`, `.st-dot-banner`, and compositor-only `.st-db-reveal` activate cleanly.
3. **Install Starter Primitives**:
   Copy `templates/DatabaseStudioShell.tsx`, `templates/SqlSchemaExplorer.tsx`, `templates/RlsPolicyMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-strata/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Light Studio ↔ Dark SQL Studio Parity**: Anchor marketing/docs on `#fcfcfc`/`#f4f5f4` (`#171717` ink) and dark SQL/query zones on `#121212`/`#1c1c1c` (`#ededed` ink), bound cleanly via semantic CSS variables.
2. **Emerald Voltage & Wash Restraint**: Reserve `#168053` (light CTA) / `#3ecf8e` (emerald highlight & dark CTA) strictly for primary triggers, dot-grid banners, and active RLS status pills.
3. **Inset Hairline Geometry**: Frame schema bento cards and studio panels with `1px solid var(--border)` plus `--st-inset-hairline` (`inset 0 0 0 1px rgba(255,255,255,0.12)` in dark mode) at `8px` / `10.67px` / `15px` radii.
4. **Manrope + Inter + JetBrains Mono**: Render H1 in `Manrope` (`46px` hero / `34px` features/pricing, weight `500`), UI prose in `Inter`, and all SQL/row counts/latencies in `JetBrains Mono` (`tabular-nums`).
5. **Interactive SQL Schema Explorer (`SqlSchemaExplorer.tsx`)**: Support switching tables, inspecting PK/type/nullable metadata, toggling RLS flags, and executing sample `SELECT` queries.
6. **Interactive RLS Policy Matrix (`RlsPolicyMatrix.tsx`)**: Support role (`authenticated`, `anon`, `service_role`) & SQL op (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) selection with live Postgres `CREATE POLICY` DDL output & clipboard copy.
7. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K` / `Ctrl+K` to open `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
8. **Compositor-Only Expo Motion**: Apply `cubic-bezier(0.16, 1, 0.3, 1)` expo ease and `cubic-bezier(0.24, 0, 0.22, 0.99)` control snap respecting `prefers-reduced-motion`.
9. **Complete App States**: Implement Ready, Loading Skeleton, Empty table/query result with CTA, and Error Banner (`#dc2626`) with `Retry`.
10. **Strict Phosphor Icons**: Never use ASCII glyphs (`▾`, `›`, `●`) as UI icons.
11. **Brand-Safe Copy**: Use `Strata`, `prod-postgres-01`, `public.projects`, and `elena@example.com` exclusively.
12. **Pre-Flight Check**: Run `npx uikits-md check strata --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only `#fcfcfc` or dark-only `#121212` colors inside reusable `<DatabaseStudioShell />` / `<RlsPolicyMatrix />` components without semantic CSS variables.
- **BANNED**: Neon glowing blobs behind SQL code boxes or `rounded-3xl` (blocked by `lint.json`).
- **BANNED**: Sluggish `filter: blur()` scroll reveals or third-party cloud database trademarks.
