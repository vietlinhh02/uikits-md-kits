# EVALS.md — Strata — Database Studio Acceptance Suite (v2.1.0)

1. **Theme & Contrast Parity**: Toggle Light (`#fcfcfc`/`#168053`) and Dark (`.dark`, `#121212`/`#3ecf8e`) across `<DatabaseStudioShell>`, `<SqlSchemaExplorer>`, and `<RlsPolicyMatrix>`.
2. **Schema Exploration**: Switch tables inside `<SqlSchemaExplorer>`, inspect primary-key/type columns, and execute SQL queries cleanly.
3. **RLS Policy Builder**: Toggle `authenticated`/`anon`/`service_role`, `SELECT`/`INSERT`/`UPDATE`/`DELETE`, and verify valid `CREATE POLICY` DDL updates + copies.
4. **Accessibility & Keyboard**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active tabs carry `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check strata --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
