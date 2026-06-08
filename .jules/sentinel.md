## 2024-05-13 - Missing Secure Flag on Authentication Cookie
**Vulnerability:** The authentication cookie `bt_auth` was being set and cleared without the `Secure` flag in `src/App.tsx`.
**Learning:** Even if a site is intended to be served over HTTPS, cookies without the `Secure` flag can be transmitted over unencrypted HTTP connections (e.g., if a user manually types http:// or during a downgrade attack), exposing sensitive access keys to Man-in-the-Middle (MitM) attackers.
**Prevention:** Always append the `Secure` attribute (along with `SameSite`) when setting or clearing authentication cookies in JavaScript via `document.cookie`.

## 2024-05-18 - Authentication Bypass via Cookie Substring Spoofing
**Vulnerability:** The `isAuthed` state was being populated by checking `document.cookie.includes('bt_auth=true')`. An attacker could bypass authentication by setting a rogue cookie whose name contained the expected string, e.g., `fake_bt_auth=true`.
**Learning:** `String.prototype.includes` is insufficient and dangerous for checking authentication tokens or session values in cookies because it matches anywhere in the string, allowing for spoofing with similarly named cookies.
**Prevention:** Always validate cookies with precise regular expressions (e.g., `/(^|;\s*)bt_auth=true(;\s*|$)/.test(document.cookie)`) or properly parse the cookie string into a map/object before checking the value to ensure exact key-value matches.
