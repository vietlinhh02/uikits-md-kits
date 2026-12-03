# DATA_VIZ.md — Kiosk — Commerce Platform Analytics (v2.1.0)

- **Series Palette**: `--chart-1` (`#5fd5b6` mint), `--chart-2` (`#95bf47` lime), `--chart-3` (`#38bdf8`), `--chart-4` (`#f59e0b`), `--chart-5` (`#ef4444`).
- **Templates**: Pair `templates/Sparkline.tsx` for GMV velocity and wallet conversion trends with `templates/StorefrontConversionCard.tsx` metric panels.
- **States & A11y**: Every metric chart defines `role="img"` + `aria-label` and uses strict `tabular-nums`.
