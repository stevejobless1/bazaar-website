## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-06-09 - Auth Cookie Substring Spoofing
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` allowed an attacker to bypass authentication by creating a spoofed cookie with the target string as a substring of its name or value (e.g., `spoofed_bt_auth=true` or `foo=bt_auth=true`).
**Learning:** Checking for substrings in `document.cookie` is insecure because multiple cookies are joined in a single string, and cookie names/values can be manipulated by attackers.
**Prevention:** Always use precise regular expressions (e.g., `/(^|;\s*)cookie_name=cookie_value(;\s*|$)/.test(document.cookie)`) or a robust cookie parsing library to check for exact cookie matches.
