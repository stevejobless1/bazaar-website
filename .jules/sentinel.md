## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-10 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The authentication check in `src/App.tsx` verified the cookie presence using `document.cookie.includes('bt_auth=true')`, which could be bypassed if another cookie contained the same substring (e.g., `not_bt_auth=true`).
**Learning:** Using `String.prototype.includes` for cookie validation is prone to substring spoofing vulnerabilities.
**Prevention:** Always validate cookies using precise regular expressions (e.g., `/(^|;\s*)cookie_name=value(;\s*|$)/.test(document.cookie)`) to ensure exact name and value matches without partial matches from other cookies.
