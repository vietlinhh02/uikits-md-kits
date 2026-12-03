---
name: uikit-ledger
description: Implements high-trust fintech landing pages, payments ledgers, usage billing charts, interactive SDK hubs, split light/navy pricing cards, live DOM bento flow diagrams, and financial settings using the Ledger Fintech Studio design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "ledger"
  version: "2.1.0"
  category: "fintech-api"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/ledger-hero.webp"
---

# uikit-ledger — Master Execution Protocol (v2.1.0)

You are building UI with the **Ledger — Fintech Studio** UI Skill Pack (`tokens/` + `templates/` + architectural blueprints). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**HIGH-TRUST EXECUTION MANDATE:**
Build on a **4-column dashed architectural grid** (`--st-border-dashed`), apply `#061b31` / `#0a2540` deep-navy ink, crisp `#533afd` single-voltage CTA, an animated HTML5 `<canvas>` silk-ribbon backdrop (`MeshHeroBackdrop.tsx`), live DOM bento flow cards (`BentoFlowCard.tsx`), split light/navy pricing contrast (`SplitPricingCards.tsx`), `tabular-nums` precision, and CSS-variable-driven Light & Dark modes **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Fintech Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/MeshHeroBackdrop.tsx`, `templates/BentoFlowCard.tsx`, `templates/SplitPricingCards.tsx`, `templates/ScrollReveal.tsx` |
| **Payments Ledger / Billing App** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/LedgerAppShell.tsx`, `templates/Sparkline.tsx`, `templates/SdkCodeTabs.tsx` |
| **Developer Docs / API Portal** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `tokens.css` | `templates/SdkCodeTabs.tsx`, `templates/BentoFlowCard.tsx` |
| **Pricing & Enterprise Checkout** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/SplitPricingCards.tsx`, `templates/LedgerAppShell.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | All gates verified before output |

---

## 2. Bootstrap Procedure (Step 0)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["300", "400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.st-root` (`font-feature-settings: "ss01" 1, "cv05" 1;`).
2. **Import `tokens.css`**:
   Load CSS variables, dashed-grid utilities (`.st-grid-frame`, `.st-dashed-v`, `.st-dashed-b`), chromatic twilight shadows, `.st-shutter-bar`, `.st-arrow-cta`, and reduced-motion rules into `src/app/globals.css`.
3. **Install Starter Primitives**:
   Copy `templates/MeshHeroBackdrop.tsx`, `templates/BentoFlowCard.tsx`, `templates/SplitPricingCards.tsx`, `templates/ScrollReveal.tsx`, `templates/LedgerAppShell.tsx`, `templates/SdkCodeTabs.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-ledger/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **4-Column Dashed Architectural Grid**: Frame marketing sections inside `max-w-[1180px]` with `1px dashed var(--st-border-dashed)` vertical and horizontal section dividers (`.st-grid-frame`, `.st-dashed-b`).
2. **Deep Navy `#061b31` / `#0a2540` Ink — Zero Pure Black `#000000`**: Use `#061b31` for primary headlines, `#50617a` for supporting copy, and CSS variables (`var(--foreground)`, `var(--card)`, `var(--border)`) in app shells so Dark Mode works cleanly.
3. **Single-Voltage `#533afd` CTA (or Vertical Accent)**: Keep strictly ONE primary filled CTA per hero/section (`4px` radius on core/billing, `9999px` pill on platform/payments), paired with a quiet secondary link using `.st-arrow-cta` chevron slide (`+3px`).
4. **Animated `<canvas>` Diagonal Silk Ribbon (`MeshHeroBackdrop.tsx`)**: Never use a static CSS `clip-path` rectangle for hero gradients. Render sweeping bezier ribbons on `<canvas>` with `IntersectionObserver` pause, `prefers-reduced-motion` static fallback, and bottom edge feather mask (`mask-image`).
5. **Light Weight-300 Tight-Tracked Display Headlines**: Use `font-weight: 300` (`48px`–`56px`, `-0.025em` to `-0.03em` tracking) on H1 transitioning smoothly from `#061b31` primary clause into `#50617a` supporting clause.
6. **Live DOM Bento Flows (`BentoFlowCard.tsx`)**: Render interactive HTML/CSS/SVG product diagrams (concentric radar rings + `.st-dash-flow` animated SVG connectors) instead of static screenshot placeholders.
7. **Split Light/Navy Contrast & 13-Band Shutter Bar (`SplitPricingCards.tsx`)**: Contrast `#ffffff` Standard pricing cards against deep `#0a2540` / `#0f3459` Custom cards, and crown highlighted SaaS tiers with the `4px` `.st-shutter-bar` (`--st-card-accent-bar`).
8. **Mandatory `tabular-nums` Financial Alignment**: Every monetary amount, rate (`2.9% + 30¢`), counter, and metric column must apply `.st-tabular` (`tabular-nums`).
9. **Crisp Compositor-Only Motion**: Use `cubic-bezier(0.25, 1, 0.5, 1)` (`220ms–320ms`) for snaps/hovers, `cubic-bezier(0.22, 1, 0.36, 1)` (`480ms`) for `<ScrollReveal />` without blur filters, and `cubic-bezier(0.65, 0.05, 0.36, 1)` for accordions.
10. **Dark Indigo `#1a1f36` API Snippets**: Always embed developer code blocks inside `#1a1f36` panels with working `Node` / `Python` / `cURL` tabs and Copy state.
11. **Mandatory Real Image & Icon Discipline**: Use `@phosphor-icons/react` (`weight="regular"`), clean multi-path inline SVGs, or verified local `<img>` assets from `public/media/` or `public/generated/`—never text-letter fake logos or empty `"Image here"` boxes.
12. **Zero Mobile Overflow & Complete App States**: Ensure tables wrap in `.overflow-x-auto`, cards stack cleanly at `390x844`, and dashboards implement Loading, Empty, and Ruby Error (`#ea2261`) states.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only hexes (`#e3e8ee`, `#0a2540`, `bg-white`) inside reusable app-shell templates where `[data-theme="dark"]` / `.dark` overrides are expected.
- **BANNED**: Static `clip-path: polygon(...)` pastel CSS gradient boxes masquerading as Stripe-grade hero ribbons (use `<MeshHeroBackdrop />` `<canvas>`).
- **BANNED**: Pure `#000000` body copy, heavy gray Material shadows (`rgba(0,0,0,0.45)`), or `blur(8px)` sluggish scroll reveals.
- **BANNED**: `rounded-3xl` (blocked by `lint.json`) or proportional jumping numerals in financial tables.
- **BANNED**: Third-party trademarks (`Stripe`, `Rivian`, `Figma`, `Shopify`) in generated copy/templates—always use neutral names (`Ledger`, `Meridian`, `Northstar`, `example.com`).
