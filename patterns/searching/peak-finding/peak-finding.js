// Peak finding: template. Run with `node peak-finding.js`.
// Full explanation: https://readmedaily.com/patterns/peak-finding/

function findPeak(nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] < nums[mid + 1]) lo = mid + 1; // rising
    else hi = mid; // falling, or at the peak
  }
  return lo;
}
console.log(findPeak([1, 3, 6, 8, 7, 4, 2])); // 3
