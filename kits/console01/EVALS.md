# EVALS.md — Console01 — Y2K Chrome Web (v2.2.0)

Six automated and visual verification gates every `console01` implementation MUST pass:

1. **CLI Anti-Vibecode & Geometry Gate (`uikits-md check`)**: Running `npx uikits-md check console01 --dir .` exits `0` with `0` errors and `0` warnings—confirming required tokens (`--background`, `--foreground`, `--primary`, `--c1-bevel-light`, `--c1-amber-led`), `@media (prefers-reduced-motion: reduce)`, zero banned classes, and exclusive `@phosphor-icons/react` usage.
2. **Amber Contrast & Dual-Mode Parity**: Verify `#f59e0b` amber buttons strictly use `#120d00` dark ink (`9.9:1 AAA`) in Dark mode and `#b45309` with `#ffffff` ink (`5.02:1 AA`) in Light mode, with zero hardcoded `#hex` literals in `templates/*.tsx`.
3. **Precision Circuit HUD Craft**: Confirm the Hero Circuit HUD renders crisp directional bevels, orthogonal PCB traces, opaque `rx="4"` hardware status pills with ZERO text collisions, offscreen animation pausing, and zero cartoon gamepad clipart SVGs.
4. **Interactive Memory Card & Live Settings Propagation**: Saving/ejecting cartridges in `Cartridges` updates the 16-block Memory Card HUD and header counter live; toggling `Show halftone dot grid`, `Amber LED glow`, or `Default genre` in `Settings` visibly changes the portal and target screens immediately.
5. **Keyboard & Nested Escape Gate**: Pressing `Cmd/Ctrl+K` opens the command palette (`aria-modal="true"`); opening a custom `Select` listbox and pressing `Escape` closes ONLY the listbox first via capture-phase `stopPropagation()`.
6. **Zero-Overlap Multi-Width Responsive Gate**: Header and content maintain `0px` horizontal overflow and `0` overlapping or clipped buttons across `390px`, `720px–1080px` (drawer), and `1280px–1440px` viewports.
