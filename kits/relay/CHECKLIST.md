# CHECKLIST.md — Relay — AI Chatbot & Support Pre-Completion Gate (v2.1.0)

1. **Crisp Cards & Midnight Escalation Headers**: Confirm `#ffffff`/`#fcfcfd` surfaces, `#242f47` slate text, `#d9dbe6` hairlines, `#030d26` ticket status strips, and `#0d66e9` support blue.
2. **Token-Driven Light & Dark Parity**: Confirm `<ChatbotInboxShell />`, `<AiSupportCopilotThread />`, `<KnowledgeBaseSources />`, and `<CommandPalette />` switch cleanly under `.dark` (`#0b1120`/`#131b2e`).
3. **Interactive Copilot & Grounding Sources**: Test inserting macro chips, sending replies, toggling `Resolved`, adjusting confidence slider, and clicking `Re-index`.
4. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K`, `↑`/`↓`/`Enter`, `Esc` dismissal, and `aria-current="page"`.
5. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.rl-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
6. **Complete 4-State Views**: Verify Loading skeleton, Empty inbox state, and `#ef4444` Error alert with Retry.
7. **Brand-Safe Copy**: Confirm `Relay`, `#RLY-2041`, `docs.example.com`, and seeded DiceBear avatars without third-party support trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check relay --dir .` and `tsc --noEmit` cleanly with zero errors.
