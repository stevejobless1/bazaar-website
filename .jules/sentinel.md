## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-07-01 - Fix cookie substring spoofing in authentication
**Vulnerability:** Authentication check used `document.cookie.includes('bt_auth=true')`, which allows bypassing by setting a spoofed cookie like `fake_bt_auth=true`.
**Learning:** Using `includes()` for cookie validation is vulnerable to substring injection.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/`) or a dedicated cookie parsing library to validate specific cookie names and values.
