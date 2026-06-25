
## 2024-06-25 - Custom interactive div accessibility
**Learning:** In this application, there are custom interactive elements built using `<div>` tags, like `.toggle-container`. These elements lack native accessibility features, meaning screen readers and keyboard users cannot easily interpret or interact with them.
**Action:** When building or fixing custom interactive elements, always manually add appropriate `role` (like `switch` or `button`), `tabIndex={0}` to make it focusable, and necessary `aria-*` attributes (like `aria-checked`). Furthermore, ensure an `onKeyDown` handler is present to support Enter and Space keys, making sure to call `e.preventDefault()` for the Space key to prevent unintended page scrolling.
