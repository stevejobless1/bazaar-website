## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-07-06 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The authentication check used `document.cookie.includes('bt_auth=true')`, which is vulnerable to substring spoofing (e.g., a cookie named `fake_bt_auth=true` would bypass the check).
**Learning:** Using string `includes()` on `document.cookie` is insecure because it does not strictly match the cookie name boundaries, allowing attackers to forge arbitrary cookies that contain the required substring.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)cookie_name=value(;\s*|$)/`) or a dedicated cookie parsing library to validate authentication cookies.
