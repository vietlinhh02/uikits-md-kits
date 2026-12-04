# Bankline — Pre-Flight Release Checklist (v2.2.0)

Verify every item before merging or deploying a Bankline consumer banking surface:

- [ ] **Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported in root stylesheet; Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes both verified.
- [ ] **Two-Color Action Grammar**: Trust Blue (`var(--primary)`) used for navigation/sign-in/transfers; Forest Green (`var(--highlight)`) reserved exclusively for account-opening commit CTAs.
- [ ] **Typography & Tabular Numerals**: `Inter` (`300/400/500/600/700`) and `JetBrains Mono` loaded; every currency figure, APY rate, and account suffix uses `.bk-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Modest Radius Discipline**: Cards stay at `6px` (`0.375rem`), buttons at `4px–5px`, modals at `8px`, bands and disclosures at `0px`; zero `rounded-2xl` / `rounded-3xl` / `shadow-2xl` classes.
- [ ] **Hero Card Craft**: Interactive balance deck + APY yield calculator rendered with specular hairline framing, labeled SVG axes, opaque `rx="4"` callout pills, and zero text collisions.
- [ ] **Motion & Offscreen Pause**: All 5 motion primitives (`balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, `alert-slide-in`) implemented; repeating pulses pause offscreen (`[data-offscreen="true"]`); `prefers-reduced-motion: reduce` and `@media (scripting: none)` active.
- [ ] **Keyboard & Focus Safety**: Skip link to `#main-content`, custom dropdown capture-phase `Escape`, `⌘K` nested `Escape`, and drawer focus restoration verified.
- [ ] **Live Settings Effect**: Masking digits, switching USD/GBP, and changing default Statements account filter visibly update their target screens.
- [ ] **Brand-Safety & Hygiene**: Zero third-party bank or fintech brand names, zero external stock placeholder URLs, and 100% `@phosphor-icons/react` icons.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check bankline --dir .` passes with `0` errors and `tsc --noEmit` exits `0`.
