## 2024-06-23 - Accessibility Polish
**Learning:** Common custom interactive components (like search inputs paired with icons or div-based progress bars) frequently lack ARIA labels and roles, breaking screen reader experience.
**Action:** Always verify custom controls have `aria-hidden` on decorative icons, explicit `aria-label`s on inputs when visual labels are omitted, and appropriate roles (`role="alert"`, `role="progressbar"`) on non-native state indicators.
