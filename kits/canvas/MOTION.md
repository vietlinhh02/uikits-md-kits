# MOTION.md — Canvas — Multiplayer Studio Motion Primitives (v2.1.0)

Lightweight GPU-composited glides keep multi-artboard inspection, tool selection, and cursor badges fluid alongside interactive canvas surfaces.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Cursor Glide (`--ease-glide`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `150ms`–`420ms` | Collaborator pill floats, artboard stagger reveals, tool focus |
| **Chevron & Panel Snap (`--ease-snap`)** | `cubic-bezier(0.25, 1, 0.5, 1)` | `160ms`–`200ms` | `.cv-arrow-cta` `+3px` slide & direction button toggles |
| **Studio Swift (`--ease-swift`)** | `cubic-bezier(0.8, 0, 0.2, 1)` | `180ms` / `250ms` / `400ms` | Artboard stage transitions, modal entry, and toolbar state shifts |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes cvFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cvSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` disable reveal transforms immediately while keeping active selection highlights instant.
