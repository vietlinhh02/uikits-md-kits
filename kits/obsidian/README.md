# Obsidian — Precision Workspace (`uikit-obsidian` v2.1.0)

Dark-first obsidian workspace design system built for issue tracking, triage queues, hairline-divided 4-column pricing, monochrome editorial customer grids, and keyboard-first engineering apps. Features crisp `6px` geometry, `1px inset` hairline surface ladders (`#08090a` -> `#0f1011` -> `#141516`), `#d0d6e0` metallic silver display ink, precision indigo (`#5e6ad2`) accents, Light & Dark modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 7 drop-in React/TSX templates (`WorkspaceShell`, `CommandPalette`, `PricingColumns`, `CustomerEditorialGrid`, `IssueBadge`, `Sparkline`, `ScrollReveal`).

## Installation

```bash
npx uikits-md add obsidian --platform all --out .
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

1. Load `Inter` (`400`, `500`, `600`) and `JetBrains_Mono` in `src/app/layout.tsx`.
2. Import `uikit-obsidian.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 7 drop-in templates in `templates/`.
4. Run `npx uikits-md check obsidian --dir .` before shipping.
