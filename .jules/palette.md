## 2026-06-01 - Proper Form Error Accessibility
**Learning:** The custom login form lacked proper association between the input field and its error message, making error states silent or unclear for screen reader users. Simply rendering text isn't enough.
**Action:** When adding error text to forms, always assign an ID to the error container, set `role="alert"`, and link it to the relevant `<input>` using `aria-invalid={!!error}` and `aria-describedby="error-id"`.
