# Telecom — Global Carrier · Pre-Flight Checklist (v2.2.0)

Verify every item below before shipping a `uikit-telecom` interface:

## Tokens & Geometry
- [ ] `tokens.css` and `tokens/tailwind.css` imported in root stylesheet.
- [ ] Fonts `Barlow Condensed`, `Inter`, and `JetBrains Mono` loaded via `next/font/google` and bound to `--font-barlow-condensed`, `--font-inter`, and `--font-jetbrains-mono`.
- [ ] Every button, card, input, badge, dropdown, table, and modal strictly enforces `0px` corners (`border-radius: 0px` / `rounded-none`).
- [ ] Zero hardcoded `#hex` color literals inside reusable `templates/*.tsx`.
- [ ] Both Light (`#ffffff` / `#f4f4f6` / `#121216` / `#d9001b`) and Dark (`#0d0d10` / `#18181d` / `#f6f6f8` / `#f43f5e` with `#0d0d10` ink) modes verified.

## Visual Craft & Brand Hygiene
- [ ] Hero Telemetry Card renders inside a specular charcoal frame with labeled axes, interactive region tabs, and opaque `0px` SVG callouts with zero text collisions.
- [ ] Zero cartoon clipart `<svg>` polygons used for physical cell towers, devices, or skylines.
- [ ] Zero external stock placeholder URLs or third-party telecom trademarks anywhere in code or copy.
- [ ] All large numbers, currencies, Gbps, and ms readouts formatted with `tabular-nums` and `.toLocaleString("en-US")`.

## Interaction, Motion & Accessibility
- [ ] All 5 motion primitives (`chapter-band-slide`, `signal-bar-calibrate`, `cta-invert-snap`, `accordion-crisp-open`, `metric-tick-in`) implemented and disabled under `@media (prefers-reduced-motion: reduce)`.
- [ ] Ambient status beacons pause offscreen via `IntersectionObserver` (`data-offscreen="true"`).
- [ ] Custom region dropdown handles `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, and capture-phase `Escape`.
- [ ] `Cmd/Ctrl+K` Command Palette traps modal semantics (`role="dialog" aria-modal="true"`) and restores focus on close.
- [ ] Settings controls produce observable live updates in `Plans`, `Network`, `Business SLA`, and `Home`.
- [ ] Header has zero overlap and `0px` horizontal overflow at `390px`, `768px`, `960px`, and `1440px`.

## Automated Gates
- [ ] `npx uikits-md check telecom --dir .` exits with `0` errors.
- [ ] TypeScript (`tsc --noEmit`) exits with `0` errors.
- [ ] ESLint exits with `0` errors and `0` warnings.
