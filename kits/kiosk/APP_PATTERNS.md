# APP_PATTERNS.md — Kiosk — Commerce Platform Application Patterns (v2.1.0)

## 1. Merchant Console Shell (`templates/MerchantConsoleShell.tsx`)
- Token-driven Dark Obsidian-Teal (`#02090a`/`#061a1c`) ↔ Light Merchant (`#ffffff`/`#f4f4f5`) parity via CSS variables.
- Active tabs expose `aria-current="page"`; mobile drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.

## 2. Express Checkout & Uplift (`templates/StorefrontConversionCard.tsx`)
- Left express panel supports quantity `+`/`-`, `KIOSK20` (-20%) promo code toggle, dynamic subtotal/discount/total calculation, and instant order confirmation (`Order #KSK-4092 Confirmed`).
- Right bento panel renders the `290.7deg` obsidian-teal gradient (`98.7%`, `+15.4%`, `310ms`).

## 3. Batch Fulfillment Queue (`templates/MerchantOrderFulfillment.tsx`)
- Status pills (`All`, `Unfulfilled`, `Ready`, `Shipped`) filter rows live; per-row checkboxes drive the bottom `Dispatch Labels` batch trigger.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every view implements **Ready**, **Loading**, **Empty**, and **Error** (`#ef4444`) states cleanly.
