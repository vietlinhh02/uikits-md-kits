# EVALS.md — Warm Alabaster Acceptance Suite (v2.1.0)

1. **Editorial Landing**: Warm alabaster hero (`#faf9f5`), `Newsreader` serif H1, `<EditorialCallout>`, and `<ScrollReveal>` (0 stuck `opacity: 0`).
2. **Chat + Artifact Workspace**: `<ChatArtifactShell>`, `<PromptComposer>`, KPI cards with `<Sparkline>`, and Loading/Empty/Error states.
3. **Dark Mode**: Toggle `.dark` / `data-theme="dark"` and verify `#1a1917` warm obsidian canvas + `#e08868` terracotta contrast.
4. **Keyboard & Screen Reader**: Test skip link, artifact `aria-expanded` toggle, and `PromptComposer` keyboard submit.
5. **CLI Gate**: `npx uikits-md check alabaster --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
