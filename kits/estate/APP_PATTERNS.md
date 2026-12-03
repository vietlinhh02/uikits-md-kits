# APP_PATTERNS.md — Estate — Real Estate & Property Application Patterns (v2.1.0)

## 1. Portal Shell (`templates/PropertyPortalShell.tsx`)
- Token-driven Light (`#ffffff`/`#f7f7f7`) ↔ Dark (`#0f1219`/`#181d29`) parity via CSS variables.
- Active tabs carry `aria-current="page"`; mobile drawer exposes `role="dialog"`, `aria-modal="true"`, and `Esc` close.

## 2. Property Discovery Grid (`templates/PropertyListingFilterGrid.tsx`)
- Rounded pill filter header with text search, `All`/`Buy`/`Rent` mode toggle, and `1+`–`4+ Beds` select.
- Empty match state displays a clean dashed surface with `"Clear Search Filters"`.

## 3. Mortgage Estimator (`templates/MortgageCalculatorCard.tsx`)
- Combines a `#1e2340` affordability banner (`#00deb6` monthly readout) with P&I vs Tax+HOA stacked bar, price range slider, down-payment presets (`10%`/`20%`/`25%`), and `15 yr`/`30 yr` pills.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` supports `↑`/`↓`/`Enter`/`Esc` keyboard navigation across neighborhoods, saved homes, and affordability tools.
- Every view implements **Ready**, **Loading**, **Empty**, and **Error** (`#da1249`) states cleanly.
