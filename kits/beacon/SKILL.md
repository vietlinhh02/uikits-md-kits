---
name: uikit-beacon
description: Implements frosted dark-glass command launchers, extension stores, hotkey settings, data-viz, and atmospheric desktop landing pages using the Beacon Glass Launcher design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Dark & Light modes, 5 TSX templates including Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "beacon"
  version: "2.1.0"
  category: "developer-tool"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/beacon-hero.webp"
---

# uikit-beacon — Master Execution Protocol (v2.1.0)

You are building UI with the **Beacon — Glass Launcher** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**FROSTED LAUNCHER MANDATE:**
Craft deep `#07080a` obsidian canvases illuminated by diagonal crimson-coral `#ff6363` optical beams, translucent specular-edged `.rc-glass` launcher overlays, physical `.rc-kbd` hotkey keycaps (`⌘ Space`, `⌥ ↵`), keyboard-navigable command filtering, and rich extension store grids **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Desktop Tool Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/HotkeyChord.tsx`, `templates/ProPricingGlass.tsx` |
| **Command Launcher / Palette App** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/GlassLauncher.tsx`, `templates/HotkeyChord.tsx`, `templates/ExtensionCard.tsx` |
| **Extension Store / Marketplace** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/ExtensionCard.tsx`, `templates/HotkeyChord.tsx` |
| **Auth, Pro Sync & Hotkey Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `tokens.css` | `templates/HotkeyChord.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | Every gate verified before response |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google` and attach both variables to `<html>`.
2. **Import `tokens.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` after `@import "tailwindcss";`.
3. **Install Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/GlassLauncher.tsx`, `templates/ExtensionCard.tsx`, and `templates/HotkeyChord.tsx` exist in `src/components/uikit-beacon/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Deep Obsidian Void `#07080a`**: Anchor marketing & launcher views on pitch obsidian `#07080a` framed by translucent frosted glass panels (`bg-white/[0.08]` + `backdrop-blur-2xl`) over atmospheric light beams.
2. **Specular Top-Edge Hairlines**: Give every glass capsule, launcher modal, and store card `border-white/20`–`border-white/25` borders plus an `inset 0 1px 0 rgba(255,255,255,0.25)` top catchlight.
3. **Floating Frosted Top Nav Capsule**: Render marketing navbars inside centered rounded-2xl dark glass pills featuring the crisp `#ff6363` Beacon emblem left, centered nav links, and bright white `Download` pill with official Apple SVG right.
4. **Atmospheric Diagonal Crimson Beams**: Back hero sections with real optical light-shaft artwork (`/media/raycast-crimson-beams.webp`) rather than cheap blurred purple CSS gradients.
5. **Bold Focused Centerpiece Typography**: Style hero H1 (`clamp(36px, 4.8vw, 64px)`) with `font-weight: 600`, tight `-0.035em` tracking, crisp `#ffffff` fill, and centered max-`54ch` `#a1a1aa` subcopy.
6. **Split Command List + Inspector Pane**: Mirror the native Beacon launcher UI with top search bar (`Type to filter entries...`), left keyboard-navigable results list (`hover`/`selected` row glow), right metadata/preview inspector, and sticky bottom action bar (`Open Command ↵`, `Actions ⌘ K`).
7. **Tactile Keycap Chords Everywhere**: Render shortcuts inside physical `.rc-kbd` caps (`⌥ Space`, `⌘ K`, `⇧ ⌘ V`) with crisp inner bevel depth.
8. **Snappy `150ms–200ms` Launcher Pop Motion**: Keyboard navigation responds at `150ms`, launcher overlays pop at `0.985 -> 1`, and below-the-fold sections settle smoothly via `<ScrollReveal />`.
9. **Interactive Extension Store Grid**: Allow real-time search, category filtering, and interactive `Install` -> `Installed` toggle state on cards.
10. **Complete App State Parity**: Include styled **Loading Skeletons**, **Empty Results Frame** (`No commands matching query` with Clear trigger), and **Conflict / Sync Error Banner** (`#ff6363`).
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects a diagonal optical beam backdrop, macOS desktop wallpaper, extension icon, avatar, or OAuth/platform logo (Apple, Google, GitHub, Beacon mark), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Mobile & Desktop Gate**: Stack split launcher panes vertically at `390x844` with zero horizontal overflow and verify all items in `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Light-mode pastel washes on Beacon surfaces or bright white page canvases (`example.com` is unmistakably dark glass obsidian).
- **BANNED**: Blurry rainbow gradient blobs masquerading as Beacon's crisp stippled crimson light beams.
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"⌘"`, `"A"`) where official SVG logos or real rendered imagery belong.
- **BANNED**: Unresponsive keycaps or fake search bars that do not actually filter items.
