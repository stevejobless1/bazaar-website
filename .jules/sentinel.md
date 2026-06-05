## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-24 - Authentication Bypass via Cookie Spoofing
**Vulnerability:** The application used `document.cookie.includes('bt_auth=true')` to check if a user is authenticated. This allowed authentication bypass because an attacker could set a cookie with a different name but containing the substring `bt_auth=true` (e.g., `fake_bt_auth=true`).
**Learning:** Checking for substrings in the `document.cookie` string is insecure for authentication state because cookie names and values are merely concatenated strings, allowing simple substring matching to be tricked by other cookies on the same domain.
**Prevention:** Always use precise matching, preferably with regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`), or by parsing the cookie string into a key-value map and looking up the specific key.
