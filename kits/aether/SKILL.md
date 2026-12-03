---
name: uikit-aether
description: Implements weightless frontier AI & agent platform interfaces with radial particle canvases, multi-surface app/CLI/IDE switchers, 24px bento cards, filterable use-case directories, and 4-tier plan matrices using the Aether design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates, and governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "aether"
  version: "2.1.0"
  category: "ai-platform"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/aether-hero.webp"
---

# uikit-aether — Master Execution Protocol (v2.1.0)

You are building UI with the **Aether — Weightless Frontier** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**WEIGHTLESS FRONTIER MANDATE:**
Craft crisp `#ffffff` / `#f8f9fc` atmospheric canvases grounded by `#121317` obsidian ink, `#3279f9` luminous frontier blue accents, `<OrbitalParticleCanvas />` radial dot-wave backdrops, `9999px` pill CTAs, `24px` bento cards with dual-layer elevation, interactive 4-surface agent switchers (`Desktop App`, `CLI`, `IDE Extensions`, `SDK`), and full Light/Dark CSS variable parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Frontier AI / Agent Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/OrbitalParticleCanvas.tsx`, `templates/ScrollReveal.tsx`, `templates/EditorialBentoCard.tsx` |
| **Agent Console / Docs Surface Switcher** | `DESIGN.md`, `APP_PATTERNS.md` (§1), `MOTION.md`, `tokens.css` | `templates/AgentSurfaceSwitcher.tsx`, `templates/Sparkline.tsx` |
| **Use-Case / Model Directory** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `tokens.css` | `templates/UseCaseFilterGrid.tsx`, `templates/EditorialBentoCard.tsx` |
| **Pricing & Quota Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/PlanTierGrid.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | Every gate verified before response |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`--font-jakarta`, weights `400`, `500`, `600`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google` and attach both variables to `<html>`.
2. **Import `tokens.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` after `@import "tailwindcss";`.
3. **Install Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/OrbitalParticleCanvas.tsx`, `templates/AgentSurfaceSwitcher.tsx`, `templates/UseCaseFilterGrid.tsx`, `templates/PlanTierGrid.tsx`, and `templates/EditorialBentoCard.tsx` exist in `src/components/uikit-aether/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Optical White `#ffffff` + `#f8f9fc` Surface Hierarchy**: Anchor light canvases on `#ffffff` with `#f8f9fc` / `#eff2f7` surface containers, and map Dark Mode cleanly to `#121317` canvas / `#18191d` cards / `#212226` chips via CSS variables (`var(--background)`, `var(--card)`, `var(--secondary)`).
2. **Real `<canvas>` Orbital Particle Field (`OrbitalParticleCanvas.tsx`)**: Back hero sections with a live radial dot-wave `<canvas>` (`#3279f9` + subtle `#0ebc5f` / `#de249e` accents) featuring `IntersectionObserver` pause and `prefers-reduced-motion` static fallback — never a blurry generic purple blob.
3. **Lightweight Negative-Tracked Display Type**: Style Hero H1 (`clamp(38px, 6vw, 80px)`) at `font-weight: 500` (400–500 range, never heavy 800 bold), `line-height: 1.03`, and optical tracking suited to the chosen open font.
4. **Slim Announcement Strip + Clean Pill Nav**: Render a dismissible top announcement bar (`NEW` pill + `Read post ->`) below a clean nav with brand prism emblem left, quiet text links center, and `rounded-full` outlined + `#121317` solid primary CTAs right.
5. **9999px Pill Buttons Everywhere**: All primary (`#121317` on light / `#e8eaed` on dark), secondary outlined, and tonal `#eff2f7` action buttons MUST use `rounded-full` (`9999px`), never boxy `rounded-md` marketing buttons.
6. **4-Surface Interactive Switcher (`AgentSurfaceSwitcher.tsx`)**: Group `Desktop App`, `CLI Client`, `IDE Extensions`, and `Programmatic SDK` tabs with bottom active bar indicators switching an embedded live DOM agent workspace (`Worked for 11s >`, inline file pills, diff summary, and terminal/SDK output).
7. **Faceted Use-Case Directory (`UseCaseFilterGrid.tsx`)**: Pair a left facet sidebar (`Topics` and `tabular-nums` counts) with a pill search input (`Search use cases...`) and `rounded-[24px]` 3-column cards.
8. **4-Tier Journey Pricing Grid (`PlanTierGrid.tsx`)**: Display 4 `rounded-[24px]` tier cards (with an emphasized `#3279f9` luminous rim) and a working billing toggle. Label sample prices and connect each CTA to the consuming app.
9. **Research Editorial Bento Cards (`EditorialBentoCard.tsx`)**: Style media/research cards with `rounded-[24px]`, atmospheric radial sky washes, category chips, `cubic-bezier(0.16, 1, 0.3, 1)` image scale on hover, and micro-chevron slide.
10. **Complete App State Parity**: Include styled **Loading Skeletons** (`bg-[var(--muted)]` shimmer), **Empty Search Frame** (`No matching workflows` + `Reset filters` pill), and **Quota/Rate-Limit Error Banner** (`#d93025` / `#f28b82` with Retry action).
11. **100% CSS-Variable Dark Mode Parity**: Never hardcode `#ffffff`, `#121317`, or `#f8f9fc` inside reusable card or shell primitives — always bind `var(--background)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, and `var(--accent)`.
12. **Mobile & CLI Gate**: Stack sidebars, 4-surface tabs, and pricing grids cleanly at `390x844` with `0px` horizontal overflow and run `npx uikits-md check aether --dir .` cleanly.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Using `rounded-3xl` utility class (use `rounded-[24px]` / `rounded-2xl` / `rounded-full` per `lint.json`) or mixing sharp `0px` marketing cards with pill CTAs.
- **BANNED**: Generic `bg-gradient-to-r from-indigo-500 to-pink-500` CSS blobs pretending to be an interactive orbital particle canvas.
- **BANNED**: Heavy `font-extrabold` (`800`) hero headings — Aether uses calm, confident `450–500` weight with tight negative tracking (`-0.025em`).
- **BANNED**: Placeholder image URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or un-fallback'd `opacity: 0` scroll reveals.
