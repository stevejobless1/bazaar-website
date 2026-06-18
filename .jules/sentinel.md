## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-24 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed bypass if an attacker created an arbitrary cookie ending with `bt_auth=true` (e.g. `some_other_bt_auth=true` or injecting it into a value).
**Learning:** `includes()` on `document.cookie` is insufficient for validating specific cookie keys because it performs a generic substring match across the entire string which contains all cookie names and values.
**Prevention:** Always validate cookies with a strict regular expression such as `/(^|;\s*)cookie_name=expected_value(;\s*|$)/.test(document.cookie)` or use a dedicated cookie parsing library to ensure the exact key-value pair is matched securely.
