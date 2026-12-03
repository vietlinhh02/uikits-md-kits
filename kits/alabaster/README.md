# Alabaster — Warm Editorial (`uikit-alabaster` v2.0.0)

Warm paper editorial design system crafted for AI chat workspaces, split Chat + Live Artifact apps, and long-form reading surfaces. Features `#faf9f5` alabaster paper, `#141413` charcoal ink, `#d97757` terracotta accents, `Newsreader` editorial serif headings, Light & Dark modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 5 drop-in React/TSX templates including `ChatArtifactShell`, `PromptComposer`, and `Sparkline`.

## Installation

```bash
npx uikits-md add alabaster --platform all --out .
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

1. Load `Newsreader`, `Inter`, and `JetBrains_Mono` in `src/app/layout.tsx`.
2. Import `uikit-alabaster.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 5 drop-in templates in `templates/`.
4. Run `npx uikits-md check alabaster --dir .` before shipping.
