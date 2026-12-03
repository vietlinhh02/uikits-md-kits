# APP_PATTERNS.md — Strata — Database Studio Application Patterns (v2.1.0)

## 1. Studio Shell (`templates/DatabaseStudioShell.tsx`)
- Full CSS variable parity (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--border)`) switching cleanly between light console (`#fcfcfc`) and dark SQL studio (`#121212`).
- Sticky `h-14` header sets `aria-current="page"` on active studio sections and uses `role="dialog"` + `aria-modal="true"` + `Esc` close on mobile.

## 2. SQL Schema Explorer (`templates/SqlSchemaExplorer.tsx`)
- Left schema table list + column specification grid showing `Column`, `Type`, `Constraint` (`PK`, `NOT NULL`), and RLS protection badge.
- Paired with interactive SQL query bar displaying result rows with `font-mono tabular-nums`.

## 3. RLS Policy Matrix (`templates/RlsPolicyMatrix.tsx`)
- Interactive Postgres role toggles (`authenticated`, `anon`, `service_role`), CRUD operation pills (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), and `auth.uid() = owner_id` guard.
- Generates copyable `CREATE POLICY ...` DDL inside a `#121212` terminal card highlighted in `#3ecf8e`.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every data view implements **Ready** (`<Sparkline />` + table rows), **Loading** (`animate-pulse` row skeletons), **Empty** (`"No rows match query"` + `Reset SQL` CTA), and **Error** (`#dc2626` Postgres syntax banner + `Retry`).
