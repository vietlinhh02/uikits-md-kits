# CHECKLIST.md — Pipeline — Automation Studio Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Plus Jakarta Sans` (`400–800`) and `JetBrains Mono` (`400–600`) loaded via `next/font/google` and attached to root variables.
- [ ] **Dual-Mode Tokens Configured**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#fffdf9` / `#f7f3eb` / `#d94300`) and Dark (`#141210` / `#1f1c18` / `#fb923c` with `#141210` ink) tested visually.
- [ ] **Zero Hardcoded Colors in TSX**: Reusable templates reference only CSS variables (`var(--background)`, `var(--primary)`, `var(--pp-*)`).
- [ ] **Single Primary CTA per Band**: Filled vermilion (`--primary`) reserved for the highest-priority trigger/action; secondary actions use charcoal outline or parchment fills.
- [ ] **Interactive Hero Workbench**: Hero card renders live 4-step workflow (`Webhook -> Enrich -> Route -> Notify`) with dot-grid framing, specular top hairline, opaque SVG connector pills, and working `Run Test` stepper.
- [ ] **Tabular Numerals & Locale Grouping**: All millisecond latencies, HTTP status codes, run IDs, and task quotas use `.pp-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **5 Motion Profiles & Safeguards**: `step-connector-draw`, `trigger-card-pop`, `run-pulse-sweep`, `payload-expand`, and `toast-crisp-rise` active; offscreen animations paused via `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` and `@media (scripting: none)` respected.
- [ ] **Keyboard & Nested Escape**: Skip link works, `⌘K` opens Command Palette, custom Select captures `Escape` before parent dialogs/drawers.
- [ ] **Settings Affect Target Screens**: Saving preferences in Settings visibly updates Builder latency chips, 429 retry mode, and History default filter.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check pipeline --dir .` returns `0` errors; zero third-party brand mentions or external placeholder URLs anywhere.
