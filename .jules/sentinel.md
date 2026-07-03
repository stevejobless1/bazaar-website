## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-24 - [Auth Cookie Substring Spoofing]
**Vulnerability:** Cookie validation used `includes('bt_auth=true')`, allowing bypass via substring spoofing.
**Learning:** Using `includes()` on `document.cookie` can match false positives if a malicious user crafts a cookie like `fake_bt_auth=true`.
**Prevention:** Always validate cookies with precise regular expressions to ensure exact key/value matches (e.g., `/(^|;\s*)key=value(;\s*|$)/`).
