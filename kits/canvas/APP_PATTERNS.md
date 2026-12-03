# APP_PATTERNS.md — Canvas — Multiplayer Studio Application Patterns (v2.1.0)

## 1. Studio Shell (`templates/StudioCanvasShell.tsx`)
- Token-driven Light (`#ffffff`/`#f5f5f5`) ↔ Dark (`#1e1e1e`/`#252526`) parity via CSS variables.
- Sticky `h-14` chrome marks active tabs with `aria-current="page"` and renders mobile nav inside `role="dialog"` `aria-modal="true"` (`Esc` close).

## 2. Multiplayer Stage (`templates/MultiplayerStage.tsx`)
- Left tool switcher (`Cursor`, `Frame`, `Pen`, `Text`), center bounded artboard displaying active collaborator pills (`Marcus` in `#a259ff`), and coordinate telemetry.

## 3. Auto-Layout & Token Inspector (`templates/TokenInspectorPanel.tsx`)
- Live Row/Column direction buttons, `gap` range (`4`–`24px`), corner radius range (`0`–`24px`), and swatch token buttons driving real-time flex geometry inside `.cv-stage-backdrop`.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every studio surface implements **Ready** (`<Sparkline />` + canvas), **Loading** (`animate-pulse` artboard), **Empty** (`"No layers on page"` + `+ New Frame`), and **Error** (`#f24e1e` sync alert + `Retry`).
