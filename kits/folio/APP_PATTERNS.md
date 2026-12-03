# APP_PATTERNS.md — Folio — Block Workspace Application Patterns (v2.1.0)

## 1. Workspace Shell & Navigation (`templates/BlockWorkspaceShell.tsx`)
- **Token-Driven Light & Dark Parity**: Uses `var(--background)`, `var(--surface)`, `var(--foreground)`, and `var(--border)` throughout so switching to `.dark` (`#191918` / `#20201f` / `#f4f4f2`) works without hardcoded colors.
- **Sticky Header (`h-14`)**: Left workspace toggle + `Northstar Wiki` brand label, center navigation links carrying `aria-current="page"` when active, and right `⌘K` search button.
- **Accessible Mobile Drawer**: Uses `role="dialog"`, `aria-modal="true"`, `Esc` close handler, and backdrop dismissal below `sm` (`640px`).

## 2. Interactive Slash Block Editor (`templates/BlockSlashEditor.tsx`)
- Pressing `/` inside the editor input or clicking `+ Insert block` renders `<ul role="listbox">` menu filtered live by keyword (`Heading`, `To-do`, `Callout`, `Code`).
- Callout blocks bind to `--fl-tint-blue` (`#f2f9ff` light / `#132132` dark) with `Sparkle` Phosphor icon (`weight="fill"`).
- Checklist rows maintain deterministic `checked` state and `tabular-nums` completion progress (`2/3 done`).

## 3. Relational Database Table & Kanban Board (`templates/DatabaseRollupView.tsx`)
- **Dual View Mode**: Instant switching between `Table` (dense hairline rows, clickable status cycle pill, `--fl-tint-amber` category tag, right-aligned `tabular-nums` points) and `Board` (`In Progress`, `Blocked`, `Done` columns).
- **Live Inline Add & Rollup Footer**: Always render a persistent footer bar displaying live `COUNT: N pages` and `SUM POINTS: M` aligned with `font-mono tabular-nums`.

## 4. Command Palette (`templates/CommandPalette.tsx`)
- Triggered by header button or `Cmd+K` / `Ctrl+K`.
- Renders centered `var(--surface)` / `var(--card)` dialog (`Esc` close + instant fuzzy filter across docs, commands, and databases).

## 5. Auth, Settings & Complete App States
- Pair OAuth buttons with crisp official multi-path SVGs and display inline `--danger` (`#eb5757`) validation errors.
- Every data view MUST implement all 4 states:
  1. **Ready**: Populated blocks/rows, `<Sparkline />` velocity widget, and interactive controls.
  2. **Loading**: `animate-pulse` block/table skeleton matching final card height (`h-9` rows).
  3. **Empty**: Centered dashed container with Phosphor icon (`FileText`), calm explanation, and `+ New Page` button.
  4. **Error**: High-contrast `--danger` subtle wash banner with `Retry Sync` trigger.
