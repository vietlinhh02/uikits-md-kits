# CHECKLIST.md — Canvas — Multiplayer Studio Pre-Completion Gate (v2.1.0)

1. **Studio Light & Dark Duality**: Confirm marketing gallery uses `#ffffff`/`#fafafa` + `--cv-mesh-ambient` wash while dark studio uses `#1e1e1e`/`#252526` cleanly via semantic CSS variables.
2. **Weight `400` Display Discipline**: Verify hero headings use weight `400` with `-0.02em` tracking (`"kern" 1`) and `14px` eyebrows, avoiding blocky `800`/`900` weights.
3. **Inset Hairlines & Deep Stage Shadow**: Confirm artboards use `--cv-inset-frame` (`inset 0 0 0 1px`) and `--cv-shadow-stage` (`0 24px 70px rgba(0,0,0,0.1)`).
4. **Interactive Stage & Inspector**: Verify `<MultiplayerStage />` tool/artboard switching and `<TokenInspectorPanel />` direction, gap, radius, and fill swatch updates.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active nav items set `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.cv-reveal` (zero `blur()`) and honors `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty canvas state, and `#f24e1e` Sync Error alert with Retry.
8. **Brand-Safe Copy**: Confirm `Canvas`, `Hero Artboard`, and `example.com` without third-party design trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check canvas --dir .` and `tsc --noEmit` cleanly with zero errors.
