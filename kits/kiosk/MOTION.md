# MOTION.md — Kiosk — Commerce Platform Motion Primitives (v2.1.0)

Fluid checkout slides and spring pill transitions keep express wallet actions and merchant filtering fast and tactile without GPU blur bottlenecks.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Pill Spring (`--ease-spring`)** | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | `180ms` | Express Pay hover pop & promo applied pill reveal |
| **Checkout Expo (`--ease-expo`)** | `cubic-bezier(0.76, 0, 0.24, 1)` | `260ms`–`420ms` | Drawer slide-ins & editorial section reveals |
| **Showcase Slide (`--ease-slide`)** | `cubic-bezier(0.26, 1, 0.48, 1)` | `200ms` | Arrow hover micro-slides & marquee highlights |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes kkFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes kkSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip entrance slides immediately while retaining instant color/state feedback on express checkout triggers.
