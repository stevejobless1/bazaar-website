## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-20 - Authentication Bypass via Substring Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` could be bypassed by setting a spoofed cookie with a matching substring, such as `fake_bt_auth=true`.
**Learning:** Naive `.includes()` checks on `document.cookie` are insecure and vulnerable to bypass.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) or dedicated cookie-parsing libraries to validate authentication cookies.
