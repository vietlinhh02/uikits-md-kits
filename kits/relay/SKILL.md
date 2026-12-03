---
name: uikit-relay
description: Implements cohesive landing pages, omnichannel support consoles, AI copilot chat threads, grounding knowledge base managers, command palettes, auth flows, and data-viz using the Relay — AI Chatbot & Support design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "relay"
  version: "2.1.0"
  category: "ai-chatbot"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/relay-hero.webp"
---

# uikit-relay — Master Execution Protocol (v2.1.0)

You are building UI with the **Relay — AI Chatbot & Support** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the crisp `#ffffff` / `#fcfcfd` omnichannel support cards, `#242f47` slate typography ink, `#030d26` midnight status banners, `#0d66e9` electric support blue pills with `inset 0 0 0 1px rgba(255,255,255,0.2)` bevels & `rgba(25,114,245,0.05)` tint washes, DiceBear customer avatars, interactive AI copilot threads (`AiSupportCopilotThread.tsx`), AI knowledge grounding sources (`KnowledgeBaseSources.tsx`), and full Light/Dark parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **AI Support Landing & Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Omnichannel AI Inbox & Thread** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `tokens.css` | `templates/ChatbotInboxShell.tsx`, `templates/AiSupportCopilotThread.tsx`, `templates/CommandPalette.tsx` |
| **Knowledge Grounding Sources** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `DATA_VIZ.md`, `tokens.css` | `templates/KnowledgeBaseSources.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette / Ticket Jump** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Agent Auth & SLA Routing** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`), attaching `.rl-root` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import after `@import "tailwindcss";` in `src/app/globals.css` so `--background`, `--surface`, `--primary` (`#0d66e9`), `--border` (`#d9dbe6`), `.rl-sky-backdrop`, and `.rl-reveal` activate automatically.
3. **Install Starter Primitives**:
   Copy `templates/ChatbotInboxShell.tsx`, `templates/AiSupportCopilotThread.tsx`, `templates/KnowledgeBaseSources.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-relay/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Crisp Paper & Navy Escalation Contrast**: Anchor support cards on `#ffffff` / `#fcfcfd` (`#0b1120`/`#131b2e` in `.dark`), body ink on `#242f47`, borders on `#d9dbe6`, and escalation/announcement strips on `#030d26`.
2. **Electric Support Blue (`#0d66e9`) & Tint Washes**: Pair `--rl-accent-gradient` (`#68a9f7 -> #3770ec`) primary pills with soft `--rl-blue-tint` (`rgba(25,114,245,0.05)`) AI draft bubbles and `rgba(25,114,245,0.14)` halo focus rings.
3. **Readable Support Typography**: Render H1 up to `48px` (`-0.02em` tracking), feature H2s at `38px`–`46px`, and all ticket IDs (`#RLY-2041`), SLA timers, and confidence scores in `font-mono tabular-nums`.
4. **Token-Driven Light & Dark Parity**: Shared templates (`ChatbotInboxShell`, `AiSupportCopilotThread`, `KnowledgeBaseSources`, `CommandPalette`) MUST bind to CSS variables cleanly.
5. **Interactive Copilot Thread (`AiSupportCopilotThread.tsx`)**: Support macro quick-insert chips, AI draft vs agent reply distinction, live composer submit, and ticket `Resolved` state toggle.
6. **Grounding Knowledge Sources (`KnowledgeBaseSources.tsx`)**: Support confidence threshold slider (`50%`–`95%`), crawl status badges, and per-source `"Re-index"` action.
7. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K`/`Ctrl+K` to open `<CommandPalette />` with `↑`/`↓`/`Enter`/`Esc` support; give mobile nav `role="dialog"` + `aria-modal="true"`.
8. **Compositor-Only Message Motion**: Apply `cubic-bezier(0.16, 1, 0.3, 1)` directional message streams and `cubic-bezier(0.2, 1, 0.3, 1)` pill pops respecting `prefers-reduced-motion`.
9. **Complete App States**: Implement Ready, Loading Skeleton, Empty Queue ("Inbox clear"), and `#ef4444` Delivery Error banner with `Retry`.
10. **Customer & Bot Avatars**: Use deterministic DiceBear SVG URLs (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) alongside `@phosphor-icons/react` (`Robot`, `ChatCircleDots`, `PaperPlaneTilt`).
11. **Brand-Safe Copy**: Use `Relay`, `#RLY-2041`, `docs.example.com`, and `beth@example.com` without third-party helpdesk trademarks.
12. **Pre-Flight Check**: Run `npx uikits-md check relay --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only `#ffffff` / `#f8fafc` or static dark colors inside shared inbox templates without CSS variable tokens for `.dark` parity.
- **BANNED**: Heavy dark drop shadows inside crisp white customer support cards (keep `--rl-shadow-card`: `0 3px 6px rgba(16,24,40,0.05)`).
- **BANNED**: `rounded-3xl` (blocked by `lint.json`), `filter: blur()` reveals, or third-party live-chat trademarks.
