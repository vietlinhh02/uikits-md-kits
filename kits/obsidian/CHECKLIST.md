# CHECKLIST.md — Obsidian Precision Workspace Quality Gate

1. **Flat Obsidian Visuals**: Confirm `#08090a` base canvas, `#0f1011`–`#191a1b` surface steps, and `rgba(255,255,255,0.08)` borders—zero bloated glowing gradients behind the hero.
2. **Typography & Tabular Discipline**: Verify Inter `"cv01"`/`"ss03"` features active and all issue IDs (`DRV-8852`, `ENG-412`), dates, and counters enforce `tabular-nums`.
3. **CTA Restraint**: Confirm white pill `Sign up` on marketing hero and at most ONE filled `#5e6ad2` CTA per active workspace band.
4. **Interactive Keyboard Flow**: Verify `⌘K` opens/closes with `Escape`, arrow keys navigate list items, and focus rings remain crisp (`focus-visible`).
5. **App State Coverage**: Verify Ready list, Loading skeleton, Empty state, Error banner, Auth form, and Create Issue flow work interactively without alerts.
6. **Mandatory Media & Logo Verification Gate**: Verify every visual slot expecting photography/artwork renders a real `<img>` (`complete === true && naturalWidth > 0`), zero OAuth/brand buttons use plain text characters (`"G"`, raw `"A"`, `"✳"`), and zero CSS gradient rectangles masquerade as missing product/hero artwork.
7. **Zero Console Errors & Zero Stuck Reveals**: Scroll `0 -> bottom -> 0` and verify `0` `.ln-reveal:not(.is-in)` elements.
8. **Responsive Check**: Verify `0px` horizontal overflow at both `1440x900` desktop and `390x844` mobile with collapsible navigation drawer.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check obsidian --dir .` and resolve all errors before marking the task complete.
