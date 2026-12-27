// Prefix sums: template. Run with `node prefix-sums.js`.
// Full explanation: https://readmedaily.com/patterns/prefix-sums/

function prefixSums(nums) {
  const prefix = [0];
  for (const n of nums) prefix.push(prefix.at(-1) + n);
  return prefix;
}
const prefix = prefixSums([3, 1, 4, 1, 5]);
const rangeSum = (i, j) => prefix[j + 1] - prefix[i];
console.log(rangeSum(1, 3)); // 6
