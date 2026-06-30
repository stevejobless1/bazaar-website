## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-30 - Authentication Bypass via Substring Spoofing
**Vulnerability:** The authentication check used `document.cookie.includes('bt_auth=true')`, which meant any cookie containing that substring (like `fake_bt_auth=true`) would grant access.
**Learning:** Checking for cookie existence using simple string inclusion (`.includes`) is insecure because it can match partial keys or values in the cookie string.
**Prevention:** Always validate cookies using precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/`) or a dedicated cookie parsing library to ensure exact key-value matches.
