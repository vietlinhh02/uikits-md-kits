# MOTION.md — Ledger Silk Ribbon & Micro-Elevation

Motion in Ledger feels fluid, buoyant, and trustworthy—balancing kinetic silk ribbons with disciplined UI micro-transitions.

## 1. Timing & Curves

| Interaction | Duration | Curve | Behavior |
| :--- | :--- | :--- | :--- |
| Twilight Card Lift | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover translates `-2px` and deepens chromatic twilight spread |
| SDK Tab Crossfade | `160ms` | `ease` | Smoothly switches active tab pill (`#635bff`) & code content |
| Tactile Button Press | `120ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp `scale(0.965)` press feedback |
| Section Scroll Reveal | `620ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Subtle upward settle (`12px -> 0`) via `templates/ScrollReveal.tsx` |

## 2. Reduced Motion Policy

Under `@media (prefers-reduced-motion: reduce)`, freeze silk-ribbon drift keyframes and clear blur/translate transitions so typography and tables stay instant and razor sharp.
