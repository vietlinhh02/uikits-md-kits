# DATA_VIZ.md — Glass Launcher Charts & Sparklines (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#ff6363`), `--chart-2` (`#58a6ff`), `--chart-3` (`#59d499`), `--chart-4` (`#f59e0b`), `--chart-5` (`#a78bfa`). Never use uncalibrated rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside extension analytics and command frequency cards, and pair with `registry/backbone/components/charts/*` for full area/bar charts.
- **States & A11y**: Every chart supports empty/loading/error states, descriptive `aria-label`, and a `<table className="sr-only">` fallback.
