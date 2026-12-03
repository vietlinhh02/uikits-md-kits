# EVALS.md — Relay — AI Chatbot & Support Acceptance Suite (v2.1.0)

1. **Light & Dark Support Parity**: Render `<ChatbotInboxShell>`, `<AiSupportCopilotThread>`, `<KnowledgeBaseSources>`, and `<CommandPalette>` across Light (`#ffffff`/`#0d66e9`) and `.dark` (`#0b1120`/`#3b82f6`).
2. **Copilot Thread Flow**: Click a canned macro pill (`+ Send verified 2FA reset link`), send message, verify bubble renders right-aligned, and toggle `Resolved`.
3. **Knowledge Base Grounding**: Slide `Min Confidence` above `80%`, observe status color shift on `Billing & Refunds Policy`, and click `Re-index`.
4. **Accessibility**: Test `↑`/`↓`/`Enter`/`Esc` inside `<CommandPalette>` and `Esc` inside mobile drawer `role="dialog"`.
5. **CLI Gate**: `npx uikits-md check relay --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
