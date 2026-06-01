## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-13 - Authentication Bypass via Substring Spoofing
**Vulnerability:** The client-side authentication check `document.cookie.includes("bt_auth=true")` was vulnerable to substring spoofing.
**Learning:** Using `includes()` for cookie parsing is dangerous because it will match substrings in other cookies (e.g., `fake_bt_auth=true` or `bt_auth=true_false`), allowing an attacker to bypass authentication.
**Prevention:** Always use precise regular expressions (like `/(^|;\s*)cookie_name=value(;\s*|$)/`) or a robust cookie parsing library to check for exact cookie matches.
