## 2024-05-24 - Custom Toggle Accessibility
**Learning:** The application heavily relies on custom `div`-based `.toggle-container` elements for boolean switches. These elements inherently lack keyboard navigation, focus management, and screen reader announcements.
**Action:** Always ensure custom switches implement `role="switch"`, an `aria-checked` state, `tabIndex={0}`, and an `onKeyDown` event handler specifically mapping the 'Enter' and 'Space' keys to the toggle action, while also applying a visible `:focus-visible` outline.
