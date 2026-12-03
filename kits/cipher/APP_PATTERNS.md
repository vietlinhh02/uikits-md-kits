# APP_PATTERNS.md — Cipher — Developer API Craft Application Patterns (v2.1.0)

## 1. Console Shell & Navigation (`templates/ApiConsoleShell.tsx`)
- Uses `var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--border)`, and `var(--accent)` throughout for seamless Dark (`#000000`/`#141517`) ↔ Light (`#fafafa`/`#ffffff`) parity.
- Sticky `h-14` header sets `aria-current="page"` on active tabs and opens a `role="dialog"` `aria-modal="true"` mobile drawer with `Esc` key dismissal.

## 2. Interactive SDK Email Tester (`templates/SdkEmailTester.tsx`)
- Language pills (`Node.js`, `Go`, `cURL`) toggle formatted API client snippets using semantic `--cp-surface-deep` code backgrounds.
- Includes editable recipient input, live `"Send Test Email"` simulator, HTTP `200 OK` badge, and JSON `id` + millisecond latency readout (`tabular-nums`).

## 3. Signed Webhook Delivery Stream (`templates/WebhookDeliveryTable.tsx`)
- Filter bar switches cleanly between `all`, `2xx`, and `errors` events.
- Clicking any webhook row expands its signed `POST` destination URL and raw JSON body inline; `"Replay"` simulates re-delivery updating status to `HTTP 200`.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every API log/analytics view implements **Ready** (`<Sparkline />` + table), **Loading** (`animate-pulse` rows), **Empty** (`"No events recorded in window"` + `Send Test Email` CTA), and **Error** (`#ff6465` alert banner + `Retry`).
