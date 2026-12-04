# Erpgrid — Enterprise Suite — Pre-Flight Release Checklist (v2.2.0)

Verify every item before shipping an application built with `uikit-erpgrid`:

- [ ] **Tokens & Fonts Loaded**: `Inter` (`400`, `500`, `600`, `700`) and `JetBrains Mono` (`400`, `500`, `600`) loaded via `next/font/google`; `tokens.css` and `tokens/tailwind.css` imported.
- [ ] **Application-Frame Geometry**: Controls and panels adhere to `0.25rem`–`0.375rem` radii; `npx uikits-md check erpgrid --dir .` exits `0` with `0` errors.
- [ ] **Flagship Hero Finance/Supply Frame**: Features specular hairline framing, flat cobalt header band, live entity switcher, radial close-readiness SVG gauges, opaque `rx="4"` coordinate pills with zero collisions, and zero clipart SVGs.
- [ ] **Warm Light & Dark Charcoal Parity**: Both Warm Light (`#f8f7f5`/`#ffffff`/`#1a1918`/`#0a6ed1`/`#c73828`) and Dark Charcoal (`#121211`/`#1c1b1a`/`#f4f3f1`/`#60a5fa`) pass WCAG 2.2 AA with zero hardcoded `#hex` values in TSX templates.
- [ ] **Live Procurement & Audit Workflow**: Approve/Hold PO controls and Create PO form recalculate committed spend, pending count, cost-center bars, and audit entries live.
- [ ] **Settings Propagation**: Saved Row Density (`Compact`/`Standard`), GL Account Code column toggle, and Default Entity filter visibly update `Ledger` and `Audits`.
- [ ] **All 5 Motion Profiles + Safety**: `frame-panel-snap`, `row-focus-glide`, `kpi-tile-settle`, `tab-bar-shift`, and `drawer-steady-open` implemented; `prefers-reduced-motion`, offscreen pause, and no-JS fallback verified.
- [ ] **Keyboard & Focus Discipline**: Skip link to `#main-content`, `⌘K` palette nested `Escape`, custom `ErpgridSelect` capture-phase `Escape`, and drawer focus restoration tested.
- [ ] **Tabular & Locale Numbers**: Every currency amount and ledger count formatted with `.toLocaleString("en-US")` and `tabular-nums`.
- [ ] **Responsive Zero-Overlap & Brand-Safety**: Tested across `390px–1280px` with zero header clipping, zero third-party trademarks, verified `@phosphor-icons/react` exports only, and `tsc --noEmit` exits `0`.
