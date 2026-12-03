---
name: uikit-blitz
description: Implements high-density browser game portals, genre-adaptive in-game HUDs (Action/.IO, Casual/Puzzle, RPG/Strategy, Racing/Arcade), tactile 3D play buttons, instant-play 16:9 player wrappers, and multiplayer lobby HUDs using the Blitz — Browser Game Portal design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "blitz"
  version: "2.1.0"
  category: "gaming-arcade"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/blitz-hero.webp"
---

# uikit-blitz — Master Execution Protocol (v2.1.0)

You are building UI with the **Blitz — Browser Game Portal** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs), synthesized from modern instant-play browser arcade portals and genre-specific game HUD psychology. Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Never build flat, generic SaaS cards for games. Apply the midnight arcade canvas (`#0f1117` -> `#17191f` -> `#1c2233`), translucent glass tiles (`rgba(255,255,255,0.07)`), `285deg` studio gradients (`--bz-grad-*`), `#c7ff5b` acid lime + `#6842ff` electric violet + `#00e5ff` neon cyan accents, squircle cards (`16px`–`20px`), tactile 3D squishy Play triggers (`0 4px 0 #311b92`), genre-adaptive discovery grids (`ArcadeGameTileGrid.tsx`), squad matchmaking drawers (`LobbyMatchmakingDrawer.tsx`), and full Dark/Light parity **automatically on the very first pass**.

---

## 1. Genre-Adaptive UI Matrix (Mandatory Selection)

Before rendering a game stage, HUD, or portal section, match the UI grammar to the game's genre:

| Game Genre | HUD Presence & Placement | Color & Surface Grammar | Button & Typography Style |
| :--- | :--- | :--- | :--- |
| **Action / .IO Shooter** | Peripheral corners: Minimap radar, HP/Shield bars, Kill-feed, Ping | Carbon dark (`#0f1117`), Cyan (`#00e5ff`) & Warning Rose (`#f43f5e`) | Sharp tactical bevels, uppercase `JetBrains Mono` telemetry (`tabular-nums`) |
| **Casual / Puzzle** | Minimal top corners: Moves/Time, Score, Streak multiplier | Jewel `285deg` studio gradients (`#171d2e -> #1f645c`), Acid Lime (`#c7ff5b`) | Squishy 3D pill buttons (`0 4px 0` shadow + `active:translate-y-[3px]`) |
| **RPG / Strategy** | Persistent workbench: Top resource bar, bottom 4–6 slot ability deck | Obsidian-arcane (`#17191f`), Gold (`#fbbf24`), Electric Violet (`#6842ff`) | Framed cards with rarity badges (`EPIC`, `LEGENDARY`), crisp stats |
| **Racing / Arcade** | Speedometer gauge, Nitro boost bar, Lap timer, `POS 1/8` rank badge | Midnight (`#0f1117`), Cyan (`#00e5ff`) & Acid Lime (`#c7ff5b`) | Dynamic display headings, `tabular-nums` millisecond timers |

---

## 2. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Game Portal / Bento Grid** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/GamePortalShell.tsx`, `templates/ArcadeGameTileGrid.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Multiplayer Lobby & Matchmaking** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `DATA_VIZ.md`, `tokens.css` | `templates/LobbyMatchmakingDrawer.tsx`, `templates/CommandPalette.tsx`, `templates/Sparkline.tsx` |
| **Genre-Adaptive Play Stage** | `DESIGN.md`, `APP_PATTERNS.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/GamePortalShell.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 3. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Space_Grotesk`, `Inter`, and `JetBrains_Mono` via `next/font/google` and attach `.bz-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background` (`#0f1117`), `--surface` (`#17191f`), `--highlight` (`#c7ff5b`), `--violet` (`#6842ff`), `.bz-btn-3d`, and `.bz-reveal` activate automatically.
3. **Install Starter Primitives**:
   Copy `templates/GamePortalShell.tsx`, `templates/ArcadeGameTileGrid.tsx`, `templates/LobbyMatchmakingDrawer.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-blitz/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 4. The 12-Point Automatic First-Pass Contract

1. **OLED Midnight + Vibrant Tile Contrast**: Anchor portal shells on `#0f1117` / `#17191f` / `#1c2233` (`[data-theme="light"]` `#f8fafc`/`#ffffff`) so `285deg` cover gradients and neon accents pop immediately.
2. **Acid Lime & Electric Violet Balance**: Pair dark `#0f1a00` ink over `#c7ff5b` lime active filters/badges (`14.1:1` AAA) and `#ffffff` over `#6842ff` violet 3D buttons.
3. **Tactile 3D Play Buttons (`.bz-btn-3d` / `.bz-btn-cyan`)**: Primary Play/Ready CTAs use solid bottom depth (`0 4px 0 #311b92`) and compress `translateY(3px)` on `:active`.
4. **Zero-Friction Guest Play**: Never gate instant launch behind forced signup modals; support 1-click guest lobby join.
5. **Squircle Discovery Grid (`ArcadeGameTileGrid.tsx`)**: Support genre pills (`All`, `Action`, `Racing`, `Puzzle`), `285deg` studio gradients, live player counts (`tabular-nums`), and instant `STAGE LOADED` switching.
6. **Multiplayer Matchmaking Console (`LobbyMatchmakingDrawer.tsx`)**: Support room code copy (`ORBIT-882`), region ping selectors (`18ms`/`34ms`/`22ms`), squad readiness rows, and 3D `READY UP` switch.
7. **Collapsible Category Rail & Drawer A11y**: Sticky left rail (`Discover`, `Trending`, `.IO Multiplayer`, `Tournaments`, `Favorites`) exposes `aria-current="page"` and `Esc`-dismissible mobile dialog.
8. **Keyboard Command Palette (`⌘K`)**: Support `Cmd/Ctrl+K` quick game search and `Esc` modal/theater exit.
9. **GPU-Composited Portal Motion**: Apply `cubic-bezier(0.34, 1.2, 0.64, 1)` elastic tile hover (`scale(1.03)`) and compositor-only `<ScrollReveal />` without touching WebGL CPU budgets.
10. **Complete 4-State Parity**: Implement Ready, Loading Skeleton, Empty Favorites CTA, and `#ef4444` Server Disconnect Alert with `Reconnect`.
11. **Brand-Safe Copy & Scenes**: Use `Blitz`, `Orbit Drift Turbo`, `Hexa Siege .IO`, `ApexDrift`, and original SVG/local artwork without third-party portal trademarks.
12. **Pre-Flight Check**: Run `npx uikits-md check blitz --dir .` and `tsc --noEmit` before finishing.

---

## 5. Explicitly Forbidden Anti-Patterns

- **BANNED**: White text on `#c7ff5b` acid lime or `#00e5ff` cyan controls (always pair `#0f1a00` / `#0b0d14` dark ink).
- **BANNED**: Flat borderless SaaS rectangles replacing `16px` squircle tiles and 3D pressed CTAs.
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` scroll reveals, or third-party browser-game portal names.
