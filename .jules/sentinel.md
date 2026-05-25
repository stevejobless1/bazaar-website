## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2026-05-25 - Cookie Substring Spoofing Authentication Bypass
**Vulnerability:** The authentication check used `document.cookie.includes('bt_auth=true')` which could be bypassed by an attacker creating a rogue cookie containing that substring (e.g., `spoof_bt_auth=true`).
**Learning:** Using `includes()` for cookie validation is insecure because it matches any substring within the entire cookie string, rather than isolating the specific key-value pair.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/`) or a dedicated cookie parsing library to validate specific cookies and their values.
