# CHECKLIST.md — Strata — Database Studio Pre-Completion Gate (v2.1.0)

1. **Contrast-Safe Emerald CTAs**: Verify light buttons pair `#ffffff` on `#168053` and dark studio buttons pair `#091811` dark ink on `#3ecf8e` (never white text on `#3ecf8e`).
2. **Inset Hairline Rings & Surface Parity**: Confirm cards use `--st-inset-hairline` and semantic CSS variables supporting both Light (`#fcfcfc`) and `.dark` (`#121212`) modes.
3. **Typography & Tabular SQL**: Verify `Manrope` display headlines (`46px`/`34px`), `Inter` prose, and `JetBrains Mono tabular-nums` query latencies & row counts.
4. **Interactive SQL & RLS Tools**: Verify `<SqlSchemaExplorer />` table switching and `<RlsPolicyMatrix />` role/op/owner-guard SQL DDL generation + Copy button.
5. **Command Palette (`⌘K`) & Drawer A11y**: Confirm `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active nav items set `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.st-db-reveal` (`cubic-bezier(0.16, 1, 0.3, 1)`, zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete 4-State Data Views**: Verify Loading skeletons, Empty state CTA, and `#dc2626` Error alert with Retry.
8. **Brand-Safe Data**: Use `Strata`, `prod-postgres-01`, `public.projects`, and `example.com` exclusively.

## Automated Verification Gate
- [ ] Run `npx uikits-md check strata --dir .` and `tsc --noEmit` cleanly with zero errors.
