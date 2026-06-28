
## 2024-06-28 - Adding Accessibility Attributes to Custom Interactive Elements
**Learning:** Custom `div`-based interactive elements (like `.toggle-container`) require manual addition of `role="switch"`, `aria-checked`, `tabIndex={0}`, and `onKeyDown` handlers to ensure proper screen reader and keyboard accessibility.
**Action:** When creating or modifying custom interactive elements (e.g., switches, buttons) using non-interactive HTML tags (like `div`), always explicitly define their role, manage state via ARIA attributes, ensure keyboard focusability with `tabIndex={0}`, and provide an `onKeyDown` handler to support activation via 'Enter' or 'Space' keys, ensuring `e.preventDefault()` is used to prevent page scrolling for the space key.
