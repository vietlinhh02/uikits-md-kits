# EVALS.md — Chrono — Scheduling & Booking Acceptance Suite (v2.1.0)

1. **Theme Parity**: Render `<BookingCalendarShell>`, `<BookingSlotPicker>`, and `<AvailabilityScheduleEditor>` in Light (`#ffffff`/`#fbfaf7`) and `.dark` (`#111111`/`#18181b`).
2. **Slot Picker Flow**: Toggle `12h`/`24h`, switch timezone, pick date and time slot, and confirm `"Confirmed for ..."` state.
3. **Availability Schedule**: Toggle weekday `role="switch"` controls, run `"Copy Mon to M–F"`, and switch notice buffer pills (`0m`/`15m`/`30m`).
4. **Accessibility**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active tabs include `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check chrono --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
