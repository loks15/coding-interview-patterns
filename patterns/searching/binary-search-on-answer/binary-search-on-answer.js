// Binary search on the answer: template. Run with `node binary-search-on-answer.js`.
// Full explanation: https://readmedaily.com/patterns/binary-search-on-answer/

// Smallest value in [lo, hi] for which works(value) is true.
function firstThatWorks(lo, hi, works) {
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (works(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
// Slowest eating speed that finishes every pile within 8 hours.
const piles = [3, 6, 7, 11];
const hoursAt = (speed) =>
  piles.reduce((total, p) => total + Math.ceil(p / speed), 0);
console.log(firstThatWorks(1, 11, (s) => hoursAt(s) <= 8)); // 4
