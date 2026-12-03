---
name: uikit-arcade
description: Implements cohesive landing pages, neo-brutalist creator storefronts, interactive product catalogs, creator payout ledgers, command palettes, auth flows, and data-viz using the Arcade — Creator Commerce design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "arcade"
  version: "2.1.0"
  category: "ecommerce-creators"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/arcade-hero.webp"
---

# uikit-arcade — Master Execution Protocol (v2.1.0)

You are building UI with the **Arcade — Creator Commerce** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the neo-brutalist warm paper palette (`#ffffff` / `#f4f4f0`) framed by crisp `2px` black borders (`#000000`), solid `4px 4px 0` offset card shadows (`--ar-shadow-card`), high-energy pop washes (`#ff90e8` bubblegum pink, `#ffc900` sunshine yellow, `#f1f333` acid yellow, `#dc341e` crimson), `"ss04", "ss11"` OpenType styling, interactive product catalogs (`BrutalistProductCard.tsx`), creator payout ledgers (`CreatorPayoutLedger.tsx`), and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Storefront Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/BrutalistProductCard.tsx`, `templates/StatusBadge.tsx` |
| **Creator Dashboard & Payouts** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `tokens.css` | `templates/CreatorStoreShell.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/Sparkline.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Auth (`/login`, `/signup`)** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `Space_Mono` (`weight: ["400", "700"]`, `--font-space-mono`), attaching `.ar-root` (`"ss04" 1, "ss11" 1`) to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--card`, `--primary` (`#ff90e8`), `--highlight` (`#ffc900`), `--ar-shadow-card`, `.ar-bubble`, and `.ar-reveal` work seamlessly.
3. **Install Starter Primitives**:
   Copy `templates/CreatorStoreShell.tsx`, `templates/BrutalistProductCard.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-arcade/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Neo-Brutalist Paper & Pop Palette**: Anchor pages on `#ffffff` and warm paper `#f4f4f0` (`#141413`/`#1f1f1d` in `.dark`) with solid `#ff90e8`, `#ffc900`, `#f1f333`, and `#dc341e` accent cards.
2. **Hard `2px` Borders & Solid Offset Shadows**: Never use blurred Material drop shadows—use crisp `2px solid var(--border)` paired with `--ar-shadow-card` (`4px 4px 0 #000000`, pink `#ff90e8` in `.dark`).
3. **Lightweight Giant Display & `"ss04", "ss11"`**: Render Hero H1 at `clamp(42px, 6vw, 96px)` weight `400` (`-0.4px` tracking), revenue counters up to `192px` weight `500`, and all prices/sales/fees in `font-mono tabular-nums`.
4. **Black Ink Over Pop Fills**: Always pair `#ff90e8`, `#ffc900`, and `#f1f333` backgrounds with crisp `#000000` ink (`>= 9:1` AAA contrast), never white text on pink/yellow.
5. **Token-Driven Light & Dark Parity**: Shared templates (`CreatorStoreShell`, `BrutalistProductCard`, `CreatorPayoutLedger`) MUST bind to semantic CSS variables.
6. **Interactive Storefront Catalog (`BrutalistProductCard.tsx`)**: Support category pills (`All`, `Icons`, `Templates`, `Audio`), live search input with empty reset state, and live `Buy Now` -> `In Bag` cart tally badge.
7. **Creator Earnings & Fee Ledger (`CreatorPayoutLedger.tsx`)**: Support `7d`/`30d`/`All` filtering, 10% platform fee math, and interactive `Request Payout` state.
8. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
9. **Compositor-Only Press & Pop Motion**: Primary CTAs lift `-1px` on hover and depress `+1px` on active (`140ms cubic-bezier(0.4, 0, 0.2, 1)`); `<ScrollReveal />` uses zero-blur `.ar-reveal`.
10. **Complete App States**: Implement Ready, Loading Skeleton, Empty Catalog with `"Reset Filters"` CTA, and `#dc341e` Payout Error banner with `Retry`.
11. **Brand-Safe Copy & Media**: Use `Arcade`, `studio_north`, `dev_atelier`, `grid_lab`, and `example.com` exclusively.
12. **Pre-Flight Check**: Run `npx uikits-md check arcade --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Blurred soft gray box-shadows on neo-brutalist cards (always hard offset `Xpx Ypx 0 #000000`).
- **BANNED**: White text on `#ff90e8` pink, `#ffc900` yellow, or `#f1f333` acid yellow (always `#000000` text for WCAG compliance).
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` scroll reveals, or third-party creator-store trademarks.
