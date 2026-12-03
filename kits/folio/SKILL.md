---
name: uikit-folio
description: Implements cohesive landing pages, interactive block workspaces, slash-command editors, relational database views, command palettes, auth flows, and data-viz using the Folio — Block Workspace design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "folio"
  version: "2.1.0"
  category: "productivity-docs"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/folio-hero.webp"
---

# uikit-folio — Master Execution Protocol (v2.1.0)

You are building UI with the **Folio — Block Workspace** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the warm white/stone luminance hierarchy (`#ffffff` / `#f6f5f4`), contextual pastel washes (`#f2f9ff`, `#fff5ed`, `#fbebf4`), `"lnum", "locl" 0, "ss01"` OpenType styling, ultra-subtle multi-stop card shadows, slash-command block editing (`BlockSlashEditor.tsx`), relational database table/board views (`DatabaseRollupView.tsx`), keyboard shortcuts (`⌘K`, `/`, `Esc`), and token-driven Light & Dark modes **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Block Editor / Document Canvas** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/BlockWorkspaceShell.tsx`, `templates/BlockSlashEditor.tsx`, `templates/CommandPalette.tsx` |
| **Relational Database & Board** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `DATA_VIZ.md`, `tokens.css` | `templates/DatabaseRollupView.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.fl-root` (`font-feature-settings: "lnum" 1, "locl" 0, "ss01" 1`) to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import `tokens.css` after `@import "tailwindcss";` in `src/app/globals.css` so Light/Dark semantic tokens (`--background`, `--surface`, `--card`, `--accent`), `.fl-tint-*`, `.fl-feather-mask`, `.fl-arrow-cta`, and compositor-only `.fl-reveal` activate automatically.
3. **Install Starter Primitives**:
   Copy `templates/BlockWorkspaceShell.tsx`, `templates/BlockSlashEditor.tsx`, `templates/DatabaseRollupView.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-folio/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"`) for all UI icons.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Warm Stone & Paper Surfaces**: Anchor document canvases on `#ffffff`, teamspace sidebars/drawers on `#f6f5f4` (`#f7f6f3` warm alt), and muted metadata on `#6f6e69`.
2. **Contextual Pastel Tints**: Differentiate block callouts, tags, and highlighted product zones using `--fl-tint-blue` (`#f2f9ff`), `--fl-tint-amber` (`#fff5ed`), and `--fl-tint-pink` (`#fbebf4`) with automatic `.dark` equivalents.
3. **Typography Scale & OpenType Figures**: Render Hero H1 at `clamp(38px, 5vw, 80px)` weight `500` (`"lnum", "ss01"`) and H2 at `40px`–`54px`; enforce `tabular-nums` on point totals, timestamps, counts, and table columns.
4. **Token-Driven Light & Dark Parity**: Shared components (`BlockWorkspaceShell`, `BlockSlashEditor`, `DatabaseRollupView`, `CommandPalette`) MUST read `var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--border)`, and `var(--accent)`—never hardcode light-only or dark-only surfaces.
5. **Whisper Elevation Discipline**: Use `1px solid var(--border)` paired with `--fl-shadow-card` (`0 0.7px 1.46px rgba(0,0,0,0.016), 0 3px 9px rgba(0,0,0,0.03)`), reserving larger shadows solely for floating overlays (`CommandPalette`, slash popovers).
6. **Interactive Slash Block Editing (`BlockSlashEditor.tsx`)**: Typing `/` or clicking `+ Insert block` opens an animated keyboard/mouse popover supporting headings, checklists, tinted callouts, and code blocks.
7. **Relational Table & Kanban Parity (`DatabaseRollupView.tsx`)**: Provide instant Table ↔ Board switching, status cycling pills, inline item creation, and a live `COUNT` / `SUM` rollup footer.
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `⌘K` / `Ctrl+K` to open `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Motion (Zero Blur Lag)**: Apply `cubic-bezier(0.175, 0.885, 0.32, 1.275)` spring pops for slash menus, `cubic-bezier(0.2, 0.8, 0.2, 1)` for hover arrows, and transform/opacity `<ScrollReveal />` respecting `prefers-reduced-motion`.
10. **Complete App States**: Implement Ready, Loading Skeleton (`animate-pulse`), Empty State with primary CTA, and Error Banner with `Retry` action on every view.
11. **Brand-Safe Media & Icons**: Use `@phosphor-icons/react` exclusively and RFC 2606 domains (`example.com`); never use raw ASCII glyphs or third-party trademarks.
12. **Pre-Flight Check**: Run `npx uikits-md check folio --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#ffffff`, `#f7f6f3`, or `border-[#efefef]` inside reusable templates without CSS variable fallbacks for `.dark` mode.
- **BANNED**: Sluggish `filter: blur()` transitions inside scroll reveals or dropdown entrances.
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), heavy Material drop shadows (`0 20px 50px`), or neon gradients behind document typography.
- **BANNED**: Third-party trademarks in workspace names or copy—use `Northstar Wiki`, `Meridian Docs`, `Folio`, and `example.com`.
