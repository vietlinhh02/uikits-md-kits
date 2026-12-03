# APP_PATTERNS.md — Chrono — Scheduling & Booking Application Patterns (v2.0.0)

## 1. AppShell & Navigation
- Use `templates/BookingCalendarShell.tsx` for authenticated workspaces and consoles.
- Include a sticky top bar (`h-14`), collapsible mobile drawer (`List` / `X` from `@phosphor-icons/react`), and `⌘K` search trigger.

## 2. Command Palette (`⌘K`)
- `templates/CommandPalette.tsx` supports instant fuzzy filtering, `Esc` dismissal, and keyboard selection.

## 3. Data Tables & Metrics
- Numeric cells, IDs, dates, and latency values MUST use `font-mono tabular-nums`.
- Status indicators use `templates/StatusBadge.tsx` with semantic Phosphor icons (`CheckCircle`, `Warning`, `Clock`).

## 4. Auth & Settings Forms
- Pair OAuth buttons with official multi-path SVGs (no single-letter placeholders).
- Inline validation displays crisp `--danger` (`#ef4444`) messages below offending inputs.

## 5. Mandatory App States
Every data view must implement:
1. **Ready**: Populated metrics, sparkline, and interactive rows.
2. **Loading**: `animate-pulse` skeleton matching final card geometry.
3. **Empty**: Dashed container with Phosphor icon, explanation, and primary CTA.
4. **Error**: High-contrast error banner with `Retry` action.
