const ITERATIONS = 100000;

console.time('toLocaleString');
for (let i = 0; i < ITERATIONS; i++) {
  (1234567.89).toLocaleString(undefined, { maximumFractionDigits: 1 });
}
console.timeEnd('toLocaleString');

const formatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
console.time('Intl.NumberFormat');
for (let i = 0; i < ITERATIONS; i++) {
  formatter.format(1234567.89);
}
console.timeEnd('Intl.NumberFormat');
