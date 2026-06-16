## 2026-06-16 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The application was using `document.cookie.includes('bt_auth=true')` to check for authentication state, which allows bypass by setting a similarly named but different cookie like `not_bt_auth=true`.
**Learning:** `includes()` on `document.cookie` matches substrings anywhere in the cookie string, leading to insecure authentication verification.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) to validate specific cookie keys and values, preventing substring spoofing.
