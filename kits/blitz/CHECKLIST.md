# CHECKLIST.md — Blitz — Browser Game Portal Pre-Completion Gate (v2.1.0)

1. **Midnight OLED + Studio Gradients**: Confirm `#0f1117`/`#17191f` surfaces, `285deg` studio gradients, `#c7ff5b` lime tags (`#0f1a00` ink), and `#6842ff` violet 3D triggers.
2. **Token-Driven Light & Dark Parity**: Confirm `<GamePortalShell />`, `<ArcadeGameTileGrid />`, `<LobbyMatchmakingDrawer />`, and `<CommandPalette />` bind cleanly to CSS variables across Dark and `[data-theme="light"]`.
3. **Tactile 3D Button Physics**: Verify `.bz-btn-3d` / `.bz-btn-cyan` show solid bottom depth shadows (`0 4px 0`) and compress downward on `:active`.
4. **Discovery Grid & Matchmaking**: Test genre pill filtering, instant game launch toggles, room code copy, region latency switching, and `READY UP` squad toggles.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active sidebar categories carry `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.bz-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty favorites CTA, and `#ef4444` Server Disconnect Alert with Reconnect.
8. **Brand-Safe Copy**: Confirm original game titles (`Orbit Drift Turbo`, `Hexa Siege .IO`) with zero third-party portal trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check blitz --dir .` and `tsc --noEmit` cleanly with zero errors.
