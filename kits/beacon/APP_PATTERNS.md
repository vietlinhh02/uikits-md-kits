# APP_PATTERNS.md — Beacon Launcher & Extension Store Patterns

---

## 1. Native-Feel Command Launcher (`GlassLauncher.tsx`)
- Frame the launcher in a neutral desktop-style bezel with a compact menu and status area; use original icons and sample content.
- **Command Search Row**: `<Search />` + `Type to filter entries...` input + right type filter dropdown (`All Types`, `Commands`, `Colors`, `Extensions`).
- **Split Results + Preview Inspector**:
  - Left column: grouped entries (`Today`, `Workspace`) with crisp icon badge, command label, and subtitle/type tag. Supports `ArrowUp` / `ArrowDown` and click selection; Escape clears the search and active type filter.
  - Right column: Rich live preview for selected entry (large rounded color swatch card for `#FF6363` / `#59D499`, live metadata key-value rows `Dimensions`, `Format`, `Shortcut`, or extension README preview).
- **Action Footer Bar**: Left Beacon mark + status text, right `Open Command ↵` and `Actions ⌘ K`.

## 2. Extension Store Grid (`ExtensionCard.tsx`)
- Dark glass cards (`rounded-xl border border-white/10 bg-[#111215]/85 hover:border-white/20`).
- Top row: crisp 36px rounded-lg extension icon + title + verified author handle (`@beacon` / `@obsidian`) + weekly install count (`142k`).
- Short 2-line description + command count badge (`12 commands`) + interactive `Install` / `Installed` toggle.

## 3. Pro Account Auth & Hotkey Configuration
- Centered dark `.rc-glass` modal/card (`max-w-md`) with crimson glow top hairline, official `<AppleIcon />` and `<GoogleIcon />` sign-in buttons (**never text glyphs**), and hotkey chord customizer (`Toggle Beacon: ⌥ Space`, `Clipboard History: ⇧ ⌘ V`) with inline `#ff6363` shortcut-conflict validation.

## 4. Loading, Empty & Error States
- **Loading**: Dark translucent shimmer bars (`bg-white/[0.06]`) matching launcher list item height (`38px`).
- **Empty**: Centered frosted prompt (`No matching entries found for "xyz"`) with `Clear Search` shortcut (`Esc`).
- **Error**: Crimson-tinted glass strip (`border-[#ff6363]/40 bg-[#ff6363]/10`) showing extension sync failure + Retry action.
