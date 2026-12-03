# ACCESSIBILITY.md — Relay — AI Chatbot & Support WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<ChatbotInboxShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Active Nav & Keyboard Command Dialog**: Active views carry `aria-current="page"`; `<CommandPalette />` and mobile drawer expose `role="dialog"`, `aria-modal="true"`, `↑`/`↓`/`Enter`, and `Esc` dismissal.
3. **Message Sender Clarity**: Every bubble explicitly pairs color styling with labeled `CUSTOMER` / `AI` / `AGENT` headers and timestamps so color is never the sole differentiator.
4. **Confidence Slider Labeling**: `<KnowledgeBaseSources />` pairs `<input type="range">` with clear `Min Confidence {n}%` text and accessible `<Sparkline />` `role="img"` labels.
5. **Focus Rings & Forced Colors**: `:focus-visible` uses `2px solid var(--focus-ring)` (`#0d66e9`) and supports `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
