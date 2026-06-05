## 2024-05-24 - Memoizing recursive React calculations
**Learning:** In deeply recursive tree traversals (like recipe calculations) that run on the frontend when analyzing many items (e.g. 50+ flips with identical base components), duplicating the path traversal O(Tree Depth) for every top-level target is a major performance bottleneck, leading to O(N * Tree Depth). Memoizing the required base ingredients for one unit in a local Map scope significantly reduces redundant operations by resolving sub-trees incrementally.
**Action:** Always look for overlapping subproblems in multi-item recursive analysis components on the frontend and implement `useMemo` backed by Map or Object caching to convert structural duplication into O(1) lookups.
## 2024-05-24 - Optimize Jacob's contest grouping to avoid high-frequency date formatting
**Learning:** `Intl` API date formatting inside a high-frequency `useMemo` dependency (like one ticking every second for countdowns) is very slow in JavaScript and causes main-thread blocking.
**Action:** Move expensive grouping/formatting operations to run only on actual data updates (e.g., API fetches) and apply dynamic runtime filtering during rendering to filter out old state.

## 2024-05-18 - Costly Intl Instances in High-Frequency Renders
**Learning:** Calling `toLocaleString()`, `toLocaleTimeString()`, or `toLocaleDateString()` inside React render loops implicitly creates temporary `Intl.NumberFormat` or `Intl.DateTimeFormat` instances. Creating these instances is expensive and synchronously blocks the main thread, especially in recursive components like `FusionTree`, high-frequency tick handlers, or chart tools.
**Action:** Always instantiate `Intl` formatters globally (e.g. `const defaultFormatter = new Intl.NumberFormat()`) and call `.format(value)` to prevent main-thread blocking during chart tooltips or large list rendering.
