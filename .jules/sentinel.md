## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2025-05-18 - Auth Cookie Substring Spoofing Bypass
**Vulnerability:** Authentication check relied on `document.cookie.includes('bt_auth=true')`, allowing bypass via a spoofed cookie containing the substring (e.g., `spoof_bt_auth=true`).
**Learning:** Using `includes()` on `document.cookie` is insufficient for exact cookie matching and enables authentication bypass if a similar cookie name is introduced or spoofed.
**Prevention:** Always parse cookies accurately or use a regular expression (like `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) that validates exact key-value pairs boundaries for security-critical state checks.
