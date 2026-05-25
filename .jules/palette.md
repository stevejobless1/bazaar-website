## 2024-05-25 - Custom Toggle Component Accessibility
**Learning:** Custom `div`-based interactive elements (like `.toggle-container`) lack native accessibility features, preventing screen readers from understanding their state and keyboard users from interacting with them.
**Action:** When building or encountering custom toggles, manually add `role="switch"`, `aria-checked` state, `tabIndex={0}`, and `onKeyDown` handlers (for Space and Enter keys) to ensure they are fully accessible.
