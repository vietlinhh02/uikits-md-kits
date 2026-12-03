# EVALS.md — Glass Launcher Acceptance Suite (v2.0.0)

1. **Launcher Landing**: `#07080a` obsidian hero, `.rc-glass` command overlay, `.rc-kbd` keycaps, and `<ScrollReveal>` (0 stuck `opacity: 0`).
2. **Extension Store**: `<GlassLauncher>` search/filter, `<ExtensionCard>` grid, KPI cards with `<Sparkline>`, and Loading/Empty/Error states.
3. **Light Mode**: Toggle `.light` / `data-theme="light"` and verify `#f8f8fa` light canvas + `#e11d48` crimson contrast.
4. **Keyboard & Screen Reader**: Test skip link, launcher filter keyboard nav, and focus-visible rings.
5. **CLI Gate**: `npx uikits-md check beacon --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
