# DESIGN.md — Arcade — Creator Commerce (v2.1.0)

A five-page live audit (`/`, `/business-and-money`, `/help/article/136-find-your-products-url`, `/blog`, `/about`) observed a `#ffffff` page canvas with `#f4f4f0` warm-paper bands, `128x` white versus `7x` paper backgrounds, `2px`-scale ink rules, and pop fills measured at `#ffc900` (`6x`), `#f1f333` (`4x`), `#dc341e` (`4x`), and `#ff90e8` (`1x`). The `96px` hero headline renders weight `400` with `-0.4px` tracking (`60px` on a `390px` viewport), while the revenue counter reaches `192px` weight `500`. The source loads `ABC Favorit` (mapped to `Inter` here); dark-mode emulation reports `rgb(36, 36, 35)` body with `rgb(221, 221, 221)` ink, so the `.dark` tokens below are a kit adaptation rather than an observed automatic switch. Motion is CSS-led (`marquee`, `parallax-scroll`, `pulse`) with `cubic-bezier(.4,0,.2,1)` and `cubic-bezier(0,0,.2,1)`, plus Lottie spot art. Radii measure `4px` buttons, `6px` cards, `16px`–`24px` showcase tiles, and `24px 24px 24px 4px` creator bubbles.

Neo-brutalist creator storefront pairing crisp `#ffffff` and `#f4f4f0` warm paper with `2px` black borders, `#ff90e8` bubblegum pink, `#ffc900` sunshine yellow, `#f1f333` acid highlight, `#dc341e` crimson danger, `"ss04", "ss11"` display glyphs, and solid `4px 4px 0` offset shadows.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Paper) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#141413` | Primary storefront & hero canvas |
| `--surface` / `--card` | `#f4f4f0` | `#1f1f1d` | Product card bodies, footers, & filter bars |
| `--foreground` | `#000000` | `#f4f4f0` | Display headings, borders, & product titles (`21:1` AAA) |
| `--muted-foreground` | `#4a4a47` | `#b5b5ae` | Creator `@handles`, sales counts, metadata |
| `--primary` / `--accent` | `#ff90e8` (`#000000` ink) | `#ff90e8` (`#000000` ink) | Primary CTA fills, active category pills, card headers |
| `--highlight` | `#ffc900` (`#000000` ink) | `#ffc900` (`#000000` ink) | Payout balance header, featured swatch fills, cart badge |
| `--ar-acid` | `#f1f333` (`#000000` ink) | `#f1f333` (`#000000` ink) | Promotional highlights & audio product cards |
| `--destructive` | `#dc341e` | `#f87171` | Payout holds, refund badges, inline validation |
| `--border` | `#000000` (`2px`) | `#f4f4f0` (`2px`) | Signature hard structural outlines |

---

## 2. Offset Shadows, Speech Bubbles & Radii Grammar

- **Card Offset Shadow (`--ar-shadow-card`)**: `4px 4px 0 #000000` light / `4px 4px 0 #ff90e8` dark.
- **Pill Offset Shadow (`--ar-shadow-pill`)**: `2px 2px 0 #000000` light / `2px 2px 0 #ff90e8` dark.
- **Empirically Observed Radii**: `4px` buttons · `6px` cards · `16px`–`24px` showcase tiles · `24px 24px 24px 4px` creator quote bubbles (`.ar-bubble`) · `9999px` category pills.

---

## 3. Typography Scale (`Inter` `"ss04", "ss11"` + `Space Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Giant Earnings Counter** | `64px` → `192px` | `500` | `-0.4px` | Bold tabular revenue counters (`$2,492,567`) |
| **Hero Display H1** | `42px` → `96px` | `400` | `-0.4px` | `"Go from 0 to $1"` light crisp neo-brutalist headline |
| **Section H2** | `32px` → `72px` | `400` | `-0.4px` | Editorial feature bands |
| **Card Title** | `14px` → `16px` | `700` | `-0.01em` | Bold legible titles inside bordered cards |
| **Price & Payout Mono** | `12px` → `24px` | `700` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **Creator Storefront Catalog (`templates/BrutalistProductCard.tsx`)**: Filter pills, instant search input, swatch header strips (`#ff90e8` / `#ffc900` / `#f1f333`), bag counter.
- **Creator Payout Ledger (`templates/CreatorPayoutLedger.tsx`)**: Yellow summary header, `7d`/`30d`/`All` filter pills, 90%/10% fee ledger table, `Request Payout` CTA.
- **Contrast Verified**: `#000000` on `#ff90e8` (**9.4:1 AAA**), `#000000` on `#ffc900` (**13.7:1 AAA**).
