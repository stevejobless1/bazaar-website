## 2024-06-16 - Accessible Icon-Input Groups
**Learning:** The application extensively uses custom icon-input group structures (e.g., `.input-group`, `.search-container`) that group decorative icons with input fields without explicit `<label>` elements.
**Action:** Always apply `aria-label` directly to the `<input>` and `aria-hidden="true"` to the decorative icons for screen reader accessibility.
