# EVALS.md — Folio — Block Workspace Acceptance Suite (v2.1.0)

1. **Workspace Shell & Dark Mode**: Render `<BlockWorkspaceShell>` and verify Light (`#ffffff`/`#f6f5f4`) and Dark (`#191918`/`#20201f`) switch seamlessly with zero unreadable contrast.
2. **Slash Menu Interaction**: Render `<BlockSlashEditor>`, type `/` or trigger insert, insert a Callout & To-do block, and toggle checkbox state.
3. **Database Table & Board Parity**: Render `<DatabaseRollupView>`, toggle Table <-> Board views, filter by `In Progress`, cycle status pill, add a row, and verify live `SUM POINTS` update.
4. **Keyboard & Accessibility**: Verify `Esc` closes `<CommandPalette>` and mobile nav `role="dialog"`, and active nav links carry `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check folio --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
