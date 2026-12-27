// Rotated sorted arrays: template. Run with `node rotated-array-search.js`.
// Full explanation: https://readmedaily.com/patterns/rotated-array-search/

function findMin(nums) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] > nums[hi]) lo = mid + 1; // drop is right of mid
    else hi = mid;
  }
  return nums[lo];
}
console.log(findMin([4, 5, 6, 7, 0, 1, 2])); // 0
