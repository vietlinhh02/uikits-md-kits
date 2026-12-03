# MOTION.md — Relay — AI Chatbot & Support Motion Primitives (v2.1.0)

Smooth directional message deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`) and snappy workflow pill entrances keep live conversations effortless and 60fps.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Message Stream (`--ease-message`)** | `cubic-bezier(0.16, 1, 0.3, 1)` | `150ms`–`400ms` | Left/right chat bubble reveal (`rlMsgLeft`/`rlMsgRight`) & section reveal |
| **Workflow Pill Pop (`--ease-pill`)** | `cubic-bezier(0.2, 1, 0.3, 1)` | `180ms` | Floating hero capability pills & macro quick-insert feedback |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes rlMsgLeft {
  from { opacity: 0; transform: translateX(-8px) translateY(4px); }
  to { opacity: 1; transform: translateX(0) translateY(0); }
}

@keyframes rlMsgRight {
  from { opacity: 0; transform: translateX(8px) translateY(4px); }
  to { opacity: 1; transform: translateX(0) translateY(0); }
}
```

---

## 3. Reduced Motion & Accessibility

`@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` skip entrance translations immediately while preserving message readability and instant macro insertion.
