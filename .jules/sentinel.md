## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-14 - Secure Cookie Flag Fix
**Vulnerability:** The authentication cookie `bt_auth` was being checked using `document.cookie.includes('bt_auth=true')` which is vulnerable to substring spoofing. A user could inject a cookie named `fake_bt_auth=true` to bypass authentication.
**Learning:** Always validate authentication cookies using precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) rather than loosely matching with `includes()` when relying on `document.cookie` for client-side routing/auth state.
**Prevention:** Avoid `document.cookie.includes()` for security-critical checks; instead, parse the cookies correctly or use rigorous regular expressions that match exact key-value boundaries.
