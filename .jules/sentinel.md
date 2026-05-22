## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2026-05-22 - Authentication Bypass via Substring Spoofing
**Vulnerability:** The authentication cookie validation in `src/App.tsx` used `document.cookie.includes('bt_auth=true')`, which is vulnerable to substring spoofing.
**Learning:** Using `.includes()` for cookie validation allows an attacker to bypass authentication by injecting a substring (e.g., `not_bt_auth=true`) into another cookie, causing the validation to return true incorrectly.
**Prevention:** Always validate cookies using precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) rather than `.includes()`.
