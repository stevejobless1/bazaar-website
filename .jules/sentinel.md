## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-18 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The client-side authentication check `document.cookie.includes('bt_auth=true')` was vulnerable to substring spoofing. An attacker could bypass authentication by setting an unrelated cookie containing the string (e.g., `spoofed_bt_auth=true`).
**Learning:** Using `.includes()` for validating exact cookie values is fundamentally insecure as it checks for substring matches across the entire unparsed cookie string.
**Prevention:** Always parse cookies securely by using strict regular expressions like `/(^|;\s*)cookie_name=cookie_value(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library to ensure exact key-value matches.
