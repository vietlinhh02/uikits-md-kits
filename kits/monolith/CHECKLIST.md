# CHECKLIST.md — Monolith Stark Cloud Quality Gate

1. **Stark Neutral Palette**: Confirm `#fafafa` canvas, `#ffffff` cards, `1px solid #eaeaea` borders, `#171717` primary ink, and semantic-only color usage (`#50e3c2`, `#f5a623`, `#ee0000`, `#0070f3`).
2. **Geist Weight & Mono Alignment**: Verify hero titles use weight `400` (`-0.04em` tracking) and commit SHAs, timestamps, and build logs use `font-mono tabular-nums`.
3. **Pill vs Square Rhythm**: Verify marketing CTAs use `rounded-full` while console filters, inputs, and env tables use `6px–8px` radii.
4. **Interactive Deployment & Vault Flows**: Test deployment filtering, search, Trigger Deploy modal (`Esc` close), expandable streaming build logs, and Env Var secret reveal/copy + inline validation.
5. **Mandatory Media & Logo Verification Gate**: Confirm every visual slot expecting a 3D prism, avatar, or OAuth mark renders a real `<img>` (`complete === true && naturalWidth > 0`) or crisp official SVG (`GitHubIcon`, `GoogleIcon`), with zero plain text logo fallbacks (`"G"`).
6. **Zero Stuck Reveals & Zero Mobile Overflow**: Scroll `0 -> bottom` verifying `0` stuck `.vc-reveal` elements and `0px` horizontal overflow at `390x844` mobile and `1440x900` desktop.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check monolith --dir .` and resolve all errors before marking the task complete.
