## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-15 - Fix Authentication Bypass via Substring Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed bypasses by matching malicious cookie names like `fake_bt_auth=true`.
**Learning:** Using `includes()` for cookie validation is susceptible to substring matching attacks where attackers can inject arbitrary cookies to spoof authentication state.
**Prevention:** Always parse cookies accurately or validate them using strict regular expressions (e.g., `/(^|;\s*)cookie_name=value(;\s*|$)/.test(document.cookie)`) to prevent substring spoofing.
