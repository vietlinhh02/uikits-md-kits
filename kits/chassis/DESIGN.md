# DESIGN.md — Chassis — Industrial Hardware (v2.1.0)

A four-page live audit (`/`, `/products`, `/guides`, `/contact`) observed a `#000000` schematic site shell (`#4d4d4d` on `/guides`), modular pale-gray aluminum surfaces (`#d3d4d7` 50x, `#e5e5e5` on `/products`, `#f5f5f5` product stage), `#0f0e12` obsidian rows, `#b2b2b2` `1px` grid dividers, `8.66939px` (`8.67px`) bezel radius alongside `0px` crisp form/tile fields, and thin geometric typography (`16px`/`24px`, weights `100` & `300`). The homepage can be replaced by seasonal campaigns; use product and guide pages to verify persistent patterns. Safety orange (`#ff4d00`) and `.dark` obsidian rig parity below are kit adaptations paired with the audited hardware grammar.

Molded matte brushed-aluminum hardware UI (`#d3d4d7` -> `#e5e5e5` -> `#eaeae8`) paired with pitch-black (`#000000` / `#f1f2f2`) OLED schematic meter bays, `#0f0e12` obsidian index bands, `8.67px` bevelled modules, `Space Grotesk` (300–600) + `Space Mono` readouts, and `#ff4d00` safety-orange tactile detents.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Aluminum) | Dark Mode (`.dark` Obsidian Rig) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#d3d4d7` | `#111111` | Primary CNC aluminum / anodized chassis canvas |
| `--surface` | `#e5e5e5` | `#1c1c1a` | Top transport shell, module grid stage, & sequencer tray |
| `--card` | `#eaeae8` | `#1c1c1a` | Embossed hardware tile faces & rotary encoder bays |
| `--ch-bay-black` | `#000000` | `#000000` | High-contrast OLED readout screen & schematic bar (`#f1f2f2` ink) |
| `--foreground` | `#000000` | `#f1f2f2` | Sharp technical headers, knob indices, dial markers (`14.4:1` AAA) |
| `--muted-foreground` | `#555552` | `#a1a19c` | Parameter units (`dB`, `Hz`, `BPM`), port labels |
| `--primary` / `--accent` | `#ff4d00` | `#ff4d00` | Safety-orange Play button, armed step pads, active LED rings |
| `--highlight` | `#000000` | `#f1f2f2` | Secondary monochrome switch detents & high-contrast outlines |
| `--destructive` | `#d92d20` | `#f87171` | Channel `MUTE` LED, DSP clip alert, destructive reset |
| `--border` | `rgba(0,0,0,0.16)` | `rgba(241,242,242,0.16)` | Precision module grid seams & control grooves |

---

## 2. Structural Geometry, Embossing & Radii Grammar

- **Empirically Observed Hardware Bezel Radius**: `8.67px` (`--ch-bezel-radius`) on module enclosures; `2px`–`4px` chamfered corners on keycaps and step pads.
- **2-Sided Aluminum Emboss (`--ch-emboss`)**:
  `inset 1px 1px 0 rgba(255,255,255,0.85), inset -1px -1px 0 rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)`
- **Tactile Keycap Shadow (`--ch-detent-shadow`)**: `0 2px 0 rgba(0, 0, 0, 0.18)`.

---

## 3. Typography Scale (`Space Grotesk` + `Space Mono`)

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Product Series H1** | `Space Grotesk` | `28px` → `44px` | `600` | `font-sans text-3xl sm:text-[44px] font-semibold tracking-tight leading-[1.08]` |
| **Section H2** | `Space Grotesk` | `20px` → `28px` | `600` | `font-sans text-xl sm:text-3xl font-semibold tracking-tight` |
| **Module Code** | `Space Mono` | `12px` → `14px` | `700` | `font-mono text-xs font-bold tracking-wider uppercase` |
| **OLED Readout / BPM** | `Space Mono` | `12px` → `20px` | `700` | `font-mono text-sm font-bold tabular-nums` |
| **Panel Engraving** | `Space Mono` | `10px` → `11px` | `400`/`500` | `font-mono text-[10.5px] uppercase tracking-[0.06em]` |

---

## 4. Card Archetypes & WCAG Contrast

- **Rotary Encoder Grid (`templates/HardwareKnobGrid.tsx`)**: 4-column interactive SVG dials with `MUTE` LED toggle, Play/Pause transport, and BPM stepper.
- **16-Step Pattern Sequencer (`templates/SequencerStepMatrix.tsx`)**: Tactile keycap matrix with beat quarter-note shading, active step ring, `RANDOM`, and `CLEAR`.
- **Contrast Verified**: `#000000` on `#d3d4d7` (**14.4:1 AAA**), `#f1f2f2` on `#000000` (**18.7:1 AAA**).
