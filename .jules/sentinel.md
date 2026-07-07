## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-03-24 - Authentication bypass vulnerability via cookie substring spoofing
**Vulnerability:** The application used `document.cookie.includes('bt_auth=true')` to check if a user is authenticated, which could be bypassed by a user injecting a cookie with a similar name, e.g. `fake_bt_auth=true`.
**Learning:** `document.cookie.includes()` is a substring check, not a strict cookie value check, leading to a high-severity authentication bypass vulnerability.
**Prevention:** Always use strict regular expressions like `/(^|;\s*)cookie_name=cookie_value(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library to check cookie values.
