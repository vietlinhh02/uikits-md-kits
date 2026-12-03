# APP_PATTERNS.md — Ledger Dashboard, Checkout & API Surfaces

## 1. Ledger App Shell (`templates/LedgerAppShell.tsx`)
- **Slate `#f6f9fc` Left Sidebar**: Navigation for `Payments`, `Balances`, `Customers`, `Billing`, `Developers`, and `Settings` + live `API Mode` status indicator pill.
- **KPI & Usage Strip**: Top summary cards (`Net Volume`, `Pro Plan Tokens Used: 1,991,191,795`, `USD Payout Balance`) with smooth CSS bar meter charts and `tabular-nums`.
- **Filterable Payments Table**: Search input + status filter chips (`All`, `Succeeded`, `Pending`, `Refunded`), crisp rows with mono charge IDs (`ch_3Q8x9L`), payment method, and right-aligned currency.

## 2. Multi-Language Developer SDK Hub (`templates/SdkCodeTabs.tsx`)
- Deep `#1a1f36` panel featuring language switcher pills (`Node`, `Python`, `cURL`), syntax tinting (`#c9d7ff`, `#00d4ff`), and 1-click Copy confirmation.

## 3. Split Roastery-Style Checkout (`Order Summary + Payment Selector`)
- Left summary panel (`#f6f9fc`): Item breakdown, tax, shipping, and bold total in `tabular-nums`.
- Right elevated white card: Top express wallets (`Link` green `#00d66f` + `Apple Pay` black), selectable radio accordion (`Card`, `Affirm`, `Cash App Pay`), card validation errors (`#ea2261`), and primary `#635bff` confirmation button.

## 4. API Keys, Webhooks & States
- **Webhook Logs / API Key Settings**: Copyable publishable key (`pk_live_...`) with `1.8s` `"Copied"` toggle, test-mode toggle switch, and webhook delivery inspector.
- **States**: Loading pulse skeletons (`#eef2f6`), Empty ledger state (`Create payment link`), and Ruby card-decline callout with retry button.
