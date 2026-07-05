## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-07-05 - Cookie Substring Spoofing Bypass
**Vulnerability:** The authentication check used `document.cookie.includes('bt_auth=true')`, which could be bypassed by a malicious user setting a cookie like `fake_bt_auth=true`.
**Learning:** Using `.includes()` on `document.cookie` is vulnerable to substring matching against similarly named cookies.
**Prevention:** Use a precise regular expression like `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)` to match exact cookie keys and values, accounting for cookie string formatting.
