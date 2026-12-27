// Two pointers: template. Run with `node two-pointers.js`.
// Full explanation: https://readmedaily.com/patterns/two-pointers/

function pairWithSum(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}
console.log(pairWithSum([1, 2, 4, 6, 9, 11], 13)); // [1, 5]
