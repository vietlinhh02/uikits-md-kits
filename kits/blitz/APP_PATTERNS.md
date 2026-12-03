# APP_PATTERNS.md — Blitz — Browser Game Portal Application Patterns (v2.1.0)

## 1. Game Portal Shell (`templates/GamePortalShell.tsx`)
- Token-driven Dark Arcade (`#0f1117`/`#17191f`) ↔ Light (`#f8fafc`/`#ffffff`) parity via CSS variables.
- Collapsible left category rail (`aria-current="page"`) paired with sticky top XP level progress bar (`LVL 12`) and Guest Play pill.
- Mobile drawer implements `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.

## 2. Game Discovery Grid (`templates/ArcadeGameTileGrid.tsx`)
- Genre pills (`All`, `Action`, `Racing`, `Puzzle`) in `#c7ff5b` acid lime filter squircle tiles backed by `285deg` studio gradients.
- Tactile `#6842ff` 3D `"PLAY INSTANTLY"` buttons toggle `STAGE LOADED` and update the live header indicator.

## 3. Multiplayer Lobby Drawer (`templates/LobbyMatchmakingDrawer.tsx`)
- Top room bar supports 1-click room code copy (`ORBIT-882`); latency strip switches regional servers (`NA-East · 18ms`, `EU-West · 34ms`, `AP-South · 22ms`).
- Squad roster shows ready badges and pairs with a full-width 3D toggle (`READY UP & JOIN MATCH` <-> `READY — CANCEL QUEUE`).

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every view implements **Ready**, **Loading**, **Empty**, and **Error** (`#ef4444`) states cleanly.
