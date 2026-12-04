# Aurora — Electric Mobility — Design Specification (v2.2.0)

## 1. Visual Thesis & Radical Subtraction

Aurora fuses luminous horizon-lit EV studio photography with strict `0px` architectural radical subtraction. Interface chrome strips back to quiet obsidian surfaces (`#0a0b10`), `1px` hairlines (`#262a3a`), composed sans-serif typography, and sharp zero-radius action blocks so the vehicle silhouette carries full dramatic gravity.

A disciplined chromatic pair signals energy and propulsion: **Aurora Amber-Gold (`#f59e0b`)** anchors primary reservations with `#0a0b10` obsidian ink (`9.8:1 AAA`), while **Horizon Cyan (`#38bdf8`)** traces charging curves, focus outlines, and optional overhead aurora glow.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Dark Mode (Default Nocturnal Showroom)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#0a0b10` | Primary nocturnal showroom stage | Base surface |
| `--app-bg` | `#06070b` | Deepest cyclorama surround | `#f7f8fb` ink: **19.4:1 (AAA)** |
| `--surface` / `--card` | `#141620` | Sharp `0px` configurator & delivery modules | `#f7f8fb` ink: **16.9:1 (AAA)** |
| `--popover` | `#1c1f2e` | Reservation drawer, dropdowns, palette | `#f7f8fb` ink: **15.1:1 (AAA)** |
| `--foreground` | `#f7f8fb` | Model display names, primary metrics | On `#0a0b10`: **18.9:1 (AAA)** |
| `--muted-foreground` | `#96a0b5` | WLTP footnotes, unit suffixes, timestamps | On `#141620`: **6.6:1 (AA+)** |
| `--primary` (`--au-amber`) | `#f59e0b` | Solid `0px` primary reservation CTA | With `#0a0b10` ink: **9.80:1 (AAA)** |
| `--highlight` (`--au-cyan`) | `#38bdf8` | Fast-charge curves, focus ring, aurora edge | With `#0a0b10` ink: **9.40:1 (AAA)** |
| `--success` | `#34d399` | Active 350kW hub & confirmed allocation | On `#141620`: **9.7:1 (AAA)** |

### Light Mode (Daylight Showroom Companion)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#fafafa` | Daylight showroom floor | Base surface |
| `--surface` / `--card` | `#ffffff` | Pure white specification cards | `#0e1015` ink: **19.1:1 (AAA)** |
| `--foreground` | `#0e1015` | Deep carbon headline & spec ink | On `#fafafa`: **18.6:1 (AAA)** |
| `--muted-foreground` | `#555c6e` | Secondary unit & lease captions | On `#ffffff`: **6.5:1 (AA+)** |
| `--primary` (`--au-amber`) | `#b45309` | Burnished amber daylight primary CTA | With `#ffffff` ink: **5.02:1 (AA)** |
| `--highlight` | `#0369a1` | Daylight charging curve & focus outline | With `#ffffff` ink: **5.93:1 (AA)** |

---

## 3. Typography System

- **Display (`Space Grotesk`, 500 / 600 / 700)**: Engineered geometric vehicle names (`Aurora GT-E`) and monumental headline figures (`710 km`, `3.1 s`), tracked cleanly at `-0.025em`.
- **Showroom Sans (`Inter`, 400 / 500 / 600)**: Restrained mid-weight UI labels, configurator options, and lease summaries without decorative italics or exaggerated heaviness.
- **Telemetry Mono (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory with `font-variant-numeric: tabular-nums` on range figures, acceleration sprints, kW charge curves, hub IDs, and pricing.

---

## 4. Hero Card & Visual Centerpiece Architecture

1. **Full-Width Locked `16:9` Studio Render**: Embeds `/media/aurora-hero-ev.webp` (`fetchPriority="high"`, `object-fit: cover`, `CLS === 0`) framed inside a sharp `0px` architectural viewport with a subtle specular hairline rim.
2. **Calibrated Bottom Gradient Scrim**: `linear-gradient(180deg, rgba(10,11,16,0.12) 0%, rgba(10,11,16,0.04) 45%, rgba(10,11,16,0.88) 100%)` guarantees crisp WCAG AAA legibility for overlaid title, tabular telemetry strip (`WLTP Range`, `0–100 km/h`, `Peak Charge`), and `0px` CTA pair without obscuring the car silhouette or overhead aurora light band.
3. **Toggleable Ambient Aurora Glow**: A subtle cyan-to-amber overhead atmospheric ribbon controlled directly by Settings (`Show aurora stage glow`) and paused automatically when scrolled offscreen.

---

## 5. Geometry, Elevation & Do / Don't

- **Strict `0px` Radius**: Buttons, cards, trim tiles, dropdown listboxes, drawers, and inputs remain `0px` sharp everywhere (`maxCornerRadiusRem: 0.125`).
- **Flat + Specular Depth**: Elevation comes from luminance steps (`#0a0b10 -> #141620 -> #1c1f2e`), `1px` hairlines, and studio photography—never blurred drop shadows on resting cards.

| Do | Don't |
| :--- | :--- |
| Keep every button, tile, and drawer strictly `0px` rectangular. | Don't apply `rounded-xl`, `rounded-2xl`, or pill corners to Aurora controls. |
| Embed verified `.webp` studio vehicle photography with locked `16:9` aspect ratio. | Don't draw cartoon cars or silhouettes with `<svg>` polygons. |
| Pair `#f59e0b` amber-gold with `#0a0b10` dark ink (`9.8:1 AAA`). | Don't set white text on `#f59e0b` amber backgrounds. |
| Format all prices and range values with `.toLocaleString("en-US")` and `tabular-nums`. | Don't allow numbers to jitter horizontally when switching trims or km/mi units. |
