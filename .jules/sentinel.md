## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-03 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The authentication check in `src/App.tsx` relied on `document.cookie.includes('bt_auth=true')`, which meant any cookie containing that string (e.g., `fake_bt_auth=true`) would grant access.
**Learning:** Using `String.prototype.includes()` to parse `document.cookie` is extremely dangerous and can easily lead to authorization bypass because it ignores the strict `key=value` boundaries of cookie serialization.
**Prevention:** Always validate cookies using precise regular expressions (e.g., `/(^|;\s*)key=value(;\s*|$)/.test(document.cookie)`) or a dedicated cookie parsing library to ensure you are matching the exact cookie name and not a substring.
