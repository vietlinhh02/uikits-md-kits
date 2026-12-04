# MOTION.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Terminal Motion Philosophy

Motion in **Agentops — Terminal Agents** behaves like a tuned low-latency terminal multiplexer: instant deterministic line appends, crisp stepped caret blinks, subtle node heartbeats during tool dispatch, and immediate filter snaps — zero floaty spring overshoot or decorative parallax. Every keyframe animates exclusively compositor properties (`transform`, `opacity`).

---

## 2. Easing Curves & Durations

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Execution trace drawer slides, pane reveals, palette open |
| `--ease-snappy` | `cubic-bezier(0.22, 1, 0.36, 1)` | Terminal line appends, filter snaps, step progression |
| `--duration-fast` | `120ms` | Button press, tab selection, log filter snap |
| `--duration-base` | `200ms` | Streaming CLI line append, cockpit pane settle |
| `--duration-slow` | `340ms` | Trace detail drawer slide and section reveal |

---

## 3. Registered Motion Profile (5 Primitives)

| Profile ID | Keyframe / Utility | Duration | Trigger | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `terminal-line-append` | `aoTerminalLineAppend` / `.ao-line-append` | `180ms` | New CLI stream line | Slides line `4px` horizontally & vertically to crisp rest |
| `emerald-cursor-blink` | `aoEmeraldCaretBlink` / `.ao-caret` | `1.05s` stepped | Active CLI prompt | Classic `steps(1, end)` emerald block caret blink |
| `tool-node-pulse` | `aoToolNodePulse` / `.ao-node-pulse` | `1.8s` loop | Running supervisor stage | Subtle opacity & `0.9` scale pulse on active tool indicator |
| `pane-crisp-reveal` | `aoPaneCrispReveal` / `.ao-pane-reveal` | `220ms` | Screen / stage switch | Clean `8px` vertical settle for terminal panes |
| `log-filter-snap` | `aoLogFilterSnap` / `.ao-log-snap` | `140ms` | Filter or verbosity toggle | Rapid opacity/position snap confirming filtered log update |

---

## 4. Stagger Cadence

- **Streaming Terminal Lines**: Stepped interval (`650ms` simulated demo cadence, paused immediately on user `Pause`, `Step`, or offscreen scroll).
- **Supervisor Pipeline Stages**: `35ms` incremental `--ao-delay` across `Plan -> Tool Call -> Guardrail -> Output`, capped at `140ms`.
- **Above-the-Fold Rule**: Hero headline, terminal cockpit frame, and SVG latency sparkline render immediately visible at `t = 0`.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause (`IntersectionObserver`)**: `<LiveAgentStreamPanel />` observes its cockpit wrapper (`threshold: 0.05`). When scrolled offscreen, streaming timers pause and `data-offscreen="true"` halts `.ao-caret` and `.ao-node-pulse` CSS loops cleanly.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - `tokens.css` freezes `.ao-caret` into a static solid emerald block, stops `.ao-node-pulse`, and removes translation transitions on `.ao-reveal`, `.ao-line-append`, and drawers.
   - Streaming hero demos remain manually steppable via the `Step` button without forced timer playback.
3. **No-JS Visibility (`@media (scripting: none)`)**: `.ao-reveal` stays fully visible (`opacity: 1; transform: none;`) when scripting is unavailable.
