# DATA_VIZ.md — Strata — Database Studio Telemetry (v2.1.0)

- **Series Palette**: `--chart-1` (`#168053`), `--chart-2` (`#3ecf8e`), `--chart-3` (`#0284c7`), `--chart-4` (`#f59e0b`), `--chart-5` (`#dc2626`).
- **Templates**: Use `templates/Sparkline.tsx` for active connections, disk IOPS, and p95 SQL latency KPI tiles, and `templates/SqlSchemaExplorer.tsx` for table row metrics.
- **States & A11y**: Every chart defines `role="img"` + `aria-label` and handles Ready/Loading/Empty/Error states.
