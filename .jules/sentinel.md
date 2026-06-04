## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-15 - [Authentication Bypass via Substring Spoofing]
**Vulnerability:** The application was checking for the presence of the authentication cookie (`bt_auth=true`) using `document.cookie.includes('bt_auth=true')`. This allowed an attacker to bypass authentication by creating a maliciously named cookie, such as `fake_bt_auth=true`, which satisfies the `.includes()` condition.
**Learning:** Checking for cookie existence using string operations like `.includes()` is dangerous because it doesn't account for word boundaries, leading to substring spoofing vulnerabilities.
**Prevention:** Always use precise validation methods such as a regular expression `/(^|;\s*)cookie_name=value(;\s*|$)/.test(document.cookie)` or a dedicated cookie parsing library to ensure exactly the requested cookie is being validated.
