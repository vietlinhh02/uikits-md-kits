# MOTION.md — Relay — AI Chatbot & Support Motion Choreography (v2.2.0)

**Mandate:** Every landing page, live chat console, and knowledge manager built with `uikit-relay` MUST ship with calm, responsive, GPU-composited conversational motion on the first pass. Relay motion mimics responsive live messaging—crisp directional bubble streams, snappy workflow pill pops, gentle staggered copilot typing pulses, smooth drawer slides, and tactile source-card lifts—with zero WebGL overhead and zero `filter: blur()` lag.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Micro-Interaction** | `150ms` (`--duration-fast`) | `var(--ease-message)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `opacity`, `transform` | Button hover fade, press scale (`0.985`), border focus settle |
| **Workflow Pill Pop** | `180ms` | `var(--ease-pill)` (`cubic-bezier(0.2, 1, 0.3, 1)`) | `transform: scale/translate3d`, `opacity` | Floating hero capability pills, macro chips, status badge entry (`rlPillPop`) |
| **Source Card Lift** | `180ms` | `var(--ease-pill)` | `transform: translate3d(0, -1px, 0)` | Knowledge grounding rows & selectable ticket queue items (`.rl-source-card`) |
| **Copilot Drawer Slide** | `240ms` (`--duration-base`) | `var(--ease-message)` | `transform: translate3d(16px -> 0)`, `opacity` | Mobile navigation drawer & copilot inspection slide-over (`rlDrawerSlide`) |
| **Message Stream In** | `260ms` | `var(--ease-message)` | `transform: translate3d(±8px, 4px -> 0)`, `opacity` | Left customer bubbles (`rlMsgLeft`) & right AI/agent replies (`rlMsgRight`) |
| **Scroll Reveal Settle** | `400ms` (`--duration-slow`) | `var(--ease-message)` | `transform: translate3d(0, 10px -> 0)`, `opacity` | Below-the-fold marketing bands, capability cards, & telemetry strips (`.rl-reveal`) |
| **AI Typing Dot Pulse** | `1400ms` | `var(--ease-typing)` (`cubic-bezier(0.215, 0.61, 0.355, 1)`) | `transform: translate3d(0, -2.5px, 0)`, `opacity` | Staggered 3-dot copilot indicator (`rlTypingPulse`), paused offscreen |
| **Async Skeleton Pulse** | `1500ms` | `ease-in-out infinite` | `opacity` (`0.45` ↔ `0.92`) | Loading inbox threads & KPI strips (`.rl-skeleton`), paused offscreen |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Motion Profile Slug | Required Behavior | Implementation Primitive |
| :--- | :--- | :--- | :--- |
| **Customer & AI/Agent Messages** | `message-stream-in` | Customer messages glide from left (`-8px, 4px`); AI drafts & sent replies glide from right (`+8px, 4px`) | `.rl-msg-left` / `.rl-msg-right` (`@keyframes rlMsgLeft`, `rlMsgRight`) |
| **Workflow Chips, Macros & Palette** | `workflow-pill-pop` | Crisp `0.95 -> 1` micro-pop when macro pills, badges, or `⌘K` dialog mount | `.rl-pill-pop` (`@keyframes rlPillPop`) |
| **AI Copilot Typing Indicator** | `typing-dot-pulse` | Three `6px` cobalt dots pulsing gently with `0ms`, `160ms`, `320ms` stagger | `.rl-typing-dot` (`@keyframes rlTypingPulse`) |
| **Mobile Nav & Copilot Drawer** | `copilot-drawer-slide` | Horizontal `16px -> 0` slide + fade settle on open | `.rl-drawer-slide` (`@keyframes rlDrawerSlide`) |
| **Knowledge Source & Queue Rows** | `source-card-lift` | Subtle `-1px` vertical lift + surface tint on pointer hover | `.rl-source-card` transition |
| **Primary CTA Chevron / Arrow** | `workflow-pill-pop` | Trailing icon nudges `+3px` right on hover | `.rl-arrow-cta` (`translate3d(3px, 0, 0)`) |
| **Below-the-Fold Sections & Grids** | `message-stream-in` | Compositor-only `10px -> 0` vertical reveal with `45ms`–`75ms` sibling stagger | `<ScrollReveal delayMs={idx * 60}>` |
| **Horizontal Card Rails** | `message-stream-in` | Entire rail reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping outer `overflow-x-auto` track |
| **Offscreen Ambient Loops** | `typing-dot-pulse` | Looping dots & skeletons freeze immediately when scrolled out of view | `[data-offscreen="true"]` container attribute |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implement via `templates/ScrollReveal.tsx`:
1. **No-JS & Pre-Hydration Safety**: `tokens.css` scopes `.rl-reveal` initial `opacity: 0` strictly under `html.js-ready .rl-reveal`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Content remains 100% readable if JavaScript or observers are unavailable.
2. **Immediate Mount Viewport Check**: On mount inside `useEffect`, `ScrollReveal` sets `document.documentElement.classList.add("js-ready")` and tests `el.getBoundingClientRect().top < window.innerHeight - 24`. Elements already in or above the viewport (including deep-link anchors and restored scroll positions) reveal immediately (`setVisible(true)`).
3. **Observer Fallback, Passive Scroll Safety & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }`, attach a passive `window.addEventListener("scroll", ...)` fallback, and call `io.disconnect()` + remove listeners the instant the element reveals.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside an `overflow-x-auto` rail in `<ScrollReveal>`—off-screen right cards do not intersect vertical viewport bounds and would remain invisible. Always wrap the **outer horizontal track container** once.

### B. Relay Signature Choreography (`tokens.css` Keyframes)
- **Directional Message Stream (`rlMsgLeft` / `rlMsgRight`)**: New messages appended inside `<AiSupportCopilotThread />` animate along the horizontal reading axis (`±8px`) with a `4px` upward settle over `260ms` so agents immediately track sender direction without scrolling jumps.
- **3-Dot Copilot Typing Pulse (`rlTypingPulse`)**: Render three `h-1.5 w-1.5 rounded-full bg-[var(--primary)] rl-typing-dot` dots inside an `aria-label="AI copilot drafting reply"` bubble with `style={{ animationDelay: "0ms" | "160ms" | "320ms" }}`.
- **Copilot Drawer Slide (`rlDrawerSlide`)**: Apply `.rl-drawer-slide` to right-docked detail inspectors and mobile navigation drawers so workspace overlays feel anchored rather than jarring.

### C. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Attach an `IntersectionObserver` to any section running continuous `.rl-typing-dot` or `.rl-skeleton` animations and toggle `data-offscreen="true"` when `!entry.isIntersecting`. `tokens.css` sets `[data-offscreen="true"] * { animation-play-state: paused !important; }` so idle tabs and scrolled-past demo threads consume zero compositor budget.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` zeroes `opacity: 1`, `transform: none`, `transition: none`, and `animation: none` across `.rl-reveal`, `.rl-msg-left`, `.rl-msg-right`, `.rl-pill-pop`, `.rl-typing-dot`, `.rl-drawer-slide`, `.rl-skeleton`, `.rl-btn-primary`, `.rl-source-card`, and `.rl-arrow-cta svg`.
- **React Hooks (`ScrollReveal.tsx`)**: Inspects `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately sets `visible = true` with zero delay while keeping macro insertion, thread replies, and keyboard focus rings instantaneous.
