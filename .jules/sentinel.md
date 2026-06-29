## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-06-29 - [Fix Authentication Bypass]
**Vulnerability:** Authentication cookie validation used `document.cookie.includes('bt_auth=true')`, which could be bypassed by a malicious cookie named something else like `fake_bt_auth=true`.
**Learning:** Using `includes()` for cookie validation is insecure because it allows substring spoofing.
**Prevention:** Use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) for cookie validation to ensure exact matches.
