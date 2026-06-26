## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-26 - Authentication Bypass via Substring Spoofing in Cookie Validation
**Vulnerability:** The `bt_auth` cookie was being validated using `document.cookie.includes('bt_auth=true')`. This is vulnerable to substring spoofing where an attacker could set a benign cookie containing this exact string (e.g. `not_bt_auth=true` or `bt_auth=true_false`) to bypass authentication checks.
**Learning:** Using basic string methods like `includes()` for validating authentication cookies allows attackers to craft payloads that partially match the expected string structure, tricking the validation logic.
**Prevention:** Always validate cookies using precise regular expressions (e.g. `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) to ensure accurate and secure boundary matching.
