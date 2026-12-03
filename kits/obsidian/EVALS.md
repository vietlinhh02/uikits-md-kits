# EVALS.md — Obsidian Precision Acceptance Suite (v2.0.0)

1. **Landing**: Obsidian hero with hairline surface ladder (`#08090a` -> `#0f1011`), `<ScrollReveal>` (0 stuck `opacity: 0`), and `<IssueBadge>`.
2. **Workspace**: `<WorkspaceShell>`, `<CommandPalette>` (`⌘K` + `Esc`), KPI cards with `<Sparkline>`, and issue queue with Loading/Empty/Error states.
3. **Theme Toggle**: Toggle `.light` / `data-theme="light"` and verify `#fafafa` light canvas + `#5e6ad2` indigo contrast.
4. **Keyboard & Screen Reader**: Test mobile drawer `Esc` + focus restore, `aria-current="page"`, and `J/K` list navigation.
5. **CLI Gate**: `npx uikits-md check obsidian --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
