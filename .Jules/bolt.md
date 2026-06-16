## 2024-06-16 - Cache Intl.NumberFormat and Intl.DateTimeFormat
**Learning:** Instantiating \`Intl.NumberFormat\` and \`Intl.DateTimeFormat\` directly or implicitly via methods like \`.toLocaleString()\` is extremely slow and causes main-thread blocking, particularly in tight loops or high-frequency render cycles (like rendering large lists in \`Flips.tsx\` or many data points in \`PriceChart.tsx\`).
**Action:** Always cache or memoize \`Intl\` formatters globally to prevent redundant, expensive instantiations.
