# DATA_VIZ.md — Aether Telemetry & Benchmark Charts (v2.1.0)

- **Palette**: Colorblind-safe research palette `--chart-1` (`#3279f9`), `--chart-2` (`#0ebc5f`), `--chart-3` (`#de249e`), `--chart-4` (`#4d34cf`), `--chart-5` (`#45474d`).
- **Templates**: Use `templates/Sparkline.tsx` for agent latency, token throughput, and quota telemetry cards; pair with `registry/backbone/components/charts/*` for multi-series model benchmarks.
- **States & A11y**: Every chart supports loading/empty/error states, descriptive `aria-label`, and a `<table className="sr-only">` data fallback.
