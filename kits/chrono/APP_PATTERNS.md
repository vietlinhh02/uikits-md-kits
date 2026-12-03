# APP_PATTERNS.md — Chrono — Scheduling & Booking Application Patterns (v2.1.0)

## 1. Scheduling Shell (`templates/BookingCalendarShell.tsx`)
- Token-driven Light (`#ffffff`/`#f3f4f6`) ↔ Dark (`#111111`/`#1c1c1c`) parity via CSS custom properties.
- Active navigation links expose `aria-current="page"`; mobile drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.

## 2. 3-Pane Booking Slot Picker (`templates/BookingSlotPicker.tsx`)
- Divides into `[Host Meta] | [Monthly Grid] | [Available Time Slots]` on desktop (`divide-x`) and stacks cleanly at `390px`.
- Interactive controls: date selection, `12h`/`24h` segmented toggle, timezone dropdown, and instant booking confirmation state (`Confirmed for ...`).

## 3. Weekly Availability Schedule (`templates/AvailabilityScheduleEditor.tsx`)
- Uses semantic `role="switch"` toggles per weekday (`Monday`..`Saturday`) paired with start/end `<select>` time bounds, timezone switcher, `"Copy Mon to M–F"` shortcut, and notice buffer (`0m`/`15m`/`30m`).

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every scheduling view implements **Ready**, **Loading** (`animate-pulse` calendar grid), **Empty** (`"No slots available on this date"` + `Jump to next available day`), and **Error** (`#ef4444` conflict banner + `Retry`).
