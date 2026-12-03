# EVALS.md — Canopy Forest Technical Acceptance Suite (v2.0.0)

1. **Landing**: Hero with `.hero-bg-layer`, `.hero-line`, `<TypewriterHeading>`, `<WireframeCanvas>`, `<ScrollReveal>` (0 stuck `opacity: 0`).
2. **Dashboard**: `<AppShell>`, KPI cards with `<Sparkline>`, `<NodeGraph>` with zoom & cluster legend, and data table with Loading/Empty/Error states.
3. **Dark Mode**: Toggle `.dark` / `data-theme="dark"` and verify `#062314` forest canvas + `#4dea9c` accent contrast.
4. **Keyboard & Screen Reader**: Test mobile drawer `Esc` + focus trap, `TypewriterHeading` `sr-only` text, and `NodeGraph` `Tab` navigation.
5. **CLI Gate**: `npx uikits-md check canopy --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
