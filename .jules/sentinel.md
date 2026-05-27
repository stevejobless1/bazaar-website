## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-14 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The application checked for authentication by using `document.cookie.includes('bt_auth=true')`, which could be bypassed by setting a spoofed cookie containing the same string, such as `fake_bt_auth=true`.
**Learning:** Using simple string inclusion checks for cookie values is insecure because it matches partial strings across the entire cookie header. An attacker can set a harmlessly named cookie that satisfies the inclusion check for a sensitive cookie.
**Prevention:** Always parse cookies properly or use a precise regular expression (e.g., `/(^|;\s*)cookie_name=expected_value(;\s*|$)/.test(document.cookie)`) to validate exact cookie names and values.
