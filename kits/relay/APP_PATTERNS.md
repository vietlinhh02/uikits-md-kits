# APP_PATTERNS.md — Relay — AI Chatbot & Support Application Patterns (v2.1.0)

## 1. Support Inbox Shell (`templates/ChatbotInboxShell.tsx`)
- Full Light (`#ffffff`/`#fcfcfd`) ↔ Dark (`#0b1120`/`#131b2e`) CSS variable parity.
- Active sections set `aria-current="page"`; mobile drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.

## 2. AI Copilot Conversation Thread (`templates/AiSupportCopilotThread.tsx`)
- Top `#030d26` strip tracks ticket ID & toggles `Resolved` status.
- Separates Customer (`left`), AI Draft (`right`, `--rl-blue-tint` border), and Sent Agent replies (`right`, `--accent` fill), with 1-click canned macro pills (`+ Send verified 2FA reset link`).

## 3. Knowledge Grounding Sources (`templates/KnowledgeBaseSources.tsx`)
- Lists docs URLs with `confidence%` threshold badges controlled by a live range slider (`50%`–`95%`), plus `"Re-index"` triggers.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` supports `↑`/`↓`/`Enter`/`Esc` keyboard navigation across tickets, copilot drafts, and knowledge base actions.
- Every view implements **Ready** (`<Sparkline />` + thread), **Loading** (`animate-pulse` rows), **Empty** (`"Inbox zero"` + `View Archive`), and **Error** (`#ef4444` banner + `Retry`).
