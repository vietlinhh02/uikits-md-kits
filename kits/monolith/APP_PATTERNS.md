# APP_PATTERNS.md — Monolith Cloud Console & Deployment Patterns

Every interactive cloud/SaaS surface follows Monolith's stark monochrome console conventions.

---

## 1. Project Header & Navigation Bar
- Top bar (`h-14`, `bg-white border-b border-[#eaeaea]`): Black triangle mark -> `/` -> team/project breadcrumb selector (`acme-corp / web-agent`) with `Hobby` / `Pro` pill -> right actions (`Feedback`, `Changelog`, `Help`, user avatar).
- Secondary tab rail (`border-b border-[#eaeaea]`): `Overview`, `Deployments`, `Logs`, `Environment Variables`, `Settings` with bottom `2px solid #171717` active underline.

## 2. Deployments List & Streaming Build Logs
- Filterable by status (`All`, `Ready`, `Building`, `Error`) and search query (branch, commit message, or deployment ID).
- Each row (`#ffffff`, `border-b border-[#eaeaea]`, hover `#fafafa`) displays:
  - Status dot (`#50e3c2` Ready, `#f5a623` Building, `#ee0000` Error) + status text
  - Deployment domain (`web-agent-git-main.example.com`) + branch (`main`) + short SHA (`9a4e1c2`)
  - Duration + edge region (`24s · iad1`) + relative timestamp (`2m ago`)
- Clicking any deployment opens the dark/high-contrast `Geist Mono` build log stream (`Install dependencies`, `Compiled /app/page`, `Edge Middleware bundled`, `Deployment ready`) with a Copy Logs button.

## 3. Auth Onboarding (`/login`)
- Centered clean `#ffffff` card (`max-w-sm`, `border border-[#eaeaea]`) over `#fafafa` ground.
- Top triangle mark + `Log in to Monolith` (`font-medium tracking-tight`).
- Stacked OAuth buttons using official `<GitHubIcon />`, `<GoogleIcon />`, or GitLab/SAML icons—**never text letters**.
- Work email input + full-width `#171717` button `Continue with Email`.

## 4. Environment Variables Vault & Forms
- Inputs (`h-10`, `rounded-[6px] border border-[#eaeaea] focus:border-[#0070f3]` focus ring).
- Secret rows mask values (`••••••••••••••••`) behind a Reveal (`Eye`/`EyeOff`) toggle + Copy button showing `"Copied"` for `1.8s` + environment badges (`Production`, `Preview`, `Development`).
- Inline validation shows crisp `#ee0000` error text directly below invalid keys (e.g., spaces in `ENV_KEY`).

## 5. Loading, Empty & Error States
- **Loading**: Subtle `#f5f5f5` pulse skeleton bars mirroring exact deployment row height.
- **Empty**: Centered white `#eaeaea` bordered panel showing CLI quickstart (`npx monolith deploy`) and primary `Import Git Repository` CTA.
- **Error**: `#ee0000/8` bordered alert strip showing failed build step (`Type error in app/page.tsx:42`) and single-click `Redeploy` button.
