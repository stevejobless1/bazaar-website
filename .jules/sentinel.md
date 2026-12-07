## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-18 - [Fix cookie authentication bypass]
**Vulnerability:** Checking authentication status by validating cookies with `document.cookie.includes('bt_auth=true')`.
**Learning:** Using `includes()` can lead to authentication bypass via substring spoofing, as an attacker could set a harmless cookie with the same string (e.g. `foo=bt_auth=true`).
**Prevention:** Always validate cookies with a precise regular expression (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) rather than `includes()` to ensure exact matching of the cookie key-value pair.
