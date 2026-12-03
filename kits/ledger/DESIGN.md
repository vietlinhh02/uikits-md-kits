# DESIGN.md — Ledger: Fintech Ledger

Measured visual specification extracted directly from live `https://example.com/`.

## 1. Color Matrix

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--st-bg` | `#ffffff` | Primary marketing canvas & floating bento cards |
| `--st-surface` | `#f6f9fc` | Alternating cool slate sections & dashboard sidebar |
| `--st-dark` | `#0a2540` | Deep navy headlines, top announcement ribbon & dark footer |
| `--st-code-bg` | `#1a1f36` | Dark indigo API & SDK code panel |
| `--st-muted` | `#425466` | Supporting headline clause, paragraph body & table headers |
| `--st-faint` | `#697386` | Secondary timestamps, order summary subtotals |
| `--st-accent` | `#635bff` | Primary CTA fill, active link focus & chart bars |
| `--st-cyan` | `#00d4ff` | Dark code syntax highlights & gradient edges |
| `--st-emerald` | `#00d66f` | Instant checkout `Link` wallet pill & succeeded state |
| `--st-ruby` | `#ea2261` | Ribbon accent gradient stop & error decline states |
| `--st-border` | `#e3e8ee` | Crisp hairline card & ledger separators |

---

## 2. Typography Scale (Measured Live)

- **Sans Family**: `sohne-var, Inter, "SF Pro Display", sans-serif` (`font-feature-settings: "ss01" 1`)
- **Mono Family**: `JetBrains Mono, ui-monospace, monospace`

| Element | Size | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Hero Headline (`h1`) | `clamp(32px, 4.2vw, 52px)` | `300` | `-0.03em` | Dual-tone `#0a2540` -> `#425466` |
| Section Display (`h2`) | `clamp(24px, 3vw, 38px)` | `500` | `-0.025em` | Cool slate contrast sections |
| KPI Figure | `22px`–`32px` | `600` | `-0.02em` | Strict `tabular-nums` |
| Table / Checkout Row | `12px`–`14px` | `400`/`500` | `0em` | Right-aligned numeric columns |

---

## 3. Elevation, Radii & Spacing

- **Buttons**: Sharp `4px`–`6px` radius on web app / modern hero actions (`Contact sales ›`, `Get started ›`), or `9999px` on subtle badge pills.
- **Twilight Shadow**: `0 13px 27px -5px rgba(50, 50, 93, 0.16), 0 8px 16px -8px rgba(0, 0, 0, 0.18)`.
- **WCAG Contrast**: `#0a2540` on `#ffffff` (**14.7:1 AAA**), `#ffffff` on `#635bff` (**4.9:1 AA**).
