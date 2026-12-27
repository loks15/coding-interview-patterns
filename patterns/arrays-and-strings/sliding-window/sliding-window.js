// Sliding window: template. Run with `node sliding-window.js`.
// Full explanation: https://readmedaily.com/patterns/sliding-window/

function maxWindowSum(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    best = Math.max(best, sum);
  }
  return best;
}
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3)); // 9
