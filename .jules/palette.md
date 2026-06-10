
## 2024-05-27 - Icon-Input Group Accessibility
**Learning:** The application uses custom icon-input group structures (e.g., `.input-group`, `.search-container`) without explicit `<label>` elements. This requires manual application of `aria-label` to the input and `aria-hidden="true"` to decorative icons. Error messages also require specific role and aria linking (using `aria-invalid` and `aria-describedby`) to properly associate the error with the input.
**Action:** When updating form elements and input groups in this application, manually verify that appropriate ARIA attributes (`aria-label` on inputs without visible labels, `aria-hidden` on icons, and `aria-invalid`/`aria-describedby` for errors) are used to ensure proper screen reader support.
