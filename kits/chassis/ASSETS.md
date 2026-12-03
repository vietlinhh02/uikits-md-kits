# ASSETS.md — Chassis — Industrial Hardware Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Industrial Product Photo / Synthesizers** | Real local `<img>` from `public/generated/` or technical SVG schematic drawings | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Hardware Port & Companion Logos** | Precision single-stroke inline `<svg>` | Rough unaligned boxes |
| **Console Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`Faders`, `Disc`, `Equalizer`, `Waveform`, `SlidersHorizontal`) | Raw ASCII glyphs |
| **Signal & DSP Metering** | `<Sparkline />` SVG + live rotary SVG dials | Static fake waveforms |

---

## 1. Visual Asset Rules
1. **Default Icons**: Use `@phosphor-icons/react` (`weight="thin"` in schematic bars for ultra-fine technical engraving, `weight="fill"` for transport & orange LED buttons).
2. **Product Art Direction**: Matte bead-blasted aluminum (`#d3d4d7` / `#e5e5e5`), anodized black dials, single `#ff4d00` safety-orange accent knob, studio orthogonal lighting.

## 2. Brand-Locked `image-gen` Prompts

### A. Matte Aluminum Field Mixer Orthogonal Overhead (16:9)
> "Top-down orthogonal product photography of a CNC bead-blasted matte aluminum portable audio mixer (#d3d4d7) with crisp machined rotary encoders, one bright #ff4d00 safety-orange dial cap, and tiny #000000 OLED readout screen on light studio background, zero text labels."

### B. Compact Portable Synthesizer Module (4:3)
> "Minimalist Dieter-Rams-inspired pocket synthesizer in #e5e5e5 silver aluminum and dark charcoal keycaps with fine orange indicator LEDs floating at slight isometric tilt, crisp industrial photography, zero text."

### C. Anodized Studio Monitor Cube (1:1)
> "Precision milled dark matte aluminum compact studio speaker cube with clean circular perforated grille and subtle #ff4d00 status pin light on #d3d4d7 matte bench, zero text."
