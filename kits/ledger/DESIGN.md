# DESIGN.md — Ledger: Fintech Studio (v2.1.0)

Architectural visual specification built around a four-column structural grid, light-weight editorial typography, per-vertical accent ribbons, and chromatic twilight elevation. The audited homepage used fine solid outer rails; dashed internal rails are a kit convention and should not be treated as universal across pages.

## 1. Color Matrix

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--st-bg` | `#ffffff` | Primary marketing canvas & floating bento cards |
| `--st-surface-subdued` | `#f8fafd` | Alternating cool slate sections & dashboard sidebar |
| `--st-ink-deep` | `#061b31` | Primary deep-navy ink, announcement bar & dark code canvas |
| `--st-dark` | `#0a2540` | Elevated dark contrast cards (`Custom` tier) & dark-mode surface |
| `--st-navy-cell` | `#0f3459` | Sub-cells inside split contrast navy cards |
| `--st-muted` | `#50617a` | Supporting headline clause, body copy & table headers |
| `--st-faint` | `#64748d` | Secondary timestamps, order summary subtotals |
| `--st-accent` | `#533afd` | Single-voltage primary CTA fill, active link focus & chart bars |
| `--st-cyan` | `#00d4ff` | Dark code syntax highlights & connect-mode ribbon edge |
| `--st-sky` | `#0073e6` | Platform/marketplace subpage accent shift |
| `--st-emerald` | `#00b894` | Instant checkout wallet pill & settled states |
| `--st-ruby` | `#ea2261` | Ribbon accent gradient stop & error decline states |
| `--st-border` | `#e3e8ee` | Crisp hairline card & ledger separators |
| `--st-border-dashed` | `rgba(6, 27, 49, 0.10)` | 4-column architectural dashed grid rails |
| `--st-card-accent-bar` | `linear-gradient(90deg, #abd1ff 0%, #8978ff 19.09%, #ff90a1 67.78%, #ff9940 95.67%)` | 13-band shutter top accent bar on highlighted cards |

---

## 2. Subpage Accent Modes

Marketing subpages preserve neutral surfaces (`#ffffff`, `#f8fafd`) while varying imagery and accents. The following colors are kit presets; verify a specific page before describing a preset as an observed value:

| Vertical | Ribbon Stops | CTA Hex | Button Radius |
| :--- | :--- | :--- | :--- |
| **Core / Home** | `#7232f1 -> #fb76fa -> #ff9940 -> #ffcf5e` | `#533afd` | `4px` |
| **Payments** | `#533afd -> #8978ff -> #00d4ff -> #7ef9e0` | `#8d63ff` | `9999px` |
| **Billing** | `#ff6b4a -> #ff90a1 -> #8978ff -> #533afd` | `#533afd` | `4px` |
| **Connect / Platforms** | `#0073e6 -> #00b4ff -> #00e5c3 -> #635bff` | `#0073e6` | `9999px` |

---

## 3. Typography Scale

- **Sans Family**: `Inter, "SF Pro Display", sans-serif` (`font-feature-settings: "ss01" 1, "cv05" 1`)
- **Mono Family**: `JetBrains Mono, ui-monospace, monospace`

| Element | Size | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Hero Headline (`h1`) | `clamp(34px, 4.2vw, 52px)` | `300` | about `-0.02em` | Observed at `48px` desktop and `34px` mobile; dual-tone `#061b31` -> `#50617a` |
| Section Display (`h2`) | `clamp(26px, 3vw, 36px)` | `300`/`400` | `-0.025em` | Anchored cleanly to dashed grid rails |
| KPI Figure | `22px`–`32px` | `600` | `-0.02em` | Mandatory `tabular-nums` |
| Table / Checkout Row | `12px`–`14px` | `400`/`500` | `0em` | Right-aligned numeric columns |

---

## 4. Card Archetypes & Elevation

1. **Live DOM Flow Bento (`templates/BentoFlowCard.tsx`)**: Render interactive flow diagrams in HTML/CSS/SVG with concentric radar rings and animated dashed connectors rather than static screenshots.
2. **Split Light/Navy Contrast (`templates/SplitPricingCards.tsx`)**: Pair a crisp `#ffffff` Standard card against a deep `#0a2540` Custom card with `#0f3459` stacked sub-cells; highlight recommended SaaS tiers with `--st-card-accent-bar`.
3. **Duotone Editorial Cards**: Apply a colored gradient scrim over case-study visuals, top-left brand mark, top-right content badge, `scale(1.05)` hover zoom (`320ms cubic-bezier(0.25, 1, 0.5, 1)`), and chevron slide CTA.
4. **Chromatic Shadows**:
   - Card resting: `0 18px 36px -18px rgba(0, 0, 0, 0.1), 0 30px 45px -30px rgba(50, 50, 93, 0.25)`
   - Elevated / Split Pricing: `0 30px 60px -12px rgba(50, 50, 93, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3)`
5. **WCAG Contrast**: `#061b31` on `#ffffff` (**17.3:1 AAA**), `#ffffff` on `#533afd` (**5.7:1 AA**).
