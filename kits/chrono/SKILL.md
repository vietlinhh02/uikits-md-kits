---
name: uikit-chrono
description: Implements cohesive landing pages, interactive scheduling consoles, 3-pane slot pickers, weekly availability schedule editors, command palettes, auth flows, and data-viz using the Chrono — Scheduling & Booking design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "chrono"
  version: "2.1.0"
  category: "productivity-scheduling"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/chrono-hero.webp"
---

# uikit-chrono — Master Execution Protocol (v2.1.0)

You are building UI with the **Chrono — Scheduling & Booking** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the crisp `#ffffff` / `#f3f4f6` / warm `#fbfaf7` stage triad paired with bold `700`-weight tight-tracked headings (`-0.8px` H1 `/` -> `-0.56px` H2), `#242424` charcoal contrast tiers, top button bevels (`inset 0 1px 0 0 rgba(255,255,255,0.16)`), interactive 3-pane slot selection (`BookingSlotPicker.tsx`), weekly working hours (`AvailabilityScheduleEditor.tsx`), and full Light/Dark semantic tokens **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Landing Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **3-Pane Booking Flow** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/BookingSlotPicker.tsx`, `templates/StatusBadge.tsx` |
| **Scheduling Admin Console** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `tokens.css` | `templates/BookingCalendarShell.tsx`, `templates/AvailabilityScheduleEditor.tsx`, `templates/CommandPalette.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Calendar Sync & OAuth** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.cr-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--card`, `--primary` (`#18181b` / `#f5f5f5`), `--highlight` (`#22c55e`), `--cr-inset-bevel`, `.cr-arrow-cta`, and `.cr-reveal` work seamlessly.
3. **Install Starter Primitives**:
   Copy `templates/BookingCalendarShell.tsx`, `templates/BookingSlotPicker.tsx`, `templates/AvailabilityScheduleEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-chrono/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Warm White + Slate Triad**: Anchor main pages on `#ffffff` and `#f3f4f6`, booking backdrops on warm `#fbfaf7`, and high-contrast pricing sections on `#242424` charcoal (`#f5f5f5` in `.dark`).
2. **Bold Display Hierarchy**: Render H1 at `clamp(38px, 5vw, 80px)` weight `700` (`-0.8px` tracking), app store headers at `72px`, and section H2 at `56px` (`-0.56px` tracking).
3. **Strict `tabular-nums` Numerals**: Apply `tabular-nums` to every clock face (`12:30`), slot button (`10:30 AM` / `14:00`), duration (`30m`), and schedule window.
4. **Button Top Bevels & Crisp Radii**: Primary buttons use `#18181b` with `inset 0 1px 0 0 rgba(255,255,255,0.16)` at `8px`–`10px` radii; cards sit at `14px`–`22px`.
5. **Token-Driven Light & Dark Parity**: Shared templates (`BookingCalendarShell`, `BookingSlotPicker`, `AvailabilityScheduleEditor`) MUST read CSS variables (`--background`, `--surface`, `--card`, `--foreground`, `--border`) so `.dark` (`#111111`/`#1c1c1c`) renders cleanly.
6. **Interactive 3-Pane Slot Picker (`BookingSlotPicker.tsx`)**: Support clickable calendar dates, `12h`/`24h` time format switches, timezone selection, and booking confirmation feedback.
7. **Weekly Working Hours (`AvailabilityScheduleEditor.tsx`)**: Support per-day `role="switch"` toggles, time bound selects, timezone picker, `"Copy Mon to M–F"` shortcut, and notice buffer pills (`0m`/`15m`/`30m`).
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Motion**: Use `cubic-bezier(0.16, 1, 0.3, 1)` expo ease and `cubic-bezier(0.19, 1, 0.22, 1)` slot snap respecting `prefers-reduced-motion`.
10. **Complete App States**: Implement Ready, Loading Skeleton, Empty Day ("No slots open"), and Error Banner (`#ef4444`) with `Retry`.
11. **Brand-Safe Copy & Media**: Use `Chrono`, `Elena Rostova`, `chrono.example.com/elena/30min`, and DiceBear SVG avatars exclusively.
12. **Pre-Flight Check**: Run `npx uikits-md check chrono --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#ffffff`, `#f6f6f6`, or `#18181b` inside reusable templates without CSS variable overrides for `.dark`.
- **BANNED**: Sluggish `filter: blur()` scroll reveals or `rounded-3xl` (blocked by `lint.json`).
- **BANNED**: Using ASCII characters (`▾`, `→`, `●`) instead of `@phosphor-icons/react` or using third-party scheduling trademarks.
