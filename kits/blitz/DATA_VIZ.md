# DATA_VIZ.md — Blitz — Browser Game Portal Telemetry (v2.1.0)

- **Series Palette**: `--chart-1` (`#00e5ff` cyan), `--chart-2` (`#c7ff5b` lime), `--chart-3` (`#6842ff` violet), `--chart-4` (`#fbbf24`), `--chart-5` (`#f43f5e`).
- **Templates**: Use `templates/Sparkline.tsx` for concurrent active players, daily streak XP, and lobby throughput telemetry.
- **States & A11y**: Every chart sets `role="img"` + `aria-label` and uses `tabular-nums`.
