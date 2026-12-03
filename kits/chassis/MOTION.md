# MOTION.md — Chassis — Industrial Hardware Motion Primitives (v2.1.0)

Snappy, deterministic mechanical travel (`120ms` physical key press + `chBulge` detent pulse derived from the live `bulge` keyframe) strictly using GPU-composited properties (`transform`, `opacity`), with zero WebGL/canvas loops and automatic pause when offscreen or under `prefers-reduced-motion: reduce`.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Mechanical Detent (`--ease-detent`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `120ms`–`380ms` | Rotary dial rotation, step pad depress (`translateY(1px)`), scroll reveal |
| **Arrow Glide (`--ease-snap`)** | `cubic-bezier(0.25, 1, 0.5, 1)` | `180ms` | Schematic navigation & arrow hover slide |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes chBulge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

@keyframes chFadeRise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip entrance slides immediately while retaining instant color/ring state feedback on tactile buttons.
