1. **Optimize `toLocaleString` and `toLocaleDateString`/`toLocaleTimeString` usage across the application.**
   - In `src/App.tsx`, `src/Flips.tsx`, `src/FusionTree.tsx`, `src/Jacobs.tsx`, `src/Status.tsx`, and `src/PriceChart.tsx`, the formatters (`.toLocaleString`, `.toLocaleDateString`, `.toLocaleTimeString`) are called implicitly or directly for numbers and dates. According to Bolt's memory: "Instantiating `Intl` formatters (`DateTimeFormat`, `NumberFormat`) directly or implicitly via methods like `.toLocaleString()` is extremely slow. Instances must be cached globally or memoized (e.g., via `useMemo`) to prevent main-thread blocking in high-frequency renders or tick cycles."
   - Replace implicitly instantiated `toLocaleString` formatting functions (like `formatCommas` and `formatCompact`) with cached `Intl.NumberFormat` instances.
   - Replace implicitly instantiated `toLocaleTimeString`/`toLocaleDateString`/`toLocaleString` date formatting functions (like `formatTime` in `PriceChart.tsx` and date formatters in `Jacobs.tsx`, `Status.tsx`, `PriceChart.tsx`) with cached `Intl.DateTimeFormat` instances.
2. **Log learnings to `.jules/bolt.md`.**
   - Document the extreme slowdown caused by un-cached `toLocaleString` and the solution.
3. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
