## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-30 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The client-side authentication check relied on `document.cookie.includes('bt_auth=true')`, allowing bypass by injecting a spoofed cookie name like `fake_bt_auth=true`.
**Learning:** Checking cookies via `.includes()` is inherently unsafe because it matches substrings anywhere in the cookie string, ignoring cookie key boundaries.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/.test(document.cookie)`) or dedicated cookie parsing libraries to validate exact key-value pairs.
