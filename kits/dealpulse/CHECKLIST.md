# CHECKLIST.md — Dealpulse — Community Deals Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] **Dual-Mode Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Cool-Grey Light (`#f2f4f7` / `#ffffff` / `#15803d`) and Dark Slate (`#0d1017` / `#161b26` / `#22c55e` with `#081a0e` ink) verified.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively.
- [ ] **Live Hot/Cold Voting & Post Deal**: `+10°/-10°` pills mutate deal temperature and badge state live; Post Deal validates prices and prepends new rows.
- [ ] **Tabular Pricing & Locale Formatting**: Prices, discounts, and temperatures use `.dp-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Hero Deal Workbench & Precision SVG**: Specular framing, live Hot/Cold control, and collision-free opaque `rx="4"` price callout pills (zero clipart product SVGs).
- [ ] **5 Motion Profiles & Safeguards**: `vote-temp-pop`, `deal-row-insert`, `badge-hot-pulse`, `filter-pill-snap`, and `drawer-fast-open` active; offscreen pause and `prefers-reduced-motion: reduce` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` palette opens cleanly, custom Select stops `Escape` in capture phase.
- [ ] **Settings Propagate Live**: `Sort Hottest/Newest`, `Hide expired deals`, and `Default category` visibly mutate Feed & Alerts.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check dealpulse --dir .` returns `0` errors; zero third-party trademarks or placeholder URLs anywhere.
