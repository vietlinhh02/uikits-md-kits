---
name: uikit-kiosk
description: Implements cohesive landing pages, high-converting storefront checkouts, merchant order fulfillment queues, command palettes, auth flows, and data-viz using the Kiosk — Commerce Platform design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "kiosk"
  version: "2.1.0"
  category: "ecommerce-platform"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/kiosk-hero.webp"
---

# uikit-kiosk — Master Execution Protocol (v2.1.0)

You are building UI with the **Kiosk — Commerce Platform** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the obsidian-teal editorial noir (`#02090a` -> `#061a1c` -> `290.7deg` gradient `#061a1c -> #0d3a2d`), glowing mint `#5fd5b6` & lime `#95bf47` conversion highlights, lightweight `300`-weight tight-tracked hero headlines (`-1.92px` / `-0.03em`), interactive express-checkout calculators (`StorefrontConversionCard.tsx`), batch merchant fulfillment queues (`MerchantOrderFulfillment.tsx`), and seamless Light Checkout / Dark Editorial parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Editorial Commerce Stage & Checkout** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/StatusBadge.tsx` |
| **Merchant Console & Order Queue** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `tokens.css` | `templates/MerchantConsoleShell.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/Sparkline.tsx` |
| **Command Palette / Store Search** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Store Auth & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["300", "400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.kk-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--primary` (`#5fd5b6` dark / `#008060` light), `--highlight` (`#95bf47`), `.kk-teal-card`, and `.kk-reveal` work seamlessly.
3. **Install Starter Primitives**:
   Copy `templates/MerchantConsoleShell.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-kiosk/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Obsidian-Teal Editorial & Light Checkout Duality**: Anchor hero stages on `#02090a` / `#061a1c` (`--kk-teal-gradient`), slate metadata on `#99b3ad`, and checkout/merchant admin panels on clean `[data-theme="light"]` (`#ffffff`/`#f4f4f5`/`#008060`).
2. **Lightweight `300`-Weight Display & `-0.03em` Tracking**: Render Hero H1 up to `96px` weight `300` (`-1.92px` tracking), H2 at `56px` weight `300`–`400`, and all totals, SKU counts, and conversion metrics in `tabular-nums`.
3. **Mint & Emerald CTA Contrast**: Always pair dark `#02090a` text on `#5fd5b6` mint buttons (`10.2:1` AAA) in dark surfaces, and crisp `#ffffff` text on `#008060` emerald buttons in light surfaces.
4. **Express Checkout & Uplift Pair (`StorefrontConversionCard.tsx`)**: Support quantity stepper, `KIOSK20` discount calculation, instant total update, paired side-by-side with the `290.7deg` conversion card (`98.7%`, `310ms`).
5. **Batch Order Fulfillment (`MerchantOrderFulfillment.tsx`)**: Support status pills (`All`/`Unfulfilled`/`Ready`/`Shipped`), multi-row checkboxes, and batch `Dispatch Labels` trigger.
6. **Token-Driven Light & Dark Parity**: Shared templates (`MerchantConsoleShell`, `StorefrontConversionCard`, `MerchantOrderFulfillment`) MUST read semantic CSS variables cleanly.
7. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
8. **Compositor-Only Spring & Expo Motion**: Use `cubic-bezier(0.175, 0.885, 0.32, 1.275)` spring pills & `cubic-bezier(0.76, 0, 0.24, 1)` drawers respecting `prefers-reduced-motion`.
9. **Complete App States**: Implement Ready, Loading Skeleton, Empty Queue ("All orders fulfilled"), and `#ef4444` Gateway Error banner with `Retry`.
10. **Strict Phosphor Commerce Icons**: Use `Storefront`, `Package`, `Truck`, `CreditCard`, `Tag`, `ShieldCheck` (`@phosphor-icons/react`), never raw ASCII characters.
11. **Brand-Safe Copy**: Use `Kiosk`, `Northstar Apparel`, `#KSK-4092`, `KIOSK20`, and `example.com` exclusively.
12. **Pre-Flight Check**: Run `npx uikits-md check kiosk --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#000000` dark surfaces or `#ffffff` text inside shared components without `[data-theme="light"]` semantic variable overrides.
- **BANNED**: Putting `#ffffff` text directly over bright `#5fd5b6` mint buttons (always pair `#02090a` dark ink).
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` scroll reveals, or third-party e-commerce trademarks.
