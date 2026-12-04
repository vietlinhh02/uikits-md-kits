# Advisory — Consulting Hub — Pre-Flight Release Checklist (v2.2.0)

Verify every item before shipping an application built with `uikit-advisory`:

- [ ] **Tokens & Fonts Loaded**: `Cormorant Garamond` (`300`, `400`, `500`, `600`), `Inter`, and `JetBrains Mono` loaded via `next/font/google`; `tokens.css` and `tokens/tailwind.css` imported.
- [ ] **Strict `0px` Geometry**: All buttons, cards, inputs, dropdowns, and drawers use `0px` corners; `npx uikits-md check advisory --dir .` exits `0` with `0` errors.
- [ ] **Verified Hero Media**: `/media/advisory-hero-boardroom.webp` renders in the flagship hero with `fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio`, descriptive `alt`, and `var(--av-scrim)` contrast overlay; zero cartoon `<svg>` buildings.
- [ ] **Light & Dark Charcoal Parity**: Both Light default (`#ffffff`/`#f5f5f3`/`#111315`/`#0d7a73`) and Dark Charcoal (`#0e1012`/`#181b1f`/`#f3f4f6`/`#2dd4bf`) render cleanly with zero hardcoded hex literals in TSX templates.
- [ ] **All 5 Motion Profiles + Safety**: `editorial-band-rise`, `hairline-rule-expand`, `report-card-lift`, `drawer-formal-slide`, and `metric-settle` active; `prefers-reduced-motion`, offscreen pause, and no-JS fallback verified.
- [ ] **Keyboard & Focus Discipline**: Skip link to `#main-content`, `⌘K` palette with nested `Escape`, custom Select with capture-phase `Escape`, and drawer focus restoration tested.
- [ ] **Live Workflow & Settings**: Sector forecast controls update regional margins live; saved Settings visibly update `Briefings`, `Research`, and `Engagements`; clipboard copy shows both success and error feedback.
- [ ] **Tabular & Locale Numbers**: All large numbers formatted via `.toLocaleString("en-US")` with `tabular-nums`.
- [ ] **Responsive Zero-Overlap**: Tested across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` with zero horizontal overflow and zero header clipping.
- [ ] **Brand-Safety & Typecheck**: Zero third-party trademarks, zero external stock placeholder URLs, verified `@phosphor-icons/react` exports only, and `tsc --noEmit` exits `0`.
