# DESIGN.md — Horizon Optics & Drones Visual Specification (v2.2.0)

Horizon is an optical-engineering and aerial-robotics design system modeled on a quiet hardware showroom: clean gallery white canvases (`#ffffff`), cool neutral studio plinths (`#f5f6f8`), stepped obsidian ink (`#14171c`), a single disciplined engineering blue (`#0066cc`) for pill actions, warm amber (`#a84304`) solely for product-tier eyebrows, and crisp `0.5rem` (`8px`) option cards that never compete with flagship studio product photography.

---

## 1. Dual-Mode Color Matrix & WCAG 2.2 Verification

Every foreground/background pair is mathematically verified against WCAG 2.2 AA (`>= 4.5:1` body, `>= 3.0:1` large display/UI components):

### Light Mode (Default Studio Showroom)

| Token | Hex / Value | Role | Paired Surface | Contrast Ratio |
| :--- | :--- | :--- | :--- | :--- |
| `--background` (`--hz-bg`) | `#ffffff` | Primary showroom canvas, nav bar, purchase bar | — | Base |
| `--surface` (`--hz-surface`) | `#f5f6f8` | Product plinth tiles, spec panels, comparator headers | `#ffffff` | Subtle tonal step |
| `--muted` (`--hz-surface-soft`) | `#eef1f5` | Inactive tab tracks, telemetry chip wells | `#ffffff` | Subtle tonal step |
| `--foreground` (`--hz-ink`) | `#14171c` | Primary headings, model names, primary specs | `#ffffff` / `#f5f6f8` | `18.0:1` / `16.6:1` AAA |
| `--hz-ink-secondary` | `#373f4b` | Store body descriptions, FAQ answers | `#ffffff` | `10.4:1` AAA |
| `--muted-foreground` (`--hz-muted`) | `#4c5563` | Secondary telemetry labels, timestamps | `#ffffff` / `#f5f6f8` | `7.6:1` / `7.0:1` AAA |
| `--hz-faint` | `#5f6978` | Footnotes, focal-length unit captions | `#ffffff` / `#f5f6f8` | `5.5:1` / `5.0:1` AA |
| `--primary` (`--hz-blue`) | `#0066cc` | Pill CTAs, selected option borders, active gauges | `#ffffff` text | `5.57:1` AA |
| `--hz-blue-hover` | `#0052a8` | Primary CTA hover fill | `#ffffff` text | `7.40:1` AAA |
| `--hz-tier` | `#a84304` | Product tier eyebrows (`Flagship`, `Dual-Tele`) | `#ffffff` / `#f5f6f8` | `6.31:1` / `5.82:1` AA |
| `--success` (`--hz-success`) | `#0d7a4f` | Calibration pass, GNSS 18-sat lock, in-stock | `#ffffff` | `5.34:1` AA |
| `--warning` (`--hz-warning`) | `#9a4b00` | Crosswind advisory, pre-flight check | `#ffffff` | `6.12:1` AA |
| `--destructive` (`--hz-destructive`) | `#c41e3a` | Thermal cutoff, geofence lock, out of stock | `#ffffff` | `5.91:1` AA |
| `--border` (`--hz-border`) | `#dce1e8` | Tile hairlines, spec table rules | `#ffffff` | Precision structural line |
| `--hz-studio-dark` | `#14171c` | Footer chapter, cinema media backdrop | `#f2f5f9` ink | `16.8:1` AAA |

### Dark Mode (`[data-theme="dark"]` / `.dark` — Night Flight & Color-Grading Bay)

| Token | Hex / Value | Role | Paired Surface | Contrast Ratio |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#0b0d10` | Dark studio primary canvas | — | Base |
| `--surface` | `#151920` | Dark studio plinth tiles and telemetry decks | `#0b0d10` | Tonal elevation |
| `--card` | `#1a2029` | Elevated option cards, modal panels, drawers | `#0b0d10` | Layered separation |
| `--foreground` | `#f2f5f9` | Primary headings and telemetry numerals | `#0b0d10` / `#151920` | `17.8:1` / `15.8:1` AAA |
| `--muted-foreground` | `#a0aec0` | Secondary labels and unit annotations | `#0b0d10` / `#151920` | `8.7:1` / `7.7:1` AAA |
| `--primary` | `#38bdf8` | Dark-mode sky-cyan action pills | `#0b0d10` dark ink | `10.1:1` AAA |
| `--primary-foreground` | `#0b0d10` | Mandatory dark obsidian ink on `#38bdf8` pills | `#38bdf8` | `10.1:1` AAA |
| `--hz-tier` | `#fb923c` | Dark-mode product rank eyebrow | `#0b0d10` | `8.5:1` AAA |
| `--border` | `rgba(242,245,249,0.14)` | Crisp optical hairline on dark carbon | `#151920` | Specular border |

---

## 2. Typography Scale & Tracking

