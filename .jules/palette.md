## 2024-07-04 - Improve Login Form Accessibility
**Learning:** Custom icon-input groups and error containers in this application often lack proper ARIA associations, making it difficult for screen readers to convey context and errors.
**Action:** Always apply `aria-label` to the input, `aria-hidden="true"` to decorative icons, and associate error messages using `aria-invalid`, `aria-describedby`, and `role="alert"`.
