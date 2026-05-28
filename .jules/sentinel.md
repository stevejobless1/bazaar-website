## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2025-02-24 - [Auth bypass via Cookie Substring Spoofing]
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` was susceptible to bypass if another cookie contained the same substring (e.g., `not_bt_auth=true`).
**Learning:** Using `includes()` for cookie validation is dangerous because it matches partial names.
**Prevention:** Use a precise regular expression or a cookie parsing library to validate exact cookie names and values.
