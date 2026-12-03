# MOTION.md — Arcade — Creator Commerce Motion Primitives (v2.1.0)

Snappy physical offset key-presses and crisp card translations replace blurry fades so every button feels stamped into cardstock. The live audit observed `marquee`, `marquee-scroll`, `parallax-scroll`, `pulse`, and `spin` keyframes, `cubic-bezier(.4,0,.2,1)` / `cubic-bezier(0,0,.2,1)` timing, Lottie spot art, and zero WebGL canvases. The preview mirrors that vocabulary with a pausable category marquee, a slow coin float, and IntersectionObserver reveals that pause offscreen and disappear under `prefers-reduced-motion: reduce`.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Brutalist Press (`--ease-standard`)** | `cubic-bezier(0.4, 0, 0.2, 1)` | `140ms` | Offset button lift (`-1px,-1px`) and click stamp (`+1px,+1px`) |
| **Card Enter (`--ease-out`)** | `cubic-bezier(0, 0, 0.2, 1)` | `380ms` | Scroll reveals & filter transition entrances |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes arFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes arSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip entrance slides immediately while retaining instant color inversion & crisp focus outlines.
