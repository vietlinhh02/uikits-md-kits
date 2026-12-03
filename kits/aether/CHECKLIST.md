# CHECKLIST.md — Aether Weightless Frontier Quality Gate

1. **Surface & Ink Hierarchy**: Confirm Light mode `#ffffff` / `#f8f9fc` / `#121317` and Dark mode `#121317` / `#18191d` / `#f8f9fc` via CSS variables (`var(--background)`, `var(--card)`, `var(--foreground)`).
2. **Orbital Canvas & Reduced Motion**: Confirm hero renders procedural `<OrbitalParticleCanvas />`, pauses via `IntersectionObserver` when offscreen, and renders static frame under `prefers-reduced-motion: reduce`.
3. **Geometry Discipline**: Confirm buttons & filter tags use `rounded-full` (`9999px`), major cards use `rounded-[24px]`, and `rounded-3xl` is never used.
4. **Typography Weight & Tracking**: Confirm hero/section display headings use `font-medium` (`450–500`), optical tracking appropriate to the selected font, and `tabular-nums` on telemetry/pricing.
5. **Interactive Components**: Verify `AgentSurfaceSwitcher`, `UseCaseFilterGrid`, and `PlanTierGrid` all update state cleanly with Loading/Empty/Error fallbacks.
6. **Zero Stuck Reveals & Zero Mobile Overflow**: Scroll `0 -> bottom` confirming `0` stuck `.ae-reveal` elements and `0px` horizontal overflow at `390x844` mobile and `1440x900` desktop.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check aether --dir .` and resolve all errors before marking the task complete.
