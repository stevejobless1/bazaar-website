## 2024-06-17 - Authentication Bypass via Cookie Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed bypass if any other cookie ended with `bt_auth=true` (e.g., `spoofed_bt_auth=true`).
**Learning:** Using `String.prototype.includes` for cookie validation is prone to substring spoofing attacks.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) to parse and validate specific cookie names and values.
