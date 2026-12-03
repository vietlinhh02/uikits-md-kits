# Motion & Micro-Interactions — Blitz (v2.1.0)

All portal UI animations remain strictly GPU-composited (`transform`, `opacity`) so portal chrome never steals frame budget from WebGL/Canvas/WASM game loops.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Elastic Tile Hover (`--ease-elastic`)** | `cubic-bezier(0.34, 1.2, 0.64, 1)` | `120ms`–`180ms` | `.bz-squircle-card` `scale(1.03)` hover pop & 3D button compress (`translateY(3px)`) |
| **Portal Reveal (`--ease-expo`)** | `cubic-bezier(0.16, 1, 0.3, 1)` | `380ms` | `<ScrollReveal />` row & drawer transitions |

---

## 2. Tactile 3D Button Physics

- Resting button raises above a solid `4px` base (`box-shadow: 0 4px 0 #311b92`).
- `:active` depresses cleanly down `3px` (`transform: translateY(3px); box-shadow: 0 1px 0 #311b92;`) in `120ms`.

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` disable scale lifts and entrance slides while retaining crisp color and focus ring indicators.
