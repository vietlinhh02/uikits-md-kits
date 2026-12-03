---
name: uikit-canvas
description: Implements cohesive landing pages, multiplayer design studios, interactive token & auto-layout inspectors, command palettes, auth flows, and data-viz using the Canvas — Multiplayer Studio design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "canvas"
  version: "2.1.0"
  category: "design-tools"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/canvas-hero.webp"
---

# uikit-canvas — Master Execution Protocol (v2.1.0)

You are building UI with the **Canvas — Multiplayer Studio** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the crisp `#ffffff` / `#fafafa` marketing studio <-> `#1e1e1e` / `#252526` / `#2c2c2c` dark design tool duality paired with ambient violet+lime mesh washes (`rgba(77,73,252,0.125)` + `rgba(228,255,151,0.082)`), `400`-weight `-1.44px` tracked hero headlines (`"kern"` feature), `inset 0 0 0 1px` frames, `0 24px 70px rgba(0,0,0,0.1)` stage shadows, multiplayer artboards (`MultiplayerStage.tsx`), Auto-Layout inspectors (`TokenInspectorPanel.tsx`), and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Gallery Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Multiplayer Canvas Editor** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/StudioCanvasShell.tsx`, `templates/MultiplayerStage.tsx`, `templates/CommandPalette.tsx` |
| **Auto-Layout & Token Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `DATA_VIZ.md`, `tokens.css` | `templates/TokenInspectorPanel.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Team Libraries & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.cv-root` (`"kern" 1`) to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--card`, `--primary` (`#0d99ff`), `--highlight` (`#a259ff`), `.cv-stage-backdrop`, `--cv-shadow-stage`, and `.cv-reveal` work seamlessly.
3. **Install Starter Primitives**:
   Copy `templates/StudioCanvasShell.tsx`, `templates/MultiplayerStage.tsx`, `templates/TokenInspectorPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-canvas/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Crisp Studio Duality**: Anchor marketing galleries on `#ffffff`/`#fafafa` + `--cv-mesh-ambient` wash and design workspace shells on `#1e1e1e`/`#252526`/`#2c2c2c` in `.dark`.
2. **Multiplayer Cursor & Tool Colors**: Reserve `#0d99ff` for primary selection outlines/tools, `#a259ff` for collaborator badges/variants, `#14ae5c` for valid tokens, and `#f24e1e` for warnings.
3. **Lightweight Display & Kerning (`-0.02em`)**: Render H1 at `clamp(38px, 5vw, 72px)` (`86px` on `/pricing`) at weight `400` (`"kern" 1`) paired with uppercase `+0.5px`-tracked `14px` eyebrows and `tabular-nums` coordinates (`W`, `H`, `gap`, `radius`).
4. **Inset Hairlines & Deep Stage Shadow**: Frame artboards with `--cv-inset-frame` (`inset 0 0 0 1px`) and `--cv-shadow-stage` (`0 24px 70px rgba(0,0,0,0.1)`).
5. **Token-Driven Light & Dark Parity**: Shared templates (`StudioCanvasShell`, `MultiplayerStage`, `TokenInspectorPanel`) MUST read semantic CSS variables rather than hardcoding static surfaces.
6. **Interactive Multiplayer Stage (`MultiplayerStage.tsx`)**: Support tool bar selection (`Cursor`, `Frame`, `Pen`, `Text`), artboard switching, corner-radius adjustment, and live collaborator cursor badges.
7. **Auto-Layout & Token Inspector (`TokenInspectorPanel.tsx`)**: Support Row/Column axis toggle, `gap` slider, `radius` slider, and fill swatch switcher updating a live bounded frame.
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Glide Motion**: Apply `cubic-bezier(0.22, 1, 0.36, 1)` glide transitions respecting `prefers-reduced-motion`.
10. **Complete App States**: Implement Ready, Loading Skeleton, Empty Layer Tree with `"New Frame"` CTA, and `#f24e1e` Sync Error banner with `Retry`.
11. **Strict Phosphor Icons**: Never use ASCII glyphs for tool icons; use `@phosphor-icons/react` (`Cursor`, `FrameCorners`, `PenNib`, `SlidersHorizontal`).
12. **Pre-Flight Check**: Run `npx uikits-md check canvas --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#ffffff` or `#1e1e1e` inside reusable templates without CSS variable overrides for Light/Dark parity.
- **BANNED**: Heavy `800`/`900` weights on hero headings (keep weight `400` tight-tracked `"kern" 1`).
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` scroll reveals, or third-party design-tool trademarks.
