# EVALS.md — Fintech Ledger Acceptance Suite (v2.0.0)

1. **Landing**: Silk-ribbon hero (`<MeshHeroBackdrop>`), dual-tone weight-300 H1, `<ScrollReveal>` (0 stuck `opacity: 0`), and `<SdkCodeTabs>`.
2. **Ledger Dashboard**: `<LedgerAppShell>`, KPI cards with `<Sparkline>`, `tabular-nums` ledger table with Loading/Empty/Error states.
3. **Dark Mode**: Toggle `.dark` / `data-theme="dark"` and verify `#0a2540` navy canvas + `#7a73ff` / `#00d4ff` contrast.
4. **Keyboard & Screen Reader**: Test mobile drawer `Esc` + focus restore, `aria-current="page"`, and `<SdkCodeTabs>` keyboard tab switching.
5. **CLI Gate**: `npx uikits-md check ledger --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
