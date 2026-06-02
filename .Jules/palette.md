## 2024-06-02 - Form Validation Screen Reader UX
**Learning:** In complex login forms, simply rendering an error state isn't enough. Screen readers need immediate notification of errors and their relation to the inputs.
**Action:** Always link validation errors to inputs using `aria-invalid` and `aria-describedby` while wrapping the error messages themselves in a container with `role="alert"`.
