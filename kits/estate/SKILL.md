---
name: uikit-estate
description: Implements cohesive landing pages, interactive consoles, command palettes, auth flows, and data-viz using the Estate — Real Estate & Property design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, 5 TSX templates with @phosphor-icons/react, and governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "estate"
  version: "2.0.0"
  category: "real-estate"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/estate-hero.webp"
---

# uikit-estate — Master Execution Protocol (v2.0.0)

You are building UI with **Estate — Real Estate & Property**. Pair with `uikit-backbone` for full 27-component and 6-page-recipe coverage.

## 1. Task-Based Read Routing
| User Task | Required Spec Files | Drop-In Templates |
| :--- | :--- | :--- |
| **Marketing / Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `ScrollReveal.tsx`, `Sparkline.tsx` |
| **App Console** | `DESIGN.md`, `APP_PATTERNS.md`, `tokens.css` | `PropertyPortalShell.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx` |

## 2. Bootstrap Procedure
1. Wire `Inter` and `JetBrains Mono` via `next/font/google`.
2. Import `tokens.css` after `@import "tailwindcss";`.
3. Dependencies: `react`, `react-dom`, `@phosphor-icons/react`.
4. Use DiceBear (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) for avatars and `@phosphor-icons/react` for all UI icons.
