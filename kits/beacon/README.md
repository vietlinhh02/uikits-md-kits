# Beacon — Glass Launcher (`uikit-beacon` v2.1.0)

Frosted dark-glass design system crafted for command launchers, extension marketplaces, and hotkey-driven developer tools. Features `#07080a` obsidian canvas, `#ff6363` crimson beam accents, `.rc-glass` translucent panels, `.rc-kbd` physical keycaps, Dark & Light modes, W3C DTCG tokens, Tailwind v4 `@theme`, Figma variables, and 5 drop-in React/TSX templates including `GlassLauncher`, `ExtensionCard`, `HotkeyChord`, and `Sparkline`.

## Installation

```bash
npx uikits-md add beacon --platform all --out .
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

1. Load `Inter` and `JetBrains_Mono` in `src/app/layout.tsx`.
2. Import `uikit-beacon.tokens.css` (and optionally `tokens/tailwind.css`) after `@import "tailwindcss";` in `src/app/globals.css`.
3. Pair with `registry/backbone/` components or use the 5 drop-in templates in `templates/`.
4. Run `npx uikits-md check beacon --dir .` before shipping.
