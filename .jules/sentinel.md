## 2024-05-15 - Cookie Substring Spoofing Vulnerability
**Vulnerability:** The authentication check `document.cookie.includes('bt_auth=true')` was vulnerable to substring spoofing. An attacker could bypass authentication by setting a malicious cookie that contained the target substring, such as `spoof=bt_auth=true`.
**Learning:** Using string methods like `includes()` for cookie validation is insecure because `document.cookie` is a single concatenated string of all cookies. It does not enforce boundaries between different cookies.
**Prevention:** Always use precise regular expressions or a dedicated cookie parsing library to exact-match cookie names and values. The regex `/(^|;\s*)cookie_name=cookie_value(;\s*|$)/` ensures the target string is a distinct cookie.
