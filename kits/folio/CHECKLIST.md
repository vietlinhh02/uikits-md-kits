# CHECKLIST.md — Folio — Block Workspace Pre-Completion Gate (v2.1.0)

1. **Warm Paper & Stone Hierarchy**: Confirm document surfaces use `#ffffff` and `#f6f5f4`/`#f7f6f3` (`#191918`/`#20201f` in `.dark`), never stark `#000000` body copy everywhere or washed-out gray text.
2. **Token-Driven Light & Dark Parity**: Verify `<BlockWorkspaceShell />`, `<BlockSlashEditor />`, `<DatabaseRollupView />`, and `<CommandPalette />` bind exclusively to `var(--background)`, `var(--surface)`, `var(--card)`, `var(--border)`, and `var(--foreground)`.
3. **Contextual Pastel Callout Tints**: Confirm callouts and tags apply `--fl-tint-blue`, `--fl-tint-amber`, and `--fl-tint-pink` cleanly in both Light and Dark modes.
4. **Slash Editor & Relational DB Parity**: Verify typing `/` opens block insertion options and `DatabaseRollupView` switches seamlessly between Table and Board views with working status cycling and `tabular-nums` rollup sums.
5. **Command Palette (`⌘K`) & Keyboard Nav**: Verify `Cmd/Ctrl+K` opens `<CommandPalette />`, `Esc` closes popovers/drawers, and active nav items include `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.fl-reveal` (opacity + `translateY`, zero `blur()`) and honors `prefers-reduced-motion: reduce`.
7. **Complete 4-State Data Views**: Verify Loading skeletons, Empty states with action CTA, and Error banners with Retry.
8. **Responsive Mobile (`390x844`)**: Confirm tables scroll cleanly inside `.overflow-x-auto` with `0px` horizontal page overflow.

## Automated Verification Gate
- [ ] Run `npx uikits-md check folio --dir .` and `tsc --noEmit` cleanly with zero errors.
