## 2024-06-04 - Custom Div Interactive Elements A11y
**Learning:** Custom `div`-based interactive elements (like `.toggle-container`) frequently lack keyboard navigation and screen-reader accessibility out of the box. Simply adding `onClick` is insufficient.
**Action:** When implementing or updating custom interactive elements, always ensure they have appropriate `role` (e.g., `switch`, `button`), `tabIndex={0}`, relevant `aria-*` attributes (e.g., `aria-checked`), an `onKeyDown` handler for 'Enter' and 'Space' keys, and a visible focus state (e.g., `:focus-visible`).
