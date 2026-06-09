## 2024-06-25 - Custom Toggle Switch Accessibility
**Learning:** Custom toggle switch components (like `.toggle-container`) using `div` elements require manual accessibility implementations. They look interactive to sighted users but are invisible to screen readers and keyboard users by default.
**Action:** When building or encountering custom interactive elements, always ensure `role="switch"`, `aria-checked` states, `tabIndex=0` for focus, and `onKeyDown` handlers for Enter/Space key toggling are implemented.
