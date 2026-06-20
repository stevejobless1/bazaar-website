## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-15 - Cookie Substring Spoofing Bypass
**Vulnerability:** The application verified authentication by checking if `document.cookie.includes('bt_auth=true')`. This is vulnerable to spoofing, as an attacker could set a benign cookie like `fake_bt_auth=true` to bypass the authentication check.
**Learning:** `includes()` on `document.cookie` matches anywhere in the string, making it trivial to spoof by crafting a cookie name that ends with the targeted name.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) or a robust cookie parsing library to check for exact cookie keys and values, preventing prefix/suffix spoofing.
