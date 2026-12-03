---
name: uikit-estate
description: Implements cohesive landing pages, high-clarity real estate portals, interactive property discovery filter grids, monthly mortgage calculators, command palettes, auth flows, and data-viz using the Estate — Real Estate & Property design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "estate"
  version: "2.1.0"
  category: "real-estate"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/estate-hero.webp"
---

# uikit-estate — Master Execution Protocol (v2.1.0)

You are building UI with the **Estate — Real Estate & Property** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the crisp `#ffffff` -> `#f7f7f7` -> `#f2f2f2` surface gradient (`#222222` charcoal ink, `#6c6c6c` secondary, `#dddddd` hairlines), deep twilight `#1e2340` hero search containers paired with bright `#00deb6` mint CTAs (`#1e2340` text), `#ff385c` / `#da1249` bookmark hearts, `0 8px 24px rgba(0,0,0,0.1)` soft listing elevations, interactive filter grids (`PropertyListingFilterGrid.tsx`), mortgage estimators (`MortgageCalculatorCard.tsx`), and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Property Portal & Search Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Listing Discovery & Filters** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/PropertyPortalShell.tsx`, `templates/PropertyListingFilterGrid.tsx`, `templates/CommandPalette.tsx` |
| **Mortgage & Affordability Tool** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `DATA_VIZ.md`, `tokens.css` | `templates/MortgageCalculatorCard.tsx`, `templates/Sparkline.tsx` |
| **Command Palette / Area Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Agent Contact & Saved Homes** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.es-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--primary` (`#00deb6`), `--border` (`#dddddd`), `--es-shadow-card`, `.es-listing-card`, and `.es-reveal` activate automatically.
3. **Install Starter Primitives**:
   Copy `templates/PropertyPortalShell.tsx`, `templates/PropertyListingFilterGrid.tsx`, `templates/MortgageCalculatorCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-estate/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Clean Marketplace Surfaces & Navy Search**: Anchor listing pages on `#ffffff` / `#f7f7f7` (`#0f1219`/`#181d29` in `.dark`), hero search hubs on `#1e2340`, primary ink on `#222222`, and hairlines on `#dddddd`.
2. **High-Contrast Mint CTAs & Coral Saves**: Always pair dark `#1e2340` ink over `#00deb6` mint CTAs (`10.6:1` AAA contrast — never white text on mint!) and reserve `#ff385c` coral strictly for bookmark hearts and new-listing highlights.
3. **Warm Pill Search & Soft Card Elevation**: Frame area/bedroom filter bars as `rounded-full` pills (`--es-shadow-pill`) and property cards at `12px` radius with `--es-shadow-card` (`0 8px 24px rgba(0,0,0,0.1)`).
4. **Strict `tabular-nums` Financial Clarity**: Enforce `font-mono tabular-nums` on property prices (`$685,000`), monthly rentals (`$4,200/mo`), bedrooms/baths, square footage, and APR calculations.
5. **Interactive Discovery Filter Grid (`PropertyListingFilterGrid.tsx`)**: Support neighborhood search, `All`/`Buy`/`Rent` mode tabs, minimum bedroom selector (`1+`–`4+`), heart wishlist toggles, and an empty state `"Clear Search Filters"` button.
6. **Monthly Affordability Estimator (`MortgageCalculatorCard.tsx`)**: Support home price slider, `10%`/`20%`/`25%` down-payment presets, `15 yr`/`30 yr` terms, APR toggles, and live P&I + Tax breakdown bar.
7. **Token-Driven Light & Dark Parity**: Shared templates MUST read semantic CSS variables rather than hardcoded hex backgrounds.
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />` (`↑`/`↓`/`Enter`/`Esc`); give mobile nav `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Spring & Pan Motion**: Apply `cubic-bezier(0.175, 0.885, 0.35, 1.1)` card lifts and `cubic-bezier(0.2, 0, 0, 1)` reveals respecting `prefers-reduced-motion`.
10. **Complete App States**: Implement Ready, Loading Skeleton, Empty Results CTA, and Error Alert (`#da1249`) with `Retry`.
11. **Brand-Safe Copy & Visuals**: Use `Estate`, `North Hill District`, `Harbor Quays`, and `example.com` without third-party real-estate or travel trademarks.
12. **Pre-Flight Check**: Run `npx uikits-md check estate --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: White text directly over `#00deb6` bright mint CTA buttons (always `#1e2340` dark ink).
- **BANNED**: Hardcoding light `#ffffff` / `#e5e7eb` colors inside reusable shells/modals without semantic CSS variable overrides for `.dark`.
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` scroll reveals, or third-party real-estate/hospitality trademarks.
