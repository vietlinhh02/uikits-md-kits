# MOTION.md — Monolith Architectural Motion System

Monolith motion is **crisp, linear-snapped, and zero-fluff**: hardware-grade micro-transitions without bouncy overshoot.

---

## 1. Timing & Easing Tokens

- **Primary Curve**: `--vc-ease: cubic-bezier(0.22, 1, 0.36, 1)`
- **Fast Control Shift** (`150ms`): Tab pills, button active press (`scale(0.98)`), copy state flip.
- **Reveal Entrance** (`520ms`): `translateY(10px) -> 0`, `opacity: 0 -> 1` triggered once via `IntersectionObserver`.

---

## 2. Core Choreography Rules

1. **Instant Navigation Chrome**: Header links, dropdowns, and sidebar navigation switch cleanly with `150ms` border/background transitions—never sluggish easing.
2. **Staggered Bento Sections**: Sibling architectural cards stagger cleanly by `55ms` (`0ms`, `55ms`, `110ms`).
3. **Live Build Log Append**: New build log lines fade in cleanly (`180ms`, `translateY(4px) -> 0`) inside monospace containers while keeping scroll pinned cleanly when actively streaming.
4. **Building Status Dot Pulse**: Only active `Building` status dots pulse (`vc-dot-building`); completed `Ready` (`#50e3c2`) and `Error` (`#ee0000`) dots remain still so user eyes scan active jobs immediately.
5. **Reduced Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately locks reveals to `opacity: 1` and freezes dot pulse animations.
