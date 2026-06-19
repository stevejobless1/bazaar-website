## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-06-19 - Authentication Bypass via Substring Spoofing in Cookie Validation
**Vulnerability:** The application was using `document.cookie.includes('bt_auth=true')` to validate the authentication cookie, which could be bypassed by a spoofed cookie name containing the target as a substring (e.g., `not_bt_auth=true`).
**Learning:** Using `includes()` for string matching on `document.cookie` is dangerous because it doesn't enforce word boundaries. An attacker can set a cookie with a different name but containing the required substring to gain unauthorized access.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)cookie_name=cookie_value(;\s*|$)/.test(document.cookie)`) or a dedicated library to parse and validate cookies securely.
