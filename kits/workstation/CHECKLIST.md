# CHECKLIST.md — Workstation Pre-Flight Verification Gate (v2.2.0)

- [ ] Fonts `Plus Jakarta Sans`, `Space Grotesk`, and `JetBrains Mono` loaded via `next/font/google` and bound to CSS variables.
- [ ] `tokens.css` and `tokens/tailwind.css` imported; both Light (`#ffffff` / `#f4f6f9` / `#0064e0`) and Dark (`#0b0e14` / `#151a24` / `#2563eb`) modes verified >= 4.5:1 WCAG 2.2 AA.
- [ ] Flagship hero embeds verified `/media/workstation-hero-rig.webp` (`fetchPriority="high"`, locked `aspect-ratio`, descriptive `alt`, contrast-safe scrim) with zero clipart hardware SVGs.
- [ ] Primary CTAs use electric signal blue with `#ffffff` ink; inline explore links use `.ws-chevron-cta` (`CaretRight` sliding `+4px` on hover).
- [ ] Configurator updates price (`.toLocaleString("en-US")`), wattage (`W`), acoustic floor (`dBA`), SKU, and shipping estimate synchronously.
- [ ] Orders search, custom keyboard `WorkstationSelect` (capture-phase `Escape`), empty-state filter reset, and spec sheet drawer work end-to-end.
- [ ] Settings (`USD`/`EUR`, acoustic `dBA` toggle, default status filter, Light/Dark theme) visibly propagate to target screens.
- [ ] `@phosphor-icons/react` used exclusively; `prefers-reduced-motion` and offscreen pause verified; `tsc --noEmit`, `eslint`, and `uikits-md check workstation` exit with `0` errors.
