# Payflow — Pre-Flight Release Checklist (v2.2.0)

Verify every item before merging or shipping a Payflow digital payments experience:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported in root stylesheet; Light warm-cream (`:root`, `[data-theme="light"]`, `.light`) and Dark espresso (`[data-theme="dark"]`, `.dark`) modes verified.
- [ ] **Colossal Display & Tabular Mono**: `Plus Jakarta Sans` (`400/500/600/700/800`) and `JetBrains Mono` loaded; hero display set at weight `800` (`-0.035em` tracking); all balances, split totals, and fees formatted via `.toLocaleString("en-US")` inside `.pf-mono`.
- [ ] **Monochrome Capsule Grammar**: Jet-black `.pf-btn-pill` primary CTAs and `2px`-ring `.pf-btn-ring` secondary pills used cleanly; zero neon gradients or banned `rounded-2xl` / `rounded-3xl` / `shadow-2xl` classes.
- [ ] **Accessible Orange & Amber Pairing**: Highlight `#ea580c` and dark `#f59e0b` fills always use dark ink (`#111111` / `#121110`); inline orange text uses `--pf-signal-text` (`#c2410c` light / `#fb923c` dark).
- [ ] **Hero Orbital Wallet Craft**: Interactive 3-card wallet fan + freeze toggle + precision SVG global orbital arcs with opaque `rx="4"` hub pills and zero text collisions.
- [ ] **Motion & Offscreen Pause**: All 5 motion primitives (`orbital-pill-slide`, `headline-bold-rise`, `wallet-card-fan`, `send-confirm-pop`, `band-color-reveal`) implemented; repeating orbital pulses pause offscreen (`[data-offscreen="true"]`); `prefers-reduced-motion: reduce` and `@media (scripting: none)` active.
- [ ] **Keyboard & Nested Escape**: Skip link to `#main-content`, custom dropdown capture-phase `Escape`, `⌘K` nested `Escape`, and receipt drawer focus restoration verified.
- [ ] **Live Settings Effect**: Default currency (`USD`/`EUR`), `Show instant fee preview`, and default Wallet type filter visibly propagate to `Send & Split` and `Wallet`.
- [ ] **Brand-Safety & Hygiene**: Zero third-party payment or card brand names, zero external stock placeholder URLs, and 100% `@phosphor-icons/react` icons.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check payflow --dir .` exits with `0` errors and `tsc --noEmit` exits `0`.
