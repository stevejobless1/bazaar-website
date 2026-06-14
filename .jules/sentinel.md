## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-15 - Cookie Substring Spoofing Bypass
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed bypasses by crafting malicious cookies with matching substrings, e.g., `spoofed_bt_auth=true`.
**Learning:** Checking for cookie existence using `String.prototype.includes()` is insecure because it matches any substring within the `document.cookie` string, making it trivial for an attacker to set an arbitrary cookie that fulfills the condition.
**Prevention:** Always validate cookies with strict boundaries. Use precise regular expressions like `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library to ensure exact matching of the cookie name and value.
