# MOTION.md — Chrono — Scheduling & Booking Motion Primitives (v2.1.0)

Smooth modal decelerations and instant tactile slot snaps keep booking confirmation instantaneous while staying strictly GPU-composited (`transform`, `opacity`).

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Booking Expo (`--ease-expo`)** | `cubic-bezier(0.16, 1, 0.3, 1)` | `150ms`–`420ms` | Calendar drawer transitions, modal popovers, scroll reveals |
| **Slot Snap (`--ease-slot`)** | `cubic-bezier(0.19, 1, 0.22, 1)` | `160ms` | Time slot button presses, `12h`/`24h` switch slides |
| **Widget Bounce (`--ease-bounce`)** | `cubic-bezier(0.2, 0.9, 0.25, 1.15)` | `220ms` | Inline hero booked pill & confirmation badges |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes crFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes crSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & Accessibility

Both `@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip entrance transforms immediately while keeping switch and focus feedback crisp.
