## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2026-05-21 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The `isAuthed` check in `src/App.tsx` used `document.cookie.includes('bt_auth=true')`, which allowed authentication bypass by setting a spoofed cookie containing the target substring (e.g., `not_bt_auth=true`).
**Learning:** Using `String.prototype.includes` for cookie validation is insecure because it matches substrings anywhere in the document.cookie string, not just exact key-value pairs.
**Prevention:** Always validate cookies using precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/.test(document.cookie)`) or a dedicated cookie parsing library to ensure exact matching of the key and value.
