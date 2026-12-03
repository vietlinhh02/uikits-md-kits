# MOTION.md — Cipher — Developer API Craft Motion Primitives (v2.1.0)

Every motion curve balances crisp developer responsiveness with subtle diagonal metallic light sweeps, staying strictly compositor-only (`transform`, `opacity`).

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Expo Decelerate (`--ease-expo`)** | `cubic-bezier(0.16, 1, 0.3, 1)` | `150ms`–`440ms` | Scroll reveals, chevron hover slides, copy-code confirmation |
| **Panel & Drawer Snap (`--ease-panel`)** | `cubic-bezier(0.32, 0.72, 0, 1)` | `200ms`–`260ms` | Collapsible JSON webhook payloads, mobile drawer, SDK switcher |
| **Bento Settle (`--ease-bento`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `360ms` | Multi-card grid entrance |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes cpFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cpSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Accessibility

Both `tokens.css` (`@media (prefers-reduced-motion: reduce)`) and `ScrollReveal.tsx` disable reveal transforms and shimmer sweeps when the user requests reduced motion, ensuring `opacity: 1` immediately.
