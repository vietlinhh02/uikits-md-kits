# Arena — Console Store Design System (`DESIGN.md` v2.2.0)

**Arena — Console Store** orchestrates console hardware launches, digital game libraries, and subscription pass storefronts through a disciplined **three-surface chapter cadence**. Rather than relying on noisy neon borders or atmospheric meshes, Arena uses clean full-bleed surface shifts—midnight theater navy, crisp showcase cards, and decisive console cobalt bands—so studio hardware photography and key art command visual focus.

---

## 1. Dual-Mode Color Matrix & WCAG 2.2 AA Contrast Audit

### Dark Mode (Default — Midnight Theater)

| Role | Token | Hex / Value | Paired Foreground / Background | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :---: | :---: |
| Theater Canvas | `--background` / `--ar-bg` | `#0a0f1c` | `--foreground` `#f2f6ff` | `17.67 : 1` | AAA |
| App Hub Canvas | `--app-bg` / `--ar-app-bg` | `#0d1424` | `--foreground` `#f2f6ff` | `16.4 : 1` | AAA |
| Elevated Card / Tile | `--surface` / `--card` | `#131c31` | `--foreground` `#f2f6ff` | `15.67 : 1` | AAA |
| Raised Drawer / Modal | `--ar-surface-raised` | `#1a2642` | `--foreground` `#f2f6ff` | `12.6 : 1` | AAA |
| Primary Ink | `--foreground` / `--ar-ink` | `#f2f6ff` | on `#0a0f1c` | `17.67 : 1` | AAA |
| Secondary Metadata Ink | `--muted-foreground` | `#9cb0d4` | on `#131c31` | `7.73 : 1` | AAA |
| Tertiary Caption Ink | `--ar-ink-faint` | `#788db5` | on `#131c31` | `4.9 : 1` | AA |
| Console Cobalt CTA | `--primary` / `--ar-cobalt` | `#0070d1` | `--primary-foreground` `#ffffff` | `4.95 : 1` | AA |
| Cobalt Hover / Active | `--ar-cobalt-hover` | `#005eb0` | `--primary-foreground` `#ffffff` | `6.5 : 1` | AA |
| Electric Cyan Highlight | `--accent` / `--ar-cyan` | `#38bdf8` | `--accent-foreground` `#0a0f1c` | `8.93 : 1` | AAA |
| Pre-Order Commerce Orange | `--ar-commerce` | `#c93d08` | `--ar-commerce-ink` `#ffffff` | `5.05 : 1` | AA |
| 120 Hz Performance Mint | `--ar-mint` / `--chart-3` | `#34d399` | on `#0a0f1c` / `#131c31` | `10.6 : 1` | AAA |
| Pre-Order Window Amber | `--ar-amber` / `--chart-4` | `#fbbf24` | on `#0a0f1c` / `#131c31` | `11.7 : 1` | AAA |
| Destructive Crimson | `--destructive` | `#e11d48` | `--destructive-foreground` `#ffffff` | `4.7 : 1` | AA |

### Light Mode (Crisp Showcase Band Parity)

| Role | Token | Hex / Value | Paired Foreground / Background | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :---: | :---: |
| Showcase Canvas | `--background` / `--ar-bg` | `#f4f7fc` | `--foreground` `#0f172a` | `16.63 : 1` | AAA |
| Recessed App Surface | `--app-bg` | `#eaf0f8` | `--foreground` `#0f172a` | `15.3 : 1` | AAA |
| Pure White Band / Card | `--surface` / `--card` | `#ffffff` | `--foreground` `#0f172a` | `17.85 : 1` | AAA |
| Secondary Metadata Ink | `--muted-foreground` | `#475569` | on `#ffffff` | `7.6 : 1` | AAA |
| Tertiary Caption Ink | `--ar-ink-faint` | `#64748b` | on `#ffffff` | `4.8 : 1` | AA |
| Console Cobalt CTA | `--primary` / `--ar-cobalt` | `#005bb5` | `--primary-foreground` `#ffffff` | `6.64 : 1` | AA |
| Cyan-Blue Accent | `--accent` / `--ar-cyan` | `#0369a1` | `--accent-foreground` `#ffffff` | `5.93 : 1` | AA |
| Pre-Order Commerce Orange | `--ar-commerce` | `#c2410c` | `--ar-commerce-ink` `#ffffff` | `5.2 : 1` | AA |
| Destructive Crimson | `--destructive` | `#be123c` | `--destructive-foreground` `#ffffff` | `6.2 : 1` | AA |

> **Critical Contrast Rule**: Never render `#ffffff` text inside `#38bdf8` cyan fills in dark mode—always pair filled cyan pills, badges, and selected genre chips with `--accent-foreground` (`#0a0f1c`, `8.93:1` AAA).

---

## 2. Typography Scale & Rhythm

