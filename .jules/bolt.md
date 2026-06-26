## 2024-05-24 - Memoizing recursive React calculations
**Learning:** In deeply recursive tree traversals (like recipe calculations) that run on the frontend when analyzing many items (e.g. 50+ flips with identical base components), duplicating the path traversal O(Tree Depth) for every top-level target is a major performance bottleneck, leading to O(N * Tree Depth). Memoizing the required base ingredients for one unit in a local Map scope significantly reduces redundant operations by resolving sub-trees incrementally.
**Action:** Always look for overlapping subproblems in multi-item recursive analysis components on the frontend and implement `useMemo` backed by Map or Object caching to convert structural duplication into O(1) lookups.
## 2024-05-24 - Optimize Jacob's contest grouping to avoid high-frequency date formatting
**Learning:** `Intl` API date formatting inside a high-frequency `useMemo` dependency (like one ticking every second for countdowns) is very slow in JavaScript and causes main-thread blocking.
**Action:** Move expensive grouping/formatting operations to run only on actual data updates (e.g., API fetches) and apply dynamic runtime filtering during rendering to filter out old state.
## 2024-05-24 - Cache Intl Formatters
**Learning:** Instantiating `Intl` formatters (`DateTimeFormat`, `NumberFormat`) directly or implicitly via methods like `.toLocaleString()` is extremely slow. Doing this inline within render cycles or tight loops can block the main thread and cause performance bottlenecks.
**Action:** Instances must be cached globally or memoized (e.g., via `useMemo`) to prevent main-thread blocking in high-frequency renders or tick cycles. Replaced inline `toLocaleString()` calls with pre-instantiated, cached `Intl` formatter instances.
