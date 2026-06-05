
## 2024-06-05 - Form Element Error Association & Icons
**Learning:** When using custom UI elements alongside decorative icons, screen readers may misinterpret the context. Forms lacking explicit `<label>` elements or error state associations leave assistive technology users without proper context.
**Action:** Use `aria-hidden="true"` to hide decorative icons from screen readers. Use `aria-invalid={!!error}` and `aria-describedby="error-container-id"` on the input element, and link it to an error container using `id="error-container-id"` and `role="alert"`.
