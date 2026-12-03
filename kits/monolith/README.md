# Monolith — Stark Cloud (`uikit-monolith` v2.1.0)

Stark monochrome design system for cloud deployments, build log streams, and developer infrastructure consoles. Features `#fafafa` / `#000000` monochrome contrast, `1px` `#eaeaea` hairlines, `Geist` + `Geist Mono` typography, Light & Dark modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 5 drop-in React/TSX templates including `DeploymentShell`, `BuildLogStream`, and `Sparkline`.

## Installation

```bash
npx uikits-md add monolith --platform all --out .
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

1. Load `Geist` and `Geist_Mono` in `src/app/layout.tsx`.
2. Import `uikit-monolith.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 5 drop-in templates in `templates/`.
4. Run `npx uikits-md check monolith --dir .` before shipping.
