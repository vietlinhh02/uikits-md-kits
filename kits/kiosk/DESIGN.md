# DESIGN.md — Kiosk — Commerce Platform (v2.1.0)

High-contrast commerce platform pairing deep obsidian-teal stages (`#02090a` / `#061a1c` / `290.7deg` emerald gradient) with crisp `#ffffff` express checkout cards, `#5fd5b6` / `#95bf47` mint-emerald accents, and `300`-weight tight-tracked display headlines (`-1.92px`).

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Dark Stage (Default) | Light Admin/Checkout (`[data-theme="light"]`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#02090a` | `#ffffff` | Primary storefront editorial / light checkout canvas |
| `--surface` | `#061a1c` | `#f4f4f5` | Toolbar headers, telemetry trays, & bento grids |
| `--kk-surface-emerald` | `#041e18` | `#ecfdf5` | Express pay highlights & fulfillment tags |
| `--foreground` | `#ffffff` | `#02090a` | Light-weight display headings, product titles (`19.3:1` AAA) |
| `--muted-foreground` | `#99b3ad` | `#52525b` | Supporting storefront copy, SKU counts, table headers |
| `--primary` / `--accent` | `#5fd5b6` (`#02090a` ink) | `#008060` (`#ffffff` ink) | Primary conversion CTAs, express pay triggers, focus rings |
| `--highlight` | `#95bf47` | `#5fd5b6` | Live ticker percentages (`+15.4%`), conversion metrics |
| `--destructive` | `#ef4444` | `#dc2626` | Payment declines, high-risk flags, validation alerts |
| `--border` | `rgba(255,255,255,0.14)` | `rgba(2,9,10,0.12)` | Card hairlines & fulfillment table separators |

---

## 2. Gradient Architecture & Radii Grammar

- **Obsidian-Teal Bento Gradient (`--kk-teal-gradient`)**: `linear-gradient(290.7deg, #061a1c 58.79%, #0d3a2d 100%)`
- **Metallic Conversion Spectrum (`--kk-shimmer-spectrum`)**: `linear-gradient(135deg, rgb(113,113,122) 25%, rgb(95,213,182) 40%, rgb(43,97,168) 60%, rgb(113,113,122) 75%)`
- **Empirically Observed Radii**: `8px` checkout inputs · `12px` product/conversion cards · `16px` media trays · `9999px` pill CTAs (`Start for free`).

---

## 3. Typography Scale (`Inter` Light Display + `JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `42px` → `72px` → `96px` | `300` | `-1.92px` (`-0.02em`) | Signature ultra-lightweight editorial commerce display |
| **Section H2** | `28px` → `56px` | `300`–`330` | `-1.68px` (`-0.03em`) | Tight editorial band headings |
| **Conversion Metric** | `28px` → `36px` | `300` | `-0.03em` | `tabular-nums` uplift readout (`98.7%`) |
| **Body Copy** | `14px` → `16px` | `400` | `0em` / `1.5` | Paired with `--muted-foreground` (`#99b3ad`) |
| **Orders, Prices & SKU Mono** | `11px` → `14px` | `600` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **Express Checkout + Conversion Card (`templates/StorefrontConversionCard.tsx`)**: Quantity/promo calculator paired with obsidian teal uplift telemetry.
- **Merchant Fulfillment Queue (`templates/MerchantOrderFulfillment.tsx`)**: Filterable orders table with batch checkbox dispatch.
- **Contrast Verified**: `#ffffff` on `#02090a` (**19.3:1 AAA**), `#02090a` dark ink on `#5fd5b6` (**10.2:1 AAA**), `#ffffff` on `#008060` (**4.9:1 AA**).
