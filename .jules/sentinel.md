## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-06-23 - Authentication Bypass via Substring Spoofing
**Vulnerability:** The authentication check in `src/App.tsx` used `document.cookie.includes('bt_auth=true')`, which could be bypassed if a user created another cookie containing that exact substring (e.g., `spoof_bt_auth=true`).
**Learning:** Checking for cookie values using simple substring matching (`includes`) is insecure and can lead to authentication bypass vulnerabilities.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) or a robust cookie parsing library to validate specific cookie keys and their values exactly.
