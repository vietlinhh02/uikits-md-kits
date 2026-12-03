# Ledger — Fintech Studio (`uikit-ledger` v2.1.0)

High-trust fintech design system for payments ledgers, usage billing dashboards, split contrast pricing, live DOM flow cards, and developer API portals. Features a 4-column dashed architectural grid, `#061b31` / `#0a2540` deep-navy typography, `#533afd` single-voltage CTA, HTML5 `<canvas>` silk-ribbon backdrops (`MeshHeroBackdrop`), `tabular-nums` currency alignment, Light & Dark modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 7 drop-in React/TSX templates (`MeshHeroBackdrop`, `BentoFlowCard`, `SplitPricingCards`, `LedgerAppShell`, `SdkCodeTabs`, `ScrollReveal`, `Sparkline`).

## Installation

```bash
npx uikits-md add ledger --platform all --out .
```

Install peer dependencies:
```bash
npm install @phosphor-icons/react
```

## Stack & Compatibility

- **React** 18+ / 19+
- **Next.js** 14+ / 16+ (App Router)
- **Tailwind CSS** v4 (`tokens/tailwind.css`)
- **TypeScript** 5+

## Quick Setup

1. Load `Inter` (`300`, `400`, `500`, `600`, `700`) and `JetBrains_Mono` in `src/app/layout.tsx`.
2. Import `uikit-ledger.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 7 drop-in templates in `templates/`.
4. Run `npx uikits-md check ledger --dir .` before shipping.
