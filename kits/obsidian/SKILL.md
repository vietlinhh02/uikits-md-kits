---
name: uikit-obsidian
description: Implements cohesive landing pages, 3-pane SaaS workspaces, command palettes, auth flows, settings, data-viz, and issue triage consoles using the Obsidian Precision Workspace design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 5 TSX templates including Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "obsidian"
  version: "2.0.0"
  category: "saas-workspace"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/obsidian-hero.webp"
---

# uikit-obsidian — Master Execution Protocol (v2.0.0)

You are building UI with the **Obsidian — Precision Workspace** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**PRECISION EXECUTION MANDATE:**
Apply every obsidian luminance token, `1px` moonlit hairline, `Inter` `cv01`/`ss03` weight `510` rule, keyboard shortcut affordance (`⌘K`, `C`, `Esc`), and app-state pattern **automatically on the very first pass**. The user must never have to ask afterward for keyboard navigation, hover elevation, loading skeletons, or responsive mobile drawers.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and starter templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/IssueBadge.tsx` |
| **SaaS Workspace / Console** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/WorkspaceShell.tsx`, `templates/CommandPalette.tsx`, `templates/IssueBadge.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `tokens.css` | `templates/IssueBadge.tsx` |
| **Settings, Forms & CRUD** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§7), `tokens.css` | `templates/WorkspaceShell.tsx`, `templates/IssueBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | Verify every item before final output |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google` and enable `font-feature-settings: "cv01" 1, "ss03" 1` on the root wrapper.
2. **Import `tokens.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` after `@import "tailwindcss";`.
3. **Install Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/CommandPalette.tsx`, `templates/WorkspaceShell.tsx`, and `templates/IssueBadge.tsx` exist in `src/components/uikit-obsidian/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Flat Obsidian Canvas**: Use `#08090a` (`--ln-bg`) as the foundational canvas, never pure `#000000` flat black or purple rainbow glows behind marketing heroes.
2. **Four-Step Surface Ladder**: Express elevation through background lightness steps (`#08090a` -> `#0f1011` -> `#141516` -> `#191a1b`) plus `1px solid rgba(255, 255, 255, 0.08)` hairlines rather than bloated Material shadows.
3. **Marketing vs App CTA Discipline**: Marketing hero uses crisp white pill `Sign up` (`bg-[#f7f8f8] text-[#08090a]`); inside active SaaS workspaces, reserve `#5e6ad2` Obsidian Indigo strictly for ONE primary action per view (`New issue`).
4. **Weight `510` & OpenType Clarity**: Use `500`/`510` weight for navigation items, row titles, and H1s (`-0.03em` tracking) rather than overly chunky `800`/`900` weights.
5. **Embedded Real App Frames**: Showcase workspaces inside clean `1px` bordered dark panels (`rounded-[10px]`, `#0d0e10`) with real sidebar + activity feed + right properties inspector.
6. **Always Wire `⌘K` Command Palette**: Support opening via header trigger or `Cmd+K` / `Ctrl+K`, keyboard arrows (`↑`/`↓`), and `Esc` close.
7. **Tabular Numerals Everywhere**: Apply `tabular-nums` to issue IDs (`DRV-8852`, `ENG-412`), cycle counts, timestamps, and pagination counters (`1 / 84`).
8. **Snappy Surface Micro-Motion**: Interactive rows step up one luminance rung on hover (`140ms`); modals scale in (`0.97 -> 1`, `160ms`); below-the-fold sections use `<ScrollReveal />`.
9. **Complete App State Parity**: Include styled **Loading Skeletons** (`#191a1b`), **Empty State** (inbox zero with `[C]` prompt), and **Error Banner** (`#eb5757` subtle tint) in every data view.
10. **Strict 4px Density Grid**: Compact `38px–42px` rows and tight `8px–12px` card padding so high information density stays scannable.
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects a photo, hero stage render, product shot, avatar, or OAuth/brand logo (Google, Apple, GitHub, partner marks), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Mobile & Desktop Gate**: Collapse the 3-pane workspace cleanly at `390px` with `0px` horizontal overflow and run `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Glowing purple neon blobs behind hero headlines (`example.com` hero is razor-clean `#08090a`).
- **BANNED**: Heavy blurry drop shadows, oversized `rounded-3xl` cards, or rainbow gradient buttons.
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"A"`, `"✳"`) in place of real images or official OAuth/brand SVG logos.
- **BANNED**: Multi-line bloated padding inside dense issue tables (`py-1.5`/`py-2.5` max per row).
