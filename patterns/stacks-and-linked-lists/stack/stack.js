// Monotonic stack: template. Run with `node stack.js`.
// Full explanation: https://readmedaily.com/patterns/stack/

function daysUntilWarmer(temps) {
  const wait = new Array(temps.length).fill(0);
  const stack = []; // indexes whose temperatures are falling
  temps.forEach((t, i) => {
    while (stack.length && temps[stack.at(-1)] < t) {
      const j = stack.pop();
      wait[j] = i - j;
    }
    stack.push(i);
  });
  return wait;
}
console.log(daysUntilWarmer([73, 74, 75, 71, 69, 72, 76])); // [1, 1, 4, 2, 1, 1, 0]
