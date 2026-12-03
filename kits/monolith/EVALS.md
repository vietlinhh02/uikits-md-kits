# EVALS.md — Stark Monochrome Acceptance Suite (v2.1.0)

1. **Cloud Landing**: `#fafafa` monochrome hero, `Geist` weight-400 tight-tracked H1, `<DeployStatusPill>`, and `<ScrollReveal>` (0 stuck `opacity: 0`).
2. **Deployment Console**: `<DeploymentShell>`, `<BuildLogStream>`, KPI cards with `<Sparkline>`, and Loading/Empty/Error states.
3. **Dark Mode**: Toggle `.dark` / `data-theme="dark"` and verify `#000000` / `#0a0a0a` canvas + `#3291ff` focus ring contrast.
4. **Keyboard & Screen Reader**: Test skip link, `aria-current="page"` tab bar, and log copy button feedback.
5. **CLI Gate**: `npx uikits-md check monolith --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
