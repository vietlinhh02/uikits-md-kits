# CHECKLIST.md — Chassis — Industrial Hardware Pre-Completion Gate (v2.1.0)

1. **Aluminum & OLED Schematic Contrast**: Verify aluminum enclosures (`#d3d4d7` / `#e5e5e5` / `#eaeae8`) pair cleanly with `#000000` / `#f1f2f2` OLED bars and `#ff4d00` safety-orange detents.
2. **Token-Driven Light & Dark Parity**: Verify `<HardwareGridShell />`, `<HardwareKnobGrid />`, and `<SequencerStepMatrix />` switch cleanly under `.dark` (`#111111`/`#1c1c1a`).
3. **Embossed Module Borders (`8.67px`)**: Confirm cards apply `--ch-emboss` bevel highlights and `tabular-nums` Space Mono readouts.
4. **Rotary Dials & 16-Step Matrix**: Confirm `+`/`-` detents rotate encoder arcs, `MUTE` flips red, and step pads toggle `aria-pressed` + `RANDOM` + `CLEAR`.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active links carry `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.ch-reveal` (zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty rack bay, and `#d92d20` DSP Overload alert with Reset.
8. **Brand-Safe Data**: Confirm original unit codes (`TX-01`, `OP-04`, `SEQ-16`) without third-party audio hardware trademarks.

## Automated Verification Gate
- [ ] Run `npx uikits-md check chassis --dir .` and `tsc --noEmit` cleanly with zero errors.
