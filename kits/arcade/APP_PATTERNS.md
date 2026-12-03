# APP_PATTERNS.md — Arcade — Creator Commerce Application Patterns (v2.1.0)

## 1. Creator Store Shell (`templates/CreatorStoreShell.tsx`)
- Token-driven Light (`#ffffff`/`#f4f4f0`) ↔ Dark (`#141413`/`#1f1f1d`) parity with black ink enforced over pink/yellow accent controls.
- Active tabs carry `aria-current="page"`; mobile drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.

## 2. Interactive Storefront Grid (`templates/BrutalistProductCard.tsx`)
- Top filter bar pairs rounded category pills (`All`, `Icons`, `Templates`, `Audio`), live text search, and a `#ffc900` Shopping Bag counter badge.
- Empty search results render a dashed `#f4f4f0` card with one-click `"Reset Filters"`.

## 3. Creator Payout & Fee Ledger (`templates/CreatorPayoutLedger.tsx`)
- `#ffc900` bold summary header displays live Net Balance calculated dynamically across `7d` / `30d` / `All` filters.
- Breakdown table lists Gross and Net (90%) with `font-mono tabular-nums`, ending with a tactile `Request Payout` CTA.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every view implements **Ready**, **Loading**, **Empty**, and **Error** (`#dc341e`) states cleanly.
