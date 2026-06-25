## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2025-06-25 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** Authentication was verified using `document.cookie.includes('bt_auth=true')`, which is vulnerable to substring spoofing (e.g., an attacker creating a cookie named `fake_bt_auth=true` would bypass the check).
**Learning:** `String.prototype.includes()` should never be used for cookie validation as it matches partial names or values.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)name=value(;\s*|$)/.test(document.cookie)`) or a dedicated, secure cookie parser library to accurately identify and validate cookie values.
