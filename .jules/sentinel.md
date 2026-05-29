## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-28 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed bypass if an attacker set a different cookie containing that substring (e.g., `fake_bt_auth=true`).
**Learning:** `document.cookie.includes()` is unsafe for checking specific cookie values because it matches substrings anywhere in the cookie string.
**Prevention:** Use a precise regular expression like `/(^|;\s*)cookie_name=value(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library to ensure exact matching of cookie names and values.
