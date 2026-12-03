# DESIGN.md — Monolith Stark Cloud Visual System

*Measured directly against live `https://example.com/` (`#fafafa` ground, `#171717` ink, `GeistSans` weight `400`, `64px` H1).*

---

## 1. Color Matrix

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Page Ground** | `--vc-bg` | `#fafafa` | Primary viewport canvas for marketing & console views |
| **Card Surface** | `--vc-surface` | `#ffffff` | Elevated bento modules, deployment tables, auth cards, modals |
| **Subtle Surface** | `--vc-surface-subtle` | `#f5f5f5` | Hover highlights, inactive tabs, skeleton loaders |
| **Primary Ink** | `--vc-ink` | `#171717` | Headlines, table titles, primary CTA pill fill |
| **Strong Accent Ink** | `--vc-ink-strong` | `#000000` | Geometric triangle mark, 3D prism centerpiece, crisp badges |
| **Muted Text** | `--vc-ink-muted` | `#666666` | Supporting copy, timestamps, breadcrumb paths |
| **Faint Text** | `--vc-ink-faint` | `#888888` | Micro-labels, shortcut hints, metadata |
| **Hairline Border** | `--vc-border` | `#eaeaea` | Universal `1px` architectural gridlines across all cards & tables |
| **Monolith Blue** | `--vc-blue` | `#0070f3` | Focus rings, interactive links, active route indicator |
| **Ready Mint** | `--vc-cyan` | `#50e3c2` | Production deployment Ready status dot & live latency |
| **Building Amber** | `--vc-amber` | `#f5a623` | Building / queued state indicator |
| **Error Red** | `--vc-error` | `#ee0000` | Failed build alerts, inline form errors |

---

## 2. Typography Architecture

- **Display & UI Sans**: `Geist` (`--font-geist-sans`)
  - Hero H1: `clamp(38px, 4.5vw, 64px)`, `font-weight: 400`, `line-height: 1.04`, `letter-spacing: -0.04em`.
  - Section H2: `28px`–`40px`, `font-weight: 500`, `letter-spacing: -0.03em`.
  - Body Copy: `14px`–`16px`, `line-height: 1.6`, color `#666666`.
- **Technical Monospace**: `Geist Mono` (`--font-geist-mono`)
  - Mandatory for commit SHAs (`9f42a1b`), build log timestamps, CLI instructions (`npx monolith`), and deployment durations (`18s`). Apply `tabular-nums` strictly.

---

## 3. Spatial & Architectural Layout

1. **Real Live Hero Signature**:
   - Sticky minimal topbar (`#fafafa`/translucent): Black triangle logo, clean dropdown items (`Products`, `Resources`, `Enterprise`, `Pricing`), right-aligned bordered `Get a Demo`, `Log In`, and dark `Sign Up` pills.
   - 3-column asymmetric hero centerpiece: Left `Agentic Infrastructure` + rounded-full `Deploy now` & `Talk to sales` pills -> Center hovering black 3D prism (`/media/vercel-prism-grid.webp`) -> Right vertical 3-item manifesto (`For coding agents`, `To ship apps and agents`, `Automated by agents`).
   - Bottom full-width monochrome customer strip anchored strictly to `1px` structural whitespace.
2. **Gridlines Over Elevation**:
   - Prefer connected `1px solid #eaeaea` bento partitions (`grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#eaeaea]`) over scattered floating cards.