| Tier | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| Hero Theater (`display-xl`) | `Space Grotesk` | `clamp(2.1rem, 4.4vw, 3.25rem)` | `300`–`500` | `1.10` | `-0.025em` | Flagship console hero headline |
| Chapter Heading (`display-md`) | `Space Grotesk` | `clamp(1.5rem, 2.6vw, 2.0rem)` | `400`–`500` | `1.18` | `-0.02em` | Section band headers (`Featured Lineup`, `Tactile Control`) |
| Card Title (`heading-md`) | `Space Grotesk` | `1.125rem` (`18px`) | `600` | `1.28` | `-0.01em` | Game tile titles, pass tier headings, modal headers |
| Storefront Body (`body-md`) | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `400` | `1.55` | `0` | Feature descriptions, settings help, release summaries |
| Primary Pill CTA (`button-md`) | `Plus Jakarta Sans` | `0.875rem` (`14px`) | `600` | `1.2` | `0.01em` | Pill action buttons (`Explore Library`, `Pre-Order Bundle`) |
| Telemetry & SKU (`mono-sm`) | `JetBrains Mono` | `0.75rem` (`12px`) | `500` | `1.4` | `0.03em` | `4K · 120 Hz`, `0.8 ms`, `$549`, `AR-104`, `tabular-nums` |

---

## 3. Surfaces, Radius & Elevation Architecture

- **Geometry**: Rounded console ergonomics with crisp tier hierarchy:
  - `0.5rem` (`8px`): Inputs, dropdown menus, spec badges, keycaps.
  - `0.75rem` (`12px` — `--radius`): Game tiles (`.ar-tile`), hardware cards, pass tier panels.
  - `1rem` (`16px`): Hero theater container and command palette / title modal dialog frames.
  - `9999px`: Primary cobalt CTA pills, genre filter chips, and carousel navigation paddles.
- **Specular Hairline Framing**: Elevated dark cards apply `border: 1px solid var(--border)` plus `box-shadow: inset 0 1px 0 rgba(242, 246, 255, 0.14)` so `#131c31` panels separate optically from `#0a0f1c` without heavy muddy drop shadows.
- **Hover Cyan Ring**: Interactive game tiles scale to `1.015` on hover/focus while projecting `--ar-cyan-ring` (`0 0 0 2px #38bdf8` in dark, `0 0 0 2px #0284c7` in light).

---

## 4. Hero Card & Visual Centerpiece Architecture

Arena's flagship Hero Theater Stage uses a **full-bleed studio hardware render centerpiece** (`/media/arena-hero-esports.webp`, `1280×714`, locked `aspect-ratio: 16 / 9`, `fetchPriority="high"`) depicting a matte carbon-weave tactile wireless controller hovering above an illuminated hexagonal esports plinth:

1. **Contrast-Calibrated Scrim**: A directional dark gradient scrim (`rgba(10, 15, 28, 0.88)` over the left copy column tapering to `rgba(10, 15, 28, 0.24)` across the central hardware focal subject and deepening to `rgba(10, 15, 28, 0.84)` along the bottom plinth) guarantees `>= 8:1` contrast for overlaid display text without obscuring the illuminated controller details.
2. **Paired Hardware Telemetry Sidecard**: Positioned on the lower-right / right slot with `isolation: isolate`, specular top hairline (`inset 0 1px 0 rgba(242,246,255,0.16)`), backdrop blur (`14px`), and four tabular KPIs (`4K Native`, `120 Hz VRR`, `0.8 ms Input`, `4.2 GB/s SSD`).
3. **Zero Clipart Rule**: Hardware products and game showcase headers NEVER fall back to primitive `<svg>` polygons.

---

## 5. Card Archetypes

| Archetype | Radius | Hover State | Primary Content |
| :--- | :---: | :--- | :--- |
| **Game Tile (`.ar-tile`)** | `0.75rem` | `translateY(-3px) scale(1.015)` + `2px` cyan ring | Status badge, wishlist toggle, genre/studio, title, `4K · 120 Hz` chip, regional price |
| **Hardware Spec Panel** | `0.75rem` | Specular rim brighten | Verified `.webp` studio photo + preset tabs + 2×2 monospace telemetry grid + sparkline |
| **Bundle Builder Panel** | `0.75rem` | Steady (`isolation: isolate`) | Base console selector, accessory checkboxes, storage utilization meter, live regional discount & total |
| **Pass Tier Card** | `0.75rem` | Featured tier gets `2px` cobalt/cyan accent border | Billing cadence pill, monthly/annual price (`tabular-nums`), benefit checklist, pill CTA |

---

## 6. Do / Don't Guidelines

- **DO** alternate midnight theater bands, contrast showcase sections, and cobalt highlight strips so section polarity changes act as structural dividers.
- **DO** keep primary action pills high-contrast (`#0070d1` cobalt with white ink, or `#c93d08` commerce orange for bundle checkout).
- **DO** format every currency figure and polling number via `.toLocaleString("en-US")` with `font-variant-numeric: tabular-nums`.
- **DON'T** put white text on `#38bdf8` cyan backgrounds.
- **DON'T** draw consoles or controllers with flat `<svg>` shapes or embed unverified stock URLs.
- **DON'T** apply `rounded-3xl` bubbles or generic indigo/purple/pink gradients anywhere.
