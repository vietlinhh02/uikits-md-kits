---
name: uikit-ledger
description: Implements high-trust fintech landing pages, payments ledgers, usage billing charts, interactive SDK hubs, checkout forms, and financial settings using the Ledger Fintech Studio design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 5 TSX templates including Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "ledger"
  version: "2.0.0"
  category: "fintech-api"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/ledger-hero.webp"
---

# uikit-ledger — Master Execution Protocol (v2.0.0)

You are building UI with the **Ledger — Fintech Studio** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**HIGH-TRUST EXECUTION MANDATE:**
Apply `#0a2540` deep navy typography, crisp `#635bff` CTA voltage, flowing silk-ribbon gradients over clean `#ffffff` surfaces, `tabular-nums` currency precision, twilight elevation shadows, and complete billing/checkout app patterns **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Fintech Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/MeshHeroBackdrop.tsx` |
| **Payments Ledger / Billing App** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/LedgerAppShell.tsx`, `templates/SdkCodeTabs.tsx` |
| **Developer Docs / API Portal** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `tokens.css` | `templates/SdkCodeTabs.tsx` |
| **Checkout & Payment Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/LedgerAppShell.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | All gates verified before output |

---

## 2. Bootstrap Procedure (Step 0)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `font-feature-settings: "ss01" 1;` on `.st-root`.
2. **Import `tokens.css`**:
   Load CSS variables, twilight shadows, silk-ribbon gradient utilities, and reduced-motion rules into `src/app/globals.css`.
3. **Install Starter Primitives**:
   Copy `templates/ScrollReveal.tsx`, `templates/MeshHeroBackdrop.tsx`, `templates/LedgerAppShell.tsx`, and `templates/SdkCodeTabs.tsx` into `src/components/uikit-ledger/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Deep Navy `#0a2540` Ink — Zero Pure Black `#000000`**: Use `#0a2540` for primary text and `#425466` for secondary/dual-tone copy.
2. **Sharp `#635bff` Blurple CTA Voltage**: Use `#635bff` strictly for primary CTAs (`Contact sales ›`, `Get started ›`), active focus rings, and key inline links.
3. **Sweeping Right-Edge Silk Ribbon Waves**: Over white `#ffffff` hero backgrounds, position vivid multi-stop warm-to-cool ribbons (`#ff7a00`, `#ff3d81`, `#635bff`, `#38b6ff`) cleanly along the right edge with soft white gradient feathering under left typography.
4. **Light Weight-300 Dual-Tone Hero Headlines**: Pair `font-weight: 300` (`48px`–`60px`, `-0.03em` tracking) on H1 with dual-tone transition from `#0a2540` primary clause into `#425466` supporting clause (measured live on `example.com`).
5. **Mandatory `tabular-nums` Financial Alignment**: Every monetary amount (`$5.46`, `$142,890.00`), GDP counter (`1.75899861%`), token count (`1,991,191,795`), and column metric must apply `tabular-nums`.
6. **Chromatic Twilight Shadows**: Elevate floating checkout and bento cards with `0 13px 27px -5px rgba(50, 50, 93, 0.16), 0 8px 16px -8px rgba(0, 0, 0, 0.18)`.
7. **Dark Indigo `#1a1f36` API Snippets**: Always embed developer code blocks inside `#1a1f36` panels with working `Node` / `Python` / `cURL` tabs and Copy state.
8. **Split Checkout & Billing Patterns**: Offer instant wallets (`Link` green `#00d66f` + `Apple Pay` black) paired with selectable payment options (`Card`, `Affirm`, `Cash App`) and transparent `Order summary`.
9. **Scroll Reveal & Micro-Lift**: Apply `<ScrollReveal />` (`620ms cubic-bezier(0.22, 1, 0.36, 1)`), `-2px` twilight card hover lifts, and crisp `.ui-btn` tactile presses.
10. **Complete App State Parity**: Include styled Loading skeletons (`#eef2f6`), Empty ledger frame, and Ruby-tinted card decline/webhook Error alerts (`#ea2261`).
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects a photo, hero silk visual, product thumbnail (e.g., Roastery checkout item), avatar, or wallet/OAuth logo (Google, Apple, GitHub, Link), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Zero Mobile Overflow**: Ensure ledger tables wrap inside `.overflow-x-auto` and cards stack smoothly at `390x844`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Pure `#000000` black body copy or heavy gray Material shadows (`rgba(0,0,0,0.45)`).
- **BANNED**: Proportional jumping numerals in revenue counters, charts, or price tables (always lock `tabular-nums`).
- **BANNED**: Full-screen murky dark purple washes behind light text—keep canvas clean `#ffffff` / `#f6f9fc` with vibrant ribbons placed intentionally.
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"A"`, `"✳"`) in place of real product/hero images or official OAuth/wallet SVG logos.
