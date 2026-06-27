## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-06-27 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The application was checking for the authentication cookie using `document.cookie.includes('bt_auth=true')`. This is vulnerable to spoofing, as an attacker could set a benign cookie like `not_bt_auth=true` or `bt_auth=truely_fake` and bypass authentication.
**Learning:** `includes()` on `document.cookie` is insufficient for verifying specific cookies.
**Prevention:** Use a precise regular expression, such as `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`, to ensure the cookie name and value are exactly matched.
