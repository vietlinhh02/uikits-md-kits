# DATA_VIZ.md — Forest Technical Charts & NodeGraph (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#118d4f`), `--chart-2` (`#0284c7`), `--chart-3` (`#d97706`), `--chart-4` (`#475569`), `--chart-5` (`#b3402a`). Never use rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside KPI cards and `templates/NodeGraph.tsx` for code/dependency topologies.
- **States & A11y**: Every chart supports empty/loading/error states, keyboard focus on interactive nodes, and a `<table className="sr-only">` fallback.
