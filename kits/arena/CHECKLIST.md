# Arena — Console Store Pre-Flight Checklist (`CHECKLIST.md` v2.2.0)

Complete every check before shipping an Arena storefront or template update:

- [ ] **Fonts Configured**: `Plus_Jakarta_Sans`, `Space_Grotesk`, and `JetBrains_Mono` loaded via `next/font/google` with CSS variables bound to the root container.
- [ ] **Dual-Mode Tokens Active**: `tokens.css` imported with full `[data-theme="dark"]` (`#0a0f1c`) and `[data-theme="light"]` (`#f4f7fc`) parity; zero hardcoded `#hex` literals inside reusable TSX templates.
- [ ] **WCAG 2.2 AA Verified**: `#ffffff` ink on `#0070d1` / `#005bb5` cobalt CTAs (`4.95:1` / `6.64:1`), `#0a0f1c` dark ink on every filled `#38bdf8` cyan chip (`8.93:1`), and `>= 4.5:1` contrast on all muted captions.
- [ ] **Studio Hero Media Verified**: `/media/arena-hero-esports.webp` renders via `<img>` with `fetchPriority="high"`, descriptive `alt`, locked `aspect-ratio`, calibrated gradient scrim, and zero primitive clipart `<svg>` hardware silhouettes.
- [ ] **Three-Surface Cadence**: Alternating midnight theater band, elevated contrast hardware showcase band, and full-bleed cobalt spotlight/footer band present.
- [ ] **Icons & Brand Hygiene**: `@phosphor-icons/react` used exclusively; zero third-party trademarks, zero external placeholder URLs, zero raw unformatted numbers (`.toLocaleString("en-US")` applied).
- [ ] **Interactive Controls Connected**: Genre rail tabs, controller profile switcher, bundle builder, wishlist toggles, release calendar search + `ArenaSelect`, title detail modal, `⌘K` command palette, and live Settings propagation all verified.
- [ ] **Keyboard & Nested Escape**: Skip link first in tab order; `ArenaSelect` captures `Escape` without closing parent drawer/modal; `⌘K` clears query on first `Escape` and closes on second.
- [ ] **Motion & Reduced Motion**: `tile-cyan-ring-scale`, `channel-band-glide`, `hero-backdrop-fade`, `badge-live-pulse`, and `tab-pill-shift` active; ambient loops pause at `[data-offscreen="true"]`; `prefers-reduced-motion: reduce` disables animations while preserving visibility.
- [ ] **Responsive Layout & Quality Gates**: Verified zero overlap/overflow at `390px`, `768px`, `1160px`, and `1440px`; `tsc --noEmit`, ESLint, and `npx uikits-md check arena --dir .` all pass with `0` errors.
