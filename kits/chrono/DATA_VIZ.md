# DATA_VIZ.md — Chrono — Scheduling & Booking Analytics (v2.1.0)

- **Series Palette**: `--chart-1` (`#18181b`), `--chart-2` (`#22c55e` booked), `--chart-3` (`#3b82f6`), `--chart-4` (`#f59e0b`), `--chart-5` (`#ef4444` canceled).
- **Templates**: Use `templates/Sparkline.tsx` for weekly booked-call trends, show-rate percentages, and availability utilization.
- **States & A11y**: Every chart defines `role="img"` + `aria-label` and maintains strict `tabular-nums`.
