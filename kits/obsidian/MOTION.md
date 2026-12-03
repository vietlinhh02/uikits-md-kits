# MOTION.md — Obsidian Precision Motion Spec (v2.1.0)

Obsidian motion is machined, quiet, and latency-free—strictly compositor-only (`transform`, `opacity`, `background-color`) with zero blurry transitions.

## 1. Timing & Curves

| Pattern | Duration | Easing | Usage |
| :--- | :--- | :--- | :--- |
| Row / Surface Hover | `140ms` | `ease` | Step `#0f1011` -> `#141516` and hairline brighten `0.08` -> `0.14` |
| Arrow / CTA Micro-Slide | `200ms` | `cubic-bezier(0.25, 1, 0.5, 1)` | `.ln-arrow-cta` shifts chevron `+3px` right on editorial & hero links |
| `⌘K` Modal Entry | `160ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Expo-out scale-in (`0.97 -> 1`, `opacity: 0 -> 1`) |
| Section Reveal | `420ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp `10px -> 0` compositor settle via `templates/ScrollReveal.tsx` (no `blur()`) |

## 2. Choreography Rules

1. **Above-the-Fold Instant Render**: Hero headline and embedded 3-pane workspace frame render immediately without blocking gates.
2. **Staggered Showcase Grid**: Customer editorial cards and feature cells stagger cleanly at `55ms`–`75ms` increments on scroll entry.
3. **Reduced Motion Compliance**: `@media (prefers-reduced-motion: reduce)` clears `translateY`, scale transforms, and chevron slides so every element renders instantaneously.
