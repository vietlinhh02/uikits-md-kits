# DATA_VIZ.md — Chassis — Industrial Hardware DSP Metering (v2.1.0)

- **Series Palette**: `--chart-1` (`#ff4d00` safety orange), `--chart-2` (`#000000` / `#f1f2f2`), `--chart-3` (`#22c55e`), `--chart-4` (`#f59e0b`), `--chart-5` (`#d92d20` clip).
- **Templates**: Use `templates/Sparkline.tsx` for master waveform velocity and `templates/HardwareKnobGrid.tsx` for rotary parameter metering.
- **States & A11y**: Every meter defines `role="img"` + `aria-label` and uses `tabular-nums`.
