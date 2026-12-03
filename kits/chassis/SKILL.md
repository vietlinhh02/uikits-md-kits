---
name: uikit-chassis
description: Implements cohesive landing pages, interactive application shells, command palettes, auth flows, data-viz, and full-stack web apps using the Chassis — Industrial Hardware design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 5 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "chassis"
  version: "2.0.0"
  category: "hardware-industrial"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/chassis-hero.webp"
---

# uikit-chassis — Master Execution Protocol (v2.0.0)

You are building UI with the **Chassis — Industrial Hardware** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose aesthetic inspiration. Apply every visual token, typography scale, motion primitive, keyboard interaction, and `@phosphor-icons/react` rule **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **SaaS App / Interactive Console** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/HardwareGridShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md`, `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Forms, Settings & Data-Viz** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `tokens.css` | `templates/HardwareGridShell.tsx`, `templates/Sparkline.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | All 5 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Space Grotesk`, `Space Mono`, and `Space Mono` via `next/font/google` and attach CSS variables to `<html>`.
2. **Import `tokens.css`**:
   Import `uikit-chassis.tokens.css` after `@import "tailwindcss";` in `src/app/globals.css`.
3. **Install Starter Primitives**:
   Ensure `templates/HardwareGridShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` exist in `src/components/uikit-chassis/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"`) for all UI icons.

---

## 3. The 10-Point Automatic First-Pass Contract

1. **Palette Fidelity**: Anchor primary surfaces on `#e5e5e3` and `#eaeae8`, ink on `#111111`, and accent strictly on `#ff4d00` / `#000000`.
2. **Typography & Tabular Numerals**: Enforce `tabular-nums` on all KPI metrics, timestamps, prices, and table columns.
3. **Semantic Theme Binding**: Bind layouts to `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--accent)` so Light and Dark modes stay consistent.
4. **Phosphor Icon Discipline**: Use `@phosphor-icons/react` exclusively; never use raw ASCII glyphs (`▾`, `›`, `→`, `●`) as UI icons.
5. **Keyboard Command Palette**: Wire `⌘K` / `Ctrl+K` to open `<CommandPalette />` and `Esc` to dismiss modals/drawers.
6. **Complete App States**: Implement Ready, Loading Skeleton, Empty State with action, and Error Banner with retry on every data view.
7. **Motion & Reduced Motion**: Apply `Mechanical Detent & LED Pulse` and respect `@media (prefers-reduced-motion: reduce)`.
8. **Responsive Mobile & Container Queries**: Collapse multi-pane grids cleanly at `390px` with zero horizontal overflow.
9. **Brand-Safe Media & Copy**: Never use placeholder URLs (`placeholder.com`, `picsum.photos`) or third-party trademarks; use `example.com`.
10. **Pre-Flight Check**: Run `npx uikits-md check` and `tsc --noEmit` before finishing.
