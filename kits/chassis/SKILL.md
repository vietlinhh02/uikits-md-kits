---
name: uikit-chassis
description: Implements cohesive landing pages, industrial hardware consoles, tactile rotary encoder grids, 16-step pattern sequencers, command palettes, auth flows, and data-viz using the Chassis — Industrial Hardware design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "chassis"
  version: "2.1.0"
  category: "hardware-industrial"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/chassis-hero.webp"
---

# uikit-chassis — Master Execution Protocol (v2.1.0)

You are building UI with the **Chassis — Industrial Hardware** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the CNC anodized aluminum palette (`#d3d4d7` -> `#e5e5e5` -> `#eaeae8`), pitch-black schematic meter bays (`#000000` / `#f1f2f2` ink), embossed 2-sided highlights (`--ch-emboss`), `8.67px` hardware bezel corners, `#ff4d00` safety-orange tactile detents, interactive rotary channels (`HardwareKnobGrid.tsx`), 16-step matrix sequencers (`SequencerStepMatrix.tsx`), and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Hardware Product Grid / Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Rotary Mixer & DSP Console** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/HardwareGridShell.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/CommandPalette.tsx` |
| **Pattern Sequencer Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `ACCESSIBILITY.md`, `tokens.css` | `templates/SequencerStepMatrix.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette / Unit Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Unit Specs & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Space_Grotesk` (`weight: ["300", "400", "500", "600", "700"]`, `--font-space-grotesk`) and `Space_Mono` (`weight: ["400", "700"]`, `--font-space-mono`), attaching `.ch-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--card`, `--primary` (`#ff4d00`), `--ch-emboss`, `--ch-bezel-radius`, and `.ch-reveal` activate automatically.
3. **Install Starter Primitives**:
   Copy `templates/HardwareGridShell.tsx`, `templates/HardwareKnobGrid.tsx`, `templates/SequencerStepMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-chassis/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="thin"` / `weight="regular"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Anodized Aluminum & Pitch Schematic Duality**: Anchor exterior enclosures on `#d3d4d7` / `#e5e5e5` / `#eaeae8` (`#111111` / `#1c1c1a` in `.dark`) paired with `#000000` (`#f1f2f2` ink) OLED readout bays.
2. **Embossed Tactile Bevels (`--ch-emboss`)**: Apply top-left crisp white highlight (`inset 1px 1px 0 rgba(255,255,255,0.85)`) paired with bottom-right chamfer shadow (`inset -1px -1px 0 rgba(0,0,0,0.12)`) and `8.67px` bezel radii.
3. **Safety-Orange `#ff4d00` Detent Restraint**: Reserve `#ff4d00` for active LEDs, armed sequencer cells, play triggers, and focal dials—pair with `#d92d20` strictly for `MUTE` / overload faults.
4. **Precision Technical Typography**: Use `Space Mono` uppercase labels (`10px`–`11px`, `+0.06em` tracking) paired with `tabular-nums` for BPM, dB gain, Hz frequency, and step coordinates.
5. **Token-Driven Light & Dark Parity**: Shared templates (`HardwareGridShell`, `HardwareKnobGrid`, `SequencerStepMatrix`) MUST bind to CSS variables cleanly.
6. **Rotary Encoder Console (`HardwareKnobGrid.tsx`)**: Support tactile `+`/`-` parameter detents rotating live SVG dial arcs (`PREAMP GAIN`, `LP FILTER`, `TAPE DRIVE`, `WET / DRY`), channel `MUTE` switches, transport Play/Pause, and BPM stepper.
7. **16-Step Matrix Sequencer (`SequencerStepMatrix.tsx`)**: Support `KICK`/`SNARE`/`SYNTH` row toggles with `aria-pressed`, step cursor highlight, `RANDOM`, and `CLEAR` actions.
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Detent Motion**: Apply `120ms` physical `translateY(1px)` key presses, `chBulge` feedback, and compositor-only `<ScrollReveal />` respecting `prefers-reduced-motion`.
10. **Complete App States**: Implement Ready, Loading Skeleton, Empty Rack slot with action, and `#d92d20` DSP Overload alert with `Reset`.
11. **Strict Phosphor Hardware Icons**: Use `Faders`, `Disc`, `Equalizer`, `Waveform`, `SlidersHorizontal` (`@phosphor-icons/react`), never raw ASCII characters.
12. **Pre-Flight Check**: Run `npx uikits-md check chassis --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Soft glowing Material drop shadows or `rounded-3xl` bubbly cards on industrial controls (use crisp `4px` / `8.67px` chamfers).
- **BANNED**: Hardcoding `#eaeae8` without `var(--card)`/`var(--surface)` overrides for `.dark` OLED hardware mode.
- **BANNED**: Sluggish `filter: blur()` scroll reveals or third-party synthesizer hardware trademarks.
