## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.
## 2024-05-15 - Cookie Substring Spoofing in Authentication
**Vulnerability:** The application was checking for the presence of the authentication cookie using `document.cookie.includes('bt_auth=true')`. This is vulnerable to substring spoofing where a user could create a different cookie (e.g., `not_bt_auth=true`) and bypass the authentication check.
**Learning:** `document.cookie` returns a single string containing all cookies separated by semicolons. Using `includes()` or `indexOf()` on this string to check for a specific cookie name/value pair can match substrings within other cookie names or values.
**Prevention:** Always parse the cookie string correctly or use precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) that account for word boundaries and semicolons to ensure an exact match.
