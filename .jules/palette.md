## 2024-05-28 - Login Form Accessibility
**Learning:** The application uses custom icon-input group structures (`.input-group`) without explicit `<label>` elements. Decorative icons can interfere with screen readers, and error messages aren't inherently linked to their corresponding inputs.
**Action:** Always apply `aria-label` directly to the `<input>`, hide decorative icons with `aria-hidden="true"`, and use `aria-invalid` and `aria-describedby` alongside `role="alert"` to properly associate and announce dynamic error messages.
