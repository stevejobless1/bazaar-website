## 2024-11-20 - Unlabelled Icon-Input Groups
**Learning:** The application extensively uses custom icon-input group structures (e.g., `.input-group`, `.search-container`) that group decorative icons with input fields without associating ARIA labels, creating ambiguity for screen reader users and leaving inputs unlabeled when they lack explicit `<label>` elements.
**Action:** Always verify custom input groups and search bars have `aria-label` directly on the `<input>` and `aria-hidden="true"` on the associated decorative icons to ensure screen reader focus is clear and un-cluttered.
