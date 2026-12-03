# APP_PATTERNS.md — Split Chat, Artifact & Editorial Surfaces

## 1. Split Chat + Artifact Workspace (`templates/ChatArtifactShell.tsx`)
- **Left `#f0eee6` Sidebar**: Terracotta/Charcoal `+ New chat` action, filterable `Recent Chats`, and `Projects` folder switcher.
- **Center Conversational Thread**: User messages in `#f0eee6` pills right-aligned; assistant prose on warm paper (`max-w-[68ch]`) with action buttons (`Copy`, `Regenerate`).
- **Right Toggleable Artifact Viewer**: Crisp white `#ffffff` panel bordered by `#dedcd1`, version pill (`v1` / `v2`), Copy snippet trigger, and preview/code switch.

## 2. Floating Prompt Composer (`templates/PromptComposer.tsx`)
- Anchored white card (`rounded-[18px]`, `1px solid #dedcd1`), attachment toggle, model picker pill (`Sonnet 4` / `Opus 4`), and terracotta `#d97757` Send button (`Enter` submits).

## 3. Onboarding Split Hero & Task Overview Grid
- **50/50 Onboarding**: Left centered serif prompt + rounded white card (`Continue with Google` + `OR` + solid `#141413` `Continue with email`); right warm editorial composition frame.
- **Task Grid**: Compact `#f0eee6` square task cards (`Contract redline`, `Metrics dashboard`, `Feedback digest`) inspired by `example.com/product/overview`.

## 4. Callouts, Settings & States
- **Callouts (`templates/EditorialCallout.tsx`)**: Soft Slate Blue (`#6a9bcc`), Sage Olive (`#788c5d`), and Warm Terracotta (`#d97757`).
- **States**: Parchment `#e8e5db` loading skeletons, calm empty thread starters, and gentle inline validation callouts.
