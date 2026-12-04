# DESIGN.md — Sportline — Athletic Retail (v2.2.0)

## 1. Visual Thesis & Aesthetic DNA

**Sportline — Athletic Retail** is a photography-first monochrome commerce system driven by extreme typographic scale and disciplined restraint. Pure white galleries (`#ffffff`) and concrete plinths (`#f5f5f5`) step completely out of the way so studio product photography, towering uppercase `Barlow Condensed` campaign titles, stark black full-pill CTAs (`#111111`), and sparse drop-alert crimson (`#dc2626`) hold absolute command over the viewport.

---

## 2. Dual-Mode Color Matrix (WCAG 2.2 AA / AAA Audited)

### Light Mode (Default: `:root`, `[data-theme="light"]`, `.light`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Gallery Canvas | `--background` / `--sp2-bg` | `#ffffff` | `#111111` (`--foreground`) | `19.0:1` | AAA |
| Concrete Product Plinth | `--surface` / `--sp2-plinth` | `#f5f5f5` | `#111111` (`--foreground`) | `17.4:1` | AAA |
| Technical Spec Copy | `--sp2-ink-secondary` | `#39393b` | `#ffffff` (`--background`) | `11.6:1` | AAA |
| Muted SKU / Colorway | `--muted-foreground` / `--sp2-muted` | `#59595e` | `#ffffff` (`--background`) | `7.0:1` | AAA |
| Stark Black Pill CTA | `--primary` / `--sp2-primary` | `#111111` | `#ffffff` (`--primary-foreground`) | `19.0:1` | AAA |
| Drop-Alert Crimson Tag | `--highlight` / `--sp2-drop-red` | `#dc2626` | `#ffffff` (`--highlight-foreground`) | `4.83:1` | AA |
| In-Stock Emerald | `--success` / `--sp2-emerald` | `#047857` | `#ffffff` (`--background`) | `5.48:1` | AA |
| Gallery Hairline | `--border` / `--sp2-border` | `#e5e5e5` | Structural division | — | Structural |

### Dark Companion Mode (`[data-theme="dark"]`, `.dark`)

| Role | CSS Token | Hex / Value | Paired Foreground | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Obsidian Gallery Canvas | `--background` / `--sp2-bg` | `#0a0a0a` | `#ffffff` (`--foreground`) | `19.7:1` | AAA |
| Dark Concrete Plinth | `--surface` / `--sp2-plinth` | `#161616` | `#ffffff` (`--foreground`) | `18.1:1` | AAA |
| Muted Metadata | `--muted-foreground` / `--sp2-muted` | `#a1a1aa` | `#0a0a0a` (`--background`) | `7.8:1` | AAA |
| Inverted White Pill CTA | `--primary` / `--sp2-primary` | `#ffffff` | `#0a0a0a` (`--primary-foreground`) | `19.7:1` | AAA |
| Dark Drop-Alert Red | `--highlight` / `--sp2-drop-red` | `#f87171` | `#0a0a0a` (`--highlight-foreground`) | `7.4:1` | AAA |

---

## 3. Typography Scale & Tracking

- **Monumental Campaign Display**: `Barlow Condensed` (`--font-display`, `.sp2-display`) — uppercase weight `700–800`, tight `0.92` line-height, bold kinetic silhouettes.
- **Retail UI & Specs**: `Inter` (`--font-sans`) — clean neutral chrome for product names, sizing labels, and club benefits.
- **Timers, Sizes & Telemetry**: `JetBrains Mono` (`--font-mono`, `.sp2-mono`) — `tabular-nums` for `02:14:38`, `US 10.5`, `EU 44.5`, `184 g`, `$245`.

| Level | Size | Line Height | Weight | Transform | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Campaign Hero XL | `clamp(2.8rem, 6.2vw, 5.2rem)` | `0.9` | `800` | `uppercase` | Flagship drop lockup (`STRIDE CARBON 01`) |
| Section Display | `clamp(1.75rem, 3vw, 2.5rem)` | `0.96` | `800` | `uppercase` | Seasonal drops, release calendar, club header |
| Product Title | `1rem` (`16px`) | `1.3` | `700` | `none` | Plinth card product headline |
| Body Copy | `0.9375rem` (`15px`) | `1.55` | `400`–`500` | `none` | Cushioning breakdown, club terms, docs |
| Telemetry Mono | `0.75rem`–`0.8125rem` | `1.3` | `600` | `uppercase` | Sizes, countdowns, SKU IDs, gram weights |

---

## 4. Surfaces, Borders, Radii & Elevation

- **Crisp Plinths (`0.25rem` / `4px`) + Full-Pill Black CTAs (`9999px`)**:
  - Product plinths, size selector tiles, and filter drawers stay crisp at `4px` (`--radius`).
  - Primary actions (`Add to Bag`, `Reserve Drop`, `Checkout`) and sport filter chips use stark full-pill geometry (`9999px`) for unmistakable athletic contrast.

---

## 5. Hero Card & Studio Photography Architecture

Sportline's Hero Centerpiece is a **Monochrome Studio Footwear Drop Frame** backed by verified photography `/media/sportline-hero-runner.webp`:

1. **Zero-CLS Photography Plinth**: Renders `/media/sportline-hero-runner.webp` via `<img>` with `fetchPriority="high"`, `object-fit: cover`, locked `16/10` aspect ratio (`CLS === 0`), and a calibrated bottom-left dark charcoal scrim (`linear-gradient(180deg, rgba(10,10,10,0.12) 0%, rgba(10,10,10,0.82) 100%)`) guaranteeing AAA legibility for overlaid white typography.
2. **Live Drop Countdown Strip**: Tabular monospace countdown badge (`LIVE DROP · 02:14:38 · 184 G`) pinned cleanly at the top edge in sparse drop crimson (`#dc2626`) — toggleable via Settings (`Show drop countdown badges`).
3. **Interactive Quick-Reserve Footer**: Direct link into the `US`/`EU` size selector grid and instant `Add Stride Carbon 01` action.

---

## 6. Card Archetypes

| Archetype | Surface | Key Elements |
| :--- | :--- | :--- |
| **Product Plinth Card** | `--surface` (`#f5f5f5`) | Crisp 4px concrete plinth, drop tag, silhouette title, mass/drop telemetry, price, instant size picker |
| **Size Grid Tile** | `--card` (`#ffffff`) | `1px solid var(--border-strong)`, tabular `US`/`EU` label, inverted `--primary` fill when selected |
| **Slide-Over Bag Drawer** | `--popover` (`#ffffff`) | Live item list, `+`/`-` quantity steppers, formatted subtotal (`.toLocaleString("en-US")`), simulated checkout |

---

## 7. Do / Don't Visual Checklist

- **DO** embed `/media/sportline-hero-runner.webp` for footwear hero visuals with contrast-safe scrims.
- **DO** invert `#111111` black pill CTAs cleanly to `#ffffff` white pills with `#0a0a0a` text in Dark mode.
- **DON'T** draw running shoes or apparel using primitive `<svg>` clipart polygons.
- **DON'T** pollute monochrome cards with purple/blue SaaS gradients or decorative blobs.
