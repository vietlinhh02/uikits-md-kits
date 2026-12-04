# CHECKLIST.md — Sportline — Athletic Retail Pre-Flight Gate (v2.2.0)

- [ ] **Fonts Loaded**: `Barlow Condensed` (`500–800`), `Inter` (`400–700`), and `JetBrains Mono` (`400–600`) loaded via `next/font/google`.
- [ ] **Dual-Mode Monochrome Parity**: `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f5f5f5` / `#111111` / `#dc2626`) and Dark (`#0a0a0a` / `#161616` / `#ffffff` inverted pill) verified.
- [ ] **Studio Hero Photography Embedded**: `/media/sportline-hero-runner.webp` rendered via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked aspect ratio `CLS === 0`, contrast scrim) — zero clipart shoe SVGs.
- [ ] **Zero Hardcoded Colors in TSX**: All 7 reusable templates reference CSS variables exclusively.
- [ ] **Live US/EU Size Grid & Bag Drawer**: Size selection + Add to Bag increments live bag count and `.toLocaleString("en-US")` subtotal.
- [ ] **Tabular Telemetry**: Countdown timers, gram weights, stack heights, sizes, and prices use `.sp2-mono` (`tabular-nums`).
- [ ] **5 Motion Profiles & Safeguards**: `headline-impact-slam`, `drop-tile-zoom`, `size-chip-snap`, `pill-black-press`, and `bag-drawer-glide` active; offscreen pause and `prefers-reduced-motion: reduce` respected.
- [ ] **Keyboard & Nested Escape**: Skip link active, `⌘K` palette works cleanly, custom Select captures `Escape`.
- [ ] **Settings Affect Target Screens**: `Size system US/EU`, `Show drop countdown badges`, and `Dark mode` visibly mutate Drops, Releases, and Home.
- [ ] **Brand Safety & CLI Lint**: `npx uikits-md check sportline --dir .` returns `0` errors; zero third-party sportswear trademarks or placeholder URLs anywhere.
