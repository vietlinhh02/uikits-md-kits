---
name: uikit-obsidian
description: Implements cohesive landing pages, 3-pane SaaS workspaces, command palettes, hairline-divided 4-column pricing tables, monochrome editorial customer grids, auth flows, settings, and issue triage consoles using the Obsidian Precision Workspace design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "obsidian"
  version: "2.1.0"
  category: "saas-workspace"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/obsidian-hero.webp"
---

# uikit-obsidian — Master Execution Protocol (v2.1.0)

You are building UI with the **Obsidian — Precision Workspace** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**PRECISION EXECUTION MANDATE:**
Apply the 4-step obsidian luminance ladder, `1px inset` moonlit hairlines, `Inter` `"cv01"`/`"ss03"` weight `510` (`-0.022em` tracking), `#d0d6e0` silver-metallic secondary ink, hairline-divided 4-column pricing (`PricingColumns.tsx`), filterable editorial case studies (`CustomerEditorialGrid.tsx`), keyboard shortcuts (`⌘K`, `J`/`K`, `C`, `Esc`), and token-driven Light & Dark modes **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/PricingColumns.tsx`, `templates/CustomerEditorialGrid.tsx`, `templates/IssueBadge.tsx` |
| **SaaS Workspace / Console** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/WorkspaceShell.tsx`, `templates/CommandPalette.tsx`, `templates/IssueBadge.tsx`, `templates/Sparkline.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Pricing & Enterprise Tiers** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/PricingColumns.tsx` |
| **Customers / Case Studies** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `tokens.css` | `templates/CustomerEditorialGrid.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | Verify every item before final output |

---

## 2. Bootstrap Procedure (Step 0)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.ln-root` (`font-feature-settings: "cv01" 1, "ss03" 1`).
2. **Import `tokens.css`**:
   Load CSS variables, `.ln-panel`, `.ln-stage-glow`, `.ln-silver-text`, `.ln-arrow-cta`, and compositor-only `.ln-reveal` into `src/app/globals.css`.
3. **Install Starter Primitives**:
   Copy `templates/WorkspaceShell.tsx`, `templates/CommandPalette.tsx`, `templates/PricingColumns.tsx`, `templates/CustomerEditorialGrid.tsx`, `templates/IssueBadge.tsx`, `templates/Sparkline.tsx`, and `templates/ScrollReveal.tsx` into `src/components/uikit-obsidian/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Flat Obsidian Canvas + Subtle Top Stage Sheen**: Use `#08090a` (`--ln-bg`) with `.ln-stage-glow` (`rgba(255,255,255,0.04)` radial), never purple rainbow blobs behind marketing heroes.
2. **Four-Step Surface Ladder & Inset Hairlines**: Express depth through `#08090a` -> `#0f1011` -> `#141516` -> `#191a1b` paired with `1px solid var(--ln-border)` and `--ln-inset-hairline`.
3. **Token-Driven Light & Dark Mode Parity**: Templates (`WorkspaceShell`, `CommandPalette`, `PricingColumns`) MUST read `var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--border)`, and `var(--foreground)`—never hardcode dark-only hexes inside shared components.
4. **Marketing vs Workspace CTA Discipline**: Marketing hero uses crisp white pill `Sign up` (`#f7f8f8` on `#08090a`); secondary dark pill uses `#2e2e32`; active workspaces reserve `#5e6ad2` strictly for ONE primary action per view (`New issue`).
5. **Weight `510`, `-0.022em` Tracking & `#d0d6e0` Silver Ink**: Use `500`/`510` weight (`64px` H1, `48px` H2) with `"cv01", "ss03"` features—never heavy `800`/`900` weights.
6. **Hairline-Divided 4-Column Pricing (`PricingColumns.tsx`)**: Use `divide-x` `1px` vertical rails (`Free`, `Basic`, `Business`, `Enterprise`) with an interactive `#5e6ad2` `Billed yearly` pill switch and `tabular-nums` figures.
7. **Monochrome / Solid-Stage Editorial Cards (`CustomerEditorialGrid.tsx`)**: Showcase customer stories in a filterable 3-column `16:9` grid with centered SVG brand marks and `.ln-arrow-cta` chevron slides.
8. **Always Wire `⌘K` Command Palette**: Support opening via header trigger or `Cmd+K` / `Ctrl+K`, keyboard arrows (`↑`/`↓`), `Enter`, and `Esc` close.
9. **Tabular Numerals Everywhere**: Apply `tabular-nums` to issue IDs (`DRV-8852`, `ENG-412`), pricing figures (`$10`, `$16`), cycle counts, and timestamps.
10. **Compositor-Only Micro-Motion (Zero Blur Lag)**: Hover rows step one luminance rung in `140ms`; arrows slide `+3px` (`cubic-bezier(0.25, 1, 0.5, 1)`); `<ScrollReveal />` uses `420ms` translate + opacity without `blur()`.
11. **Complete App State Parity**: Include styled Loading skeletons (`var(--muted)`), Empty queue (`Inbox zero achieved` + `[C]`), and Error banners (`#eb5757` subtle tint + Retry).
12. **Mandatory Media, Icon & Mobile Gate**: Use `@phosphor-icons/react` (`weight="regular"`), clean geometric `<svg>` marks, or verified `<img>` assets; collapse cleanly at `390px` with `0px` horizontal overflow.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#0f1011`, `#141516`, `#191a1b`, or `border-white/[0.08]` inside reusable templates that promise `[data-theme="light"]` / `.light` parity.
- **BANNED**: Glowing purple neon blobs behind hero headlines or bloated `blur(8px)` sluggish scroll reveals.
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), rainbow gradient buttons, or heavy Material drop shadows.
- **BANNED**: Third-party trademarks (`Linear`, `OpenAI`, `Ramp`, `Coinbase`, `Cursor`) in generated templates/copy—use neutral names (`Obsidian`, `Northstar`, `Meridian`, `Canopy`, `Vertex`, `example.com`).
