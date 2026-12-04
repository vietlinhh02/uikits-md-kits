# MOTION.md — Pipeline — Automation Studio (v2.2.0)

## 1. Motion Philosophy

Automation builders feel trustworthy when motion behaves like **mechanical relays and physical paper cards**, never floaty consumer bounce. Transitions are short (`150ms–420ms`), strictly compositor-driven (`transform`, `opacity`, SVG `stroke-dashoffset`), and directly tied to workflow causality: drawing a connector line to the next step, popping a newly enabled trigger card into place, sweeping a test-run pulse across an active node, or unfolding an inspectable JSON payload.

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Payload row expand, switch toggle, filter chip snap, button press |
| `--duration-base` | `240ms` | Trigger card pop, toast rise, step selection ring, command palette open |
| `--duration-slow` | `420ms` | Vertical step connector stroke draw and section scroll reveal |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for reveals, drawers, and toasts |
| `--ease-snappy` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Crisp run-pulse sweep and active card elevation |
| `--ease-spring` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | Subtle mechanical detent when inserting or enabling a trigger card |
| `--ease-connector` | `cubic-bezier(0.16, 1, 0.3, 1)` | Continuous SVG connector line draw along vertical workflow rails |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `step-connector-draw` | `ppStepConnectorDraw` | `.pp-connector-draw` | `420ms var(--ease-connector)` | Draws vertical SVG connector strokes (`stroke-dashoffset: 48 -> 0`) when steps mount or a test run advances |
| `trigger-card-pop` | `ppTriggerCardPop` | `.pp-trigger-pop` | `240ms var(--ease-spring)` | Crisp `translateY(8px) scale(0.985) -> 1` arrival when toggling or inserting a step card |
| `run-pulse-sweep` | `ppRunPulseSweep` | `.pp-run-sweep` | `1350ms var(--ease-snappy) infinite` | Translucent vermilion sheen sweeping left-to-right across the currently executing step during a live Test Run |
| `payload-expand` | `ppPayloadExpand` | `.pp-payload-expand` | `150ms var(--ease-out)` | Reveals mapped JSON key/value rows (`translateY(-4px) -> 0`) when opening a step output or trace drawer |
| `toast-crisp-rise` | `ppToastCrispRise` | `.pp-toast-rise` | `240ms var(--ease-out)` | Crisp confirmation toast lift (`translateY(10px) scale(0.97) -> 1`) after saving settings or publishing a flow |

---

## 4. Stagger Cadence

- **Step Cascade on Test Run**: Steps advance sequentially every `260ms` (Step 1 Webhook -> Step 2 Enrich -> Step 3 Route -> Step 4 Notify) so operators visually read causality without waiting >1.1 seconds for a 4-step trace.
- **Scroll Reveal Stagger**: Adjacent cards in a 3-up or 4-up grid stagger by `50ms` (`--pp-delay: 0ms, 50ms, 100ms, 150ms`), capped at `180ms` total.
- **Above-the-Fold Guarantee**: Elements whose `getBoundingClientRect().top < window.innerHeight - 24` on initial mount resolve `is-in` immediately without waiting for scroll events.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause**: Any repeating animation (`.pp-run-sweep`, ambient connector SVG pulse) sits inside an `IntersectionObserver`-tracked container setting `data-offscreen="true"` when outside the viewport. `tokens.css` pauses all animations inside `[data-offscreen="true"]` via `animation-play-state: paused !important`.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses animation and transition durations to `0.01ms`, disables repeating test-run sweeps, renders static verified status checkmarks immediately during test runs, and forces `.pp-reveal` to `opacity: 1; transform: none`.
3. **No-JS Visibility**: `.pp-reveal` defaults to `opacity: 1; transform: none` unless `.js-ready` is applied at hydration, and `@media (scripting: none)` explicitly enforces full visibility.
