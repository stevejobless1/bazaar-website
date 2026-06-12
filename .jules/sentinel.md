## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-15 - Cookie Authentication Bypass
**Vulnerability:** The `bt_auth` cookie was being validated using `document.cookie.includes('bt_auth=true')`, which meant anyone could bypass authentication by simply setting a different cookie containing that substring (e.g., `fake_bt_auth=true`).
**Learning:** Checking for cookie existence using string matching like `.includes()` is inherently insecure as it matches substrings, leading to potential authentication bypasses.
**Prevention:** Always use precise matching, preferably using regular expressions like `/(^|;\s*)cookie_name=value(;\s*|$)/.test(document.cookie)`, to ensure exact match of both cookie name and value boundaries.
