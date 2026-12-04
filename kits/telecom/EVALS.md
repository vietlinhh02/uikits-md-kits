# Telecom — Global Carrier · Verification & Evaluation Suite (v2.2.0)

Run these 6 automated and visual evaluation assertions against every application built with `uikit-telecom`.

---

## Eval 1 — Strict 0px Architectural Geometry & CLI Anti-Vibecode Gate
- **Check**: Run `npx uikits-md check telecom --dir .`
- **Pass Criteria**: `0` errors across all scanned `.tsx` and `.css` files; zero occurrences of `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `shadow-2xl`, generic indigo/purple/pink gradients, or hardcoded placeholder media URLs.

## Eval 2 — Dual-Mode Token Parity & WCAG 2.2 AA Contrast
- **Check**: Toggle `[data-theme="light"]` ↔ `[data-theme="dark"]` across all screens.
- **Pass Criteria**:
  - Light canvas `#ffffff` / `#121216` ink (`18.69:1`), primary `#d9001b` / `#ffffff` ink (`5.29:1`).
  - Dark canvas `#0d0d10` / `#f6f6f8` ink (`17.98:1`), primary `#f43f5e` / `#0d0d10` ink (`5.29:1`).
  - Zero raw `#hex` literals in reusable `templates/*.tsx`.

## Eval 3 — Flagship Hero Telemetry Card Precision & Zero Collisions
- **Check**: Inspect the Landing Hero Telemetry Card at `390px`, `768px`, `1080px`, and `1440px`, and switch across all 4 regional tabs (`North America`, `Western Europe`, `East Asia`, `Nordic Core`).
- **Pass Criteria**: Specular top hairline frame visible; Y/X coordinate axes crisp and legible; every SVG callout label sits inside an opaque `0px` backdrop with zero text-on-line or text-on-text overlap; live throughput and latency metrics update immediately on tab switch.

## Eval 4 — Live Cross-Screen State & Configurator Recalculation
- **Check**:
  1. In `Plans`, change Lines (`1 -> 5`), switch Data Tier (`Essential` -> `Ultra 5G + Fiber`), and toggle `Global Roaming`. Verify monthly bill, multi-line discount, and per-line rate recalculate immediately with `toLocaleString("en-US")`.
  2. In `Settings`, switch Billing to `Annual (-15%)`, disable `Show latency ms`, change Default Region to `Nordic Core`, enable `Dark mode`, and click `Save Changes`.
- **Pass Criteria**: `Plans` and `Business SLA` immediately reflect annual `-15%` pricing; `Network` hides latency ms readouts and defaults to `Nordic Core`; entire UI switches cleanly to Dark mode.

## Eval 5 — Capture-Phase Keyboard & Nested Escape Discipline
- **Check**: Open `Network` -> open the `TelecomSelect` region dropdown -> press `ArrowDown` and `Escape`. Open `CommandPalette` (`Cmd/Ctrl+K`), type `"Nordic"`, press `Escape` twice.
- **Pass Criteria**: Dropdown closes on first `Escape` without closing parent drawer/modal; palette clears query on first `Escape` and closes on second `Escape` restoring trigger focus.

## Eval 6 — Zero-Overlap Drawer Header & Reduced Motion Safety
- **Check**: Render standalone preview inside `390px` (mobile), `720px`–`1080px` (50% preview drawer), and `1440px` (desktop), and toggle `prefers-reduced-motion: reduce`.
- **Pass Criteria**: Zero overlapping or clipped header buttons; zero horizontal page overflow (`scrollWidth <= clientWidth`); animations halt cleanly under reduced motion and pause when offscreen (`[data-offscreen="true"]`).
