# MOTION.md — Obsidian Obsidian Motion Spec

Obsidian motion is machined, quiet, and latency-free—never decorative bounce, always crisp keyboard precision.

## 1. Timing & Curves

| Pattern | Duration | Easing | Usage |
| :--- | :--- | :--- | :--- |
| Row / Surface Hover | `140ms` | `ease` | Step `#0f1011` -> `#141516` and hairline brighten `0.08` -> `0.14` |
| Tactile Button Press | `120ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `active:scale(0.97)` response on workspace actions & CTAs |
| `⌘K` Modal Entry | `160ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `opacity: 0 -> 1`, `scale(0.97) translateY(-6px) -> scale(1)` |
| Section Blur Reveal | `540ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Below-the-fold sections via `templates/ScrollReveal.tsx` |

## 2. Choreography Rules

1. **Above-the-Fold Instant Render**: Hero headline and embedded 3-pane workspace frame appear cleanly without blocking intro gates.
2. **Staggered Showcase Grid**: Feature cards and customer logos stagger at `55ms`–`75ms` increments on scroll entry.
3. **Drawer & Inspector Transitions**: Right-hand issue inspector slides smoothly without shifting sibling columns.
4. **Reduced Motion Compliance**: `@media (prefers-reduced-motion: reduce)` clears `filter: blur(...)`, `translateY`, and scale transforms so every element renders immediately at full opacity.
