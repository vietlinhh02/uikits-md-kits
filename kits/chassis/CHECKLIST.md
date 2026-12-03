# CHECKLIST.md — Chassis — Industrial Hardware Pre-Completion Gate (v2.0.0)

- [ ] `tokens.css` semantic variables (`--bg`, `--surface`, `--ink`, `--accent`) imported in `globals.css`.
- [ ] All icons imported from `@phosphor-icons/react` (zero ASCII glyphs, zero `lucide-react`).
- [ ] Wordmark logos rendered cleanly as typography without boxed letter icons.
- [ ] `⌘K` CommandPalette, `StatusBadge`, `ScrollReveal`, and `Sparkline` wired where applicable.
- [ ] Loading, Empty, and Error states implemented on interactive data panels.
- [ ] `prefers-reduced-motion: reduce` verified and `390px` mobile layout has zero horizontal overflow.
- [ ] `npx uikits-md check` passes with `0` errors and `0` warnings.
