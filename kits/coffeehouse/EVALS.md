# EVALS.md — Coffeehouse — Craft Retail (v2.2.0)

Six automated and visual verification assertions every generated `coffeehouse` application MUST pass before release:

1. **Token & Geometry Gate (`uikits-md check`)**: Running `npx uikits-md check coffeehouse --dir .` returns `0` errors and `0` warnings—confirming `--background`, `--foreground`, `--primary`, `--cf-house-green`, `--cf-gold`, `@media (prefers-reduced-motion: reduce)`, zero banned classes (`rounded-3xl`, `bg-black`, vibecode gradients), and `@phosphor-icons/react` usage.
2. **Zero Hardcoded Colors in Reusable Templates**: Static scan across `templates/*.tsx` confirms zero `#hex` literals in component styling; switching `[data-theme="light"]` ↔ `[data-theme="dark"]` shifts the entire surface cleanly with WCAG 2.2 AA contrast (`>= 4.5:1`).
3. **Anti-Cartoon-SVG Photography Gate**: Visual audit of the Hero and menu banners confirms `/media/coffeehouse-hero-pour.webp` (or verified local studio `.webp` media) renders with `fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, warm contrast scrim, and ZERO cartoon SVG cups or pastries.
4. **Interactive Customizer & Live Settings Propagation**: Selecting cup sizes (`Tall`/`Grande`/`Venti`), milk base, and espresso shots recalculates tabular price, calories, and Stars immediately; toggling `Show Calorie Badges` or `Default Milk` in `Settings` visibly updates `Order` and `Rewards`.
5. **Keyboard & Nested Escape Gate**: Pressing `Cmd/Ctrl+K` opens the command palette (`aria-modal="true"`); opening a custom `Select` listbox and pressing `Escape` closes ONLY the listbox first without dismissing the parent drawer or modal.
6. **Zero-Overlap Multi-Width Responsive Gate**: Header and content maintain `0px` horizontal overflow and `0` overlapping/clipped navigation buttons across `390px` (mobile), `720px–1080px` (50% preview drawer), and `1280px–1440px` (desktop).
