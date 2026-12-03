# EVALS.md — Chassis — Industrial Hardware Acceptance Suite (v2.1.0)

1. **Theme & Contrast Parity**: Render `<HardwareGridShell>`, `<HardwareKnobGrid>`, and `<SequencerStepMatrix>` across aluminum light (`#d3d4d7`/`#e5e5e5`) and dark OLED (`#111111`/`#1c1c1a`).
2. **Encoder Console**: Step BPM, toggle Play/Pause, toggle `MUTE`, and click `+`/`-` detents verifying live SVG dial arc rotation.
3. **16-Step Sequencer**: Toggle track step cells (`aria-pressed`), trigger `RANDOM` & `CLEAR`, and confirm armed trigger count updates.
4. **Accessibility**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active tabs carry `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check chassis --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
