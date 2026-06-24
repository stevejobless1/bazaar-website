## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-24 - Fix authentication bypass via cookie substring spoofing
**Vulnerability:** The application used `document.cookie.includes('bt_auth=true')` to verify authentication status on the client side. This allows authentication bypass if another cookie name is a substring (e.g., `not_bt_auth=true`).
**Learning:** Using `includes()` for cookie validation is inherently insecure because it does not respect cookie boundaries or exact names.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) to validate cookies on the client side, ensuring exact matches on cookie names.
