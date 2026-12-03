# EVALS.md — Aether Acceptance Suite (v2.1.0)

1. **Orbital Hero**: `#ffffff` / `#f8f9fc` hero with live `<OrbitalParticleCanvas />`, `font-medium` negative-tracked H1 (`-0.025em`), and `9999px` pill CTAs.
2. **4-Surface Switcher**: `<AgentSurfaceSwitcher />` switches smoothly between `Desktop App`, `CLI Client`, `IDE Extensions`, and `Programmatic SDK` with zero layout shift.
3. **Directory & Pricing**: `<UseCaseFilterGrid />` live-filters `rounded-[24px]` cards by search + topic checkboxes; `<PlanTierGrid />` renders 4-tier pricing with featured `#3279f9` rim.
4. **Dark Mode Parity**: Toggle `.dark` / `data-theme="dark"` and confirm `#121317` ground, `#18191d` cards, and `#8ab4f8` focus rings across every template.
5. **CLI Gate**: `npx uikits-md check aether --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with `0` accessibility or linter errors.
