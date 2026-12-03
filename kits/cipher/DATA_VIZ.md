# DATA_VIZ.md — Cipher — Developer API Craft Telemetry (v2.1.0)

- **Series Palette**: `--chart-1` (`#38bdf8` cyan), `--chart-2` (`#ffffff`), `--chart-3` (`#34d399` delivered), `--chart-4` (`#a78bfa`), `--chart-5` (`#ff6465` bounced/errors).
- **Templates**: Pair `templates/Sparkline.tsx` inside deliverability KPI cards with `templates/WebhookDeliveryTable.tsx` for event-level inspection.
- **States & A11y**: Every metric visualization defines `role="img"` + `aria-label` and handles Ready/Loading/Empty/Error states cleanly.
