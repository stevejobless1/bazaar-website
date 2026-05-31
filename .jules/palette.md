## 2024-05-31 - Keyboard Accessibility in Custom Switches
**Learning:** Custom toggle switches (`div` based) lack native keyboard support. Spacebar interaction needs `e.preventDefault()` to prevent unwanted page scrolling when activating the switch.
**Action:** Always include `tabIndex`, `role="switch"`, `aria-checked`, and robust `onKeyDown` handlers catching both "Enter" and " " (Space) for custom interactive controls.
