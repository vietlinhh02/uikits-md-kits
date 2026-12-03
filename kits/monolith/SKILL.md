---
name: uikit-monolith
description: Implements stark monochrome cloud dashboards, streaming build logs, architectural product pages, auth flows, data-viz, and env vaults using the Monolith Stark Cloud design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 5 TSX templates including Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "monolith"
  version: "2.1.0"
  category: "cloud-infra"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/monolith-hero.webp"
---

# uikit-monolith — Master Execution Protocol (v2.1.0)

You are building UI with the **Monolith — Stark Cloud** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**STARK ARCHITECTURAL MANDATE:**
Build ultra-clean `#fafafa` surfaces, `#ffffff` hairline cards (`1px solid #eaeaea`), crisp `#171717` / `#000000` ink, `Geist` + `Geist Mono` typography (`font-weight: 400` tight-tracked hero titles), rounded-full marketing pills paired with `6px–8px` console controls, and streaming deployment log patterns **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Cloud Landing / Platform Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/BlueprintGridHero.tsx`, `templates/ScrollReveal.tsx`, `templates/DeployStatusPill.tsx` |
| **Deployment Console / Dashboard** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/DeploymentShell.tsx`, `templates/BuildLogStream.tsx`, `templates/DeployStatusPill.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/DeployStatusPill.tsx` |
| **Env Vars, Domains & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§5), `tokens.css` | `templates/DeploymentShell.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | Every gate verified before response |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Geist` (`--font-geist-sans`) and `Geist_Mono` (`--font-geist-mono`) via `next/font/google` (fallback to `Inter` + `JetBrains Mono` in non-Next projects) and attach both CSS variables to `<html>`.
2. **Import `tokens.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` after `@import "tailwindcss";`.
3. **Install Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/DeploymentShell.tsx`, `templates/BuildLogStream.tsx`, and `templates/DeployStatusPill.tsx` exist in `src/components/uikit-monolith/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Stark Neutral Ground (`#fafafa`) + Orthogonal Blueprint Grid (`BlueprintGridHero.tsx`)**: Separate surfaces via crisp `1px solid var(--border)` orthogonal grid rails, corner `+` crosshairs, and `-45deg` diagonal hatched spacer bands (`.vc-hatched-band`).
2. **Regular Weight `400` Tight `-0.055em` Display Tracking**: Style hero H1 (`64px`) with `font-weight: 400`, `"calt" 0, "rlig", "ss11"`, and tight `-0.055em` to `-0.06em` tracking alongside `#4d4d4d` muted subcopy.
3. **Marketing Pill vs Console Square Restraint**: Marketing hero CTAs (`Deploy now`, `Talk to sales`) use `rounded-full` pills; operational dashboard inputs, project rows, log blocks, and env buttons use sharp `6px–8px` radii.
4. **Pure Triangle Emblem + Monochrome Partner Bar**: Render Monolith's sharp geometric triangle SVG (`M12 2L2 20h20L12 2z`) alongside monochrome neutral partner wordmarks (`Northstar`, `Canopy`, `Meridian`, `Solstice`, `Forge`).
5. **High-Signal Semantic Status Pills**: Reserve color strictly for status semantics — `#50e3c2` (`Ready`), `#f5a623` (`Building` with subtle pulse), `#ee0000` (`Error`), and `#0070f3` (`Edge Blue` focus/links).
6. **Live Build Log Terminal Rows**: Pair deployment rows with expandable `Geist Mono` streaming logs showing timestamps (`16:04:12.084`), build phases, and copy-log buttons.
7. **Tabular Numerals & Monospace Identifiers**: Apply `font-mono tabular-nums` to commit SHAs (`f83b21c`), region codes (`iad1`), durations (`24s`), and env secrets.
8. **Masked Environment Variable Vault**: Never expose secrets by default — mask tokens (`sk_live_••••••••••••9f2a`), support reveal/hide + copy-to-clipboard with `"Copied"` feedback.
9. **Crisp Architectural Reveal Motion**: Wrap below-the-fold sections in `<ScrollReveal />` (`520ms cubic-bezier(0.22, 1, 0.36, 1)`), with tactile button presses (`scale(0.98)`).
10. **Complete App State Parity**: Include Loading skeletons (`#f5f5f5`), Empty deployments view with CLI `monolith deploy` quickstart, and `#ee0000` Error alert with Retry action.
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects a photo, 3D hero prism/hardware render, customer logo, avatar, or OAuth mark (GitHub, Google, GitLab), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Mobile & Desktop Gate**: Stack 3-column hero and deployment log panes cleanly at `390x844` with zero horizontal overflow and verify all items in `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Neon purple/rainbow gradients, glassmorphism blobs, or heavy blurred shadows over `#fafafa`.
- **BANNED**: Overly bold `800`/`900` puffy fonts on hero display titles (Monolith stays architectural weight `400`–`500`).
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"▲"`, `"✳"`) in place of real images or official OAuth/brand SVG logos.
- **BANNED**: Leaving unstyled `alert()` dialogs or exposed plaintext API keys in env tables.
