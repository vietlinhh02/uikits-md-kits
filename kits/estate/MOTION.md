# MOTION.md — Estate — Real Estate & Property Motion Primitives (v2.1.0)

Smooth listing hover springs and zero-jank map/card pans stay GPU-composited (`transform`, `opacity`) across dense property grids.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Listing Card Spring (`--ease-spring`)** | `cubic-bezier(0.175, 0.885, 0.35, 1.1)` | `180ms`–`200ms` | `.es-listing-card` hover `-2px` lift & heart toggle bounce |
| **Map & Viewport Reveal (`--ease-pan`)** | `cubic-bezier(0.2, 0, 0, 1)` | `420ms` | `<ScrollReveal />` vertical settle |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes esFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip card lifts and reveal slides immediately while keeping clear focus rings & instant wishlist state updates.
