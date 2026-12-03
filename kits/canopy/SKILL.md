---
name: uikit-canopy
description: Implements cohesive landing pages, dashboards, auth flows, data-viz, and full-stack web applications using the Forest Technical design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, dark mode, 7 TSX templates including NodeGraph & Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "canopy"
  version: "2.0.0"
  category: "devtools-ai"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/canopy-hero.webp"
---

# uikit-canopy — Master Execution Protocol (v2.0.0)

You are building UI with the **Canopy — Forest Technical** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose aesthetic inspiration. Apply every visual token, scroll animation, application pattern, keyboard interaction, and media rule **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix the dashboard styling"*, *"make it responsive"*, or *"replace those broken images"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and starter templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `DATA_VIZ.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/TypewriterHeading.tsx`, `templates/WireframeCanvas.tsx`, `templates/NodeGraph.tsx`, `templates/Sparkline.tsx` (use `.bento-mesh` for feature spotlights) |
| **SaaS Dashboard / Console** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/AppShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `tokens.css` | `templates/StatusBadge.tsx` (optional form feedback) |
| **Forms, Settings & CRUD** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§5, §7, §10), `tokens.css` | `templates/AppShell.tsx`, `templates/StatusBadge.tsx` |
| **Documentation / Changelog** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/TypewriterHeading.tsx`, `templates/ScrollReveal.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | All applicable templates verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Geist` (`--font-geist-sans`), `Geist_Mono` (`--font-geist-mono`), and `Bricolage_Grotesque` (`--font-bricolage`) via `next/font/google` and attach all three CSS variables to `<html>`.
2. **Import `tokens.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` (or import `uikit-canopy.tokens.css` directly) after `@import "tailwindcss";`.
3. **Install Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/TypewriterHeading.tsx`, `templates/WireframeCanvas.tsx`, `templates/AppShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, and `templates/NodeGraph.tsx` exist in `src/components/uikit-canopy/` (the CLI `add` command installs them automatically).
4. **Dependencies & When NOT to Use**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Do **not** use for native mobile (React Native) or projects locked into incompatible CSS-in-JS component libraries.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or modify UI under `uikit-canopy`, all 12 behaviors below MUST be implemented automatically:

1. **Sharp Architectural Geometry & Semantic Token Surfaces**: Use `0px`–`2px` corner radius (`rounded-none` or `rounded-[2px]`) on cards, buttons, inputs, tables, and modals. Bind `<body>`, layouts, and cards to semantic CSS variables (`bg-[var(--background)]`, `text-[var(--foreground)]`, `bg-[var(--surface)]`, `border-[var(--border)]`) instead of hardcoded hex (`bg-[#ffffff]`, `bg-white`) so `[data-theme="dark"]` / `.dark` switches automatically.
2. **Dashed Structural Grammar**: Separate grids, table rows, nav pills, and secondary containers with `1px dashed rgba(6, 35, 20, 0.16)` (`.dashed-box`).
3. **Corner-Bracket Focal Elevation**: Wrap active KPI cards, active FAQ items, highlighted table columns, CLI callout bars, and wireframe stages with `.corner-brackets-green` or `.corner-brackets-ink`.
4. **Automatic Below-the-Fold Scroll Reveals**: Wrap every below-the-fold heading chip, card, and panel in `<ScrollReveal delayMs={...}>` with `45ms`–`80ms` stagger on grid siblings.
5. **Horizontal Track Safety**: Never wrap off-screen cards inside an `overflow-x-auto` track individually in `<ScrollReveal>`—wrap the **outer track** so right-edge cards never remain stuck at `opacity: 0`.
6. **Zero-CLS Typewriter + Glitch Headings**: Render major `Geist Mono` section `<h2>` headings using `<TypewriterHeading>` so text types in with an emerald block cursor and snaps with `.h2-glitch` without layout shift.
7. **Smooth CSS Grid Accordions**: Animate collapsible rows/FAQs/details via `.accordion-body[data-open="true"]` (`grid-template-rows: 0fr -> 1fr`), never abrupt mount/unmount jumps.
8. **Reduced-Motion Compliance**: Honor `@media (prefers-reduced-motion: reduce)` in CSS and `window.matchMedia` in JS hooks.
9. **Interactive State Completeness**: Wire real state for dropdowns, table filters, copy-to-clipboard buttons (showing `"Copied"` confirmation for `1.8s`), modals (`Esc` + backdrop click close), and form validation (`#b3402a` inline errors).
10. **App State Parity**: Every data view MUST include styled **Loading Skeleton**, **Empty State** (dashed frame + action CTA), and **Error Banner** (witness `#b3402a` + retry button) matching `APP_PATTERNS.md`.
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects a photo, hero visual, product shot, avatar, editorial illustration, or OAuth/brand logo (Google, Apple, GitHub, partner marks), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Universal Skip Link, Mobile & Desktop Verification**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on EVERY page (including standalone Marketing/Landing pages without `AppShell`), ensure zero horizontal overflow (`390×844` mobile and `1440×900` desktop), and run every check in `CHECKLIST.md` before final response.

---

## 4. Explicitly Forbidden Vibecode Anti-Patterns

- **BANNED**: `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl bg-gradient-to-r from-indigo-500 to-purple-600`.
- **BANNED**: Generic `bg-slate-900` / `bg-zinc-950` dark mode when Canopy's dark surface is `#062314` (`--ink`).
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"A"`, `"✳"`) in place of real images or official OAuth/brand SVG logos.
- **BANNED**: Returning a static page with zero `ScrollReveal`, zero hover states, or unstyled browser `alert()`/`confirm()`.
