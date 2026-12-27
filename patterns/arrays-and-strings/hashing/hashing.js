// Hashing: template. Run with `node hashing.js`.
// Full explanation: https://readmedaily.com/patterns/hashing/

function hasDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}
console.log(hasDuplicate([3, 8, 1, 8])); // true
