# APP_PATTERNS.md — Full Obsidian-Style SaaS Surfaces

## 1. Three-Pane Workspace (`templates/WorkspaceShell.tsx`)
- **Left Navigation Rail (`232px` desktop, slide drawer `< 1024px`)**: Workspace switcher (`Obsidian ▾`), Search icon trigger (`⌘K`), primary links (`Pulse`, `Inbox`, `My issues`, `Reviews`), Initiatives/Projects list, and Favorites (`DRV-8852 Faster app launch`).
- **Center Context Header (`44px`)**: Breadcrumb or cycle header (`Engineering › Active Cycle`), row counter (`1 / 84 tabular-nums`), filter toggle, and single primary indigo button (`+ New issue [C]`).
- **Right Properties Rail (`260px`–`300px`)**: Quick action links (`Reviews · Revert`) and inline property pickers (`Status`, `Priority`, `Assignee`, `Cycle`).

## 2. Command Palette (`templates/CommandPalette.tsx`)
- Triggered by `⌘K` / `Ctrl+K` or top-rail Search icon.
- Floating `#141516` container (`max-w-[540px]`) over `bg-black/60 backdrop-blur-xs`.
- Full keyboard loop (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`) with subtle keycap hints on every row.

## 3. Issue List, Filters & Inline Detail
- Compact `40px` rows displaying mono key (`DRV-8852`), status indicator ring (`IssueBadge.tsx`), weight-`510` title, priority badge, owner avatar/initials, and timestamp.
- Clicking a row highlights selection (`#191a1b`) and opens the right inspector or inline detail activity stream.

## 4. Auth, Onboarding & Workspace Settings
- **Auth Card**: Centered `#0f1011` frame (`max-w-[380px]`) with `Continue with Google / SAML`, subtle `OR` hairline divider, and crisp `#08090a` email field (`focus:border-[#5e6ad2]`).
- **Settings**: Tight grouped `1px` bordered panels for workspace slug, default cycle duration, webhook URL copy row, and keyboard shortcut reference.

## 5. Complete App States (`Ready`, `Loading`, `Empty`, `Error`)
- **Loading**: Subtle `#191a1b` pulse skeleton rows matching exact `40px` row rhythm.
- **Empty Queue**: Centered faint icon (`Inbox` / `Layers`), single calm line (`Inbox zero achieved`), and `Create issue [C]` CTA.
- **Error Callout**: `#eb5757/10` background + `#eb5757/35` border + single `[R] Retry` action button.
