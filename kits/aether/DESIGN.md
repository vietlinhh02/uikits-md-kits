# DESIGN.md — Aether Weightless Frontier Visual System

*Based on a multi-page audit of a frontier agent platform. The public homepage uses a light canvas, a centered display and a particle field. Dark tokens below are kit design choices; dark-mode emulation of the audited homepage did not demonstrate an automatic theme switch.*

---

## 1. Dual-Mode Color Matrix

| Role | Token | Light Value | Dark Value (`[data-theme="dark"]`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Page Canvas** | `--background` | `#ffffff` | `#121317` | Primary page canvas |
| **Surface Container** | `--card` / `--surface` | `#f8f9fc` | `#18191d` | Bento cards, filter sidebar, agent workspace frame |
| **Surface High** | `--secondary` | `#eff2f7` | `#212226` | Tonal buttons, tag chips, anchor bars |
| **Primary Ink** | `--foreground` | `#121317` | `#f8f9fc` | Display headings, active tab labels, primary CTA bg (light) |
| **Variant Ink** | `--muted-foreground` | `#45474d` | `#b2bbc5` | Subtitles, card descriptions, secondary nav |
| **Frontier Blue** | `--accent` | `#3279f9` | `#8ab4f8` | Particle core, featured tier border, focus rings, active links |
| **Active Highlight** | `--ae-blue-500` | `#1a73e8` | `#8ab4f8` | Selected filters, interactive telemetry badges |
| **Verified Mint** | `--chart-2` | `#0ebc5f` | `#81c995` | Execution success pills, completed agent steps |
| **Hairline Outline** | `--border` | `rgba(33, 34, 38, 0.12)` | `rgba(230, 234, 240, 0.12)` | Card strokes, sidebar dividers, pill outlines |

---

## 2. Typography Architecture

- **Primary UI & Display**: `Plus Jakarta Sans` (`--font-sans` / `--font-display`, OpenType `"cv05"`, weights `400`, `500`, `600`).
  - **Hero H1 (`--9xl` / `--7xl`)**: `clamp(38px, 6.2vw, 80px)`, weight `400–500`, `line-height: 1.03`. The audited homepage measured `80px` at 1440px and approximately `37.6px` at 390px, with computed normal tracking; adjust the open substitute font optically rather than claiming an exact font match.
  - **Section H2 (`--4xl` / `--5xl`)**: `clamp(28px, 3.2vw, 42px)`, `font-weight: 500`, `line-height: 1.06`, `letter-spacing: -0.02em`.
  - **Card Title (`--xl`)**: `20px`–`24px`, `font-weight: 500`, `line-height: 1.15`, `letter-spacing: -0.01em`.
  - **Body (`--base`)**: `15px`–`17px`, `line-height: 1.5`, `letter-spacing: 0.01em`.
- **Technical Monospace**: `JetBrains Mono` (`--font-mono`, `font-variant-numeric: tabular-nums`)
  - Mandatory for version badges (`v2.5+`), agent execution durations (`Worked for 11s`), pricing figures (`$0/mo`, `$20/mo`), topic counts, and CLI commands.

---

## 3. Shape, Grid & Elevation Grammar

1. **Shape Hierarchy**:
   - Interactive Buttons, Filter Chips, Announcement Bars: `9999px` (`rounded-full`).
   - Bento Feature Cards, Pricing Tiers, Filter Sidebars: `24px` (`rounded-[24px]`).
   - Embedded Workspace Panes, Surface Selector Tiles: `16px` (`rounded-2xl`).
   - Code Inline Pills & Keycaps: `8px` (`rounded-lg`).
2. **Elevation Formula**:
   - Resting Card: `0 2px 8px 0 rgba(18, 19, 23, 0.04)` + `1px solid var(--border)`.
   - Hover / Featured Popover: `0 14px 36px -4px rgba(0, 0, 0, 0.14), 0 4px 12px -2px rgba(0, 0, 0, 0.06)`.
3. **Featured Tier Rim**: Highlighted pricing card (`Ultra`) adds `border-[#3279f9]/45` + subtle top radial blue atmospheric wash (`rgba(50, 121, 249, 0.09)`).
