# EVALS.md — Blitz — Browser Game Portal Acceptance Suite (v2.1.0)

1. **Dark Arcade & Light Parity**: Render `<GamePortalShell>`, `<ArcadeGameTileGrid>`, and `<LobbyMatchmakingDrawer>` across `#0f1117`/`#17191f` OLED dark and `[data-theme="light"]` (`#f8fafc`/`#ffffff`).
2. **Genre Grid & Instant Launch**: Filter `Racing`/`Action`/`Puzzle`, click `PLAY INSTANTLY`, and verify `STAGE LOADED` + header `NOW READY` indicator update.
3. **Multiplayer Matchmaking**: Copy room code (`ORBIT-882`), switch server region ping pills (`NA-East`/`EU-West`), and toggle `READY UP & JOIN MATCH`.
4. **Accessibility**: Verify `Esc` closes mobile drawer and `<CommandPalette>`, sidebar categories carry `aria-current="page"`, and dark ink sits over `#c7ff5b` / `#00e5ff`.
5. **CLI Gate**: `npx uikits-md check blitz --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
