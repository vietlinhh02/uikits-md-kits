# MOTION.md — Strata — Database Studio Motion Primitives (v2.1.0)

All transitions stay strictly GPU-composited (`transform`, `opacity`) so large SQL tables, branch selectors, and schema inspectors respond crisply without layout thrash.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Studio Expo (`--ease-expo`)** | `cubic-bezier(0.16, 1, 0.3, 1)` | `150ms`–`420ms` | Schema tab switches, drawer entrance, scroll reveals |
| **Control Snap (`--ease-snap`)** | `cubic-bezier(0.24, 0, 0.22, 0.99)` | `160ms` | SQL role/operation toggle pills & primary buttons |
| **Bento Settle (`--ease-bento`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `420ms` | 3-column bento architecture card reveals |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes stFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes stSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Scripting Fallback

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` disable reveal transforms cleanly; `@media (scripting: none)` ensures SSR content displays at `opacity: 1`.
