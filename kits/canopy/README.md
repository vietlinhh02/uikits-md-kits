# Canopy — Forest Technical (`uikit-canopy` v2.0.0)

Technical editorial design system for AI devtools, code graphs, and developer consoles. Features sharp `0–2px` geometry, dashed structural grids, L-shaped corner brackets, Forest Technical light & dark themes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 7 drop-in React/TSX templates including `NodeGraph` and `Sparkline`.

## Installation

```bash
npx uikits-md add canopy --platform all --out .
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

1. Load `Geist`, `Geist_Mono`, and `Bricolage_Grotesque` in `src/app/layout.tsx`.
2. Import `uikit-canopy.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 7 drop-in templates in `templates/`.
4. Run `npx uikits-md check canopy --dir .` before shipping.
