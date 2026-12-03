# APP_PATTERNS.md — Ledger Dashboard, Bento Flows & Split Pricing (v2.1.0)

## 1. Architectural Marketing Grid & Hero (`templates/MeshHeroBackdrop.tsx`)
- Frame sections inside `.st-grid-frame` (`max-width: 1180px`, `1px dashed var(--st-border-dashed)` 4-column guides).
- Position `<MeshHeroBackdrop variant="home" | "payments" | "billing" | "connect" />` diagonally along the right edge behind weight-300 dual-tone headlines.
- **Single-Voltage CTA Rule**: Strictly one primary filled CTA (`#533afd` or active vertical accent) alongside a quiet secondary outline/ghost link with `.st-arrow-cta` chevron motion.

## 2. Live DOM Bento Flow (`templates/BentoFlowCard.tsx`)
- Replace static placeholder screenshots with interactive HTML/CSS/SVG product diagrams.
- Features concentric radar rings (`border` circles), animated `.st-dash-flow` SVG connector (`Platform -> $20.00 fee -> Merchant`), and `tabular-nums` transaction ledger rows.

## 3. Split Light/Navy Pricing Contrast (`templates/SplitPricingCards.tsx`)
- **Standard Card (`#ffffff` / `var(--card)`)**: Left value proposition + single-voltage CTA; right subdued `#f8fafd` rate cell (`2.9% + 30¢` in `tabular-nums`).
- **Custom Enterprise Card (`#0a2540` dark navy)**: Left enterprise summary + cyan `#00d4ff` CTA; right 4 stacked `#0f3459` capability cells (`IC+ pricing`, `Volume discounts`, `Multi-product`, `Country rates`).
- **Highlighted Tier Shutter Bar**: Apply `.st-shutter-bar` (`4px` top strip) on recommended SaaS pricing tiers.

## 4. Ledger App Shell (`templates/LedgerAppShell.tsx`)
- **Token-Driven Dark-Mode-Safe Shell**: Uses `var(--surface)`, `var(--card)`, `var(--border)`, `var(--foreground)`, and `var(--muted-foreground)` throughout so `[data-theme="dark"]` / `.dark` switches cleanly without hardcoded light hex overrides.
- **KPI & Usage Strip**: Top summary cards with `<Sparkline />` and `tabular-nums`.
- **Filterable Payments Table**: Search + status chips (`All`, `Succeeded`, `Pending`, `Refunded`), mono charge IDs (`ch_3Q8x9L`), and right-aligned currency.

## 5. Multi-Language Developer SDK Hub (`templates/SdkCodeTabs.tsx`)
- Deep `#1a1f36` panel featuring language switcher pills (`Node`, `Python`, `cURL`), syntax tinting (`#c9d7ff`, `#00d4ff`), and 1-click Copy confirmation.

## 6. App States Parity
- **Loading**: Pulse skeletons (`#eef2f6` light / `#0f3459` dark).
- **Empty**: Centered ledger prompt (`Create payment link`).
- **Error**: Ruby-tinted (`#ea2261`) webhook/card-decline callout with retry trigger.