Horizon blends geometric precision with clean Swiss legibility:
- **Display (`--font-display`)**: `Space Grotesk` — geometric apertures and tight tracking (`-0.025em`) for aircraft designations (`Kestrel 4 Cine`), hero headlines, and spec callout numbers.
- **UI & Body (`--font-sans`)**: `Inter` — neutral, tightly set store options, spec paragraphs, navigation labels, and technical documentation.
- **Telemetry & Mono (`--font-mono`)**: `JetBrains Mono` — firmware versions (`v04.08.0210`), sensor formats (`8K 60fps ProRAW`), coordinates, and checksum hashes. Always enforce `font-variant-numeric: tabular-nums` (`.hz-tabular`).

| Role | Font | Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | Space Grotesk | `clamp(34px, 4.4vw, 54px)` | `600` | `1.06` | `-0.03em` |
| `display-md` | Space Grotesk | `clamp(26px, 3vw, 38px)` | `600` | `1.12` | `-0.025em` |
| `spec-figure` | Space Grotesk | `36px` | `500` | `1.08` | `-0.03em` |
| `heading-md` | Space Grotesk | `22px` | `600` | `1.2` | `-0.02em` |
| `option-title` | Inter | `16px` | `600` | `1.35` | `-0.015em` |
| `body` | Inter | `15px` | `400` | `1.58` | `-0.01em` |
| `ui-label` | Inter | `13.5px` | `500` | `1.3` | `-0.005em` |
| `telemetry-mono` | JetBrains Mono | `12px` | `500` | `1.35` | `+0.02em` |
| `eyebrow` | JetBrains Mono | `11px` | `600` | `1.2` | `+0.10em` (uppercase) |

---

## 3. Studio Geometry, Borders & Elevation

- **Standard Corner Radius (`--radius`)**: `0.5rem` (`8px`) on product plinths, configurator option cards, telemetry panels, and drawers.
- **Subtle Controls (`--radius-sm`)**: `0.25rem` (`4px`) on keyboard hints, telemetry badges, and spec bar tracks.
- **Action Pills (`--radius-pill`)**: `9999px` on primary buy/compare CTAs, filter chips, and hero ghost actions—instantly separating clickable actions from `8px` informational surfaces.
- **Hairline Hierarchy**: Light mode relies on `1px solid #dce1e8` (`--border`) paired with ultra-clean soft elevation (`--hz-shadow-tile`) rather than muddy drop shadows. Dark mode applies a crisp top specular hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.06)`) so tiles catch subtle studio rim lighting.

---

## 4. Hero Card & Visual Centerpiece Architecture

Horizon's signature landing centerpiece is a **Full-Bleed Studio Photographic Stage**:
- **Primary Visual**: Embed `/media/horizon-hero-drone.webp` using `<img>` with `fetchPriority="high"`, `object-fit: cover`, and locked `aspect-ratio: 16 / 8.5` (preventing layout shift `CLS === 0`).
- **Unobstructed Focal Band**: Position the alpine mist quad-arm cinema drone across the clear middle optical band (`30%–68%` vertical zone). Anchor the eyebrow pill at the top-left, the headline + engineering-blue pill CTAs at the bottom-left, and the translucent specular live-flight telemetry panel at the bottom-right.
- **Calibrated Contrast Scrim**: Apply `--hz-scrim` (subtle top band `0.36`, clear optical middle `0.08`, deep obsidian bottom `0.72 → 0.92`) so white display headlines exceed `12:1` contrast without muddying the carbon-fiber airframe or gimbal lens.
- **Zero Clipart Rule**: Never substitute flat `<svg>` drone silhouettes for photography. Reserve inline SVG solely for subtle reticle ticks, level-horizon indicators, and tabular sparklines.

---

## 5. Card Archetypes

1. **Studio Product Plinth (`.hz-studio-tile`)**: `#f5f6f8` tile (`8px` radius), warm amber tier eyebrow, crisp `Space Grotesk` model title, 3-column inline key-spec strip (`46 min`, `4/3 CMOS`, `15 km`), and a single `#0066cc` pill CTA + quiet `"Compare specs ›"` link.
2. **Calibrated Telemetry Module**: `var(--card)` container with `1px solid var(--border)`, `11px` uppercase `JetBrains Mono` sensor header, live pulsing GNSS status indicator (`hzTelemetryPulse`), large tabular readout, and animated calibration bar (`hzSpecCalibrate`).
3. **Configurator Bundle Option Card**: `8px` selectable button card transitioning from `1px solid var(--border)` to `2px solid var(--primary)` + `var(--hz-blue-wash)` tint when active, right-aligned tabular pricing (`$2,199`).

---

## 6. Do / Don't Discipline

| Do | Don't |
| :--- | :--- |
| Keep `#0066cc` focused on primary pills, active tabs, and selected option outlines. | Flood entire background bands with bright blue or rainbow gradients. |
| Use `#0b0d10` obsidian text on `#38bdf8` dark-mode primary buttons (`10.1:1`). | Place white text on bright sky-cyan pills (`2.1:1` fail). |
| Show real unit-consistent specs (`46 min`, `24mm f/1.7`, `12 m/s`) in `tabular-nums`. | Mix unformatted numbers (`$128490`) or proportional jumping digits in tables. |
| Showcase real `.webp` studio hardware renders with locked aspect ratios. | Draw cartoon `<svg>` drones, lenses, or mountains. |
