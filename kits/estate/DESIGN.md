# DESIGN.md — Estate — Real Estate & Property (v2.1.0)

High-clarity property marketplace pairing crisp `#ffffff` / `#f7f7f7` listing surfaces (`#222222` ink, `#6c6c6c` metadata, `#dddddd` hairlines) with `#1e2340` twilight search cards, `#00deb6` mint CTAs (`#1e2340` ink), `#ff385c` bookmark highlights, and `0 8px 24px rgba(0,0,0,0.1)` soft elevation.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Default) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#0f1219` | Primary portal canvas & listing backdrop |
| `--surface` | `#f7f7f7` (`#f2f2f2` alt) | `#181d29` | Pill filter containers, footer summaries, & cards |
| `--es-navy-hero` | `#1e2340` | `#1e2340` | Twilight search hero box & affordability summary |
| `--foreground` | `#222222` | `#f8fafc` | Property titles, price bolding, & headers (`15.9:1` AAA) |
| `--muted-foreground` | `#6c6c6c` | `#94a3b8` | Addresses, sq-ft specs, bed/bath counts |
| `--primary` / `--accent` | `#00deb6` (`#1e2340` ink) | `#00deb6` (`#0f1219` ink) | Primary search & CTA buttons, active focus rings |
| `--es-coral` | `#ff385c` | `#ff385c` | Bookmark heart fill, tax segment bar, hot tags |
| `--destructive` | `#da1249` | `#fb7185` | Validation errors, failed map loads |
| `--border` | `#dddddd` | `rgba(248,250,252,0.14)` | Crisp structural outlines around cards & pills |

---

## 2. Elevation, Pill Geometry & Radii Grammar

- **Card Floating Shadow (`--es-shadow-card`)**: `0 0 0 1px rgba(0, 0, 0, 0.02), 0 8px 24px rgba(0, 0, 0, 0.1)`
- **Search Pill Shadow (`--es-shadow-pill`)**: `0 3px 12px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05)`
- **Empirically Observed Radii**: `8px` buttons & presets · `12px` listing cards · `20px` hero containers · `32px` / `9999px` search filter pills.

---

## 3. Typography Scale (`Inter` + `JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Portal Display H1** | `28px` → `38px` | `700` | `-0.02em` | Crisp hero tagline (`believe in finding it`) |
| **Section H2** | `20px` → `24px` | `500`/`700` | `-0.44px` | Curated neighborhood headers |
| **Card Property Title** | `13px` → `15px` | `600` | `0em` | Truncated cleanly at 1 line inside `12px` cards |
| **Body Copy** | `14px` | `400` / `1.43` | `0em` | Balanced `20.02px` line height |
| **Prices, APR & Beds Mono** | `11px` → `28px` | `700` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **Property Filter Grid (`templates/PropertyListingFilterGrid.tsx`)**: Pill filter bar, Buy/Rent mode switcher, bedroom select, coral heart toggles, empty reset card.
- **Mortgage Estimator (`templates/MortgageCalculatorCard.tsx`)**: Interactive home price, down payment, term, APR, and live monthly breakdown bar.
- **Contrast Verified**: `#222222` on `#ffffff` (**15.9:1 AAA**), `#1e2340` navy ink on `#00deb6` mint (**10.6:1 AAA**).
