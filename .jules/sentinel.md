## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-10-24 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** Authentication state in React was verified using `document.cookie.includes('bt_auth=true')`, which allows bypass if an attacker injects a cookie with a name containing the target string (e.g., `fake_bt_auth=true`).
**Learning:** `String.prototype.includes()` is unsafe for parsing `document.cookie` because it doesn't enforce cookie key boundaries, leading to partial match vulnerabilities.
**Prevention:** Always parse cookies securely using exact boundary matching, preferably with a precise regular expression like `/(^|;\s*)key=value(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library.
