# Touring — German Motorsport — Design Specification (v2.2.0)

## 1. Visual Thesis & Machined Discipline

Touring captures the taut, industrial restraint of European track-engineered automotive divisions. Default dark surfaces sit on satin dark graphite (`#0c0e12`) with sculpted `2px`-cornered modules (`#161a22`) separated by `1px` machined borders (`#272e3d`) and specular top lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.11)`).

Uppercase `Barlow Condensed` headlines lock visually against thin, calm `Inter` engineering notes and tabular `JetBrains Mono` lap/power telemetry. **Motorsport Cobalt (`#1c69d4`)** drives every conversion CTA, while the signature **tri-tone performance pinstripe** (ice blue `#38bdf8` · cobalt `#1c69d4` · racing crimson `#e11d48`) serves exclusively as a `4px` structural heritage signature.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA/AAA Verified)

### Dark Mode (Default Satin Graphite)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#0c0e12` | Primary dark graphite engineering floor | Base surface |
| `--app-bg` | `#07090c` | Deepest pit-lane surround & plinth floor | `#f4f6fa` ink: **18.8:1 (AAA)** |
| `--surface` / `--card` | `#161a22` | Sculpted `2px` atelier & telemetry panels | `#f4f6fa` ink: **16.2:1 (AAA)** |
| `--popover` | `#1e2430` | Lap telemetry sheet drawer & palette | `#f4f6fa` ink: **14.3:1 (AAA)** |
| `--foreground` | `#f4f6fa` | Uppercase display & primary readout ink | On `#0c0e12`: **17.9:1 (AAA)** |
| `--muted-foreground` | `#95a0b5` | Sector deltas, RPM ticks, captions | On `#161a22`: **6.5:1 (AA+)** |
| `--primary` (`--tr-cobalt`) | `#1c69d4` | Motorsport cobalt `2px` primary CTA | With `#ffffff` ink: **5.30:1 (AA)** |
| `--highlight` (`--tr-crimson`) | `#e11d48` | Racing redline & tri-tone crimson band | With `#ffffff` ink: **4.70:1 (AA)** |
| `--tr-ice` | `#38bdf8` | Leading tri-tone band & focus ring | With `#0c0e12` ink: **9.20:1 (AAA)** |

### Light Mode (Daylight Engineering Bay)

| Token | Hex | Role | Contrast Pair & Verified Ratio |
| :--- | :--- | :--- | :--- |
| `--background` | `#f4f5f7` | Daylight pit bay canvas | Base surface |
| `--surface` / `--card` | `#ffffff` | Pure white specification cards | `#101216` ink: **18.9:1 (AAA)** |
| `--foreground` | `#101216` | Deep carbon uppercase display ink | On `#f4f5f7`: **17.5:1 (AAA)** |
| `--muted-foreground` | `#555d6e` | Secondary notes & circuit labels | On `#ffffff`: **6.4:1 (AA+)** |
| `--primary` (`--tr-cobalt`) | `#1554ad` | Calibrated daylight motorsport cobalt | With `#ffffff` ink: **7.35:1 (AAA)** |
| `--highlight` (`--tr-crimson`) | `#be123c` | Daylight redline crimson accent | With `#ffffff` ink: **6.29:1 (AA)** |

---

## 3. Typography System

- **Display (`Barlow Condensed`, 600 / 700, Uppercase)**: Stamped motorsport model codes (`TOURING RS-640`) and monumental horsepower headlines (`640 HP`, `780 NM`), set tight at `0.96` line-height and `+0.02em` tracking.
- **Engineering Sans (`Inter`, 300 / 400 / 500 / 600)**: Clean contrast pairing light/regular explanatory copy against heavy condensed headings.
- **Telemetry Mono (`JetBrains Mono`, 400 / 500 / 600)**: Mandatory `tabular-nums` for lap times (`1:24.812`), curb weight (`1,518 kg`), downforce (`340 kg`), speed (`318 km/h` / `198 mph`), and build pricing.

---

## 4. Hero Plinth & Tachometer Centerpiece Architecture

1. **Full-Bleed Studio Chassis Plinth**: Embeds verified `/media/touring-hero-motorsport.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16:9` aspect ratio, `CLS === 0`) framed inside a `2px` graphite housing with calibrated dark bottom gradient scrim.
2. **Interactive SVG Tachometer Telemetry Module**: Sits beside or cleanly anchored with the hero stage, allowing users to switch `Road` / `Sport` / `Track` engine maps while animating the tachometer sweep arc (`0–9,000 RPM`) and updating HP, Torque Nm, 0–100s, and Top Speed (`km/h` or `mph`) inside opaque collision-free readout cells.
3. **Toggleable Tri-Tone Performance Pinstripe**: A crisp `4px` 3-band rule (ice blue · cobalt · crimson) controllable via Settings (`Show tri-tone telemetry`).

---

## 5. Geometry, Elevation & Do / Don't

- **Strict `2px` (`0.125rem`) Machined Corners**: Uniform across buttons, chassis option cards, dropdown listboxes, drawers, and inputs (`maxCornerRadiusRem: 0.25`).

| Do | Don't |
| :--- | :--- |
| Keep every button and panel at `2px` machined corners (`rounded-[2px]`). | Don't use pill CTAs or soft `rounded-xl` / `rounded-2xl` SaaS cards. |
| Embed verified `.webp` studio motorsport photography with locked `16:9` aspect. | Don't draw cartoon sports cars with flat `<svg>` polygons. |
| Reserve the tri-tone pinstripe for `4px` structural accents and telemetry markers. | Don't use tri-tone gradients as full-page backgrounds or button fills. |
| Format every weight, downforce, lap time, and price with `tabular-nums`. | Don't let numerals jitter when toggling Carbon Ceramics or `km/h` vs `mph`. |
