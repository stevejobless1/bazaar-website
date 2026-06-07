## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-06-07 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The `bt_auth` cookie was being validated using `document.cookie.includes('bt_auth=true')`, which could be bypassed by setting a spoofed cookie like `fake_bt_auth=true`.
**Learning:** `includes()` checks for any substring match across the entire cookie string, making it insecure for exact key-value matching.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/.test()`) or a robust cookie parsing library to validate exact cookie names and values.
