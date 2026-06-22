## 2024-06-22 - Add ARIA/keyboard support to custom toggle switches
**Learning:** Custom div-based interactive elements (like `.toggle-container`) require manual addition of `role="switch"`, `tabIndex`, and `onKeyDown` handlers to ensure keyboard and screen reader accessibility. It's also important to use `e.preventDefault()` on the Space key in `onKeyDown` to prevent the browser page from scrolling.
**Action:** When implementing or updating custom interactive UI components in this application, proactively add these accessibility attributes and keyboard event handlers.
