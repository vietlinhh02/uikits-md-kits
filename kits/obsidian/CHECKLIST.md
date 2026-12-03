# CHECKLIST.md — Obsidian Precision Workspace Quality Gate (v2.1.0)

1. **Flat Obsidian Visuals**: Confirm `#08090a` base canvas, `#0f1011`–`#191a1b` surface steps, `rgba(255,255,255,0.08)` borders, and `--ln-inset-hairline`—zero bloated neon purple glows behind the hero.
2. **Token-Driven Light & Dark Parity**: Verify `<WorkspaceShell />`, `<CommandPalette />`, and `<PricingColumns />` consume `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--border)`, and `var(--foreground)` cleanly under `.light` / `[data-theme="light"]`.
3. **Typography & Tabular Discipline**: Verify Inter `"cv01"`/`"ss03"` weight `510` (`-0.022em` tracking) and all issue IDs (`DRV-8852`, `ENG-412`), pricing figures (`$10`, `$16`), and counters enforce `tabular-nums`.
4. **CTA Restraint**: Confirm white pill `Sign up` on marketing hero, `#2e2e32` secondary pill, and at most ONE filled `#5e6ad2` CTA per active workspace band.
5. **Interactive Keyboard & Marketing Flows**: Verify `⌘K` opens/closes with `Escape`, `J`/`K` navigate rows, `Billed yearly` toggle updates pricing, and category chips filter `<CustomerEditorialGrid />`.
6. **Mandatory Media & Logo Verification Gate**: Verify every visual slot expecting artwork renders a real `<img>` (`complete === true && naturalWidth > 0`) or crisp `@phosphor-icons/react` / geometric `<svg>` mark—zero text-letter fake logos.
7. **Zero Console Errors & Zero Stuck Reveals**: Scroll `0 -> bottom -> 0` and verify `0` `.ln-reveal:not(.is-in)` elements.
8. **Responsive Check**: Verify `0px` horizontal overflow at both `1440x900` desktop and `390x844` mobile with collapsible navigation drawer.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check obsidian --dir .` and resolve all errors before marking the task complete.
