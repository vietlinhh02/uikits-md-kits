# CHECKLIST.md — Beacon Glass Launcher Quality Gate

1. **Obsidian & Frosted Glass Contrast**: Confirm `#07080a` base canvas, translucent `.rc-glass` surfaces (`backdrop-blur`), and `rgba(255,255,255,0.1)` specular top/edge hairlines.
2. **Authentic Beam Hero & Keycaps**: Confirm hero pairs diagonal crimson light-beam photography with bold white `font-semibold` H1 and crisp `.rc-kbd` keycaps (`⌥ Space`, `⌘ K`).
3. **Interactive Launcher & Store Grid**: Verify live typing filters entries, arrow keys/clicks update the inspector preview, and extension `Install` buttons toggle cleanly.
4. **Pro Auth & Hotkey Validation**: Confirm official `<AppleIcon />` / `<GoogleIcon />` SVG marks render cleanly and conflicting hotkeys show crisp `#ff6363` inline feedback.
5. **Mandatory Media & Logo Verification Gate**: Verify every visual slot expecting optical beams, wallpapers, or OAuth/platform marks renders a real `<img>` (`complete === true && naturalWidth > 0`) or crisp official SVG, with zero plain text logo fallbacks.
6. **Zero Stuck Reveals & Zero Mobile Overflow**: Scroll `0 -> bottom` confirming `0` stuck `.rc-reveal` elements and `0px` horizontal overflow at `390x844` mobile and `1440x900` desktop.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check beacon --dir .` and resolve all errors before marking the task complete.
