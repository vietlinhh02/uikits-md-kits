# Aether — Weightless Frontier (`uikit-aether` v2.1.0)

Atmospheric frontier AI & agent platform design system featuring `#ffffff` / `#f8f9fc` light surfaces, `#121317` dark surfaces, `#3279f9` luminous frontier blue, an interactive `<OrbitalParticleCanvas />`, `9999px` pill CTAs, `24px` bento cards, a 4-surface agent switcher, a faceted use-case directory, and a 4-tier journey pricing grid.

## Installation

```bash
npx uikits-md add aether --platform all --out .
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

1. Load `Plus_Jakarta_Sans` and `JetBrains_Mono` in `src/app/layout.tsx`.
2. Import `uikit-aether.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or copy templates from `templates/`.
4. Run `npx uikits-md check aether --dir .` before shipping.
