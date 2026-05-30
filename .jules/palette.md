## 2024-05-24 - Missing ARIA on Expand/Collapse Buttons
**Learning:** Found that custom buttons using icon components (like ChevronDown/ChevronRight) for expand/collapse functionality often lack `aria-label` and `aria-expanded` attributes, making them opaque to screen readers.
**Action:** Always ensure that toggle buttons have descriptive `aria-label`s and dynamically updated `aria-expanded` states tied to the component's boolean state.
